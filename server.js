require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465, // 465 = SSL directo; 587 = STARTTLS
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000
});

const app = express();
const PORT = process.env.PORT || 3000;

const EMAIL_TIENDA = 'trakeballer@gmail.com';
// Dirección pública de la web (en Suga). Se puede cambiar con la variable SITE_URL.
const URL_WEB_POR_DEFECTO = 'https://kzgklji1u038-production-0phliq16.europe-west1.suga.run';
// IBAN para pagos por transferencia (se puede cambiar con la variable IBAN_TIENDA en Suga)
const IBAN_TIENDA = process.env.IBAN_TIENDA || 'ES72 2100 4996 9122 0039 6729';

app.set('trust proxy', 1);
app.use(cors());
// Webhook de Stripe: necesita el cuerpo SIN procesar para comprobar la firma,
// por eso se registra ANTES de express.json().
app.post('/api/stripe/webhook', express.raw({ type: '*/*', limit: '1mb' }), (req, res) => manejarWebhookStripe(req, res));
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// ARCHIVOS
// ============================================================

// Carpeta donde se guardan los PEDIDOS (trake_admin) y los CÓDIGOS DE DESCUENTO
// (admin-descuentos). Para que no se pierdan al redesplegar hace falta un disco
// persistente: pon la variable DATA_DIR con la ruta de un almacenamiento persistente
// (o usa Upstash, más abajo). Si existe /var/data y se puede escribir, también se usa.
function elegirCarpetaDatos() {
  if (process.env.DATA_DIR) return { dir: process.env.DATA_DIR, persistente: true };
  try {
    if (fs.existsSync('/var/data') && fs.statSync('/var/data').isDirectory()) {
      fs.accessSync('/var/data', fs.constants.W_OK);
      return { dir: '/var/data', persistente: true };
    }
  } catch (_) { /* seguimos con la carpeta del código */ }
  return { dir: __dirname, persistente: false };
}

const { dir: DATA_DIR, persistente: ALMACENAMIENTO_PERSISTENTE } = elegirCarpetaDatos();

try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
} catch (err) {
  console.error(`[FS] No se pudo crear la carpeta de datos ${DATA_DIR}:`, err.message);
}

const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const DESCUENTOS_FILE = path.join(DATA_DIR, 'descuentos.json');
const SUGERENCIAS_FILE = path.join(__dirname, 'sugerencias.json');
const RESENAS_FILE = path.join(__dirname, 'resenas.json');
const SOPORTE_FILE = path.join(DATA_DIR, 'soporte.json');

function inicializarArchivo(ruta) {
  try {
    if (!fs.existsSync(ruta)) {
      fs.writeFileSync(ruta, '[]', 'utf8');
    }
  } catch (err) {
    console.error(`[FS] No se pudo inicializar ${ruta}:`, err.message);
  }
}

// Si antes los archivos estaban en la carpeta del código, se copian a la carpeta de datos.
function migrarArchivoAntiguo(nombre) {
  if (DATA_DIR === __dirname) return;
  try {
    const viejo = path.join(__dirname, nombre);
    const nuevo = path.join(DATA_DIR, nombre);
    if (fs.existsSync(viejo) && !fs.existsSync(nuevo)) {
      fs.copyFileSync(viejo, nuevo);
      console.log(`[FS] Migrado ${nombre} a ${DATA_DIR}`);
    }
  } catch (err) {
    console.error(`[FS] No se pudo migrar ${nombre}:`, err.message);
  }
}

migrarArchivoAntiguo('orders.json');
migrarArchivoAntiguo('descuentos.json');
migrarArchivoAntiguo('soporte.json');

inicializarArchivo(ORDERS_FILE);
inicializarArchivo(SUGERENCIAS_FILE);
inicializarArchivo(RESENAS_FILE);
inicializarArchivo(DESCUENTOS_FILE);
inicializarArchivo(SOPORTE_FILE);

console.log(`[datos] Carpeta de datos: ${DATA_DIR} (${ALMACENAMIENTO_PERSISTENTE ? 'persistente' : 'NO persistente: se borra al redesplegar'})`);
// (los pedidos van a Upstash si están las variables UPSTASH_REDIS_REST_URL y UPSTASH_REDIS_REST_TOKEN)

// ============================================================
// FUNCIONES ARCHIVOS
// ============================================================

function leerJSON(archivo) {
  try {
    if (!fs.existsSync(archivo)) return [];
    return JSON.parse(fs.readFileSync(archivo, 'utf8'));
  } catch (error) {
    console.error(`Error leyendo ${archivo}:`, error);
    return [];
  }
}

function guardarJSON(archivo, datos) {
  try {
    fs.writeFileSync(archivo, JSON.stringify(datos, null, 2), 'utf8');
  } catch (error) {
    console.error(`Error escribiendo en ${archivo}:`, error);
  }
}

// Lectura estricta: nunca devuelve [] por un error de lectura (así no se pisan
// pedidos/códigos buenos con una lista vacía). Si el archivo está corrupto usa la copia .bak.
function leerJSONSeguro(archivo) {
  if (!fs.existsSync(archivo)) return [];

  const leer = ruta => {
    const texto = fs.readFileSync(ruta, 'utf8');
    if (!texto.trim()) return [];
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos)) throw new Error('El archivo no contiene una lista');
    return datos;
  };

  try {
    return leer(archivo);
  } catch (error) {
    console.error(`[FS] ${archivo} ilegible:`, error.message);
    const copia = archivo + '.bak';
    if (!fs.existsSync(copia)) throw error;
    const datos = leer(copia);
    try { fs.copyFileSync(archivo, `${archivo}.corrupto-${Date.now()}`); } catch (_) {}
    console.warn(`[FS] Recuperado desde ${copia}`);
    return datos;
  }
}

// Escritura atómica (archivo temporal + rename) con copia .bak; lanza error si falla.
function guardarJSONSeguro(archivo, datos) {
  const tmp = archivo + '.tmp';

  try {
    if (fs.existsSync(archivo)) {
      JSON.parse(fs.readFileSync(archivo, 'utf8') || '[]'); // solo copiamos si el actual es válido
      fs.copyFileSync(archivo, archivo + '.bak');
    }
  } catch (_) { /* si el actual está corrupto no pisamos la copia buena */ }

  fs.writeFileSync(tmp, JSON.stringify(datos, null, 2), 'utf8');
  fs.renameSync(tmp, archivo);
}

// ============================================================
// PEDIDOS EN UPSTASH REDIS (base de datos externa: no se borran al redesplegar)
// Variables necesarias (variables de entorno de Suga):
//   UPSTASH_REDIS_REST_URL   = https://xxxx.upstash.io
//   UPSTASH_REDIS_REST_TOKEN = el token REST de la base de datos
// Si no están puestas, se sigue usando orders.json como antes.
// ============================================================

const UPSTASH_URL = String(process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
const UPSTASH_TOKEN = String(process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
const USA_REDIS = !!(UPSTASH_URL && UPSTASH_TOKEN);
const REDIS_PEDIDOS = 'trakeballer:pedidos'; // hash: campo = id del pedido, valor = pedido en JSON
const REDIS_SUGERENCIAS = 'trakeballer:sugerencias'; // campo = id
const REDIS_RESENAS = 'trakeballer:resenas'; // campo = id
const REDIS_DESCUENTOS = 'trakeballer:descuentos'; // campo = código
const REDIS_SOPORTE = 'trakeballer:soporte'; // campo = id de la conversación

// Ejecuta UN comando de Redis por la API REST de Upstash. Lanza error si falla.
async function redis(comando) {
  const resp = await fetch(UPSTASH_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${UPSTASH_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(comando),
    signal: AbortSignal.timeout(10000)
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || data.error) {
    throw new Error(`Upstash: ${data.error || resp.status}`);
  }
  return data.result;
}

function parsearPedidosRedis(plano) {
  // HGETALL devuelve [campo1, valor1, campo2, valor2, ...]
  const pedidos = [];
  for (let i = 1; i < (plano || []).length; i += 2) {
    try { pedidos.push(JSON.parse(plano[i])); } catch (e) { console.error('[redis] Pedido ilegible:', plano[i - 1]); }
  }
  return pedidos;
}

async function leerPedidos() {
  if (!USA_REDIS) return leerJSONSeguro(ORDERS_FILE);
  return parsearPedidosRedis(await redis(['HGETALL', REDIS_PEDIDOS]));
}

// Guarda el pedido y comprueba que quedó escrito. Lanza error si no se pudo guardar.
async function guardarPedido(pedido) {
  if (!USA_REDIS) {
    const pedidos = leerJSONSeguro(ORDERS_FILE);

    let id = Date.now();
    while (pedidos.some(p => p.id === id)) id += 1;
    pedido.id = id;

    pedidos.push(pedido);
    guardarJSONSeguro(ORDERS_FILE, pedidos);

    if (!leerJSONSeguro(ORDERS_FILE).some(p => p.id === id)) {
      throw new Error('El pedido no quedó guardado en disco');
    }
    return;
  }

  // HSETNX solo escribe si ese id no existe: dos pedidos a la vez nunca se pisan.
  let id = Date.now();
  for (let intento = 0; intento < 20; intento++, id += 1) {
    pedido.id = id;
    const creado = await redis(['HSETNX', REDIS_PEDIDOS, String(id), JSON.stringify(pedido)]);
    if (creado === 1) {
      if (!(await redis(['HEXISTS', REDIS_PEDIDOS, String(id)]))) {
        throw new Error('El pedido no quedó guardado en Upstash');
      }
      return;
    }
  }
  throw new Error('No se pudo generar un id libre para el pedido');
}

// Cambia un pedido ya guardado: mutar(pedido) modifica el objeto. Devuelve el pedido o null si no existe.
async function actualizarPedido(id, mutar) {
  if (!USA_REDIS) {
    const pedidos = leerJSONSeguro(ORDERS_FILE);
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) return null;
    mutar(pedido);
    guardarJSONSeguro(ORDERS_FILE, pedidos);
    return pedido;
  }

  const texto = await redis(['HGET', REDIS_PEDIDOS, String(id)]);
  if (!texto) return null;
  const pedido = JSON.parse(texto);
  mutar(pedido);
  await redis(['HSET', REDIS_PEDIDOS, String(id), JSON.stringify(pedido)]);
  return pedido;
}

// Marca un pedido como listo / no listo. Devuelve el pedido o null si no existe.
function marcarPedidoListo(id, listo) {
  return actualizarPedido(id, p => { p.listo = listo; });
}

// Al arrancar: si una colección está vacía en Redis y existe su archivo .json antiguo,
// se copian sus datos (una sola vez).
async function migrarARedis() {
  if (!USA_REDIS) return;
  const colecciones = [
    { clave: REDIS_PEDIDOS, archivo: ORDERS_FILE, campo: x => x.id, nombre: 'pedidos' },
    { clave: REDIS_SUGERENCIAS, archivo: SUGERENCIAS_FILE, campo: x => x.id, nombre: 'sugerencias' },
    { clave: REDIS_RESENAS, archivo: RESENAS_FILE, campo: x => x.id, nombre: 'reseñas' },
    { clave: REDIS_DESCUENTOS, archivo: DESCUENTOS_FILE, campo: x => x.codigo, nombre: 'códigos de descuento' },
    { clave: REDIS_SOPORTE, archivo: SOPORTE_FILE, campo: x => x.id, nombre: 'conversaciones de soporte' }
  ];

  for (const c of colecciones) {
    try {
      if ((await redis(['HLEN', c.clave])) > 0) continue;
      const viejos = fs.existsSync(c.archivo) ? leerJSONSeguro(c.archivo) : [];
      if (viejos.length === 0) continue;
      const args = ['HSET', c.clave];
      viejos.forEach(x => args.push(String(c.campo(x)), JSON.stringify(x)));
      await redis(args);
      console.log(`[redis] Migrados ${viejos.length} ${c.nombre} del archivo a Upstash`);
    } catch (error) {
      console.error(`[redis] No se pudieron migrar ${c.nombre}:`, error.message);
    }
  }
}

// Si Upstash falla, NO se corta el envío: el aviso por email sigue saliendo.
async function guardarSugerencia(sugerencia) {
  if (USA_REDIS) {
    try {
      await redis(['HSET', REDIS_SUGERENCIAS, String(sugerencia.id), JSON.stringify(sugerencia)]);
    } catch (error) {
      console.error('[sugerencia] No se pudo guardar en Upstash:', error.message);
    }
    return;
  }
  const sugerencias = leerJSON(SUGERENCIAS_FILE);
  sugerencias.push(sugerencia);
  guardarJSON(SUGERENCIAS_FILE, sugerencias);
}

async function guardarResena(resena) {
  if (USA_REDIS) {
    try {
      await redis(['HSET', REDIS_RESENAS, String(resena.id), JSON.stringify(resena)]);
    } catch (error) {
      console.error('[resena] No se pudo guardar en Upstash:', error.message);
    }
    return;
  }
  const resenas = leerJSON(RESENAS_FILE);
  resenas.push(resena);
  guardarJSON(RESENAS_FILE, resenas);
}

async function leerResenas() {
  if (!USA_REDIS) return leerJSON(RESENAS_FILE);
  return parsearPedidosRedis(await redis(['HGETALL', REDIS_RESENAS]));
}

// ============================================================
// OBTENER PRODUCTOS DEL PEDIDO
// ============================================================

function obtenerItems(pedido) {
  if (Array.isArray(pedido.items)) return pedido.items;
  if (Array.isArray(pedido.productos)) return pedido.productos;
  if (Array.isArray(pedido.carrito)) return pedido.carrito;
  return [];
}

// ============================================================
// NORMALIZAR PRODUCTO
// ============================================================

function normalizarProducto(item) {
  const nombre =
    item.equipo || item.nombre || item.name || item.producto || item.titulo || 'Camiseta';

  const tipo = item.tipo || item.category || '';
  const talla = item.talla || item.size || '';
  const dorsal = item.dorsal || item.numero || item.number || '';

  const nombreCamiseta =
    item.nombreCamiseta ||
    item.nombreJugador ||
    item.nombrePersonalizado ||
    item.nombre_personalizado ||
    '';

  const cantidad = Number(item.cantidad ?? item.quantity ?? 1) || 1;
  const precioUnidad =
    Number(item.precioUnidad ?? item.precio ?? item.price ?? 0) || 0;

  let parches = [];
  if (Array.isArray(item.parches)) {
    parches = item.parches;
  } else if (item.parches) {
    parches = [String(item.parches)];
  }

  return { nombre, tipo, talla, dorsal, nombreCamiseta, cantidad, precioUnidad, parches };
}

// ============================================================
// FORMATEAR PRODUCTOS
// ============================================================

function formatearProductosTexto(pedido) {
  const items = obtenerItems(pedido);

  if (items.length === 0) {
    return 'No se recibieron artículos en el pedido.';
  }

  return items
    .map((item, index) => {
      const p = normalizarProducto(item);
      const tipoTexto = p.tipo.toLowerCase().includes('retro') ? 'Retro' : 'Actual';

      let linea = `${index + 1}. ${p.nombre} (${tipoTexto})`;

      if (p.talla) linea += ` - Talla: ${p.talla}`;
      if (p.dorsal) linea += ` - Dorsal: ${p.dorsal}`;
      if (p.nombreCamiseta) linea += ` - Nombre: ${p.nombreCamiseta}`;
      if (p.parches.length > 0) linea += ` - Parches: ${p.parches.join(', ')}`;

      linea +=
        ` - Cantidad: ${p.cantidad}` +
        ` - ${p.precioUnidad.toFixed(2)}€/u` +
        ` - Total: ${(p.precioUnidad * p.cantidad).toFixed(2)}€`;

      return linea;
    })
    .join('\n');
}

// ============================================================
// DESGLOSE DE DESCUENTOS
// ============================================================

const PRECIO_ACTUAL_BASE = 22.99;
const PRECIO_RETRO_BASE = 27.99;

// Precio de los artículos SIN ningún descuento (usa el precio de cada línea; si una línea
// no lo trae, como en el amigo invisible, usa el precio base según sea actual o retro).
function calcularSubtotalSinDescuentos(pedido) {
  return redondear2(
    obtenerItems(pedido).reduce((suma, item) => {
      const p = normalizarProducto(item);
      const base = String(p.tipo).toLowerCase().includes('retro') ? PRECIO_RETRO_BASE : PRECIO_ACTUAL_BASE;
      const unidad = p.precioUnidad > 0 ? p.precioUnidad : base;
      return suma + unidad * p.cantidad;
    }, 0)
  );
}

// Guarda en el pedido cuánto se ha descontado y por qué: la oferta por cantidad
// (6, 10 o 15 camisetas) y/o el código de descuento.
function aplicarDesglose(pedido) {
  const sinDescuentos = calcularSubtotalSinDescuentos(pedido);
  pedido.subtotalSinDescuentos = sinDescuentos;

  const subtotal = typeof pedido.subtotal === 'number' ? pedido.subtotal : null;
  pedido.descuentoCantidad = subtotal === null ? 0 : Math.max(0, redondear2(sinDescuentos - subtotal));
}

// Resumen que se devuelve a la web para enseñárselo al cliente.
function resumenPedido(pedido) {
  return {
    subtotalSinDescuentos: typeof pedido.subtotalSinDescuentos === 'number' ? pedido.subtotalSinDescuentos : null,
    descuentoCantidad: Number(pedido.descuentoCantidad) || 0,
    descuentoCodigo: pedido.descuentoCodigo || null,
    descuentoCompeticion: pedido.descuentoCompeticion ? Number(pedido.descuentoCompeticion.importe) || 0 : 0,
    envio: typeof pedido.envio === 'number' ? pedido.envio : null,
    recargo: Number(pedido.recargo) || 0,
    total: Number(pedido.total) || 0
  };
}

// ============================================================
// LINEAS DE SUBTOTAL / ENVIO (texto)
// ============================================================

function lineasTotalesTexto(pedido) {
  const total = Number(pedido.total || 0).toFixed(2);
  const subtotal =
    typeof pedido.subtotal === 'number' ? pedido.subtotal.toFixed(2) : null;
  const envio = typeof pedido.envio === 'number' ? pedido.envio : null;
  const dCantidad = Number(pedido.descuentoCantidad) || 0;
  const dCompe = pedido.descuentoCompeticion ? Number(pedido.descuentoCompeticion.importe) || 0 : 0;
  const hayDescuentos = dCantidad > 0.004 || !!pedido.descuentoCodigo || dCompe > 0;

  let texto = '';

  if (hayDescuentos && typeof pedido.subtotalSinDescuentos === 'number') {
    texto += `Artículos (precio sin descuentos): ${pedido.subtotalSinDescuentos.toFixed(2)}€\n`;
  } else if (subtotal !== null) {
    texto += `Subtotal: ${subtotal}€\n`;
  }

  if (dCantidad > 0.004) {
    texto += `Descuento por oferta de cantidad: -${dCantidad.toFixed(2)}€\n`;
  }

  if (dCompe > 0) {
    texto += `Descuento equipos en competición (-${Number(pedido.descuentoCompeticion.porcentaje) || 0}%): -${dCompe.toFixed(2)}€\n`;
  }

  if (pedido.descuentoCodigo) {
    texto += `Descuento por código ${descripcionDescuento(pedido.descuentoCodigo)}: -${Number(pedido.descuentoCodigo.importe).toFixed(2)}€\n`;
  }

  if (envio !== null) {
    texto += `Envío: ${envio > 0 ? envio.toFixed(2) + '€' : 'Gratis'}\n`;
  }

  if (Number(pedido.recargo) > 0) {
    texto += `Recargo por pedido pequeño: ${Number(pedido.recargo).toFixed(2)}€\n`;
  }

  return texto + `TOTAL: ${total}€`;
}

// ============================================================
// CÓDIGOS DE DESCUENTO
// ============================================================

function normalizarCodigo(codigo) {
  return String(codigo || '').trim().toUpperCase().replace(/\s+/g, '');
}

function redondear2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

// Para consultar (validar código) es tolerante; para modificar (estricto=true) lanza
// error si no se puede leer, para no borrar los códigos existentes.
async function leerDescuentos(estricto = false) {
  try {
    if (USA_REDIS) {
      return parsearPedidosRedis(await redis(['HGETALL', REDIS_DESCUENTOS]))
        .sort((x, y) => (x.creadoTs || 0) - (y.creadoTs || 0));
    }
    return leerJSONSeguro(DESCUENTOS_FILE);
  } catch (error) {
    if (estricto) throw error;
    console.error('[descuentos] No se pudo leer:', error.message);
    return [];
  }
}

async function buscarDescuentoActivo(codigo) {
  const cod = normalizarCodigo(codigo);
  if (!cod) return null;
  return (await leerDescuentos()).find(d => d.codigo === cod && d.activo !== false) || null;
}

// Devuelve false si el código ya existía.
async function crearDescuento(nuevo) {
  if (USA_REDIS) {
    return (await redis(['HSETNX', REDIS_DESCUENTOS, nuevo.codigo, JSON.stringify(nuevo)])) === 1;
  }
  const lista = leerJSONSeguro(DESCUENTOS_FILE);
  if (lista.some(d => d.codigo === nuevo.codigo)) return false;
  lista.push(nuevo);
  guardarJSONSeguro(DESCUENTOS_FILE, lista);
  return true;
}

// Cambia campos de un código. Devuelve el código actualizado o null si no existe.
async function actualizarDescuento(codigo, cambios) {
  if (USA_REDIS) {
    const texto = await redis(['HGET', REDIS_DESCUENTOS, codigo]);
    if (!texto) return null;
    const d = Object.assign(JSON.parse(texto), cambios);
    await redis(['HSET', REDIS_DESCUENTOS, codigo, JSON.stringify(d)]);
    return d;
  }
  const lista = leerJSONSeguro(DESCUENTOS_FILE);
  const d = lista.find(x => x.codigo === codigo);
  if (!d) return null;
  Object.assign(d, cambios);
  guardarJSONSeguro(DESCUENTOS_FILE, lista);
  return d;
}

async function borrarDescuento(codigo) {
  if (USA_REDIS) return (await redis(['HDEL', REDIS_DESCUENTOS, codigo])) === 1;
  const lista = leerJSONSeguro(DESCUENTOS_FILE);
  const resto = lista.filter(d => d.codigo !== codigo);
  if (resto.length === lista.length) return false;
  guardarJSONSeguro(DESCUENTOS_FILE, resto);
  return true;
}

async function sumarUsoDescuento(codigo) {
  if (USA_REDIS) {
    const texto = await redis(['HGET', REDIS_DESCUENTOS, codigo]);
    if (!texto) return;
    const d = JSON.parse(texto);
    d.usos = (d.usos || 0) + 1;
    await redis(['HSET', REDIS_DESCUENTOS, codigo, JSON.stringify(d)]);
    return;
  }
  const lista = leerJSONSeguro(DESCUENTOS_FILE);
  const d = lista.find(x => x.codigo === codigo);
  if (d) {
    d.usos = (d.usos || 0) + 1;
    guardarJSONSeguro(DESCUENTOS_FILE, lista);
  }
}

// Sin pedido mínimo: basta con 1 camiseta (los pedidos pequeños llevan recargo, ver calcularRecargo).
const MIN_CAMISETAS_PEDIDO = 1;

function contarUnidades(pedido) {
  return obtenerItems(pedido).reduce((suma, item) => suma + normalizarProducto(item).cantidad, 0);
}

// Mínimo de camisetas que exige un código (0 = sin mínimo).
function minimoCamisetasCodigo(descuento) {
  return Math.max(0, parseInt(descuento && descuento.minCamisetas, 10) || 0);
}

function textoMinimoCodigo(descuento, unidades) {
  const min = minimoCamisetasCodigo(descuento);
  return `El código ${descuento.codigo} solo se puede usar en pedidos de ${min} camisetas o más. Ahora tienes ${unidades} en el pedido.`;
}

// Importe (en €) que descuenta un código sobre un subtotal. Nunca supera el subtotal.
function calcularImporteDescuento(descuento, subtotal) {
  const base = Math.max(0, Number(subtotal) || 0);
  const bruto = descuento.tipo === 'porcentaje'
    ? base * Number(descuento.valor) / 100
    : Number(descuento.valor);
  return redondear2(Math.min(Math.max(0, bruto), base));
}

function textoValorDescuento(tipo, valor) {
  return tipo === 'porcentaje' ? `-${Number(valor)}%` : `-${Number(valor).toFixed(2)}€`;
}

function descripcionDescuento(dc) {
  return `${dc.codigo} ${textoValorDescuento(dc.tipo, dc.valor)}`;
}

// --- Limitador simple por IP (frena adivinar códigos / contraseñas) ---
const intentos = new Map();

function superaLimite(clave, max, ventanaMs) {
  const ahora = Date.now();
  const reg = intentos.get(clave);
  if (!reg || reg.reinicio < ahora) {
    intentos.set(clave, { n: 1, reinicio: ahora + ventanaMs });
    return false;
  }
  reg.n += 1;
  return reg.n > max;
}

setInterval(() => {
  const ahora = Date.now();
  for (const [k, v] of intentos) if (v.reinicio < ahora) intentos.delete(k);
}, 10 * 60 * 1000).unref();

// --- Acceso de administrador (usuario + contraseña) ---
// Por defecto: usuario "trakeballer". La contraseña NO está en claro en el código,
// solo su hash. Puedes cambiarla poniendo ADMIN_USER y ADMIN_PASS en Suga.
const sha256 = txt => crypto.createHash('sha256').update(String(txt)).digest();
const ADMIN_USER = process.env.ADMIN_USER || 'trakeballer';
const ADMIN_PASS_HASH = process.env.ADMIN_PASS
  ? sha256(process.env.ADMIN_PASS)
  : Buffer.from('99a849ebcf21976ff3d62d1af64f08666b92005a3e0ff7d7f0e6924dbb10f415', 'hex');

function iguales(a, b) {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

const SESIONES_ADMIN = new Map(); // token -> caducidad
const DURACION_SESION_MS = 8 * 60 * 60 * 1000;

function comprobarSesionAdmin(req, res) {
  // Desde el panel /admin se entra con la contraseña de administrador (ADMIN_PASSWORD)
  if (req.headers['x-admin-key'] && credencialesPanelOk(req)) {
    return true;
  }

  const cabecera = req.get('authorization') || '';
  const token = cabecera.startsWith('Bearer ') ? cabecera.slice(7) : '';
  const caduca = SESIONES_ADMIN.get(token);

  if (!token || !caduca || caduca < Date.now()) {
    SESIONES_ADMIN.delete(token);
    res.status(401).json({ ok: false, error: 'Sesión no válida. Vuelve a entrar.' });
    return false;
  }
  return true;
}

app.post('/api/admin/login', (req, res) => {
  if (superaLimite('login:' + req.ip, 10, 15 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'Demasiados intentos. Espera unos minutos.' });
  }

  const { usuario, clave } = req.body || {};
  const userOk = iguales(usuario ?? '', ADMIN_USER);
  const passOk = crypto.timingSafeEqual(sha256(clave ?? ''), ADMIN_PASS_HASH);

  if (!userOk || !passOk) {
    return res.status(401).json({ ok: false, error: 'Usuario o contraseña incorrectos.' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  SESIONES_ADMIN.set(token, Date.now() + DURACION_SESION_MS);
  res.json({ ok: true, token });
});

app.get('/api/admin/descuentos', async (req, res) => {
  if (!comprobarSesionAdmin(req, res)) return;
  res.json({ ok: true, descuentos: await leerDescuentos(), almacenamientoPersistente: USA_REDIS || ALMACENAMIENTO_PERSISTENTE });
});

app.post('/api/admin/descuentos', async (req, res) => {
  try {
    if (!comprobarSesionAdmin(req, res)) return;

    const codigo = normalizarCodigo(req.body?.codigo);
    const tipo = req.body?.tipo;
    const valor = Number(req.body?.valor);

    if (!/^[A-Z0-9_-]{3,30}$/.test(codigo)) {
      return res.status(400).json({ ok: false, error: 'El código debe tener 3-30 caracteres (letras, números, - o _).' });
    }
    if (tipo !== 'porcentaje' && tipo !== 'euros') {
      return res.status(400).json({ ok: false, error: 'Elige si el descuento es en % o en €.' });
    }
    if (!Number.isFinite(valor) || valor <= 0) {
      return res.status(400).json({ ok: false, error: 'El valor del descuento debe ser mayor que 0.' });
    }
    if (tipo === 'porcentaje' && valor > 100) {
      return res.status(400).json({ ok: false, error: 'El porcentaje no puede superar el 100%.' });
    }
    if (tipo === 'euros' && valor > 10000) {
      return res.status(400).json({ ok: false, error: 'El descuento en euros es demasiado alto.' });
    }

    const minCamisetas = req.body?.minCamisetas === undefined || req.body?.minCamisetas === ''
      ? 0
      : Number(req.body.minCamisetas);
    if (!Number.isInteger(minCamisetas) || minCamisetas < 0 || minCamisetas > 1000) {
      return res.status(400).json({ ok: false, error: 'El mínimo de camisetas debe ser un número entero (0 = sin mínimo).' });
    }

    const nuevo = {
      codigo,
      tipo,
      valor: redondear2(valor),
      minCamisetas,
      activo: true,
      usos: 0,
      creado: new Date().toLocaleString('es-ES'),
      creadoTs: Date.now()
    };

    if (!(await crearDescuento(nuevo))) {
      return res.status(409).json({ ok: false, error: 'Ese código ya existe. Elimínalo antes si quieres cambiarlo.' });
    }
    res.json({ ok: true, descuento: nuevo });
  } catch (error) {
    console.error('[descuentos] Error creando:', error);
    res.status(500).json({ ok: false, error: 'Error interno al crear el código.' });
  }
});

app.patch('/api/admin/descuentos/:codigo', async (req, res) => {
  try {
    if (!comprobarSesionAdmin(req, res)) return;

    const d = await actualizarDescuento(normalizarCodigo(req.params.codigo), { activo: !!req.body?.activo });
    if (!d) return res.status(404).json({ ok: false, error: 'Código no encontrado.' });

    res.json({ ok: true, descuento: d });
  } catch (error) {
    console.error('[descuentos] Error actualizando:', error);
    res.status(500).json({ ok: false, error: 'Error interno al actualizar el código.' });
  }
});

app.delete('/api/admin/descuentos/:codigo', async (req, res) => {
  try {
    if (!comprobarSesionAdmin(req, res)) return;

    if (!(await borrarDescuento(normalizarCodigo(req.params.codigo)))) {
      return res.status(404).json({ ok: false, error: 'Código no encontrado.' });
    }
    res.json({ ok: true });
  } catch (error) {
    console.error('[descuentos] Error eliminando:', error);
    res.status(500).json({ ok: false, error: 'Error interno al eliminar el código.' });
  }
});

// Público: la web comprueba un código antes de enviar el pedido.
app.post('/api/descuento/validar', async (req, res) => {
  if (superaLimite('validar:' + req.ip, 40, 10 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'Demasiados intentos. Espera unos minutos.' });
  }

  try {
    const d = await buscarDescuentoActivo(req.body?.codigo);
    if (!d) {
      return res.status(404).json({ ok: false, error: 'Ese código de descuento no es válido.' });
    }

    const min = minimoCamisetasCodigo(d);
    const unidades = Math.max(0, parseInt(req.body?.unidades, 10) || 0);
    if (min > 0 && unidades < min) {
      return res.status(400).json({ ok: false, minCamisetas: min, error: textoMinimoCodigo(d, unidades) });
    }

    res.json({
      ok: true,
      codigo: d.codigo,
      tipo: d.tipo,
      valor: d.valor,
      minCamisetas: min,
      importe: calcularImporteDescuento(d, req.body?.subtotal)
    });
  } catch (error) {
    console.error('[descuentos] Error validando:', error);
    res.status(500).json({ ok: false, error: 'No se pudo comprobar el código. Inténtalo de nuevo.' });
  }
});

// ============================================================
// CORREO PARA TRAKEKITS
// ============================================================

function textoEstadoPago(pedido) {
  if (pedido.pagado) return `✅ PAGADO con tarjeta (Stripe) - ${Number(pedido.importePagado || pedido.total || 0).toFixed(2)}€`;
  if (pedido.metodoPago === 'tarjeta') return '⏳ Tarjeta - pendiente de pago';
  return 'PayPal o transferencia (pendiente de recibir el comprobante)';
}

function formatearPedidoTexto(pedido) {
  const cabecera =
    pedido.tipo === 'amigo-invisible'
      ? `NUEVO PEDIDO DE AMIGO INVISIBLE #${pedido.id}`
      : `NUEVO PEDIDO #${pedido.id}`;

  const avisoPanel = pedido.noGuardadoEnPanel
    ? `⚠️ ATENCIÓN: este pedido NO se pudo guardar en el panel trake_admin. Apúntalo desde este correo.\n\n`
    : '';

  return `${avisoPanel}${cabecera}

Fecha: ${pedido.fecha}
Pago: ${textoEstadoPago(pedido)}

CLIENTE
------------------------------------------
Nombre: ${pedido.cliente?.nombre || ''}
Dirección: ${pedido.cliente?.direccion || ''}
Teléfono: ${pedido.cliente?.telefono || ''}
Email: ${pedido.cliente?.email || ''}
${pedido.notas ? `\nNotas: ${pedido.notas}\n` : ''}
PEDIDO
------------------------------------------
${formatearProductosTexto(pedido)}

${lineasTotalesTexto(pedido)}`;
}

// ============================================================
// CORREO PARA EL CLIENTE
// ============================================================

function formatearJustificanteCliente(pedido) {
  const total = Number(pedido.total || 0).toFixed(2);
  const nombreCliente = pedido.cliente?.nombre || 'cliente';

  const seccionPago = pedido.pagado
    ? `------------------------------------------
PAGO RECIBIDO ✅
------------------------------------------
Hemos recibido tu pago de ${Number(pedido.importePagado || pedido.total || 0).toFixed(2)}€ con tarjeta.
No tienes que hacer nada más: te avisaremos con el código de seguimiento
cuando enviemos tu pedido.
------------------------------------------
`
    : `------------------------------------------
CÓMO PAGAR (PAYPAL O TRANSFERENCIA)
------------------------------------------
OPCIÓN 1: PAYPAL
1. Envía ${total}€ por PayPal a:

   ${EMAIL_TIENDA}

2. Envíalo como AMIGOS Y FAMILIARES.

3. NO pongas ningún concepto ni mensaje en el pago.

OPCIÓN 2: TRANSFERENCIA BANCARIA
1. Haz una transferencia de ${total}€ al IBAN:

   ${IBAN_TIENDA}

2. En el concepto pon el número de tu pedido: #${pedido.id}

Después, sea cual sea el método, manda el comprobante de pago junto con la
captura o el número de pedido (#${pedido.id}) a este mismo correo: ${EMAIL_TIENDA}

El pedido no se tramita hasta que recibamos el pago y el comprobante.
------------------------------------------
`;

  return `¡Hola ${nombreCliente}!

Hemos recibido tu pedido #${pedido.id} en TrakeKits. Este es tu justificante:

Fecha: ${pedido.fecha}

TU PEDIDO
------------------------------------------
${formatearProductosTexto(pedido)}

${lineasTotalesTexto(pedido)}

${seccionPago}
Nos pondremos en contacto contigo para confirmar el pedido. ¡Gracias por tu compra!

Para cualquier duda sobre tu pedido, escríbenos a ${EMAIL_TIENDA}

- TrakeKits`;
}

// ============================================================
// ESCAPAR HTML
// ============================================================

function escapeHTML(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================
// HTML DE LOS PRODUCTOS
// ============================================================

function crearHTMLProductos(pedido) {
  const items = obtenerItems(pedido);

  if (items.length === 0) {
    return `<p>No se recibieron artículos en el pedido.</p>`;
  }

  return items
    .map((item, index) => {
      const p = normalizarProducto(item);
      const tipoTexto = p.tipo.toLowerCase().includes('retro') ? 'Retro' : 'Actual';

      return `
        <div style="border:1px solid #dddddd;border-radius:10px;padding:15px;margin-bottom:12px;font-family:Arial,sans-serif;">
          <strong style="font-size:16px;">
            ${index + 1}. ${escapeHTML(p.nombre)}
          </strong>

          <div style="margin-top:8px;">Tipo: ${escapeHTML(tipoTexto)}</div>

          ${p.talla ? `<div>Talla: ${escapeHTML(p.talla)}</div>` : ''}
          ${p.dorsal ? `<div>Dorsal: ${escapeHTML(p.dorsal)}</div>` : ''}
          ${p.nombreCamiseta ? `<div>Nombre: ${escapeHTML(p.nombreCamiseta)}</div>` : ''}
          ${p.parches.length ? `<div>Parches: ${escapeHTML(p.parches.join(', '))}</div>` : ''}

          <div style="margin-top:8px;">Cantidad: ${p.cantidad}</div>
          <div>Precio unidad: ${p.precioUnidad.toFixed(2)}€</div>
          <strong>Total: ${(p.precioUnidad * p.cantidad).toFixed(2)}€</strong>
        </div>
      `;
    })
    .join('');
}

// ============================================================
// HTML COMPLETO DEL EMAIL
// ============================================================

function bloqueTotalesHTML(pedido) {
  const dCantidad = Number(pedido.descuentoCantidad) || 0;
  const dCompe = pedido.descuentoCompeticion ? Number(pedido.descuentoCompeticion.importe) || 0 : 0;
  const hayDescuentos = dCantidad > 0.004 || !!pedido.descuentoCodigo || dCompe > 0;
  const verde = 'color:#1a7f37;';
  let html = '';

  if (hayDescuentos && typeof pedido.subtotalSinDescuentos === 'number') {
    html += `<p><strong>Artículos (precio sin descuentos):</strong> ${pedido.subtotalSinDescuentos.toFixed(2)}€</p>`;
  } else if (typeof pedido.subtotal === 'number') {
    html += `<p><strong>Subtotal:</strong> ${pedido.subtotal.toFixed(2)}€</p>`;
  }

  if (dCantidad > 0.004) {
    html += `<p style="${verde}"><strong>Descuento por oferta de cantidad:</strong> -${dCantidad.toFixed(2)}€</p>`;
  }

  if (dCompe > 0) {
    html += `<p style="${verde}"><strong>Descuento equipos en competición (-${Number(pedido.descuentoCompeticion.porcentaje) || 0}%):</strong> -${dCompe.toFixed(2)}€</p>`;
  }

  if (pedido.descuentoCodigo) {
    html += `<p style="${verde}"><strong>Descuento por código ${escapeHTML(descripcionDescuento(pedido.descuentoCodigo))}:</strong> -${Number(pedido.descuentoCodigo.importe).toFixed(2)}€</p>`;
  }

  if (typeof pedido.envio === 'number') {
    html += `<p><strong>Envío:</strong> ${pedido.envio > 0 ? pedido.envio.toFixed(2) + '€' : 'Gratis'}</p>`;
  }

  if (Number(pedido.recargo) > 0) {
    html += `<p><strong>Recargo por pedido pequeño:</strong> ${Number(pedido.recargo).toFixed(2)}€</p>`;
  }

  return html;
}

function crearHTMLPedido(pedido, esCliente = false) {
  const productosHTML = crearHTMLProductos(pedido);
  const total = Number(pedido.total || 0).toFixed(2);
  const nombre = pedido.cliente?.nombre || 'cliente';

  const bloqueCliente = `
    <div style="background:#f7f7f7;border-radius:10px;padding:15px;margin-bottom:10px;">
      <p style="margin:4px 0;"><strong>Cliente:</strong> ${escapeHTML(nombre)}</p>
      <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHTML(pedido.cliente?.email || '')}</p>
      <p style="margin:4px 0;"><strong>Teléfono:</strong> ${escapeHTML(pedido.cliente?.telefono || '')}</p>
      <p style="margin:4px 0;"><strong>Dirección:</strong> ${escapeHTML(pedido.cliente?.direccion || '')}</p>
      ${pedido.notas ? `<p style="margin:4px 0;"><strong>Notas:</strong> ${escapeHTML(pedido.notas)}</p>` : ''}
      <p style="margin:4px 0;"><strong>Pago:</strong> ${escapeHTML(textoEstadoPago(pedido))}</p>
    </div>
  `;

  const bloquePagado = `
    <div style="margin-top:25px;border:2px solid #1a7f37;border-radius:12px;padding:20px;background:#effaf2;">
      <h3 style="margin-top:0;color:#1a7f37;">✅ Pago recibido</h3>
      <p style="margin-bottom:0;">Hemos recibido tu pago de <strong>${Number(pedido.importePagado || pedido.total || 0).toFixed(2)}€</strong> con tarjeta. No tienes que hacer nada más: te avisaremos con el código de seguimiento cuando enviemos tu pedido.</p>
    </div>
    <p style="margin-top:25px;">¡Gracias por tu compra!</p>
    <p style="color:#666;font-size:14px;">Para cualquier duda sobre tu pedido, escríbenos a <strong>${EMAIL_TIENDA}</strong><br>- TrakeKits</p>
  `;

  const bloquePaypal = `
    <div style="margin-top:25px;border:2px solid #0070ba;border-radius:12px;padding:20px;background:#f0f7fd;">
      <h3 style="margin-top:0;color:#0070ba;">Cómo pagar (PayPal o transferencia)</h3>

      <p style="margin-bottom:4px;"><strong>Opción 1: PayPal</strong></p>
      <ol style="padding-left:20px;line-height:1.7;margin-top:4px;">
        <li>Envía <strong>${total}€</strong> por PayPal a:<br>
          <strong style="font-size:17px;">${EMAIL_TIENDA}</strong>
        </li>
        <li>Envíalo como <strong>AMIGOS Y FAMILIARES</strong>.</li>
        <li><strong>NO pongas ningún concepto ni mensaje</strong> en el pago.</li>
      </ol>

      <p style="margin-bottom:4px;"><strong>Opción 2: transferencia bancaria</strong></p>
      <ol style="padding-left:20px;line-height:1.7;margin-top:4px;">
        <li>Haz una transferencia de <strong>${total}€</strong> al IBAN:<br>
          <strong style="font-size:17px;letter-spacing:1px;">${escapeHTML(IBAN_TIENDA)}</strong>
        </li>
        <li>En el concepto pon el número de tu pedido: <strong>#${pedido.id}</strong></li>
      </ol>

      <p><strong>Después, con cualquiera de los dos métodos,</strong> manda el <strong>comprobante de pago</strong> y la captura o el número de pedido (<strong>#${pedido.id}</strong>) a este mismo correo: <strong>${EMAIL_TIENDA}</strong></p>
      <p style="margin-bottom:0;">
        <strong>El pedido no se tramita hasta que recibamos el pago y el comprobante.</strong>
      </p>
    </div>
    <p style="margin-top:25px;">Nos pondremos en contacto contigo para confirmar el pedido. ¡Gracias por tu compra!</p>
    <p style="color:#666;font-size:14px;">Para cualquier duda sobre tu pedido, escríbenos a <strong>${EMAIL_TIENDA}</strong><br>- TrakeKits</p>
  `;

  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:20px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#222;">
<div style="max-width:650px;margin:auto;background:#ffffff;padding:25px;border-radius:12px;">
  ${!esCliente && pedido.noGuardadoEnPanel ? `<p style="background:#fdecea;color:#b42318;padding:10px;border-radius:8px;"><strong>⚠️ Este pedido NO se pudo guardar en el panel trake_admin.</strong> Apúntalo desde este correo.</p>` : ''}
  <h2>${esCliente ? `¡Hola ${escapeHTML(nombre)}!` : `NUEVO PEDIDO #${pedido.id}`}</h2>
  ${
    esCliente
      ? `<p>Hemos recibido tu pedido <strong>#${pedido.id}</strong> en TrakeKits. Este es tu justificante.</p>
         <p style="color:#666;font-size:14px;">Fecha: ${escapeHTML(pedido.fecha || '')}</p>`
      : `<p style="color:#666;font-size:14px;">Fecha: ${escapeHTML(pedido.fecha || '')}</p>${bloqueCliente}`
  }
  <h3 style="margin-top:30px;">${esCliente ? 'TU PEDIDO' : 'PEDIDO'}</h3>
  ${productosHTML}
  ${bloqueTotalesHTML(pedido)}
  <h2>TOTAL: ${total}€</h2>
  ${esCliente ? (pedido.pagado ? bloquePagado : bloquePaypal) : ''}
</div>
</body>
</html>
`;
}

// ============================================================
// EMAIL (SMTP con Nodemailer)
// ============================================================

async function enviarEmail(destino, asunto, texto, nombreDestino = '', html = '') {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('[email] Falta configuración SMTP (SMTP_HOST, SMTP_USER, SMTP_PASS)');
    return { ok: false, motivo: 'SMTP no configurado' };
  }

  if (!process.env.EMAIL_FROM) {
    console.warn('[email] Falta EMAIL_FROM');
    return { ok: false, motivo: 'EMAIL_FROM no configurada' };
  }

  try {
    const info = await transporter.sendMail({
      from: `TrakeKits <${process.env.EMAIL_FROM}>`,
      to: destino,
      subject: asunto,
      text: texto,
      ...(html ? { html } : {})
    });

    console.log(`[email] Enviado a ${destino} - ID: ${info.messageId}`);
    return { ok: true, id: info.messageId };
  } catch (error) {
    console.error(`[email] Error enviando email a ${destino}:`, error.message);
    return { ok: false, motivo: error.message };
  }
}

// ============================================================
// TWILIO (Manejo de error por si no está instalado)
// ============================================================

async function avisarPorTwilio(texto, { from, to }) {
  if (
    !process.env.TWILIO_ACCOUNT_SID ||
    !process.env.TWILIO_AUTH_TOKEN ||
    !from ||
    !to
  ) {
    return { ok: false, motivo: 'no configurado' };
  }

  try {
    const twilio = require('twilio');
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    const resultado = await client.messages.create({ body: texto, from, to });
    return { ok: true, sid: resultado.sid };
  } catch (error) {
    console.warn('[Twilio] No se envió mensaje:', error.message);
    return { ok: false, motivo: error.message };
  }
}

// ============================================================
// PEDIDO
// ============================================================

// Avisos al dueño y al cliente (email, SMS, WhatsApp). Se lanza DESPUÉS de guardar el
// pedido y de responder a la web: si algo falla aquí, el cliente ya no ve ningún error.
async function notificarPedido(pedido) {
  const esAmigoInvisible = pedido.tipo === 'amigo-invisible';

  const resultados = {};

  const intentar = async (nombre, fn) => {
    try {
      const resultado = await fn();
      resultados[nombre] = resultado;
      if (resultado && resultado.ok === false) {
        console.warn(`[aviso:${nombre}] No enviado:`, resultado.motivo || resultado);
      }
      return resultado;
    } catch (error) {
      console.error(`[aviso:${nombre}] Error:`, error);
      resultados[nombre] = { ok: false, motivo: error.message };
      return resultados[nombre];
    }
  };

  let textoAdmin = '';

  await intentar('email-tienda', async () => {
    textoAdmin = formatearPedidoTexto(pedido);
    const htmlAdmin = crearHTMLPedido(pedido, false);
    const prefijo = (pedido.noGuardadoEnPanel ? '⚠️ NO GUARDADO EN EL PANEL - ' : '') + (pedido.pagado ? '💳 PAGADO - ' : '');
    const asuntoAdmin = esAmigoInvisible
      ? `${prefijo}Nuevo pedido de amigo invisible #${pedido.id} - ${Number(pedido.total || 0).toFixed(2)}€`
      : `${prefijo}Nuevo pedido #${pedido.id} - ${Number(pedido.total || 0).toFixed(2)}€`;

    return enviarEmail(process.env.EMAIL_TO || EMAIL_TIENDA, asuntoAdmin, textoAdmin, '', htmlAdmin);
  });

  if (pedido.cliente && pedido.cliente.email) {
    await intentar('email-cliente', async () => enviarEmail(
      pedido.cliente.email,
      `Tu pedido #${pedido.id} en TrakeKits`,
      formatearJustificanteCliente(pedido),
      pedido.cliente.nombre,
      crearHTMLPedido(pedido, true)
    ));
  }

  await intentar('sms', () => avisarPorTwilio(textoAdmin, {
    from: process.env.TWILIO_SMS_FROM,
    to: process.env.TWILIO_SMS_TO
  }));

  await intentar('whatsapp', () => avisarPorTwilio(textoAdmin, {
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: process.env.TWILIO_WHATSAPP_TO
  }));

  return resultados;
}

// ============================================================
// PRECIOS CALCULADOS EN EL SERVIDOR (no se fía del total que manda la web)
// Deben coincidir con public/js/app.js (PRECIO_ACTUAL, PRECIO_RETRO, OFERTAS_CANTIDAD, ENVIO)
// ============================================================

const OFERTAS_CANTIDAD = [
  { cantidad: 6, normal: 130, retro: 150 },
  { cantidad: 10, normal: 200, retro: 240 },
  { cantidad: 15, normal: 330, retro: 400 }
];
const ENVIO_COSTE = 5;
const ENVIO_UNIDADES_GRATIS = 6;
const MAX_CAMISETAS_PEDIDO = 500;

// Recargo por pedido pequeño: 1 camiseta = 5 €, 2 camisetas = 2 €, 3 o más = sin recargo.
// Debe coincidir con calcularRecargo() de public/js/app.js
function calcularRecargo(unidades) {
  if (unidades === 1) return 5;
  if (unidades === 2) return 2;
  return 0;
}

function precioPorTipoServidor(cantidad, esRetro) {
  if (!cantidad || cantidad <= 0) return 0;
  const precioUnidad = esRetro ? PRECIO_RETRO_BASE : PRECIO_ACTUAL_BASE;
  const costes = new Array(cantidad + 1).fill(0);
  for (let n = 1; n <= cantidad; n++) {
    let mejor = costes[n - 1] + precioUnidad;
    OFERTAS_CANTIDAD.forEach(oferta => {
      if (n >= oferta.cantidad) {
        mejor = Math.min(mejor, costes[n - oferta.cantidad] + (esRetro ? oferta.retro : oferta.normal));
      }
    });
    costes[n] = Math.round(mejor * 100) / 100;
  }
  return costes[cantidad];
}

// ============================================================
// DESCUENTO AUTOMÁTICO: EQUIPOS QUE SIGUEN VIVOS EN COMPETICIONES
// - La lista base está en competiciones.json (raíz del proyecto). Se actualiza
//   sola cada semana (tarea programada que edita ese archivo en GitHub).
// - Desde el panel /admin (pestaña Competiciones) se puede editar a mano; manda
//   la versión con la fecha "actualizado" más reciente.
// - La misma lógica de nombres está en public/js/app.js (equipoEnCompeticion).
// ============================================================

const COMPETICIONES_FILE = path.join(__dirname, 'competiciones.json');
const COMPETICIONES_PANEL_FILE = path.join(DATA_DIR, 'competiciones-panel.json');
const REDIS_COMPETICIONES = 'trakeballer:competiciones'; // string JSON (versión editada en el panel)
let COMPETICIONES = { activo: false, porcentaje: 0, competiciones: [] };

const PALABRAS_VACIAS_EQUIPO = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'the']);
function tokensEquipo(texto) {
  return String(texto || '')
    .replace(/[øØ]/g, 'o').replace(/[æÆ]/g, 'ae').replace(/ß/g, 'ss').replace(/[łŁ]/g, 'l').replace(/[đĐ]/g, 'd').replace(/ı/g, 'i')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    .split(' ').filter(t => t && !PALABRAS_VACIAS_EQUIPO.has(t));
}

// ¿El nombre de esta camiseta es de alguno de los equipos de la lista?
// Cada entrada puede tener varios nombres separados por "/" (ej: "PSG / Paris Saint-Germain").
function equipoEnLista(nombreCamiseta, equipos) {
  const palabras = new Set(tokensEquipo(nombreCamiseta));
  return (equipos || []).some(entrada => String(entrada).split('/').some(alt => {
    const t = tokensEquipo(alt);
    return t.length > 0 && t.every(x => palabras.has(x));
  }));
}

function competicionesDeCamiseta(nombreCamiseta, config = COMPETICIONES) {
  if (!config || !config.activo || !(Number(config.porcentaje) > 0)) return [];
  return (config.competiciones || [])
    .filter(c => equipoEnLista(nombreCamiseta, c.equipos))
    .map(c => c.nombre);
}

function validarConfigCompeticiones(datos) {
  if (!datos || typeof datos !== 'object' || !Array.isArray(datos.competiciones)) return null;
  const porcentaje = Math.min(90, Math.max(0, Number(datos.porcentaje) || 0));
  return {
    activo: datos.activo !== false,
    porcentaje,
    actualizado: String(datos.actualizado || ''),
    origen: String(datos.origen || ''),
    competiciones: datos.competiciones.slice(0, 20).map(c => ({
      id: String(c.id || '').slice(0, 40),
      nombre: String(c.nombre || '').slice(0, 60),
      fase: String(c.fase || '').slice(0, 80),
      equipos: (Array.isArray(c.equipos) ? c.equipos : [])
        .map(e => String(e).trim().slice(0, 80)).filter(Boolean).slice(0, 80)
    }))
  };
}

async function leerCompeticionesPanel() {
  try {
    if (USA_REDIS) {
      const txt = await redis(['GET', REDIS_COMPETICIONES]);
      return txt ? validarConfigCompeticiones(JSON.parse(txt)) : null;
    }
    return validarConfigCompeticiones(leerJSONObjeto(COMPETICIONES_PANEL_FILE));
  } catch (error) {
    console.error('[competiciones] No se pudo leer la versión del panel:', error.message);
    return null;
  }
}

// Carga la configuración vigente: la más reciente entre el archivo y la del panel
async function cargarCompeticiones() {
  let archivo = null;
  try {
    archivo = validarConfigCompeticiones(JSON.parse(fs.readFileSync(COMPETICIONES_FILE, 'utf8')));
  } catch (error) {
    console.error('[competiciones] No se pudo leer competiciones.json:', error.message);
  }
  const panel = await leerCompeticionesPanel();
  const fecha = c => Date.parse(c && c.actualizado) || 0;
  const elegida = (panel && (!archivo || fecha(panel) >= fecha(archivo))) ? panel : archivo;
  if (elegida) COMPETICIONES = elegida;
  return COMPETICIONES;
}

cargarCompeticiones()
  .then(c => console.log(`[competiciones] Descuento ${c.activo ? 'ACTIVO' : 'desactivado'} (${c.porcentaje}%) · ${c.competiciones.map(x => `${x.nombre}: ${x.equipos.length}`).join(' · ')}`))
  .catch(() => {});
setInterval(() => { cargarCompeticiones().catch(() => {}); }, 5 * 60 * 1000).unref();

// Importe del descuento por competiciones: el % sobre la parte del subtotal
// que corresponde a camisetas de equipos en competición.
function calcularDescuentoCompeticion(items, subtotal) {
  let total = 0, conDescuento = 0;
  const equipos = new Set();
  items.forEach(item => {
    const p = normalizarProducto(item);
    const n = Math.max(0, Math.floor(p.cantidad));
    total += n;
    if (competicionesDeCamiseta(p.nombre).length) {
      conDescuento += n;
      equipos.add(p.nombre);
    }
  });
  if (!total || !conDescuento) return { importe: 0, unidades: 0 };
  const porcentaje = Number(COMPETICIONES.porcentaje) || 0;
  return {
    importe: redondear2(subtotal * (conDescuento / total) * porcentaje / 100),
    porcentaje,
    unidades: conDescuento,
    camisetas: [...equipos].slice(0, 30)
  };
}

// Devuelve { subtotal (ya con ofertas por cantidad), envio (null en amigo invisible), recargo, competicion }
function calcularImportesServidor(pedido) {
  const unidades = { actual: 0, retro: 0 };
  obtenerItems(pedido).forEach(item => {
    const p = normalizarProducto(item);
    const n = Math.max(0, Math.floor(p.cantidad));
    unidades[String(p.tipo).toLowerCase().includes('retro') ? 'retro' : 'actual'] += n;
  });
  const total = unidades.actual + unidades.retro;
  const subtotal = redondear2(precioPorTipoServidor(unidades.actual, false) + precioPorTipoServidor(unidades.retro, true));
  const envio = pedido.tipo === 'amigo-invisible'
    ? null
    : (total > 0 && total < ENVIO_UNIDADES_GRATIS ? ENVIO_COSTE : 0);
  const competicion = pedido.tipo === 'amigo-invisible'
    ? { importe: 0, unidades: 0 }
    : calcularDescuentoCompeticion(obtenerItems(pedido), subtotal);
  return { subtotal, envio, recargo: calcularRecargo(total), competicion, unidades: total };
}

// ============================================================
// STRIPE (pago con tarjeta, Apple Pay, Google Pay)
// Variables en Suga: STRIPE_SECRET_KEY (sk_... o rk_...) y STRIPE_WEBHOOK_SECRET (whsec_...)
// Se usa la API de Stripe directamente con fetch: no hace falta instalar nada.
// ============================================================

const STRIPE_SECRET_KEY = (process.env.STRIPE_SECRET_KEY || '').trim();
const STRIPE_WEBHOOK_SECRET = (process.env.STRIPE_WEBHOOK_SECRET || '').trim();

function stripeActivo() {
  return !!STRIPE_SECRET_KEY;
}

// Convierte { a: { b: 1 }, c: [ { d: 2 } ] } en a[b]=1&c[0][d]=2 (formato que pide Stripe)
function codificarFormStripe(datos, prefijo = '', params = new URLSearchParams()) {
  Object.entries(datos).forEach(([clave, valor]) => {
    if (valor === undefined || valor === null || valor === '') return;
    const nombre = prefijo ? `${prefijo}[${clave}]` : clave;
    if (typeof valor === 'object') codificarFormStripe(valor, nombre, params);
    else params.append(nombre, String(valor));
  });
  return params;
}

async function llamarStripe(metodo, ruta, datos) {
  const resp = await fetch('https://api.stripe.com/v1' + ruta, {
    method: metodo,
    headers: {
      Authorization: `Bearer ${STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: datos ? codificarFormStripe(datos).toString() : undefined
  });
  let json = {};
  try { json = await resp.json(); } catch (_) { /* sin cuerpo */ }
  if (!resp.ok) {
    throw new Error((json.error && json.error.message) || `Stripe respondió ${resp.status}`);
  }
  return json;
}

function descripcionStripe(pedido) {
  const texto = obtenerItems(pedido).map(item => {
    const p = normalizarProducto(item);
    return `${p.nombre}${p.talla ? ' ' + p.talla : ''} x${p.cantidad}`;
  }).join(', ');
  return texto.length > 450 ? texto.slice(0, 447) + '...' : texto;
}

// Crea la página de pago de Stripe para un pedido ya guardado y devuelve la sesión (con .url)
async function crearSesionPago(pedido) {
  const totalCentimos = Math.round(Number(pedido.total || 0) * 100);
  if (totalCentimos < 50) throw new Error('El importe del pedido es demasiado bajo para pagar con tarjeta');

  const base = urlWeb();
  const email = pedido.cliente && pedido.cliente.email ? String(pedido.cliente.email).trim() : '';
  const emailValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);

  return llamarStripe('POST', '/checkout/sessions', {
    mode: 'payment',
    locale: pedido.idioma === 'en' ? 'en' : 'es',
    client_reference_id: String(pedido.id),
    customer_email: emailValido ? email : undefined,
    metadata: { pedidoId: String(pedido.id) },
    payment_intent_data: {
      description: `Pedido TrakeKits #${pedido.id}`,
      metadata: { pedidoId: String(pedido.id) }
    },
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'eur',
        unit_amount: totalCentimos,
        product_data: {
          name: `Pedido TrakeKits #${pedido.id}`,
          description: descripcionStripe(pedido)
        }
      }
    }],
    success_url: `${base}/?pago=ok&pedido=${pedido.id}`,
    cancel_url: `${base}/?pago=cancelado&pedido=${pedido.id}`
  });
}

// Comprueba la firma del webhook (cabecera Stripe-Signature: t=...,v1=...)
function verificarFirmaStripe(cuerpo, cabecera, secreto) {
  if (!cabecera || !secreto) return false;
  const partes = String(cabecera).split(',').map(x => x.trim().split('='));
  const t = (partes.find(([k]) => k === 't') || [])[1];
  const firmas = partes.filter(([k]) => k === 'v1').map(([, v]) => v || '');
  if (!t || !firmas.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // máx. 5 minutos

  const esperada = crypto.createHmac('sha256', secreto)
    .update(`${t}.`, 'utf8')
    .update(cuerpo)
    .digest('hex');

  return firmas.some(f => f.length === esperada.length &&
    crypto.timingSafeEqual(Buffer.from(f), Buffer.from(esperada)));
}

// Marca el pedido como pagado y, solo la primera vez, manda los avisos y cuenta el código
async function confirmarPagoPedido(id, sesion) {
  let yaEstabaPagado = false;
  const pedido = await actualizarPedido(id, p => {
    if (p.pagado) { yaEstabaPagado = true; return; }
    p.pagado = true;
    p.estadoPago = 'pagado';
    p.pagadoEn = new Date().toLocaleString('es-ES');
    p.stripeSesion = sesion.id;
    p.importePagado = redondear2((Number(sesion.amount_total) || 0) / 100);
  });

  if (!pedido) {
    console.warn(`[stripe] Pago recibido pero no encuentro el pedido #${id} (sesión ${sesion.id})`);
    return;
  }
  if (yaEstabaPagado) return;

  console.log(`[stripe] Pedido #${id} PAGADO: ${pedido.importePagado}€`);
  if (Math.abs(pedido.importePagado - Number(pedido.total || 0)) > 0.01) {
    console.warn(`[stripe] ¡Ojo! Pedido #${id}: pagado ${pedido.importePagado}€ pero el total era ${pedido.total}€`);
  }

  if (pedido.descuentoCodigo) {
    await sumarUsoDescuento(pedido.descuentoCodigo.codigo)
      .catch(error => console.error('[stripe] No se pudo contar el uso del código:', error));
  }

  notificarPedido(pedido).catch(error => console.error('[stripe] Error en avisos:', error));
}

async function manejarWebhookStripe(req, res) {
  if (!STRIPE_WEBHOOK_SECRET) {
    console.error('[stripe] Falta la variable STRIPE_WEBHOOK_SECRET');
    return res.status(500).send('Webhook sin configurar');
  }

  const cuerpo = Buffer.isBuffer(req.body) ? req.body : Buffer.from('');
  if (!verificarFirmaStripe(cuerpo, req.headers['stripe-signature'], STRIPE_WEBHOOK_SECRET)) {
    console.warn('[stripe] Webhook con firma no válida (¿el whsec_ es el de este webhook?)');
    return res.status(400).send('Firma no válida');
  }

  let evento;
  try {
    evento = JSON.parse(cuerpo.toString('utf8'));
  } catch (_) {
    return res.status(400).send('JSON no válido');
  }

  try {
    const sesion = (evento.data && evento.data.object) || {};
    const pedidoId = Number((sesion.metadata && sesion.metadata.pedidoId) || sesion.client_reference_id);

    if (evento.type === 'checkout.session.completed' || evento.type === 'checkout.session.async_payment_succeeded') {
      if (pedidoId && sesion.payment_status === 'paid') {
        await confirmarPagoPedido(pedidoId, sesion);
      }
    } else if (evento.type === 'checkout.session.expired' && pedidoId) {
      await actualizarPedido(pedidoId, p => { if (!p.pagado) p.estadoPago = 'caducado'; });
    }

    res.json({ received: true });
  } catch (error) {
    // Respondemos 500 para que Stripe vuelva a intentarlo más tarde
    console.error('[stripe] Error procesando el webhook:', error);
    res.status(500).send('Error');
  }
}

app.post('/api/pedido', async (req, res) => {
  let pedido;

  try {
    pedido = req.body;
    const items = obtenerItems(pedido);

    console.log('[pedido] Artículos recibidos:', items.length);

    if (!pedido || items.length === 0) {
      return res.status(400).json({ ok: false, error: 'El pedido no tiene artículos.' });
    }

    // Mínimo de camisetas: si hay menos, se rechaza ANTES de guardar y de enviar ningún correo.
    const unidadesPedido = contarUnidades(pedido);
    if (unidadesPedido < MIN_CAMISETAS_PEDIDO) {
      return res.status(400).json({
        ok: false,
        error: 'Añade al menos una camiseta para poder enviar el pedido.'
      });
    }

    const esAmigoInvisible = pedido.tipo === 'amigo-invisible';

    if (esAmigoInvisible) {
      if (!pedido.cliente || !pedido.cliente.nombre || (!pedido.cliente.telefono && !pedido.cliente.email)) {
        return res.status(400).json({ ok: false, error: 'Faltan datos de contacto.' });
      }
    } else {
      if (!pedido.cliente || !pedido.cliente.nombre || !pedido.cliente.direccion || !pedido.cliente.telefono) {
        return res.status(400).json({ ok: false, error: 'Faltan datos de contacto.' });
      }
    }

    // Campos que solo puede poner el servidor (nunca se aceptan de la web)
    ['pagado', 'estadoPago', 'pagadoEn', 'stripeSesion', 'importePagado', 'noGuardadoEnPanel', 'listo', 'recargo', 'descuentoCompeticion']
      .forEach(campo => { delete pedido[campo]; });

    if (unidadesPedido > MAX_CAMISETAS_PEDIDO) {
      return res.status(400).json({ ok: false, error: `Para pedidos de más de ${MAX_CAMISETAS_PEDIDO} camisetas escríbenos a ${EMAIL_TIENDA}.` });
    }

    // Método de pago: 'tarjeta' (Stripe) o 'paypal' (PayPal / transferencia)
    pedido.metodoPago = pedido.metodoPago === 'tarjeta' ? 'tarjeta' : 'paypal';
    if (pedido.metodoPago === 'tarjeta') {
      if (!stripeActivo()) {
        return res.status(400).json({ ok: false, error: 'El pago con tarjeta no está disponible ahora mismo. Elige PayPal o transferencia.' });
      }
      pedido.pagado = false;
      pedido.estadoPago = 'pendiente';
    }

    // Importes calculados AQUÍ (no se usa el precio que manda la web)
    const importes = calcularImportesServidor(pedido);
    pedido.subtotal = importes.subtotal;
    if (importes.envio === null) delete pedido.envio;
    else pedido.envio = importes.envio;
    pedido.recargo = importes.recargo;
    if (importes.competicion.importe > 0) pedido.descuentoCompeticion = importes.competicion;
    else delete pedido.descuentoCompeticion;
    const dCompeticion = importes.competicion.importe || 0;
    pedido.total = redondear2(importes.subtotal - dCompeticion + (importes.envio || 0) + importes.recargo);

    // Identificador que genera la web en cada envío: si la web reintenta por un corte de
    // conexión, el pedido NO se duplica (se devuelve el que ya estaba guardado).
    const idCliente = typeof pedido.idCliente === 'string'
      ? pedido.idCliente.replace(/[^\w-]/g, '').slice(0, 64)
      : '';

    if (idCliente) {
      const existente = (await leerPedidos()).find(p => p.idCliente === idCliente);
      if (existente) {
        // Pedido con tarjeta aún sin pagar: se abre otra vez la página de pago
        if (existente.metodoPago === 'tarjeta' && !existente.pagado) {
          const sesion = await crearSesionPago(existente);
          return res.json({ ok: true, pedidoId: existente.id, repetido: true, resumen: resumenPedido(existente), urlPago: sesion.url });
        }
        return res.json({ ok: true, pedidoId: existente.id, repetido: true, resumen: resumenPedido(existente) });
      }
      pedido.idCliente = idCliente;
    } else {
      delete pedido.idCliente;
    }

    // Código de descuento: se valida SIEMPRE en el servidor y se recalcula el total.
    delete pedido.descuentoCodigo;
    const codigoRecibido = normalizarCodigo(pedido.codigoDescuento);
    let descuentoUsado = null;

    if (codigoRecibido) {
      descuentoUsado = await buscarDescuentoActivo(codigoRecibido);
      if (!descuentoUsado) {
        return res.status(400).json({ ok: false, error: 'El código de descuento no es válido. Quítalo o revísalo e inténtalo de nuevo.' });
      }

      if (unidadesPedido < minimoCamisetasCodigo(descuentoUsado)) {
        return res.status(400).json({ ok: false, error: textoMinimoCodigo(descuentoUsado, unidadesPedido) + ' Quita el código o añade más camisetas.' });
      }

      const subtotalArticulos = typeof pedido.subtotal === 'number' ? pedido.subtotal : Number(pedido.total) || 0;
      // El código se aplica sobre el precio que queda tras el descuento de competiciones
      const base = redondear2(subtotalArticulos - (pedido.descuentoCompeticion ? Number(pedido.descuentoCompeticion.importe) || 0 : 0));
      const importe = calcularImporteDescuento(descuentoUsado, base);
      const envio = typeof pedido.envio === 'number' ? pedido.envio : 0;

      pedido.codigoDescuento = descuentoUsado.codigo;
      pedido.subtotal = subtotalArticulos;
      pedido.descuentoCodigo = {
        codigo: descuentoUsado.codigo,
        tipo: descuentoUsado.tipo,
        valor: descuentoUsado.valor,
        importe
      };
      pedido.total = redondear2(Math.max(0, base - importe) + envio + (Number(pedido.recargo) || 0));
    } else {
      delete pedido.codigoDescuento;
    }

    pedido.fecha = new Date().toLocaleString('es-ES');

    // Cuánto se ha descontado y por qué (oferta por cantidad y/o código)
    aplicarDesglose(pedido);
  } catch (error) {
    console.error('[pedido] Error preparando el pedido:', error);
    return res.status(500).json({ ok: false, error: 'No se pudo procesar el pedido.', detalle: error.message });
  }

  // 1) GUARDAR (aparece en trake_admin).
  //    Si el disco falla, el pedido NO se pierde: se manda igualmente por email a la tienda
  //    (con un aviso) y solo se da error al cliente si tampoco se puede enviar ese email.
  try {
    await guardarPedido(pedido);
  } catch (error) {
    console.error('[pedido] NO SE PUDO GUARDAR:', error);

    // Con tarjeta no se puede cobrar un pedido que no está guardado (no se podría marcar como pagado)
    if (pedido.metodoPago === 'tarjeta') {
      return res.status(500).json({
        ok: false,
        error: 'No se pudo registrar el pedido por un fallo del servidor. Inténtalo de nuevo en un momento o elige PayPal / transferencia.',
        detalle: error.message
      });
    }

    pedido.id = pedido.id || Date.now();
    pedido.noGuardadoEnPanel = true;

    const avisos = await notificarPedido(pedido).catch(e => ({ 'email-tienda': { ok: false, motivo: e.message } }));

    if (avisos['email-tienda'] && avisos['email-tienda'].ok) {
      return res.json({ ok: true, pedidoId: pedido.id, resumen: resumenPedido(pedido) });
    }

    return res.status(500).json({
      ok: false,
      error: 'No se pudo registrar el pedido por un fallo del servidor. Escríbenos a trakeballer@gmail.com con tu pedido.',
      detalle: error.message
    });
  }

  // 1b) PAGO CON TARJETA: se manda al cliente a Stripe. Los avisos y el uso del código
  //     se hacen cuando Stripe confirma el pago (webhook), no ahora.
  if (pedido.metodoPago === 'tarjeta') {
    try {
      const sesion = await crearSesionPago(pedido);
      await actualizarPedido(pedido.id, p => { p.stripeSesion = sesion.id; })
        .catch(error => console.error('[stripe] No se pudo guardar la sesión en el pedido:', error));
      return res.json({ ok: true, pedidoId: pedido.id, resumen: resumenPedido(pedido), urlPago: sesion.url });
    } catch (error) {
      console.error('[stripe] No se pudo crear el pago:', error);
      return res.status(500).json({
        ok: false,
        error: 'No se pudo abrir el pago con tarjeta. Inténtalo de nuevo o elige PayPal / transferencia.',
        detalle: error.message
      });
    }
  }

  // 2) Contar el uso del código (si falla no afecta al pedido, que ya está guardado)
  try {
    if (pedido.descuentoCodigo) {
      await sumarUsoDescuento(pedido.descuentoCodigo.codigo);
    }
  } catch (error) {
    console.error('[pedido] No se pudo contar el uso del código:', error);
  }

  // 3) Responder YA a la web: el pedido está guardado.
  res.json({ ok: true, pedidoId: pedido.id, resumen: resumenPedido(pedido) });

  // 4) Avisos en segundo plano (nunca pueden provocar un error al cliente)
  notificarPedido(pedido).catch(error => console.error('[pedido] Error en avisos:', error));
});

// ============================================================
// SUGERENCIAS
// ============================================================

app.post('/api/sugerencia', async (req, res) => {
  try {
    const { mensaje, nombre, email } = req.body || {};

    if (!mensaje || !mensaje.trim()) {
      return res.status(400).json({ ok: false, error: 'Cuéntanos qué camiseta te falta.' });
    }

    const sugerencia = {
      id: Date.now(),
      fecha: new Date().toLocaleString('es-ES'),
      mensaje: mensaje.trim(),
      nombre: nombre?.trim() || '',
      email: email?.trim() || ''
    };

    await guardarSugerencia(sugerencia);

    const texto = `NUEVA SUGERENCIA DE CAMISETA\n\nFecha:\n${sugerencia.fecha}\n\nNombre:\n${sugerencia.nombre || 'No indicado'}\n\nEmail:\n${sugerencia.email || 'No indicado'}\n\nMensaje:\n${sugerencia.mensaje}`;

    const html = `
      <h2>Nueva sugerencia de camiseta</h2>
      <p><strong>Fecha:</strong> ${escapeHTML(sugerencia.fecha)}</p>
      <p><strong>Nombre:</strong> ${escapeHTML(sugerencia.nombre || 'No indicado')}</p>
      <p><strong>Email:</strong> ${escapeHTML(sugerencia.email || 'No indicado')}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHTML(sugerencia.mensaje)}</p>
    `;

    const resultado = await enviarEmail(
      process.env.EMAIL_TO || EMAIL_TIENDA,
      'Sugerencia de camiseta en TrakeKits',
      texto,
      '',
      html
    );

    res.json({ ok: true, aviso: resultado });
  } catch (error) {
    console.error('[sugerencia] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al enviar la sugerencia.' });
  }
});

// ============================================================
// RESEÑAS
// ============================================================

app.get('/api/resenas', async (req, res) => {
  try {
    const resenas = (await leerResenas())
      .filter(r => r.aprobada !== false)
      .sort((a, b) => b.id - a.id);

    res.json({ ok: true, resenas });
  } catch (error) {
    console.error('[resenas] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al leer las reseñas.' });
  }
});

app.post('/api/resena', async (req, res) => {
  try {
    const { nombre, valoracion, mensaje } = req.body || {};
    const estrellas = Math.round(Number(valoracion));

    if (!nombre || !nombre.trim()) {
      return res.status(400).json({ ok: false, error: 'Cuéntanos tu nombre.' });
    }

    if (!estrellas || estrellas < 1 || estrellas > 5) {
      return res.status(400).json({ ok: false, error: 'Elige una valoración de 1 a 5 estrellas.' });
    }

    if (!mensaje || !mensaje.trim()) {
      return res.status(400).json({ ok: false, error: 'Cuéntanos tu opinión.' });
    }

    const resena = {
      id: Date.now(),
      fecha: new Date().toLocaleString('es-ES'),
      nombre: nombre.trim().slice(0, 80),
      valoracion: estrellas,
      mensaje: mensaje.trim().slice(0, 600),
      aprobada: true
    };

    await guardarResena(resena);

    const texto = `NUEVA RESEÑA EN TRAKEKITS\n\nFecha:\n${resena.fecha}\n\nNombre:\n${resena.nombre}\n\nValoración:\n${resena.valoracion} / 5 estrellas\n\nOpinión:\n${resena.mensaje}`;

    const html = `
      <h2>Nueva reseña en TrakeKits</h2>
      <p><strong>Fecha:</strong> ${escapeHTML(resena.fecha)}</p>
      <p><strong>Nombre:</strong> ${escapeHTML(resena.nombre)}</p>
      <p><strong>Valoración:</strong> ${resena.valoracion} / 5 estrellas</p>
      <p><strong>Opinión:</strong></p>
      <p>${escapeHTML(resena.mensaje)}</p>
    `;

    const resultado = await enviarEmail(
      process.env.EMAIL_TO || EMAIL_TIENDA,
      `Nueva reseña (${resena.valoracion}★) de ${resena.nombre} - TrakeKits`,
      texto,
      '',
      html
    );

    res.json({ ok: true, resena, aviso: resultado });
  } catch (error) {
    console.error('[resena] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al enviar la reseña.' });
  }
});

// ============================================================
// ADMIN: VER Y GESTIONAR PEDIDOS
// ============================================================

// Usuario y contraseña del panel /admin:
//   usuario = ADMIN_USER (por defecto "trakeballer"), contraseña = ADMIN_PASSWORD
function credencialesPanelOk(req) {
  const usuario = String(req.headers['x-admin-user'] || req.query.usuario || '');
  const clave = String(req.headers['x-admin-key'] || req.query.clave || '');
  if (!process.env.ADMIN_PASSWORD || !usuario || !clave) return false;
  return iguales(usuario, ADMIN_USER) && iguales(clave, process.env.ADMIN_PASSWORD);
}

function comprobarAdmin(req, res) {
  if (!credencialesPanelOk(req)) {
    // Frena a quien intente adivinar la contraseña
    if (superaLimite('panel:' + req.ip, 30, 15 * 60 * 1000)) {
      res.status(429).json({ ok: false, error: 'Demasiados intentos. Espera unos minutos.' });
      return false;
    }
    res.status(401).json({ ok: false, error: 'Usuario o contraseña incorrectos.' });
    return false;
  }

  return true;
}

app.get('/api/pedidos', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;
    const pedidos = (await leerPedidos()).sort((a, b) => b.id - a.id);
    res.json({ ok: true, pedidos, almacenamientoPersistente: USA_REDIS || ALMACENAMIENTO_PERSISTENTE });
  } catch (error) {
    console.error('[pedidos] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al leer los pedidos.' });
  }
});

app.post('/api/pedidos/:id/listo', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;

    const id = Number(req.params.id);
    const listo = !!(req.body && req.body.listo);

    const pedido = await marcarPedidoListo(id, listo);

    if (!pedido) {
      return res.status(404).json({ ok: false, error: 'Pedido no encontrado.' });
    }

    res.json({ ok: true, pedido });
  } catch (error) {
    console.error('[pedidos/listo] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al actualizar el pedido.' });
  }
});

// ============================================================
// ADMIN: CÓDIGO DE SEGUIMIENTO DEL ENVÍO (+ correo al cliente)
// ============================================================

const TRANSPORTISTAS = {
  correos: { nombre: 'Correos', url: c => `https://www.correos.es/es/es/herramientas/localizador/envios/detalle?tracking-number=${encodeURIComponent(c)}` },
  seur: { nombre: 'SEUR', url: c => `https://www.seur.com/livetracking/?segOnlineIdentificador=${encodeURIComponent(c)}` },
  dhl: { nombre: 'DHL', url: c => `https://www.dhl.com/es-es/home/tracking.html?tracking-id=${encodeURIComponent(c)}` },
  ups: { nombre: 'UPS', url: c => `https://www.ups.com/track?tracknum=${encodeURIComponent(c)}` },
  '17track': { nombre: '17TRACK (internacional)', url: c => `https://t.17track.net/es#nums=${encodeURIComponent(c)}` },
  otro: { nombre: 'Otro', url: null }
};

function enlaceSeguimiento(transportistaId, codigo, enlacePropio) {
  if (enlacePropio) return enlacePropio;
  const t = TRANSPORTISTAS[transportistaId];
  return t && t.url ? t.url(codigo) : '';
}

function formatearSeguimientoTexto(pedido) {
  const sg = pedido.seguimiento;
  return `¡Hola ${pedido.cliente?.nombre || ''}!

Tu pedido #${pedido.id} de TrakeKits ya está en camino 📦

Transportista: ${sg.transportista}
Código de seguimiento: ${sg.codigo}
${sg.enlace ? `Seguir el envío: ${sg.enlace}\n` : ''}
Recuerda que el seguimiento puede tardar unas horas (a veces un par de días) en mostrar movimientos.

Si tienes cualquier duda, escríbenos a ${EMAIL_TIENDA} o por el chat de soporte de la web.

- TrakeKits`;
}

function formatearSeguimientoHTML(pedido) {
  const sg = pedido.seguimiento;
  const boton = sg.enlace
    ? `<p style="margin:22px 0;"><a href="${escapeHTML(sg.enlace)}" style="background:#0b1f3a;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:bold;display:inline-block;">Seguir mi envío</a></p>`
    : '';
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:20px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#222;">
<div style="max-width:560px;margin:auto;background:#ffffff;padding:25px;border-radius:12px;">
  <h2 style="margin-top:0;">¡Hola ${escapeHTML(pedido.cliente?.nombre || '')}! 📦</h2>
  <p>Tu pedido <strong>#${pedido.id}</strong> de TrakeKits <strong>ya está en camino</strong>.</p>
  <div style="background:#f7f7f7;border-radius:10px;padding:15px;">
    <p style="margin:4px 0;"><strong>Transportista:</strong> ${escapeHTML(sg.transportista)}</p>
    <p style="margin:4px 0;"><strong>Código de seguimiento:</strong> <span style="font-size:17px;letter-spacing:1px;">${escapeHTML(sg.codigo)}</span></p>
  </div>
  ${boton}
  <p style="color:#666;font-size:14px;">El seguimiento puede tardar unas horas (a veces un par de días) en mostrar movimientos.</p>
  <p style="color:#666;font-size:14px;">Dudas: escríbenos a <strong>${EMAIL_TIENDA}</strong> o por el chat de soporte de la web.<br>- TrakeKits</p>
</div>
</body>
</html>`;
}

// Guarda (o cambia) el código de seguimiento y avisa al cliente por correo.
app.post('/api/pedidos/:id/seguimiento', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;

    const id = Number(req.params.id);
    const codigo = String(req.body?.codigo || '').trim();
    const transportistaId = Object.prototype.hasOwnProperty.call(TRANSPORTISTAS, req.body?.transportista) ? req.body.transportista : 'otro';
    const enlacePropio = String(req.body?.enlace || '').trim();
    const enviarCorreo = req.body?.enviarCorreo !== false;

    if (!/^[A-Za-z0-9._\/ -]{4,60}$/.test(codigo)) {
      return res.status(400).json({ ok: false, error: 'El código de seguimiento debe tener entre 4 y 60 caracteres (letras, números, - . _ /).' });
    }
    if (enlacePropio && !/^https?:\/\/[^\s"'<>]{4,300}$/i.test(enlacePropio)) {
      return res.status(400).json({ ok: false, error: 'El enlace de seguimiento debe empezar por http:// o https://' });
    }

    const pedido = await actualizarPedido(id, p => {
      p.seguimiento = {
        codigo,
        transportista: TRANSPORTISTAS[transportistaId].nombre,
        transportistaId,
        enlace: enlaceSeguimiento(transportistaId, codigo, enlacePropio),
        fecha: new Date().toLocaleString('es-ES'),
        correoEnviado: false,
        correoFecha: (p.seguimiento && p.seguimiento.codigo === codigo) ? (p.seguimiento.correoFecha || '') : ''
      };
    });
    if (!pedido) return res.status(404).json({ ok: false, error: 'Pedido no encontrado.' });

    let correo = { ok: false, motivo: 'no se pidió enviar correo' };
    const email = pedido.cliente && pedido.cliente.email;

    if (enviarCorreo) {
      if (!email) {
        correo = { ok: false, motivo: 'Este pedido no tiene email del cliente.' };
      } else {
        correo = await enviarEmail(
          email,
          `Tu pedido #${pedido.id} ya está en camino 📦`,
          formatearSeguimientoTexto(pedido),
          pedido.cliente.nombre,
          formatearSeguimientoHTML(pedido)
        );
        if (correo.ok) {
          const fechaCorreo = new Date().toLocaleString('es-ES');
          await actualizarPedido(id, p => {
            p.seguimiento.correoEnviado = true;
            p.seguimiento.correoFecha = fechaCorreo;
          });
          pedido.seguimiento.correoEnviado = true;
          pedido.seguimiento.correoFecha = fechaCorreo;
        }
      }
    }

    res.json({ ok: true, pedido, correo });
  } catch (error) {
    console.error('[seguimiento] Error:', error);
    res.status(500).json({ ok: false, error: 'Error interno al guardar el seguimiento.' });
  }
});

app.delete('/api/pedidos/:id/seguimiento', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;
    const pedido = await actualizarPedido(Number(req.params.id), p => { delete p.seguimiento; });
    if (!pedido) return res.status(404).json({ ok: false, error: 'Pedido no encontrado.' });
    res.json({ ok: true, pedido });
  } catch (error) {
    console.error('[seguimiento] Error borrando:', error);
    res.status(500).json({ ok: false, error: 'Error interno al quitar el seguimiento.' });
  }
});

// ============================================================
// ADMIN: SUBIR CAMISETAS A CLOUDINARY
// Las fotos Y sus datos (sección, liga, equipo, normal/retro, nombre) se guardan
// en Cloudinary (tag + contexto), así NO se pierden al redesplegar.
// Variable necesaria en Suga: CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUD_NAME
// ============================================================

const CLD_CARPETA = 'trakeballer/camisetas';
const CLD_TAG = 'trk-camiseta';
const CLD_CATEGORIAS = ['mundial', 'liga'];
const CLD_TIPOS = ['normal', 'retro', 'escudo'];
const CLD_VARIANTES = ['local', 'visitante', 'otra'];

function leerConfigCloudinary() {
  const url = String(process.env.CLOUDINARY_URL || '').trim();
  const m = url.match(/^cloudinary:\/\/([^:@\/]+):([^@\/]+)@([^\/?#]+)/);
  if (m) return { apiKey: m[1], apiSecret: m[2], cloudName: m[3] };
  const { CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: apiSecret, CLOUDINARY_CLOUD_NAME: cloudName } = process.env;
  if (apiKey && apiSecret && cloudName) return { apiKey, apiSecret, cloudName };
  return null;
}

function exigirCloudinary(res) {
  const cfg = leerConfigCloudinary();
  if (!cfg) {
    res.status(503).json({
      ok: false,
      error: 'Cloudinary no está configurado. En Suga añade la variable CLOUDINARY_URL (cloudinary://API_KEY:API_SECRET@CLOUD_NAME) y redespliega.'
    });
    return null;
  }
  return cfg;
}

function firmarCloudinary(params, apiSecret) {
  const base = Object.keys(params)
    .filter(k => params[k] !== undefined && params[k] !== null && params[k] !== '')
    .sort()
    .map(k => `${k}=${params[k]}`)
    .join('&');
  return crypto.createHash('sha1').update(base + apiSecret).digest('hex');
}

function limpiarTextoCloudinary(valor, max = 80) {
  return String(valor ?? '')
    .replace(/[\u0000-\u001f|=\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function authCloudinary(cfg) {
  return 'Basic ' + Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString('base64');
}

function urlConTransformacion(url, transformacion) {
  return String(url || '').replace('/image/upload/', `/image/upload/${transformacion}/`);
}

let cacheCamisetasAdmin = { t: 0, datos: null };

async function listarCamisetasCloudinary(cfg, { fresco = false } = {}) {
  if (!fresco && cacheCamisetasAdmin.datos && Date.now() - cacheCamisetasAdmin.t < 60 * 1000) {
    return cacheCamisetasAdmin.datos;
  }

  const recursos = [];
  let cursor = '';
  for (let pagina = 0; pagina < 10; pagina++) {
    const qs = new URLSearchParams({ context: 'true', max_results: '500' });
    if (cursor) qs.set('next_cursor', cursor);
    const resp = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/resources/image/tags/${CLD_TAG}?${qs}`,
      { headers: { Authorization: authCloudinary(cfg) }, signal: AbortSignal.timeout(15000) }
    );
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data?.error?.message || `Cloudinary respondió ${resp.status}`);
    recursos.push(...(data.resources || []));
    cursor = data.next_cursor || '';
    if (!cursor) break;
  }

  const decodificar = v => {
    try { return decodeURIComponent(v ?? ''); } catch (_) { return String(v ?? ''); }
  };

  const camisetas = recursos
    .map(r => {
      const c = (r.context && r.context.custom) || {};
      return {
        id: r.public_id,
        categoria: decodificar(c.cat),
        ligaId: decodificar(c.liga),
        equipoId: decodificar(c.eqid),
        equipoNombre: decodificar(c.eq),
        tipo: ['retro', 'escudo'].includes(decodificar(c.tipo)) ? decodificar(c.tipo) : 'normal',
        variante: decodificar(c.var),
        nombre: decodificar(c.nom),
        img: urlConTransformacion(r.secure_url, 'f_auto,q_auto,w_900'),
        thumb: urlConTransformacion(r.secure_url, 'f_auto,q_auto,w_300,h_300,c_fit'),
        creado: r.created_at || ''
      };
    })
    .filter(c => CLD_CATEGORIAS.includes(c.categoria) && c.equipoNombre)
    .sort((a, b) => String(a.creado).localeCompare(String(b.creado)));

  cacheCamisetasAdmin = { t: Date.now(), datos: camisetas };
  return camisetas;
}

// Público: la web lo usa para añadir las camisetas subidas al catálogo.
app.get('/api/camisetas-admin', async (req, res) => {
  const cfg = leerConfigCloudinary();
  if (!cfg) return res.json({ ok: true, camisetas: [] });
  try {
    const camisetas = await listarCamisetasCloudinary(cfg);
    res.set('Cache-Control', 'public, max-age=30');
    res.json({ ok: true, camisetas });
  } catch (error) {
    console.error('[camisetas-admin] Error listando:', error.message);
    // Si Cloudinary falla, se sirve la última lista buena (si la hay) para no romper la tienda.
    res.json({ ok: true, camisetas: (cacheCamisetasAdmin.datos || []) });
  }
});

// Admin: lista fresca (con los precios vigentes para enseñarlos en el panel).
app.get('/api/admin/camisetas', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const cfg = exigirCloudinary(res);
  if (!cfg) return;
  try {
    const camisetas = await listarCamisetasCloudinary(cfg, { fresco: true });
    res.json({ ok: true, camisetas, precios: { normal: PRECIO_ACTUAL_BASE, retro: PRECIO_RETRO_BASE } });
  } catch (error) {
    console.error('[admin/camisetas] Error:', error.message);
    res.status(502).json({ ok: false, error: 'No se pudo leer Cloudinary: ' + error.message });
  }
});

// Admin: valida los datos y devuelve la firma para subir UNA foto directamente a Cloudinary
// (el secreto nunca sale del servidor y las fotos no pasan por el servidor).
app.post('/api/admin/camisetas/firma', (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const cfg = exigirCloudinary(res);
  if (!cfg) return;

  const b = req.body || {};
  const categoria = String(b.categoria || '');
  const tipo = String(b.tipo || '');
  if (!CLD_CATEGORIAS.includes(categoria)) return res.status(400).json({ ok: false, error: 'Elige la sección (Mundial o Liga).' });
  if (!CLD_TIPOS.includes(tipo)) return res.status(400).json({ ok: false, error: 'Elige si es camiseta normal, retro o escudo.' });

  const ligaId = categoria === 'liga' ? String(b.ligaId || '').toLowerCase() : '';
  if (categoria === 'liga' && !/^[a-z0-9-]{1,40}$/.test(ligaId)) {
    return res.status(400).json({ ok: false, error: 'Elige la liga.' });
  }

  const equipoNombre = limpiarTextoCloudinary(b.equipoNombre, 60);
  if (!equipoNombre) return res.status(400).json({ ok: false, error: 'Falta el equipo o selección.' });

  const equipoId = /^[a-z0-9-]{1,60}$/i.test(String(b.equipoId || '')) ? String(b.equipoId) : '';
  const variante = tipo === 'normal'
    ? (CLD_VARIANTES.includes(String(b.variante)) ? String(b.variante) : 'otra')
    : '';
  const nombre = tipo === 'escudo' ? '' : limpiarTextoCloudinary(b.nombre, 80);

  const pares = { cat: categoria, liga: ligaId, eqid: equipoId, eq: equipoNombre, tipo, var: variante, nom: nombre };
  const context = Object.entries(pares)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('|');

  const timestamp = Math.floor(Date.now() / 1000);
  const parametros = { context, folder: CLD_CARPETA, tags: CLD_TAG, timestamp };
  const signature = firmarCloudinary(parametros, cfg.apiSecret);

  res.json({
    ok: true,
    cloudName: cfg.cloudName,
    apiKey: cfg.apiKey,
    timestamp,
    signature,
    folder: CLD_CARPETA,
    tags: CLD_TAG,
    context
  });
});

// Admin: avisa de que ya se subieron fotos (refresca la lista de la tienda al momento).
app.post('/api/admin/camisetas/confirmar', (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  cacheCamisetasAdmin = { t: 0, datos: null };
  res.json({ ok: true });
});

// Admin: convertir en ESCUDO una foto que se subió por error como camiseta (sin volver a subirla).
app.post('/api/admin/camisetas/tipo', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const cfg = exigirCloudinary(res);
  if (!cfg) return;

  const id = String(req.body?.id || '');
  if (!id.startsWith(CLD_CARPETA + '/') || id.includes('..') || req.body?.tipo !== 'escudo') {
    return res.status(400).json({ ok: false, error: 'Petición no válida.' });
  }

  try {
    const params = { command: 'add', context: 'tipo=escudo', public_ids: id, timestamp: Math.floor(Date.now() / 1000) };
    const body = new URLSearchParams({ ...params, api_key: cfg.apiKey, signature: firmarCloudinary(params, cfg.apiSecret) });
    const resp = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/image/context`,
      { method: 'POST', body, signal: AbortSignal.timeout(15000) }
    );
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data?.error?.message || `Cloudinary respondió ${resp.status}`);
    if (Array.isArray(data.public_ids) && !data.public_ids.includes(id)) {
      throw new Error('Cloudinary no encontró esa foto, así que no se cambió nada.');
    }
    cacheCamisetasAdmin = { t: 0, datos: null };
    res.json({ ok: true });
  } catch (error) {
    console.error('[admin/camisetas/tipo] Error:', error.message);
    res.status(502).json({ ok: false, error: 'No se pudo cambiar: ' + error.message });
  }
});

// Admin: borrar una camiseta subida.
app.post('/api/admin/camisetas/borrar', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const cfg = exigirCloudinary(res);
  if (!cfg) return;

  const id = String(req.body?.id || '');
  if (!id.startsWith(CLD_CARPETA + '/') || id.includes('..')) {
    return res.status(400).json({ ok: false, error: 'Identificador no válido.' });
  }

  try {
    const qs = new URLSearchParams();
    qs.append('public_ids[]', id);
    qs.set('invalidate', 'true');
    const resp = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/resources/image/upload?${qs}`,
      { method: 'DELETE', headers: { Authorization: authCloudinary(cfg) }, signal: AbortSignal.timeout(15000) }
    );
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data?.error?.message || `Cloudinary respondió ${resp.status}`);
    cacheCamisetasAdmin = { t: 0, datos: null };
    res.json({ ok: true });
  } catch (error) {
    console.error('[admin/camisetas/borrar] Error:', error.message);
    res.status(502).json({ ok: false, error: 'No se pudo borrar: ' + error.message });
  }
});

// ============================================================
// SALUD Y SEO
// ============================================================

app.get('/api/salud', (req, res) => {
  let escribible = false;
  try {
    fs.accessSync(DATA_DIR, fs.constants.W_OK);
    escribible = true;
  } catch (_) { /* sin permisos de escritura */ }

  res.json({
    ok: true,
    servicio: 'TrakeKits',
    datos: { persistente: ALMACENAMIENTO_PERSISTENTE, escribible, datosEnUpstash: USA_REDIS },
    email: { smtp: !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS), remitente: !!process.env.EMAIL_FROM }
  });
});

function urlBase(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const host = req.get('host');
  const proto = /^localhost|^127\./.test(host)
    ? 'http'
    : (req.get('x-forwarded-proto') || 'https').split(',')[0];
  return `${proto}://${host}`;
}

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${urlBase(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${urlBase(req)}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`);
});

// ============================================================
// CHAT DE SOPORTE (mensajes privados cliente <-> tienda)
// - Cada visitante tiene su propia conversación privada. La web guarda en el
//   navegador un código secreto (token) que solo conoce ese visitante.
// - Tú contestas desde trake_admin > pestaña "Mensajes".
// - Los datos van a Upstash (si está configurado) o a soporte.json.
// ============================================================

const SOPORTE_MAX_TEXTO = 1000;
const SOPORTE_MAX_MENSAJES = 300;
const SOPORTE_AVISO_CADA_MS = 15 * 60 * 1000; // como mucho 1 correo cada 15 min por conversación
const SOPORTE_VISTO_MS = 60 * 1000;           // si el cliente miró el chat hace menos de 1 min, no se le escribe por correo
const RE_ID_SOPORTE = /^[a-f0-9]{32}$/;
const RE_EMAIL = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,200}\.[^\s@<>"']{2,}$/;

// Evita que dos mensajes a la vez se pisen al guardar (una sola instancia del servidor).
let colaSoporte = Promise.resolve();
function enSerie(fn) {
  const r = colaSoporte.then(fn);
  colaSoporte = r.catch(() => {});
  return r;
}

// Última vez que cada cliente tuvo el chat abierto (solo en memoria, no hace falta guardarlo).
const SOPORTE_VISTOS = new Map();
setInterval(() => {
  const limite = Date.now() - 60 * 60 * 1000;
  for (const [k, v] of SOPORTE_VISTOS) if (v < limite) SOPORTE_VISTOS.delete(k);
}, 10 * 60 * 1000).unref();

async function leerConversaciones() {
  if (USA_REDIS) return parsearPedidosRedis(await redis(['HGETALL', REDIS_SOPORTE]));
  return leerJSONSeguro(SOPORTE_FILE);
}

async function leerConversacion(id) {
  if (!RE_ID_SOPORTE.test(String(id || ''))) return null;
  if (USA_REDIS) {
    const texto = await redis(['HGET', REDIS_SOPORTE, id]);
    return texto ? JSON.parse(texto) : null;
  }
  return leerJSONSeguro(SOPORTE_FILE).find(c => c.id === id) || null;
}

async function guardarConversacion(conv) {
  if (USA_REDIS) {
    await redis(['HSET', REDIS_SOPORTE, conv.id, JSON.stringify(conv)]);
    return;
  }
  const lista = leerJSONSeguro(SOPORTE_FILE);
  const i = lista.findIndex(c => c.id === conv.id);
  if (i >= 0) lista[i] = conv; else lista.push(conv);
  guardarJSONSeguro(SOPORTE_FILE, lista);
}

async function borrarConversacion(id) {
  if (!RE_ID_SOPORTE.test(String(id || ''))) return false;
  if (USA_REDIS) return (await redis(['HDEL', REDIS_SOPORTE, id])) === 1;
  const lista = leerJSONSeguro(SOPORTE_FILE);
  const resto = lista.filter(c => c.id !== id);
  if (resto.length === lista.length) return false;
  guardarJSONSeguro(SOPORTE_FILE, resto);
  return true;
}

function errorSoporte(status, mensaje) {
  const e = new Error(mensaje);
  e.status = status;
  return e;
}

function responderErrorSoporte(res, error, mensajePorDefecto) {
  if (error && error.status) return res.status(error.status).json({ ok: false, error: error.message });
  console.error('[soporte] Error:', error);
  res.status(500).json({ ok: false, error: mensajePorDefecto });
}

function mensajesPublicos(conv, desde = 0) {
  return (conv.mensajes || [])
    .filter(m => m.ts > desde)
    .map(m => ({ de: m.de, texto: m.texto, ts: m.ts }));
}

function urlWeb() {
  return String(process.env.SITE_URL || process.env.PUBLIC_URL || URL_WEB_POR_DEFECTO).replace(/\/$/, '');
}

// ---------------- Público: el cliente escribe y lee su conversación ----------------

app.post('/api/soporte/mensaje', async (req, res) => {
  try {
    if (superaLimite('soporte:' + req.ip, 30, 10 * 60 * 1000)) {
      return res.status(429).json({ ok: false, error: 'Estás enviando demasiados mensajes. Espera unos minutos.' });
    }

    const texto = String(req.body?.texto ?? '').trim().slice(0, SOPORTE_MAX_TEXTO);
    if (!texto) return res.status(400).json({ ok: false, error: 'Escribe un mensaje.' });

    const token = String(req.get('x-soporte-token') || req.body?.token || '');
    const nombre = String(req.body?.nombre ?? '').trim().slice(0, 60);
    const emailTexto = String(req.body?.email ?? '').trim().slice(0, 120);
    if (emailTexto && !RE_EMAIL.test(emailTexto)) {
      return res.status(400).json({ ok: false, error: 'Ese email no parece válido. Revísalo o déjalo en blanco.' });
    }

    const { conv, nueva, avisar } = await enSerie(async () => {
      let c = await leerConversacion(token);
      let esNueva = false;

      if (!c) {
        if (superaLimite('soporte-nuevo:' + req.ip, 5, 60 * 60 * 1000)) {
          throw errorSoporte(429, 'Has abierto demasiadas conversaciones seguidas. Inténtalo más tarde.');
        }
        c = { id: crypto.randomBytes(16).toString('hex'), creado: new Date().toLocaleString('es-ES'), creadoTs: Date.now(), nombre: '', email: '', noLeidos: 0, mensajes: [] };
        esNueva = true;
      }

      if ((c.mensajes || []).length >= SOPORTE_MAX_MENSAJES) {
        throw errorSoporte(400, 'Esta conversación es muy larga. Escríbenos a ' + EMAIL_TIENDA + '.');
      }

      if (nombre) c.nombre = nombre;
      if (emailTexto) c.email = emailTexto;

      const ahora = Date.now();
      c.mensajes.push({ de: 'cliente', texto, ts: ahora });
      c.ultimoTs = ahora;
      c.noLeidos = (c.noLeidos || 0) + 1;

      const debeAvisar = esNueva || ahora - (c.avisadoTs || 0) > SOPORTE_AVISO_CADA_MS;
      if (debeAvisar) c.avisadoTs = ahora;

      await guardarConversacion(c);
      SOPORTE_VISTOS.set(c.id, ahora);
      return { conv: c, nueva: esNueva, avisar: debeAvisar };
    });

    res.json({ ok: true, token: conv.id, nueva, mensajes: mensajesPublicos(conv) });

    // Aviso por correo a la tienda (en segundo plano: nunca afecta al cliente)
    if (avisar) {
      const quien = conv.nombre || 'Cliente sin nombre';
      const contacto = conv.email ? ` (${conv.email})` : '';
      const enlace = urlWeb() ? `${urlWeb()}/trake_admin.html` : 'trake_admin > Mensajes';
      enviarEmail(
        process.env.EMAIL_TO || EMAIL_TIENDA,
        `💬 Mensaje nuevo de ${quien} - TrakeKits`,
        `${quien}${contacto} te ha escrito en el chat de soporte:\n\n${texto}\n\nResponde desde: ${enlace} (pestaña Mensajes)`,
        '',
        `<p><strong>${escapeHTML(quien)}</strong>${escapeHTML(contacto)} te ha escrito en el chat de soporte:</p>
         <blockquote style="border-left:4px solid #0b1f3a;margin:12px 0;padding:6px 12px;background:#f5f5f5;">${escapeHTML(texto).replace(/\n/g, '<br>')}</blockquote>
         <p>Responde desde <strong>trake_admin → Mensajes</strong>.</p>`
      ).catch(e => console.error('[soporte] Aviso por correo fallido:', e.message));
    }
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudo enviar el mensaje. Inténtalo de nuevo.');
  }
});

app.get('/api/soporte/mensajes', async (req, res) => {
  try {
    if (superaLimite('soporte-leer:' + req.ip, 600, 10 * 60 * 1000)) {
      return res.status(429).json({ ok: false, error: 'Demasiadas consultas.' });
    }

    const token = String(req.get('x-soporte-token') || '');
    const desde = Math.max(0, Number(req.query.desde) || 0);
    const conv = await leerConversacion(token);

    // Si el token no existe (o se borró la conversación) el cliente empezará una nueva.
    if (!conv) return res.json({ ok: true, existe: false, mensajes: [] });

    // Solo anotamos que el cliente está mirando si la ventana está abierta (abierto=1).
    if (req.query.abierto === '1') SOPORTE_VISTOS.set(conv.id, Date.now());

    res.set('Cache-Control', 'no-store');
    res.json({ ok: true, existe: true, mensajes: mensajesPublicos(conv, desde) });
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudieron leer los mensajes.');
  }
});

// ---------------- Admin: bandeja de mensajes ----------------

app.get('/api/admin/soporte', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;

    const lista = (await leerConversaciones())
      .map(c => {
        const ultimo = (c.mensajes || [])[(c.mensajes || []).length - 1] || {};
        return {
          id: c.id,
          nombre: c.nombre || '',
          email: c.email || '',
          creado: c.creado || '',
          ultimoTs: c.ultimoTs || 0,
          noLeidos: c.noLeidos || 0,
          ultimoDe: ultimo.de || '',
          ultimoTexto: String(ultimo.texto || '').slice(0, 90)
        };
      })
      .sort((a, b) => b.ultimoTs - a.ultimoTs);

    res.set('Cache-Control', 'no-store');
    res.json({ ok: true, conversaciones: lista, noLeidos: lista.reduce((s, c) => s + (c.noLeidos > 0 ? 1 : 0), 0) });
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudo leer la bandeja.');
  }
});

app.get('/api/admin/soporte/:id', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;

    const conv = await enSerie(async () => {
      const c = await leerConversacion(req.params.id);
      if (c && c.noLeidos) {
        c.noLeidos = 0;
        await guardarConversacion(c);
      }
      return c;
    });
    if (!conv) return res.status(404).json({ ok: false, error: 'Conversación no encontrada.' });

    res.set('Cache-Control', 'no-store');
    res.json({ ok: true, conversacion: conv });
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudo abrir la conversación.');
  }
});

app.post('/api/admin/soporte/:id/responder', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;

    const texto = String(req.body?.texto ?? '').trim().slice(0, 2000);
    if (!texto) return res.status(400).json({ ok: false, error: 'Escribe la respuesta.' });

    const conv = await enSerie(async () => {
      const c = await leerConversacion(req.params.id);
      if (!c) throw errorSoporte(404, 'Conversación no encontrada (puede que se haya borrado).');
      const ahora = Date.now();
      c.mensajes.push({ de: 'tienda', texto, ts: ahora });
      c.ultimoTs = ahora;
      c.noLeidos = 0;
      await guardarConversacion(c);
      return c;
    });

    // Si el cliente dejó su email y no tiene el chat abierto, se le avisa por correo.
    let correo = { ok: false, motivo: conv.email ? 'el cliente tiene el chat abierto' : 'el cliente no dejó email' };
    const visto = SOPORTE_VISTOS.get(conv.id) || 0;
    if (conv.email && Date.now() - visto > SOPORTE_VISTO_MS) {
      const web = urlWeb();
      correo = await enviarEmail(
        conv.email,
        'Tienes una respuesta de TrakeKits 💬',
        `¡Hola${conv.nombre ? ' ' + conv.nombre : ''}!\n\nTe hemos respondido en el chat de soporte:\n\n${texto}\n\n${web ? 'Puedes seguir la conversación en ' + web + ' (botón de chat, abajo a la izquierda).' : 'Puedes seguir la conversación desde el chat de la web.'}\n\n- TrakeKits`,
        conv.nombre || '',
        `<p>¡Hola${conv.nombre ? ' ' + escapeHTML(conv.nombre) : ''}!</p>
         <p>Te hemos respondido en el chat de soporte:</p>
         <blockquote style="border-left:4px solid #0b1f3a;margin:12px 0;padding:6px 12px;background:#f5f5f5;">${escapeHTML(texto).replace(/\n/g, '<br>')}</blockquote>
         <p>${web ? `Puedes seguir la conversación en <a href="${escapeHTML(web)}">${escapeHTML(web)}</a> (botón de chat, abajo a la izquierda).` : 'Puedes seguir la conversación desde el chat de la web.'}</p>
         <p>- TrakeKits</p>`
      );
    }

    res.json({ ok: true, conversacion: conv, correo });
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudo enviar la respuesta.');
  }
});

app.delete('/api/admin/soporte/:id', async (req, res) => {
  try {
    if (!comprobarAdmin(req, res)) return;
    const borrada = await enSerie(() => borrarConversacion(req.params.id));
    if (!borrada) return res.status(404).json({ ok: false, error: 'Conversación no encontrada.' });
    res.json({ ok: true });
  } catch (error) {
    responderErrorSoporte(res, error, 'No se pudo borrar la conversación.');
  }
});

// ============================================================
// RUTA PRINCIPAL
// ============================================================

// ============================================================
// CONTADOR DE VISITAS
// - La web llama a POST /api/visita cada vez que alguien abre la web.
// - "Únicos" = personas distintas ese día (por un identificador anónimo del navegador).
// - Se guarda por día (hora de España) y de dónde vienen (Instagram, TikTok, Google...).
// - Con Upstash se guarda en Redis; si no, en visitas.json.
// ============================================================

const VISITAS_FILE = path.join(DATA_DIR, 'visitas.json');
const REDIS_VISITAS = 'trakeballer:visitas'; // hash: "AAAA-MM-DD:v", "AAAA-MM-DD:u", "AAAA-MM-DD:o:origen"
const ORIGENES_VISITA = ['instagram', 'tiktok', 'youtube', 'google', 'whatsapp', 'facebook', 'otra web', 'directo'];
const UNICOS_MEMORIA = new Map(); // fecha -> Set de ids (si no hay Redis)

function fechaEspana(fecha = new Date()) {
  return fecha.toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' }); // AAAA-MM-DD
}

function origenVisita(referrer, utm) {
  const texto = `${utm || ''} ${referrer || ''}`.toLowerCase();
  if (/instagram|ig\b|l\.instagram/.test(texto)) return 'instagram';
  if (/tiktok/.test(texto)) return 'tiktok';
  if (/youtube|youtu\.be/.test(texto)) return 'youtube';
  if (/google/.test(texto)) return 'google';
  if (/whatsapp|wa\.me/.test(texto)) return 'whatsapp';
  if (/facebook|fb\.|messenger/.test(texto)) return 'facebook';
  if (String(referrer || '').trim() && !/suga\.run|trakeballer|trakekits/.test(texto)) return 'otra web';
  return 'directo';
}

const ES_BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|headless|lighthouse|curl|wget|python|node-fetch|axios/i;

// País de la visita: primero la cabecera de país que ponga el proxy (Cloudflare u otros);
// si no hay, se deduce de la zona horaria del navegador (Europe/Madrid -> ES) o, en último
// caso, del idioma (es-AR -> AR). "ZZ" = desconocido.
const ZONA_PAIS = {"Europe/Andorra":"AD","Asia/Dubai":"AE","Asia/Kabul":"AF","America/Antigua":"AG","America/Anguilla":"AI","Europe/Tirane":"AL","Asia/Yerevan":"AM","Africa/Luanda":"AO","Antarctica/McMurdo":"AQ","Antarctica/Casey":"AQ","Antarctica/Davis":"AQ","Antarctica/DumontDUrville":"AQ","Antarctica/Mawson":"AQ","Antarctica/Palmer":"AQ","Antarctica/Rothera":"AQ","Antarctica/Syowa":"AQ","Antarctica/Troll":"AQ","Antarctica/Vostok":"AQ","America/Argentina/Buenos_Aires":"AR","America/Argentina/Cordoba":"AR","America/Argentina/Salta":"AR","America/Argentina/Jujuy":"AR","America/Argentina/Tucuman":"AR","America/Argentina/Catamarca":"AR","America/Argentina/La_Rioja":"AR","America/Argentina/San_Juan":"AR","America/Argentina/Mendoza":"AR","America/Argentina/San_Luis":"AR","America/Argentina/Rio_Gallegos":"AR","America/Argentina/Ushuaia":"AR","Pacific/Pago_Pago":"AS","Europe/Vienna":"AT","Australia/Lord_Howe":"AU","Antarctica/Macquarie":"AU","Australia/Hobart":"AU","Australia/Melbourne":"AU","Australia/Sydney":"AU","Australia/Broken_Hill":"AU","Australia/Brisbane":"AU","Australia/Lindeman":"AU","Australia/Adelaide":"AU","Australia/Darwin":"AU","Australia/Perth":"AU","Australia/Eucla":"AU","America/Aruba":"AW","Europe/Mariehamn":"AX","Asia/Baku":"AZ","Europe/Sarajevo":"BA","America/Barbados":"BB","Asia/Dhaka":"BD","Europe/Brussels":"BE","Africa/Ouagadougou":"BF","Europe/Sofia":"BG","Asia/Bahrain":"BH","Africa/Bujumbura":"BI","Africa/Porto-Novo":"BJ","America/St_Barthelemy":"BL","Atlantic/Bermuda":"BM","Asia/Brunei":"BN","America/La_Paz":"BO","America/Kralendijk":"BQ","America/Noronha":"BR","America/Belem":"BR","America/Fortaleza":"BR","America/Recife":"BR","America/Araguaina":"BR","America/Maceio":"BR","America/Bahia":"BR","America/Sao_Paulo":"BR","America/Campo_Grande":"BR","America/Cuiaba":"BR","America/Santarem":"BR","America/Porto_Velho":"BR","America/Boa_Vista":"BR","America/Manaus":"BR","America/Eirunepe":"BR","America/Rio_Branco":"BR","America/Nassau":"BS","Asia/Thimphu":"BT","Africa/Gaborone":"BW","Europe/Minsk":"BY","America/Belize":"BZ","America/St_Johns":"CA","America/Halifax":"CA","America/Glace_Bay":"CA","America/Moncton":"CA","America/Goose_Bay":"CA","America/Blanc-Sablon":"CA","America/Toronto":"CA","America/Iqaluit":"CA","America/Atikokan":"CA","America/Winnipeg":"CA","America/Resolute":"CA","America/Rankin_Inlet":"CA","America/Regina":"CA","America/Swift_Current":"CA","America/Edmonton":"CA","America/Cambridge_Bay":"CA","America/Inuvik":"CA","America/Vancouver":"CA","America/Creston":"CA","America/Dawson_Creek":"CA","America/Fort_Nelson":"CA","America/Whitehorse":"CA","America/Dawson":"CA","Indian/Cocos":"CC","Africa/Kinshasa":"CD","Africa/Lubumbashi":"CD","Africa/Bangui":"CF","Africa/Brazzaville":"CG","Europe/Zurich":"CH","Africa/Abidjan":"CI","Pacific/Rarotonga":"CK","America/Santiago":"CL","America/Coyhaique":"CL","America/Punta_Arenas":"CL","Pacific/Easter":"CL","Africa/Douala":"CM","Asia/Shanghai":"CN","Asia/Urumqi":"CN","America/Bogota":"CO","America/Costa_Rica":"CR","America/Havana":"CU","Atlantic/Cape_Verde":"CV","America/Curacao":"CW","Indian/Christmas":"CX","Asia/Nicosia":"CY","Asia/Famagusta":"CY","Europe/Prague":"CZ","Europe/Berlin":"DE","Europe/Busingen":"DE","Africa/Djibouti":"DJ","Europe/Copenhagen":"DK","America/Dominica":"DM","America/Santo_Domingo":"DO","Africa/Algiers":"DZ","America/Guayaquil":"EC","Pacific/Galapagos":"EC","Europe/Tallinn":"EE","Africa/Cairo":"EG","Africa/El_Aaiun":"EH","Africa/Asmara":"ER","Europe/Madrid":"ES","Africa/Ceuta":"ES","Atlantic/Canary":"ES","Africa/Addis_Ababa":"ET","Europe/Helsinki":"FI","Pacific/Fiji":"FJ","Atlantic/Stanley":"FK","Pacific/Chuuk":"FM","Pacific/Pohnpei":"FM","Pacific/Kosrae":"FM","Atlantic/Faroe":"FO","Europe/Paris":"FR","Africa/Libreville":"GA","Europe/London":"GB","America/Grenada":"GD","Asia/Tbilisi":"GE","America/Cayenne":"GF","Europe/Guernsey":"GG","Africa/Accra":"GH","Europe/Gibraltar":"GI","America/Nuuk":"GL","America/Danmarkshavn":"GL","America/Scoresbysund":"GL","America/Thule":"GL","Africa/Banjul":"GM","Africa/Conakry":"GN","America/Guadeloupe":"GP","Africa/Malabo":"GQ","Europe/Athens":"GR","Atlantic/South_Georgia":"GS","America/Guatemala":"GT","Pacific/Guam":"GU","Africa/Bissau":"GW","America/Guyana":"GY","Asia/Hong_Kong":"HK","America/Tegucigalpa":"HN","Europe/Zagreb":"HR","America/Port-au-Prince":"HT","Europe/Budapest":"HU","Asia/Jakarta":"ID","Asia/Pontianak":"ID","Asia/Makassar":"ID","Asia/Jayapura":"ID","Europe/Dublin":"IE","Asia/Jerusalem":"IL","Europe/Isle_of_Man":"IM","Asia/Kolkata":"IN","Indian/Chagos":"IO","Asia/Baghdad":"IQ","Asia/Tehran":"IR","Atlantic/Reykjavik":"IS","Europe/Rome":"IT","Europe/Jersey":"JE","America/Jamaica":"JM","Asia/Amman":"JO","Asia/Tokyo":"JP","Africa/Nairobi":"KE","Asia/Bishkek":"KG","Asia/Phnom_Penh":"KH","Pacific/Tarawa":"KI","Pacific/Kanton":"KI","Pacific/Kiritimati":"KI","Indian/Comoro":"KM","America/St_Kitts":"KN","Asia/Pyongyang":"KP","Asia/Seoul":"KR","Asia/Kuwait":"KW","America/Cayman":"KY","Asia/Almaty":"KZ","Asia/Qyzylorda":"KZ","Asia/Qostanay":"KZ","Asia/Aqtobe":"KZ","Asia/Aqtau":"KZ","Asia/Atyrau":"KZ","Asia/Oral":"KZ","Asia/Vientiane":"LA","Asia/Beirut":"LB","America/St_Lucia":"LC","Europe/Vaduz":"LI","Asia/Colombo":"LK","Africa/Monrovia":"LR","Africa/Maseru":"LS","Europe/Vilnius":"LT","Europe/Luxembourg":"LU","Europe/Riga":"LV","Africa/Tripoli":"LY","Africa/Casablanca":"MA","Europe/Monaco":"MC","Europe/Chisinau":"MD","Europe/Podgorica":"ME","America/Marigot":"MF","Indian/Antananarivo":"MG","Pacific/Majuro":"MH","Pacific/Kwajalein":"MH","Europe/Skopje":"MK","Africa/Bamako":"ML","Asia/Yangon":"MM","Asia/Ulaanbaatar":"MN","Asia/Hovd":"MN","Asia/Macau":"MO","Pacific/Saipan":"MP","America/Martinique":"MQ","Africa/Nouakchott":"MR","America/Montserrat":"MS","Europe/Malta":"MT","Indian/Mauritius":"MU","Indian/Maldives":"MV","Africa/Blantyre":"MW","America/Mexico_City":"MX","America/Cancun":"MX","America/Merida":"MX","America/Monterrey":"MX","America/Matamoros":"MX","America/Chihuahua":"MX","America/Ciudad_Juarez":"MX","America/Ojinaga":"MX","America/Mazatlan":"MX","America/Bahia_Banderas":"MX","America/Hermosillo":"MX","America/Tijuana":"MX","Asia/Kuala_Lumpur":"MY","Asia/Kuching":"MY","Africa/Maputo":"MZ","Africa/Windhoek":"NA","Pacific/Noumea":"NC","Africa/Niamey":"NE","Pacific/Norfolk":"NF","Africa/Lagos":"NG","America/Managua":"NI","Europe/Amsterdam":"NL","Europe/Oslo":"NO","Asia/Kathmandu":"NP","Pacific/Nauru":"NR","Pacific/Niue":"NU","Pacific/Auckland":"NZ","Pacific/Chatham":"NZ","Asia/Muscat":"OM","America/Panama":"PA","America/Lima":"PE","Pacific/Tahiti":"PF","Pacific/Marquesas":"PF","Pacific/Gambier":"PF","Pacific/Port_Moresby":"PG","Pacific/Bougainville":"PG","Asia/Manila":"PH","Asia/Karachi":"PK","Europe/Warsaw":"PL","America/Miquelon":"PM","Pacific/Pitcairn":"PN","America/Puerto_Rico":"PR","Asia/Gaza":"PS","Asia/Hebron":"PS","Europe/Lisbon":"PT","Atlantic/Madeira":"PT","Atlantic/Azores":"PT","Pacific/Palau":"PW","America/Asuncion":"PY","Asia/Qatar":"QA","Indian/Reunion":"RE","Europe/Bucharest":"RO","Europe/Belgrade":"RS","Europe/Kaliningrad":"RU","Europe/Moscow":"RU","Europe/Simferopol":"UA","Europe/Kirov":"RU","Europe/Volgograd":"RU","Europe/Astrakhan":"RU","Europe/Saratov":"RU","Europe/Ulyanovsk":"RU","Europe/Samara":"RU","Asia/Yekaterinburg":"RU","Asia/Omsk":"RU","Asia/Novosibirsk":"RU","Asia/Barnaul":"RU","Asia/Tomsk":"RU","Asia/Novokuznetsk":"RU","Asia/Krasnoyarsk":"RU","Asia/Irkutsk":"RU","Asia/Chita":"RU","Asia/Yakutsk":"RU","Asia/Khandyga":"RU","Asia/Vladivostok":"RU","Asia/Ust-Nera":"RU","Asia/Magadan":"RU","Asia/Sakhalin":"RU","Asia/Srednekolymsk":"RU","Asia/Kamchatka":"RU","Asia/Anadyr":"RU","Africa/Kigali":"RW","Asia/Riyadh":"SA","Pacific/Guadalcanal":"SB","Indian/Mahe":"SC","Africa/Khartoum":"SD","Europe/Stockholm":"SE","Asia/Singapore":"SG","Atlantic/St_Helena":"SH","Europe/Ljubljana":"SI","Arctic/Longyearbyen":"SJ","Europe/Bratislava":"SK","Africa/Freetown":"SL","Europe/San_Marino":"SM","Africa/Dakar":"SN","Africa/Mogadishu":"SO","America/Paramaribo":"SR","Africa/Juba":"SS","Africa/Sao_Tome":"ST","America/El_Salvador":"SV","America/Lower_Princes":"SX","Asia/Damascus":"SY","Africa/Mbabane":"SZ","America/Grand_Turk":"TC","Africa/Ndjamena":"TD","Indian/Kerguelen":"TF","Africa/Lome":"TG","Asia/Bangkok":"TH","Asia/Dushanbe":"TJ","Pacific/Fakaofo":"TK","Asia/Dili":"TL","Asia/Ashgabat":"TM","Africa/Tunis":"TN","Pacific/Tongatapu":"TO","Europe/Istanbul":"TR","America/Port_of_Spain":"TT","Pacific/Funafuti":"TV","Asia/Taipei":"TW","Africa/Dar_es_Salaam":"TZ","Europe/Kyiv":"UA","Africa/Kampala":"UG","Pacific/Midway":"UM","Pacific/Wake":"UM","America/New_York":"US","America/Detroit":"US","America/Kentucky/Louisville":"US","America/Kentucky/Monticello":"US","America/Indiana/Indianapolis":"US","America/Indiana/Vincennes":"US","America/Indiana/Winamac":"US","America/Indiana/Marengo":"US","America/Indiana/Petersburg":"US","America/Indiana/Vevay":"US","America/Chicago":"US","America/Indiana/Tell_City":"US","America/Indiana/Knox":"US","America/Menominee":"US","America/North_Dakota/Center":"US","America/North_Dakota/New_Salem":"US","America/North_Dakota/Beulah":"US","America/Denver":"US","America/Boise":"US","America/Phoenix":"US","America/Los_Angeles":"US","America/Anchorage":"US","America/Juneau":"US","America/Sitka":"US","America/Metlakatla":"US","America/Yakutat":"US","America/Nome":"US","America/Adak":"US","Pacific/Honolulu":"US","America/Montevideo":"UY","Asia/Samarkand":"UZ","Asia/Tashkent":"UZ","Europe/Vatican":"VA","America/St_Vincent":"VC","America/Caracas":"VE","America/Tortola":"VG","America/St_Thomas":"VI","Asia/Ho_Chi_Minh":"VN","Pacific/Efate":"VU","Pacific/Wallis":"WF","Pacific/Apia":"WS","Asia/Aden":"YE","Indian/Mayotte":"YT","Africa/Johannesburg":"ZA","Africa/Lusaka":"ZM","Africa/Harare":"ZW"};
function paisVisita(req) {
  for (const cab of ['cf-ipcountry', 'x-country-code', 'x-vercel-ip-country', 'cloudfront-viewer-country', 'x-appengine-country', 'x-client-geo-country']) {
    const v = String(req.get(cab) || '').trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(v) && v !== 'XX' && v !== 'T1') return v;
  }
  const zona = String((req.body && req.body.tz) || '');
  if (ZONA_PAIS[zona]) return ZONA_PAIS[zona];
  const idioma = String((req.body && req.body.idioma) || '').match(/^[a-z]{2,3}[-_]([A-Za-z]{2})$/);
  if (idioma) return idioma[1].toUpperCase();
  return 'ZZ';
}

async function sumarVisita(fecha, idVisitante, origen, pais = 'ZZ') {
  if (USA_REDIS) {
    await redis(['HINCRBY', REDIS_VISITAS, `${fecha}:v`, 1]);
    await redis(['HINCRBY', REDIS_VISITAS, `${fecha}:o:${origen}`, 1]);
    await redis(['HINCRBY', REDIS_VISITAS, `${fecha}:p:${pais}`, 1]);
    if (idVisitante) {
      const claveSet = `${REDIS_VISITAS}:u:${fecha}`;
      const nuevo = await redis(['SADD', claveSet, idVisitante]);
      await redis(['EXPIRE', claveSet, 3 * 24 * 60 * 60]);
      if (nuevo === 1) await redis(['HINCRBY', REDIS_VISITAS, `${fecha}:u`, 1]);
    }
    return;
  }

  const datos = leerJSONObjeto(VISITAS_FILE);
  const sumar = campo => { datos[campo] = (Number(datos[campo]) || 0) + 1; };
  sumar(`${fecha}:v`);
  sumar(`${fecha}:o:${origen}`);
  sumar(`${fecha}:p:${pais}`);

  if (idVisitante) {
    if (!UNICOS_MEMORIA.has(fecha)) {
      UNICOS_MEMORIA.clear(); // solo hace falta el día de hoy
      UNICOS_MEMORIA.set(fecha, new Set());
    }
    const vistos = UNICOS_MEMORIA.get(fecha);
    if (!vistos.has(idVisitante)) {
      vistos.add(idVisitante);
      sumar(`${fecha}:u`);
    }
  }
  fs.writeFileSync(VISITAS_FILE, JSON.stringify(datos));
}

function leerJSONObjeto(archivo) {
  try {
    const datos = JSON.parse(fs.readFileSync(archivo, 'utf8'));
    return datos && typeof datos === 'object' && !Array.isArray(datos) ? datos : {};
  } catch (_) {
    return {};
  }
}

async function leerVisitas() {
  const plano = USA_REDIS ? await redis(['HGETALL', REDIS_VISITAS]) : null;
  const datos = {};
  if (Array.isArray(plano)) {
    for (let i = 0; i < plano.length; i += 2) datos[plano[i]] = Number(plano[i + 1]) || 0;
  } else if (plano && typeof plano === 'object') {
    Object.assign(datos, plano);
  } else if (!USA_REDIS) {
    Object.assign(datos, leerJSONObjeto(VISITAS_FILE));
  }
  return datos;
}

app.post('/api/visita', async (req, res) => {
  res.json({ ok: true }); // se responde ya: contar nunca debe frenar la web
  try {
    const ua = String(req.get('user-agent') || '');
    if (!ua || ES_BOT.test(ua)) return;
    if (superaLimite('visita:' + req.ip, 120, 60 * 60 * 1000)) return; // máx. 120 por hora y conexión (evita trampas)

    const idVisitante = String((req.body && req.body.id) || '').replace(/[^\w-]/g, '').slice(0, 64);
    const origen = origenVisita(req.body && req.body.referrer, req.body && req.body.utm);
    await sumarVisita(fechaEspana(), idVisitante, origen, paisVisita(req));
  } catch (error) {
    console.error('[visitas] No se pudo contar la visita:', error.message);
  }
});

// ---------------- Competiciones (descuento automático) ----------------
// Público: la web lo pide para marcar las camisetas con descuento
app.get('/api/competiciones', (req, res) => {
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ ok: true, ...COMPETICIONES });
});

app.get('/api/admin/competiciones', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const actual = await cargarCompeticiones();
  res.json({ ok: true, ...actual, almacenamientoPersistente: USA_REDIS || ALMACENAMIENTO_PERSISTENTE });
});

app.post('/api/admin/competiciones', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  const nueva = validarConfigCompeticiones({ ...req.body, actualizado: new Date().toISOString(), origen: 'panel' });
  if (!nueva) return res.status(400).json({ ok: false, error: 'Datos no válidos.' });
  try {
    if (USA_REDIS) await redis(['SET', REDIS_COMPETICIONES, JSON.stringify(nueva)]);
    else fs.writeFileSync(COMPETICIONES_PANEL_FILE, JSON.stringify(nueva, null, 2));
    COMPETICIONES = nueva;
    res.json({ ok: true, ...nueva });
  } catch (error) {
    console.error('[competiciones] No se pudo guardar:', error);
    res.status(500).json({ ok: false, error: 'No se pudo guardar.' });
  }
});

app.get('/api/admin/visitas', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  try {
    const datos = await leerVisitas();

    // Últimos 30 días (de más antiguo a hoy), aunque algún día tenga 0
    const dias = [];
    for (let i = 29; i >= 0; i--) {
      const fecha = fechaEspana(new Date(Date.now() - i * 24 * 60 * 60 * 1000));
      dias.push({ fecha, visitas: Number(datos[`${fecha}:v`]) || 0, unicos: Number(datos[`${fecha}:u`]) || 0, origenes: {}, paises: {} });
    }
    const porFecha = new Map(dias.map(d => [d.fecha, d]));

    let total = 0;
    const origenes30 = {};
    const fechas30 = new Set(dias.map(d => d.fecha));
    Object.entries(datos).forEach(([campo, valor]) => {
      const partes = campo.split(':');
      if (partes[1] === 'v') total += Number(valor) || 0;
      if (partes[1] === 'o' && fechas30.has(partes[0])) {
        origenes30[partes[2]] = (origenes30[partes[2]] || 0) + (Number(valor) || 0);
      }
      // Desglose por día (para ver hoy, ayer, 7 días o 30 días en el panel)
      const dia = porFecha.get(partes[0]);
      if (dia && partes[1] === 'o') dia.origenes[partes[2]] = Number(valor) || 0;
      if (dia && partes[1] === 'p') dia.paises[partes[2]] = Number(valor) || 0;
    });

    const suma = lista => lista.reduce((s, d) => s + d.visitas, 0);
    res.json({
      ok: true,
      hoy: dias[29],
      ayer: dias[28],
      ultimos7: suma(dias.slice(-7)),
      ultimos30: suma(dias),
      total,
      dias,
      origenes: ORIGENES_VISITA.map(o => ({ origen: o, visitas: origenes30[o] || 0 })).filter(o => o.visitas > 0),
      almacenamientoPersistente: USA_REDIS || ALMACENAMIENTO_PERSISTENTE
    });
  } catch (error) {
    console.error('[visitas] Error leyendo visitas:', error);
    res.status(500).json({ ok: false, error: 'No se pudieron leer las visitas.' });
  }
});

// ---------------- SEO: robots.txt y sitemap.xml ----------------
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /trake_admin.html\nDisallow: /admin-descuentos.html\nDisallow: /api/\n\nSitemap: ${urlWeb()}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const hoy = new Date().toISOString().slice(0, 10);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${urlWeb()}/</loc><lastmod>${hoy}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>
</urlset>`);
});

// Panel de administración (todo en uno): /admin
// ---------------- Conversor de monedas (solo informativo: se cobra siempre en euros) ----------------
// País -> moneda. Los que no salen aquí (y la zona euro) ven solo euros.
const MONEDA_PAIS = {
  US: 'USD', PR: 'USD', EC: 'USD', SV: 'USD', PA: 'USD', GB: 'GBP', CH: 'CHF', LI: 'CHF',
  MX: 'MXN', AR: 'ARS', CO: 'COP', CL: 'CLP', PE: 'PEN', UY: 'UYU', PY: 'PYG', BO: 'BOB',
  VE: 'USD', DO: 'DOP', GT: 'GTQ', HN: 'HNL', NI: 'NIO', CR: 'CRC', CU: 'USD', BR: 'BRL',
  CA: 'CAD', AU: 'AUD', NZ: 'NZD', JP: 'JPY', CN: 'CNY', KR: 'KRW', IN: 'INR',
  MA: 'MAD', DZ: 'DZD', TN: 'TND', EG: 'EGP', NG: 'NGN', ZA: 'ZAR', SN: 'XOF', CI: 'XOF', ML: 'XOF', CM: 'XAF',
  SE: 'SEK', NO: 'NOK', DK: 'DKK', IS: 'ISK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', BG: 'BGN',
  RS: 'RSD', BA: 'BAM', MK: 'MKD', AL: 'ALL', UA: 'UAH', MD: 'MDL', GE: 'GEL', AM: 'AMD', TR: 'TRY',
  RU: 'RUB', AE: 'AED', SA: 'SAR', QA: 'QAR', KW: 'KWD', IL: 'ILS', PH: 'PHP', ID: 'IDR', TH: 'THB',
  MY: 'MYR', SG: 'SGD', HK: 'HKD'
};
// Por si no se puede consultar el cambio del día (aprox. diciembre 2026)
const TASAS_RESERVA = {
  EUR: 1, USD: 1.08, GBP: 0.85, CHF: 0.94, MXN: 21, ARS: 1250, COP: 4500, CLP: 1020, PEN: 4.05, UYU: 45,
  PYG: 8400, BOB: 7.45, DOP: 66, GTQ: 8.3, HNL: 27, NIO: 39.6, CRC: 550, BRL: 6.1, CAD: 1.5, AUD: 1.65,
  NZD: 1.82, JPY: 165, CNY: 7.8, KRW: 1500, INR: 92, MAD: 10.8, DZD: 145, TND: 3.35, EGP: 53, NGN: 1700,
  ZAR: 19.5, XOF: 655.96, XAF: 655.96, SEK: 11.4, NOK: 11.8, DKK: 7.46, ISK: 150, PLN: 4.3, CZK: 25,
  HUF: 400, RON: 4.97, BGN: 1.96, RSD: 117, BAM: 1.96, MKD: 61.5, ALL: 100, UAH: 45, MDL: 19.5, GEL: 3,
  AMD: 420, TRY: 38, RUB: 100, AED: 3.97, SAR: 4.05, QAR: 3.93, KWD: 0.33, ILS: 4, PHP: 62, IDR: 17500,
  THB: 37, MYR: 4.8, SGD: 1.45, HKD: 8.4
};
let TASAS_CACHE = { tasas: TASAS_RESERVA, fecha: null, fuente: 'reserva', hasta: 0 };

async function tasasDelDia() {
  if (Date.now() < TASAS_CACHE.hasta) return TASAS_CACHE;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const r = await fetch('https://open.er-api.com/v6/latest/EUR', { signal: ctrl.signal });
    clearTimeout(t);
    const datos = await r.json();
    if (!r.ok || datos.result !== 'success' || !datos.rates) throw new Error('respuesta no válida');
    const tasas = { EUR: 1 };
    Object.keys(TASAS_RESERVA).forEach(m => {
      const v = Number(datos.rates[m]);
      tasas[m] = v > 0 ? v : TASAS_RESERVA[m];
    });
    TASAS_CACHE = { tasas, fecha: datos.time_last_update_utc || new Date().toUTCString(), fuente: 'open.er-api.com', hasta: Date.now() + 12 * 60 * 60 * 1000 };
  } catch (error) {
    console.error('[moneda] No se pudo actualizar el cambio, uso el de reserva:', error.message);
    TASAS_CACHE = { ...TASAS_CACHE, hasta: Date.now() + 30 * 60 * 1000 }; // reintenta en 30 min
  }
  return TASAS_CACHE;
}

app.get('/api/moneda', async (req, res) => {
  const pais = paisVisita({ get: n => req.get(n), body: { tz: req.query.tz, idioma: req.query.idioma } });
  const { tasas, fecha, fuente } = await tasasDelDia();
  res.set('Cache-Control', 'private, max-age=3600');
  res.json({ ok: true, pais, moneda: MONEDA_PAIS[pais] || 'EUR', tasas, fecha, fuente });
});

// ---------------- Tracker: qué camisetas busca y mira la gente ----------------
const TRACKER_FILE = path.join(DATA_DIR, 'tracker.json');
const REDIS_TRACKER = 'trakeballer:tracker'; // hash: "AAAA-MM-DD|tipo|texto" -> veces
const TIPOS_TRACKER = ['busqueda', 'sinresultado', 'vista', 'carrito'];
let ultimaLimpiezaTracker = 0;

function limpiarTextoTracker(texto) {
  return String(texto || '')
    .replace(/[|<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 70);
}

app.post('/api/track', async (req, res) => {
  res.json({ ok: true }); // se responde ya: nunca debe frenar la web
  try {
    const ua = String(req.get('user-agent') || '');
    if (!ua || ES_BOT.test(ua)) return;
    if (superaLimite('track:' + req.ip, 300, 60 * 60 * 1000)) return;
    const tipo = String((req.body && req.body.tipo) || '');
    if (!TIPOS_TRACKER.includes(tipo)) return;
    let texto = limpiarTextoTracker(req.body && req.body.texto);
    if (tipo === 'busqueda' || tipo === 'sinresultado') texto = texto.toLowerCase();
    if (texto.length < 2) return;
    const campo = `${fechaEspana()}|${tipo}|${texto}`;
    if (USA_REDIS) {
      await redis(['HINCRBY', REDIS_TRACKER, campo, 1]);
    } else {
      const datos = leerJSONObjeto(TRACKER_FILE);
      datos[campo] = (Number(datos[campo]) || 0) + 1;
      fs.writeFileSync(TRACKER_FILE, JSON.stringify(datos));
    }
  } catch (error) {
    console.error('[tracker] No se pudo guardar:', error.message);
  }
});

async function leerTracker() {
  if (!USA_REDIS) return leerJSONObjeto(TRACKER_FILE);
  const plano = await redis(['HGETALL', REDIS_TRACKER]);
  const datos = {};
  if (Array.isArray(plano)) for (let i = 0; i < plano.length; i += 2) datos[plano[i]] = Number(plano[i + 1]) || 0;
  else if (plano && typeof plano === 'object') Object.assign(datos, plano);
  return datos;
}

// Borra lo de hace más de 90 días (una vez al día como mucho)
async function limpiarTrackerViejo(datos) {
  if (Date.now() - ultimaLimpiezaTracker < 24 * 60 * 60 * 1000) return;
  ultimaLimpiezaTracker = Date.now();
  const limite = fechaEspana(new Date(Date.now() - 90 * 24 * 60 * 60 * 1000));
  const viejos = Object.keys(datos).filter(c => c.split('|')[0] < limite);
  if (!viejos.length) return;
  if (USA_REDIS) {
    for (let i = 0; i < viejos.length; i += 200) await redis(['HDEL', REDIS_TRACKER, ...viejos.slice(i, i + 200)]);
  } else {
    viejos.forEach(c => delete datos[c]);
    fs.writeFileSync(TRACKER_FILE, JSON.stringify(datos));
  }
}

app.get('/api/admin/tracker', async (req, res) => {
  if (!comprobarAdmin(req, res)) return;
  try {
    const datos = await leerTracker();
    limpiarTrackerViejo(datos).catch(e => console.error('[tracker] limpieza:', e.message));
    const dias = Math.min(90, Math.max(1, parseInt(req.query.dias, 10) || 7));
    const ayer = req.query.dias === 'ayer';
    const fechas = new Set();
    if (ayer) fechas.add(fechaEspana(new Date(Date.now() - 24 * 60 * 60 * 1000)));
    else for (let i = 0; i < dias; i++) fechas.add(fechaEspana(new Date(Date.now() - i * 24 * 60 * 60 * 1000)));

    const listas = Object.fromEntries(TIPOS_TRACKER.map(t => [t, {}]));
    const porDia = {};
    Object.entries(datos).forEach(([campo, valor]) => {
      const [fecha, tipo, ...resto] = campo.split('|');
      if (!fechas.has(fecha) || !listas[tipo]) return;
      const texto = resto.join('|');
      const n = Number(valor) || 0;
      listas[tipo][texto] = (listas[tipo][texto] || 0) + n;
      porDia[fecha] = porDia[fecha] || { busqueda: 0, vista: 0, carrito: 0 };
      if (tipo === 'busqueda' || tipo === 'vista' || tipo === 'carrito') porDia[fecha][tipo] += n;
    });
    const top = (obj, max = 30) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, max).map(([texto, veces]) => ({ texto, veces }));
    const total = obj => Object.values(obj).reduce((s, n) => s + n, 0);
    res.json({
      ok: true,
      busquedas: top(listas.busqueda),
      sinResultado: top(listas.sinresultado, 20),
      vistas: top(listas.vista),
      carrito: top(listas.carrito),
      totales: { busquedas: total(listas.busqueda), sinResultado: total(listas.sinresultado), vistas: total(listas.vista), carrito: total(listas.carrito) },
      almacenamientoPersistente: USA_REDIS || ALMACENAMIENTO_PERSISTENTE
    });
  } catch (error) {
    console.error('[tracker] Error leyendo:', error);
    res.status(500).json({ ok: false, error: 'No se pudo leer el tracker.' });
  }
});

app.get(['/admin', '/admin/'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'trake_admin.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ============================================================
// INICIAR
// ============================================================

app.listen(PORT, () => {
  migrarARedis();
  console.log(`[datos] Pedidos, sugerencias, reseñas y descuentos: ${USA_REDIS ? 'Upstash Redis' : 'archivo orders.json'}`);
  console.log(`🚀 TrakeKits funcionando en puerto ${PORT}`);
  console.log(`[stripe] Clave: ${STRIPE_SECRET_KEY ? STRIPE_SECRET_KEY.slice(0, 8) + '...' : 'NO CONFIGURADA'} · Webhook: ${STRIPE_WEBHOOK_SECRET ? 'CONFIGURADO' : 'NO CONFIGURADO'}`);
  console.log(`[email] EMAIL_TO: ${process.env.EMAIL_TO || EMAIL_TIENDA}`);
  console.log(`[email] EMAIL_FROM: ${process.env.EMAIL_FROM || 'NO CONFIGURADO'}`);
  console.log(`[email] SMTP: ${process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? 'CONFIGURADO (' + process.env.SMTP_HOST + ')' : 'NO CONFIGURADO'}`);

  const URL_PUBLICA = process.env.PUBLIC_URL;
 
  if (URL_PUBLICA) {
    setInterval(async () => {
      try {
        const r = await fetch(`${URL_PUBLICA}/api/salud`);
        console.log(`[keep-alive] ping ${r.status}`);
      } catch (error) {
        console.warn('[keep-alive] error:', error.message);
      }
    }, 60 * 1000);
 
    console.log(`[keep-alive] Activo: ${URL_PUBLICA}`);
  } else {
    console.log('[keep-alive] Desactivado (no hay PUBLIC_URL)');
  }
});
