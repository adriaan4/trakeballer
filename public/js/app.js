/* =========================================================
   DATOS DEL CATÁLOGO
   Colores aproximados de las equipaciones habituales.
   Puedes ampliar/editar libremente esta lista.
========================================================= */
// Camisetas reales del Mundial 2026 (foto local/visitante). Si un país no
// tiene una de las dos versiones, ese campo queda en null y el selector de
// versión no se muestra o se ajusta automáticamente en el modal.
const SELECCIONES = [
  { id: 'mundial-alemania', nombre: 'Alemania', imgLocal: 'img/mundial/alemania-local.webp', imgVisitante: 'img/mundial/alemania-visitante.webp' },
  { id: 'mundial-arabia-saudi', nombre: 'Arabia Saudí', imgLocal: 'img/mundial/arabia-saudi-local.webp', imgVisitante: null },
  { id: 'mundial-argelia', nombre: 'Argelia', imgLocal: 'img/mundial/argelia-local.webp', imgVisitante: null },
  { id: 'mundial-argentina', nombre: 'Argentina', imgLocal: 'img/mundial/argentina-local.webp', imgVisitante: 'img/mundial/argentina-visitante.webp' },
  { id: 'mundial-austria', nombre: 'Austria', imgLocal: 'img/mundial/austria-local.webp', imgVisitante: null },
  { id: 'mundial-belgica', nombre: 'Bélgica', imgLocal: 'img/mundial/belgica-local.webp', imgVisitante: 'img/mundial/belgica-visitante.webp' },
  { id: 'mundial-brasil', nombre: 'Brasil', imgLocal: 'img/mundial/brasil-local.webp', imgVisitante: 'img/mundial/brasil-visitante.webp' },
  { id: 'mundial-cabo-verde', nombre: 'Cabo Verde', imgLocal: 'img/mundial/cabo-verde-local.webp', imgVisitante: null },
  { id: 'mundial-canada', nombre: 'Canadá', imgLocal: 'img/mundial/canada-local.webp', imgVisitante: 'img/mundial/canada-visitante.webp' },
  { id: 'mundial-chequia', nombre: 'Chequia', imgLocal: 'img/mundial/chequia-local.webp', imgVisitante: null },
  { id: 'mundial-chile', nombre: 'Chile', imgLocal: 'img/mundial/chile-local.webp', imgVisitante: 'img/mundial/chile-visitante.webp' },
  { id: 'mundial-colombia', nombre: 'Colombia', imgLocal: 'img/mundial/colombia-local.webp', imgVisitante: 'img/mundial/colombia-visitante.webp' },
  { id: 'mundial-corea-del-sur', nombre: 'Corea del Sur', imgLocal: 'img/mundial/corea-del-sur-local.webp', imgVisitante: 'img/mundial/corea-del-sur-visitante.webp' },
  { id: 'mundial-costa-rica', nombre: 'Costa Rica', imgLocal: 'img/mundial/costa-rica-local.webp', imgVisitante: null },
  { id: 'mundial-croacia', nombre: 'Croacia', imgLocal: 'img/mundial/croacia-local.webp', imgVisitante: 'img/mundial/croacia-visitante.webp' },
  { id: 'mundial-curazao', nombre: 'Curazao', imgLocal: 'img/mundial/curazao-local.webp', imgVisitante: 'img/mundial/curazao-visitante.webp' },
  { id: 'mundial-egipto', nombre: 'Egipto', imgLocal: 'img/mundial/egipto-local.webp', imgVisitante: 'img/mundial/egipto-visitante.webp' },
  { id: 'mundial-escocia', nombre: 'Escocia', imgLocal: 'img/mundial/escocia-local.webp', imgVisitante: 'img/mundial/escocia-visitante.webp' },
  { id: 'mundial-espana', nombre: 'España', imgLocal: 'img/mundial/espana-local.webp', imgVisitante: 'img/mundial/espana-visitante.webp' },
  { id: 'mundial-estados-unidos', nombre: 'Estados Unidos', imgLocal: null, imgVisitante: 'img/mundial/estados-unidos-visitante.webp' },
  { id: 'mundial-francia', nombre: 'Francia', imgLocal: 'img/mundial/francia-local.webp', imgVisitante: 'img/mundial/francia-visitante-png.webp' },
  { id: 'mundial-gales', nombre: 'Gales', imgLocal: 'img/mundial/gales-local.webp', imgVisitante: null },
  { id: 'mundial-ghana', nombre: 'Ghana', imgLocal: 'img/mundial/ghana-local.webp', imgVisitante: null },
  { id: 'mundial-hungria', nombre: 'Hungría', imgLocal: 'img/mundial/hungria-local.webp', imgVisitante: 'img/mundial/hungria-visitante.webp' },
  { id: 'mundial-inglaterra', nombre: 'Inglaterra', imgLocal: 'img/mundial/inglaterra-local.webp', imgVisitante: 'img/mundial/inglaterra-visitante.webp' },
  { id: 'mundial-islandia', nombre: 'Islandia', imgLocal: 'img/mundial/islandia-local.webp', imgVisitante: null },
  { id: 'mundial-italia', nombre: 'Italia', imgLocal: 'img/mundial/italia-local.webp', imgVisitante: 'img/mundial/italia-visitante.webp' },
  { id: 'mundial-jamaica', nombre: 'Jamaica', imgLocal: 'img/mundial/jamaica-local.webp', imgVisitante: null },
  { id: 'mundial-japon', nombre: 'Japón', imgLocal: 'img/mundial/japon-local.webp', imgVisitante: 'img/mundial/japon-visitante.webp' },
  { id: 'mundial-jordania', nombre: 'Jordania', imgLocal: 'img/mundial/jordania-local.webp', imgVisitante: 'img/mundial/jordania-visitante.webp' },
  { id: 'mundial-mali', nombre: 'Malí', imgLocal: 'img/mundial/mali-local.webp', imgVisitante: 'img/mundial/mali-visitante.webp' },
  { id: 'mundial-marruecos', nombre: 'Marruecos', imgLocal: 'img/mundial/marruecos-local.webp', imgVisitante: 'img/mundial/marruecos-visitante.webp' },
  { id: 'mundial-mexico', nombre: 'México', imgLocal: 'img/mundial/mexico-local.webp', imgVisitante: 'img/mundial/mexico-visitante.webp' },
  { id: 'mundial-noruega', nombre: 'Noruega', imgLocal: 'img/mundial/noruega-local.webp', imgVisitante: 'img/mundial/noruega-visitante.webp' },
  { id: 'mundial-paises-bajos', nombre: 'Países Bajos', imgLocal: 'img/mundial/paises-bajos-local.webp', imgVisitante: 'img/mundial/paises-bajos-visitante.webp' },
  { id: 'mundial-paraguay', nombre: 'Paraguay', imgLocal: 'img/mundial/paraguay-local.webp', imgVisitante: 'img/mundial/paraguay-visitante.webp' },
  { id: 'mundial-peru', nombre: 'Perú', imgLocal: 'img/mundial/peru-local.webp', imgVisitante: null },
  { id: 'mundial-portugal', nombre: 'Portugal', imgLocal: 'img/mundial/portugal-local.webp', imgVisitante: 'img/mundial/portugal-visitante.webp' },
  { id: 'mundial-qatar', nombre: 'Qatar', imgLocal: 'img/mundial/qatar-local.webp', imgVisitante: null },
  { id: 'mundial-senegal', nombre: 'Senegal', imgLocal: 'img/mundial/senegal-local.webp', imgVisitante: 'img/mundial/senegal-visitante.webp' },
  { id: 'mundial-sudafrica', nombre: 'Sudáfrica', imgLocal: 'img/mundial/sudafrica-local.webp', imgVisitante: 'img/mundial/sudafrica-visitante.webp' },
  { id: 'mundial-suecia', nombre: 'Suecia', imgLocal: 'img/mundial/suecia-local.webp', imgVisitante: 'img/mundial/suecia-visitante.webp' },
  { id: 'mundial-suiza', nombre: 'Suiza', imgLocal: 'img/mundial/suiza-local.webp', imgVisitante: null },
  { id: 'mundial-tunez', nombre: 'Túnez', imgLocal: 'img/mundial/tunez-local.webp', imgVisitante: null },
  { id: 'mundial-turquia', nombre: 'Turquía', imgLocal: 'img/mundial/turquia-local.webp', imgVisitante: null },
  { id: 'mundial-ucrania', nombre: 'Ucrania', imgLocal: 'img/mundial/ucrania-local.webp', imgVisitante: null },
  { id: 'mundial-uruguay', nombre: 'Uruguay', imgLocal: 'img/mundial/uruguay-local.webp', imgVisitante: 'img/mundial/uruguay-visitante.webp' },
  { id: 'mundial-venezuela', nombre: 'Venezuela', imgLocal: 'img/mundial/venezuela-local.webp', imgVisitante: 'img/mundial/venezuela-visitante.webp' },
];

const LIGAS = [
  {
    id: 'premier-league',
    nombre: 'Premier League',
    equipos: [
      { id: 'pl-manutd', nombre: 'Manchester United', c1: '#DA291C', c2: '#1A1A1A', imgLocal: 'img/equipos/premier-league/pl-manutd.webp', imgVisitante: 'img/equipos/premier-league/pl-manutd-visitante.webp' },
      { id: 'pl-mancity', nombre: 'Manchester City', c1: '#6CABDD', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-mancity.webp' },
      { id: 'pl-liverpool', nombre: 'Liverpool', c1: '#C8102E', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-liverpool.webp', imgVisitante: 'img/equipos/premier-league/pl-liverpool-visitante.webp' },
      { id: 'pl-chelsea', nombre: 'Chelsea', c1: '#034694', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-chelsea.webp', imgVisitante: 'img/equipos/premier-league/pl-chelsea-visitante.webp' },
      { id: 'pl-arsenal', nombre: 'Arsenal', c1: '#EF0107', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-arsenal.webp', imgVisitante: 'img/equipos/premier-league/pl-arsenal-visitante.webp' },
      { id: 'pl-tottenham', nombre: 'Tottenham Hotspur', c1: '#132257', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-tottenham.webp' },
      { id: 'pl-newcastle', nombre: 'Newcastle United', c1: '#1A1A1A', c2: '#FFFFFF', imgLocal: 'img/equipos/premier-league/pl-newcastle.webp', imgVisitante: 'img/equipos/premier-league/pl-newcastle-visitante.webp' },
      { id: 'pl-astonvilla', nombre: 'Aston Villa', c1: '#95BFE5', c2: '#670E36', imgLocal: 'img/equipos/premier-league/pl-astonvilla.webp', imgVisitante: 'img/equipos/premier-league/pl-astonvilla-visitante.webp' },
    ],
  },
  {
    id: 'laliga',
    nombre: 'Spanish La Liga',
    equipos: [
      { id: 'll-realmadrid', nombre: 'Real Madrid', c1: '#FFFFFF', c2: '#F2B705', imgLocal: 'img/laliga/real-madrid.webp', imgVisitante: 'img/laliga/real-madrid-visitante.webp' },
      { id: 'll-barcelona', nombre: 'FC Barcelona', c1: '#004D98', c2: '#A50044', imgLocal: 'img/laliga/barcelona.webp', imgVisitante: 'img/laliga/barcelona-visitante.webp' },
      { id: 'll-atletico', nombre: 'Atlético de Madrid', c1: '#C60B1E', c2: '#1E2A5E', imgLocal: 'img/laliga/atletico.webp', imgVisitante: 'img/laliga/atletico-visitante.webp' },
      { id: 'll-sevilla', nombre: 'Sevilla FC', c1: '#FFFFFF', c2: '#D2001C', imgLocal: 'img/equipos/laliga/ll-sevilla.webp', imgVisitante: 'img/equipos/laliga/ll-sevilla-visitante.webp' },
      { id: 'll-espanyol', nombre: 'RCD Espanyol', c1: '#007FC8', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga/ll-espanyol.webp', imgVisitante: 'img/equipos/laliga/ll-espanyol-visitante.webp' },
      { id: 'll-realsociedad', nombre: 'Real Sociedad', c1: '#004C9F', c2: '#FFFFFF', imgLocal: 'img/laliga/real-sociedad.webp', imgVisitante: 'img/laliga/real-sociedad-visitante.webp' },
      { id: 'll-betis', nombre: 'Real Betis', c1: '#00954C', c2: '#FFFFFF', imgLocal: 'img/laliga/betis.webp', imgVisitante: 'img/laliga/betis-visitante.webp' },
      { id: 'll-athletic', nombre: 'Athletic Club', c1: '#EE2523', c2: '#FFFFFF', imgLocal: 'img/laliga/athletic.webp', imgVisitante: 'img/laliga/athletic-visitante.webp' },
      { id: 'll-valencia', nombre: 'Valencia CF', c1: '#FFFFFF', c2: '#EE7203', imgLocal: 'img/laliga/valencia.webp', imgVisitante: 'img/laliga/valencia-visitante.webp' },
      { id: 'll-alaves', nombre: 'Deportivo Alavés', c1: '#0047AB', c2: '#FFFFFF', imgLocal: 'img/laliga/alaves.webp', imgVisitante: 'img/laliga/alaves-visitante.webp' },
      { id: 'll-celta', nombre: 'RC Celta de Vigo', c1: '#8AC3EE', c2: '#FFFFFF', imgLocal: 'img/laliga/celta.webp', imgVisitante: 'img/laliga/celta-visitante.webp' },
      { id: 'll-deportivo', nombre: 'Deportivo de La Coruña', c1: '#0057A8', c2: '#FFFFFF', imgLocal: 'img/laliga/deportivo.webp', imgVisitante: 'img/laliga/deportivo-visitante.webp' },
      { id: 'll-getafe', nombre: 'Getafe CF', c1: '#0A5CA8', c2: '#FFFFFF', imgLocal: 'img/laliga/getafe.webp', imgVisitante: 'img/laliga/getafe-visitante.webp' },
      { id: 'll-levante', nombre: 'Levante UD', c1: '#0055A4', c2: '#B0092B', imgLocal: 'img/laliga/levante.webp', imgVisitante: 'img/laliga/levante-visitante.webp' },
      { id: 'll-malaga', nombre: 'Málaga CF', c1: '#0067B1', c2: '#FFFFFF', imgLocal: 'img/laliga/malaga.webp', imgVisitante: 'img/laliga/malaga-visitante.webp' },
      { id: 'll-osasuna', nombre: 'CA Osasuna', c1: '#D2001C', c2: '#0A2240', imgLocal: 'img/laliga/osasuna.webp', imgVisitante: 'img/laliga/osasuna-visitante.webp' },
      { id: 'll-villarreal', nombre: 'Villarreal CF', c1: '#FFE667', c2: '#0053A0', imgLocal: 'img/laliga/villarreal.webp', imgVisitante: 'img/laliga/villarreal-visitante.webp' },
      { id: 'll-elche', nombre: 'Elche CF', c1: '#00954C', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga/ll-elche.webp', imgVisitante: 'img/equipos/laliga/ll-elche-visitante.webp' },
    ],
  },
  {
    id: 'serie-a',
    nombre: 'Serie A',
    equipos: [
      { id: 'sa-juventus', nombre: 'Juventus', c1: '#FFFFFF', c2: '#1A1A1A', imgLocal: 'img/equipos/serie-a/sa-juventus.webp', imgVisitante: 'img/equipos/serie-a/sa-juventus-visitante.webp' },
      { id: 'sa-milan', nombre: 'AC Milan', c1: '#FB090B', c2: '#1A1A1A', imgLocal: 'img/equipos/serie-a/sa-milan.webp', imgVisitante: 'img/equipos/serie-a/sa-milan-visitante.webp' },
      { id: 'sa-inter', nombre: 'Inter de Milán', c1: '#004A9F', c2: '#1A1A1A', imgLocal: 'img/equipos/serie-a/sa-inter.webp', imgVisitante: 'img/equipos/serie-a/sa-inter-visitante.webp' },
      { id: 'sa-napoli', nombre: 'Napoli', c1: '#12A0D7', c2: '#FFFFFF', imgLocal: 'img/equipos/serie-a/sa-napoli.webp', imgVisitante: 'img/equipos/serie-a/sa-napoli-visitante.webp' },
      { id: 'sa-roma', nombre: 'AS Roma', c1: '#8E1F2F', c2: '#F0BC42', imgLocal: 'img/equipos/serie-a/sa-roma.webp', imgVisitante: 'img/equipos/serie-a/sa-roma-visitante.webp' },
      { id: 'sa-lazio', nombre: 'Lazio', c1: '#A0D8EF', c2: '#FFFFFF', imgLocal: 'img/equipos/serie-a/sa-lazio.webp' },
      { id: 'sa-fiorentina', nombre: 'Fiorentina', c1: '#6F2DA8', c2: '#FFFFFF', imgLocal: 'img/equipos/serie-a/sa-fiorentina.webp' },
      { id: 'sa-torino', nombre: 'Torino FC', c1: '#7A1E3C', c2: '#FFFFFF', imgLocal: 'img/equipos/serie-a/sa-torino.webp' },
      { id: 'sa-cagliari', nombre: 'Cagliari Calcio', c1: '#B71234', c2: '#003DA5', imgLocal: 'img/equipos/serie-a/sa-cagliari.webp' },
      { id: 'sa-bologna', nombre: 'Bologna FC', c1: '#B71234', c2: '#0033A0', imgLocal: 'img/equipos/serie-a/sa-bologna.webp', imgVisitante: 'img/equipos/serie-a/sa-bologna-visitante.webp' },
      { id: 'sa-atalanta', nombre: 'Atalanta', c1: '#1A1A1A', c2: '#0066B2', imgLocal: 'img/equipos/serie-a/sa-atalanta.webp' },
    ],
  },
  {
    id: 'bundesliga',
    nombre: 'Bundesliga',
    equipos: [
      { id: 'bl-bayern', nombre: 'Bayern de Múnich', c1: '#DC052D', c2: '#0066B2', imgLocal: 'img/equipos/bundesliga/bl-bayern.webp', imgVisitante: 'img/equipos/bundesliga/bl-bayern-visitante.webp' },
      { id: 'bl-dortmund', nombre: 'Borussia Dortmund', c1: '#FDE100', c2: '#1A1A1A', imgLocal: 'img/equipos/bundesliga/bl-dortmund.webp', imgVisitante: 'img/equipos/bundesliga/bl-dortmund-visitante.webp' },
      { id: 'bl-leipzig', nombre: 'RB Leipzig', c1: '#FFFFFF', c2: '#DA291C', imgLocal: 'img/equipos/bundesliga/bl-leipzig.webp', imgVisitante: 'img/equipos/bundesliga/bl-leipzig-visitante.webp' },
      { id: 'bl-leverkusen', nombre: 'Bayer Leverkusen', c1: '#E32219', c2: '#1A1A1A', imgLocal: 'img/equipos/bundesliga/bl-leverkusen.webp' },
      { id: 'bl-frankfurt', nombre: 'Eintracht Frankfurt', c1: '#1A1A1A', c2: '#E1000F', imgLocal: 'img/equipos/bundesliga/bl-frankfurt.webp', imgVisitante: 'img/equipos/bundesliga/bl-frankfurt-visitante.webp' },
      { id: 'bl-gladbach', nombre: 'Borussia Mönchengladbach', c1: '#1A1A1A', c2: '#FFFFFF', imgLocal: 'img/equipos/bundesliga/bl-gladbach.webp' },
      { id: 'bl-stuttgart', nombre: 'VfB Stuttgart', c1: '#FFFFFF', c2: '#E32219', imgLocal: 'img/equipos/bundesliga/bl-stuttgart.webp', imgVisitante: 'img/equipos/bundesliga/bl-stuttgart-visitante.webp' },
      { id: 'bl-koln', nombre: '1. FC Köln', c1: '#1A1A1A', c2: '#D2001C', imgLocal: 'img/equipos/bundesliga/bl-koln.webp' },
    ],
  },
  {
    id: 'ligue-1',
    nombre: 'Ligue 1',
    equipos: [
      { id: 'l1-psg', nombre: 'Paris Saint-Germain', c1: '#004170', c2: '#DA291C', imgLocal: 'img/equipos/ligue-1/l1-psg.webp', imgVisitante: 'img/equipos/ligue-1/l1-psg-visitante.webp' },
      { id: 'l1-marsella', nombre: 'Olympique de Marsella', c1: '#3399FF', c2: '#FFFFFF', imgLocal: 'img/equipos/ligue-1/l1-marsella.webp', imgVisitante: 'img/equipos/ligue-1/l1-marsella-visitante.webp' },
      { id: 'l1-lyon', nombre: 'Olympique de Lyon', c1: '#DA291C', c2: '#00285E', imgLocal: 'img/equipos/ligue-1/l1-lyon.webp', imgVisitante: 'img/equipos/ligue-1/l1-lyon-visitante.webp' },
      { id: 'l1-monaco', nombre: 'AS Mónaco', c1: '#E30613', c2: '#FFFFFF', imgLocal: 'img/equipos/ligue-1/l1-monaco.webp', imgVisitante: 'img/equipos/ligue-1/l1-monaco-visitante.webp' },
      { id: 'l1-lille', nombre: 'LOSC Lille', c1: '#C8102E', c2: '#FFFFFF', imgLocal: 'img/equipos/ligue-1/l1-lille.webp' },
      { id: 'l1-nice', nombre: 'OGC Nice', c1: '#C8102E', c2: '#1A1A1A', imgLocal: 'img/equipos/ligue-1/l1-nice.webp' },
      { id: 'l1-rennes', nombre: 'Stade Rennais', c1: '#E30613', c2: '#1A1A1A', imgLocal: 'img/equipos/ligue-1/l1-rennes.webp' },
      { id: 'l1-lens', nombre: 'RC Lens', c1: '#C8102E', c2: '#FFD700', imgLocal: 'img/equipos/ligue-1/l1-lens.webp', imgVisitante: 'img/equipos/ligue-1/l1-lens-visitante.webp' },
    ],
  },
  {
    id: 'brasileirao',
    nombre: 'Campeonato Brasileiro Série A',
    equipos: [
      { id: 'br-flamengo', nombre: 'Flamengo', c1: '#C60C30', c2: '#1A1A1A', imgLocal: 'img/equipos/brasileirao/br-flamengo.webp' },
      { id: 'br-palmeiras', nombre: 'Palmeiras', c1: '#006437', c2: '#FFFFFF', imgLocal: 'img/equipos/brasileirao/br-palmeiras.webp' },
      { id: 'br-corinthians', nombre: 'Corinthians', c1: '#FFFFFF', c2: '#1A1A1A', imgLocal: 'img/equipos/brasileirao/br-corinthians.webp' },
      { id: 'br-saopaulo', nombre: 'São Paulo', c1: '#FFFFFF', c2: '#C60C30', imgLocal: 'img/equipos/brasileirao/br-saopaulo.webp' },
      { id: 'br-santos', nombre: 'Santos', c1: '#FFFFFF', c2: '#1A1A1A', imgLocal: 'img/equipos/brasileirao/br-santos.webp' },
      { id: 'br-gremio', nombre: 'Grêmio', c1: '#0033A0', c2: '#1A1A1A', imgLocal: 'img/equipos/brasileirao/br-gremio.webp' },
      { id: 'br-internacional', nombre: 'Internacional', c1: '#C60C30', c2: '#FFFFFF', imgLocal: 'img/equipos/brasileirao/br-internacional.webp' },
      { id: 'br-fluminense', nombre: 'Fluminense', c1: '#7A1E3C', c2: '#006437', imgLocal: 'img/equipos/brasileirao/br-fluminense.webp' },
      { id: 'br-cruzeiro', nombre: 'Cruzeiro', c1: '#003DA5', c2: '#FFFFFF', imgLocal: 'img/equipos/brasileirao/br-cruzeiro-png.webp' },
      { id: 'br-botafogo', nombre: 'Botafogo', c1: '#1A1A1A', c2: '#FFFFFF', imgLocal: 'img/equipos/brasileirao/br-botafogo.webp' },
    ],
  },
  {
    id: 'efl-championship',
    nombre: 'EFL Championship',
    equipos: [
      { id: 'ch-sunderland', nombre: 'Sunderland', c1: '#EB172B', c2: '#FFFFFF', imgLocal: 'img/equipos/efl-championship/ch-sunderland.webp' },
      { id: 'ch-portsmouth', nombre: 'Portsmouth', c1: '#001489', c2: '#FFD200', imgLocal: 'img/equipos/efl-championship/ch-portsmouth.webp' },
    ],
  },
  {
    id: 'scottish-premiership',
    nombre: 'Scottish Premiership',
    equipos: [
      { id: 'sco-celtic', nombre: 'Celtic FC', c1: '#018749', c2: '#FFFFFF', imgLocal: 'img/equipos/scottish-premiership/sco-celtic.webp' },
      { id: 'sco-rangers', nombre: 'Rangers FC', c1: '#1D428A', c2: '#FFFFFF', imgLocal: 'img/equipos/scottish-premiership/sco-rangers.webp' },
      { id: 'sco-hearts', nombre: 'Heart of Midlothian', c1: '#7A1E3C', c2: '#FFFFFF', imgLocal: 'img/equipos/scottish-premiership/sco-hearts.webp' },
      { id: 'sco-aberdeen', nombre: 'Aberdeen FC', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/scottish-premiership/sco-aberdeen.webp' },
    ],
  },
  {
    id: 'laliga2',
    nombre: 'La Liga 2',
    equipos: [
      { id: 'l2-racing', nombre: 'Racing de Santander', c1: '#00994D', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga2/l2-racing.webp' },
      { id: 'l2-zaragoza', nombre: 'Real Zaragoza', c1: '#FFFFFF', c2: '#004C9F', imgLocal: 'img/equipos/laliga2/l2-zaragoza.webp', imgVisitante: 'img/equipos/laliga2/l2-zaragoza-visitante.webp' },
      { id: 'l2-sporting', nombre: 'Sporting de Gijón', c1: '#EE2523', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga2/l2-sporting.webp' },
      { id: 'l2-eibar', nombre: 'SD Eibar', c1: '#004C9F', c2: '#6F2DA8', imgLocal: 'img/equipos/laliga2/l2-eibar.webp' },
      { id: 'l2-albacete', nombre: 'Albacete Balompié', c1: '#FFFFFF', c2: '#004C9F', imgLocal: 'img/equipos/laliga2/l2-albacete.webp' },
      { id: 'l2-tenerife', nombre: 'CD Tenerife', c1: '#004C9F', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga2/l2-tenerife.webp' },
      { id: 'l2-granada', nombre: 'Granada CF', c1: '#C60B1E', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga2/l2-granada.webp' },
      { id: 'l2-valladolid', nombre: 'Real Valladolid', c1: '#663399', c2: '#FFFFFF', imgLocal: 'img/equipos/laliga2/l2-valladolid.webp' },
    ],
  },
  {
    id: 'mls',
    nombre: 'MLS',
    equipos: [
      { id: 'mls-lagalaxy', nombre: 'LA Galaxy', c1: '#00245D', c2: '#FDB927', imgLocal: 'img/equipos/mls/mls-lagalaxy.webp' },
      { id: 'mls-lafc', nombre: 'LAFC', c1: '#1A1A1A', c2: '#C39E6D', imgLocal: 'img/equipos/mls/mls-lafc.webp' },
      { id: 'mls-nycfc', nombre: 'New York City FC', c1: '#6CABDD', c2: '#F15A22', imgLocal: 'img/equipos/mls/mls-nycfc.webp' },
      { id: 'mls-montreal', nombre: 'CF Montréal', c1: '#0033A0', c2: '#1A1A1A', imgLocal: 'img/equipos/mls/mls-montreal.webp' },
      { id: 'mls-toronto', nombre: 'Toronto FC', c1: '#B81137', c2: '#FFFFFF', imgLocal: 'img/equipos/mls/mls-toronto.webp' },
    ],
  },
  {
    id: 'otras-sudamerica',
    nombre: 'Otras Ligas de Sudamérica',
    equipos: [
      { id: 'uy-penarol', nombre: 'Club Atlético Peñarol', c1: '#FFD200', c2: '#1A1A1A', imgLocal: 'img/equipos/otras-sudamerica/uy-penarol.webp' },
      { id: 'py-olimpia', nombre: 'Club Olimpia', c1: '#1A1A1A', c2: '#FFFFFF', imgLocal: 'img/equipos/otras-sudamerica/py-olimpia.webp' },
      { id: 'pe-sportingcristal', nombre: 'Sporting Cristal', c1: '#004C9F', c2: '#FFFFFF', imgLocal: 'img/equipos/otras-sudamerica/pe-sportingcristal.webp' },
    ],
  },
  {
    id: 'liga-mx',
    nombre: 'Liga MX',
    equipos: [
      { id: 'mx-america', nombre: 'Club América', c1: '#FFD200', c2: '#0033A0', imgLocal: 'img/equipos/liga-mx/mx-america.webp' },
      { id: 'mx-tijuana', nombre: 'Club Tijuana', c1: '#1A1A1A', c2: '#D2001C', imgLocal: 'img/equipos/liga-mx/mx-tijuana.webp' },
    ],
  },
  {
    id: 'argentina-lpf',
    nombre: 'Argentina LPF League',
    equipos: [
      { id: 'ar-boca', nombre: 'Boca Juniors', c1: '#003DA5', c2: '#FDB927', imgLocal: 'img/equipos/argentina-lpf/ar-boca.webp' },
      { id: 'ar-river', nombre: 'River Plate', c1: '#FFFFFF', c2: '#D2001C', imgLocal: 'img/equipos/argentina-lpf/ar-river.webp' },
    ],
  },
  {
    id: 'liga-portugal',
    nombre: 'Liga Portugal',
    equipos: [
      { id: 'pt-benfica', nombre: 'Benfica', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/liga-portugal/pt-benfica.webp', imgVisitante: 'img/equipos/liga-portugal/pt-benfica-visitante.webp' },
      { id: 'pt-porto', nombre: 'FC Porto', c1: '#003DA5', c2: '#FFFFFF', imgLocal: 'img/equipos/liga-portugal/pt-porto.webp', imgVisitante: 'img/equipos/liga-portugal/pt-porto-visitante.webp' },
      { id: 'pt-sporting', nombre: 'Sporting CP', c1: '#00954C', c2: '#FFFFFF', imgLocal: 'img/equipos/liga-portugal/pt-sporting.webp', imgVisitante: 'img/equipos/liga-portugal/pt-sporting-visitante.webp' },
      { id: 'pt-braga', nombre: 'SC Braga', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/liga-portugal/pt-braga.webp' },
    ],
  },
  {
    id: 'eredivisie',
    nombre: 'Dutch Eredivisie',
    equipos: [
      { id: 'nl-ajax', nombre: 'Ajax', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/eredivisie/nl-ajax.webp', imgVisitante: 'img/equipos/eredivisie/nl-ajax-visitante.webp' },
      { id: 'nl-psv', nombre: 'PSV Eindhoven', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/eredivisie/nl-psv.webp' },
      { id: 'nl-feyenoord', nombre: 'Feyenoord', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/eredivisie/nl-feyenoord.webp' },
    ],
  },
  {
    id: 'saudi-league',
    nombre: 'Saudi Arabian League',
    equipos: [
      { id: 'sau-alhilal', nombre: 'Al Hilal', c1: '#003DA5', c2: '#FFFFFF', imgLocal: 'img/equipos/saudi-league/sau-alhilal.webp' },
      { id: 'sau-alnassr', nombre: 'Al Nassr', c1: '#FDE100', c2: '#003DA5', imgLocal: 'img/equipos/saudi-league/sau-alnassr.webp' },
      { id: 'sau-alittihad', nombre: 'Al Ittihad', c1: '#1A1A1A', c2: '#C39E6D', imgLocal: 'img/equipos/saudi-league/sau-alittihad.webp' },
      { id: 'sau-alshabab', nombre: 'Al Shabab', c1: '#FFFFFF', c2: '#1A1A1A', imgLocal: 'img/equipos/saudi-league/sau-alshabab.webp' },
    ],
  },
  {
    id: 'serie-b',
    nombre: 'Serie B',
    equipos: [
      { id: 'sb-parma', nombre: 'Parma', c1: '#FDE100', c2: '#003DA5', imgLocal: 'img/equipos/serie-b/sb-parma.webp' },
      { id: 'sb-palermo', nombre: 'Palermo', c1: '#F7A8C4', c2: '#1A1A1A', imgLocal: 'img/equipos/serie-b/sb-palermo.webp' },
      { id: 'sb-sampdoria', nombre: 'Sampdoria', c1: '#0057A8', c2: '#FFFFFF', imgLocal: 'img/equipos/serie-b/sb-sampdoria.webp' },
      { id: 'sb-venezia', nombre: 'Venezia', c1: '#1A1A1A', c2: '#00954C', imgLocal: 'img/equipos/serie-b/sb-venezia.webp' },
      { id: 'sb-cremonese', nombre: 'Cremonese', c1: '#9B9B9B', c2: '#D2001C', imgLocal: 'img/equipos/serie-b/sb-cremonese.webp' },
    ],
  },
  {
    id: '2-bundesliga',
    nombre: '2. Bundesliga',
    equipos: [
      { id: 'b2-hamburgo', nombre: 'Hamburger SV', c1: '#0057A8', c2: '#FFFFFF', imgLocal: 'img/equipos/2-bundesliga/b2-hamburgo.webp', imgVisitante: 'img/equipos/2-bundesliga/b2-hamburgo-visitante.webp' },
      { id: 'b2-dusseldorf', nombre: 'Fortuna Düsseldorf', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/2-bundesliga/b2-dusseldorf.webp', imgVisitante: 'img/equipos/2-bundesliga/b2-dusseldorf-visitante.webp' },
      { id: 'b2-nuremberg', nombre: 'FC Nürnberg', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/2-bundesliga/b2-nuremberg.webp', imgVisitante: 'img/equipos/2-bundesliga/b2-nuremberg-visitante.webp' },
      { id: 'b2-hertha', nombre: 'Hertha BSC', c1: '#0057A8', c2: '#FFFFFF', imgLocal: 'img/equipos/2-bundesliga/b2-hertha.webp' },
      { id: 'b2-stpauli', nombre: 'FC St. Pauli', c1: '#5C3A21', c2: '#FFFFFF', imgLocal: 'img/equipos/2-bundesliga/b2-stpauli.webp', imgVisitante: 'img/equipos/2-bundesliga/b2-stpauli-visitante.webp' },
    ],
  },
  {
    id: 'mas',
    nombre: 'Más',
    equipos: [
      { id: 'mas-olympiacos', nombre: 'Olympiacos', c1: '#D2001C', c2: '#FFFFFF', imgLocal: 'img/equipos/mas/olympiacos.webp' },
      { id: 'mas-besiktas', nombre: 'Beşiktaş', c1: '#1A1A1A', c2: '#FFFFFF', imgLocal: 'img/equipos/mas/besiktas.webp'},
      { id: 'mas-galatasaray', nombre: 'Galatasaray', c1: '#E8792D', c2: '#A6192E', imgLocal: 'img/equipos/mas/mas-galatasaray.webp' },
    ],
  },
];

/* =========================================================
   PREFIJOS TELEFÓNICOS (para el desplegable de "país" del teléfono)
========================================================= */
const PREFIJOS_TELEFONO = [
  { pais: 'Afganistán', codigo: '+93' },
  { pais: 'Albania', codigo: '+355' },
  { pais: 'Alemania', codigo: '+49' },
  { pais: 'Andorra', codigo: '+376' },
  { pais: 'Angola', codigo: '+244' },
  { pais: 'Antigua y Barbuda', codigo: '+1' },
  { pais: 'Arabia Saudí', codigo: '+966' },
  { pais: 'Argelia', codigo: '+213' },
  { pais: 'Argentina', codigo: '+54' },
  { pais: 'Armenia', codigo: '+374' },
  { pais: 'Australia', codigo: '+61' },
  { pais: 'Austria', codigo: '+43' },
  { pais: 'Azerbaiyán', codigo: '+994' },
  { pais: 'Bahamas', codigo: '+1' },
  { pais: 'Bangladés', codigo: '+880' },
  { pais: 'Barbados', codigo: '+1' },
  { pais: 'Baréin', codigo: '+973' },
  { pais: 'Bélgica', codigo: '+32' },
  { pais: 'Belice', codigo: '+501' },
  { pais: 'Benín', codigo: '+229' },
  { pais: 'Bielorrusia', codigo: '+375' },
  { pais: 'Birmania (Myanmar)', codigo: '+95' },
  { pais: 'Bolivia', codigo: '+591' },
  { pais: 'Bosnia y Herzegovina', codigo: '+387' },
  { pais: 'Botsuana', codigo: '+267' },
  { pais: 'Brasil', codigo: '+55' },
  { pais: 'Brunéi', codigo: '+673' },
  { pais: 'Bulgaria', codigo: '+359' },
  { pais: 'Burkina Faso', codigo: '+226' },
  { pais: 'Burundi', codigo: '+257' },
  { pais: 'Bután', codigo: '+975' },
  { pais: 'Cabo Verde', codigo: '+238' },
  { pais: 'Camboya', codigo: '+855' },
  { pais: 'Camerún', codigo: '+237' },
  { pais: 'Canadá', codigo: '+1' },
  { pais: 'Catar', codigo: '+974' },
  { pais: 'Chad', codigo: '+235' },
  { pais: 'Chile', codigo: '+56' },
  { pais: 'China', codigo: '+86' },
  { pais: 'Chipre', codigo: '+357' },
  { pais: 'Ciudad del Vaticano', codigo: '+379' },
  { pais: 'Colombia', codigo: '+57' },
  { pais: 'Comoras', codigo: '+269' },
  { pais: 'Corea del Norte', codigo: '+850' },
  { pais: 'Corea del Sur', codigo: '+82' },
  { pais: 'Costa de Marfil', codigo: '+225' },
  { pais: 'Costa Rica', codigo: '+506' },
  { pais: 'Croacia', codigo: '+385' },
  { pais: 'Cuba', codigo: '+53' },
  { pais: 'Dinamarca', codigo: '+45' },
  { pais: 'Dominica', codigo: '+1' },
  { pais: 'Ecuador', codigo: '+593' },
  { pais: 'Egipto', codigo: '+20' },
  { pais: 'El Salvador', codigo: '+503' },
  { pais: 'Emiratos Árabes Unidos', codigo: '+971' },
  { pais: 'Eritrea', codigo: '+291' },
  { pais: 'Eslovaquia', codigo: '+421' },
  { pais: 'Eslovenia', codigo: '+386' },
  { pais: 'España', codigo: '+34' },
  { pais: 'Estados Unidos', codigo: '+1' },
  { pais: 'Estonia', codigo: '+372' },
  { pais: 'Esuatini', codigo: '+268' },
  { pais: 'Etiopía', codigo: '+251' },
  { pais: 'Filipinas', codigo: '+63' },
  { pais: 'Finlandia', codigo: '+358' },
  { pais: 'Fiyi', codigo: '+679' },
  { pais: 'Francia', codigo: '+33' },
  { pais: 'Gabón', codigo: '+241' },
  { pais: 'Gambia', codigo: '+220' },
  { pais: 'Georgia', codigo: '+995' },
  { pais: 'Ghana', codigo: '+233' },
  { pais: 'Granada', codigo: '+1' },
  { pais: 'Grecia', codigo: '+30' },
  { pais: 'Guatemala', codigo: '+502' },
  { pais: 'Guinea', codigo: '+224' },
  { pais: 'Guinea Ecuatorial', codigo: '+240' },
  { pais: 'Guinea-Bisáu', codigo: '+245' },
  { pais: 'Guyana', codigo: '+592' },
  { pais: 'Haití', codigo: '+509' },
  { pais: 'Honduras', codigo: '+504' },
  { pais: 'Hungría', codigo: '+36' },
  { pais: 'India', codigo: '+91' },
  { pais: 'Indonesia', codigo: '+62' },
  { pais: 'Irak', codigo: '+964' },
  { pais: 'Irán', codigo: '+98' },
  { pais: 'Irlanda', codigo: '+353' },
  { pais: 'Islandia', codigo: '+354' },
  { pais: 'Islas Marshall', codigo: '+692' },
  { pais: 'Islas Salomón', codigo: '+677' },
  { pais: 'Israel', codigo: '+972' },
  { pais: 'Italia', codigo: '+39' },
  { pais: 'Jamaica', codigo: '+1' },
  { pais: 'Japón', codigo: '+81' },
  { pais: 'Jordania', codigo: '+962' },
  { pais: 'Kazajistán', codigo: '+7' },
  { pais: 'Kenia', codigo: '+254' },
  { pais: 'Kirguistán', codigo: '+996' },
  { pais: 'Kiribati', codigo: '+686' },
  { pais: 'Kuwait', codigo: '+965' },
  { pais: 'Laos', codigo: '+856' },
  { pais: 'Lesoto', codigo: '+266' },
  { pais: 'Letonia', codigo: '+371' },
  { pais: 'Líbano', codigo: '+961' },
  { pais: 'Liberia', codigo: '+231' },
  { pais: 'Libia', codigo: '+218' },
  { pais: 'Liechtenstein', codigo: '+423' },
  { pais: 'Lituania', codigo: '+370' },
  { pais: 'Luxemburgo', codigo: '+352' },
  { pais: 'Macedonia del Norte', codigo: '+389' },
  { pais: 'Madagascar', codigo: '+261' },
  { pais: 'Malasia', codigo: '+60' },
  { pais: 'Malaui', codigo: '+265' },
  { pais: 'Maldivas', codigo: '+960' },
  { pais: 'Malí', codigo: '+223' },
  { pais: 'Malta', codigo: '+356' },
  { pais: 'Marruecos', codigo: '+212' },
  { pais: 'Mauricio', codigo: '+230' },
  { pais: 'Mauritania', codigo: '+222' },
  { pais: 'México', codigo: '+52' },
  { pais: 'Micronesia', codigo: '+691' },
  { pais: 'Moldavia', codigo: '+373' },
  { pais: 'Mónaco', codigo: '+377' },
  { pais: 'Mongolia', codigo: '+976' },
  { pais: 'Montenegro', codigo: '+382' },
  { pais: 'Mozambique', codigo: '+258' },
  { pais: 'Namibia', codigo: '+264' },
  { pais: 'Nauru', codigo: '+674' },
  { pais: 'Nepal', codigo: '+977' },
  { pais: 'Nicaragua', codigo: '+505' },
  { pais: 'Níger', codigo: '+227' },
  { pais: 'Nigeria', codigo: '+234' },
  { pais: 'Noruega', codigo: '+47' },
  { pais: 'Nueva Zelanda', codigo: '+64' },
  { pais: 'Omán', codigo: '+968' },
  { pais: 'Países Bajos', codigo: '+31' },
  { pais: 'Pakistán', codigo: '+92' },
  { pais: 'Palaos', codigo: '+680' },
  { pais: 'Panamá', codigo: '+507' },
  { pais: 'Papúa Nueva Guinea', codigo: '+675' },
  { pais: 'Paraguay', codigo: '+595' },
  { pais: 'Perú', codigo: '+51' },
  { pais: 'Polonia', codigo: '+48' },
  { pais: 'Portugal', codigo: '+351' },
  { pais: 'Reino Unido', codigo: '+44' },
  { pais: 'República Centroafricana', codigo: '+236' },
  { pais: 'República Checa (Chequia)', codigo: '+420' },
  { pais: 'República del Congo', codigo: '+242' },
  { pais: 'República Democrática del Congo', codigo: '+243' },
  { pais: 'República Dominicana', codigo: '+1' },
  { pais: 'Ruanda', codigo: '+250' },
  { pais: 'Rumanía', codigo: '+40' },
  { pais: 'Rusia', codigo: '+7' },
  { pais: 'Samoa', codigo: '+685' },
  { pais: 'San Cristóbal y Nieves', codigo: '+1' },
  { pais: 'San Marino', codigo: '+378' },
  { pais: 'San Vicente y las Granadinas', codigo: '+1' },
  { pais: 'Santa Lucía', codigo: '+1' },
  { pais: 'Santo Tomé y Príncipe', codigo: '+239' },
  { pais: 'Senegal', codigo: '+221' },
  { pais: 'Serbia', codigo: '+381' },
  { pais: 'Seychelles', codigo: '+248' },
  { pais: 'Sierra Leona', codigo: '+232' },
  { pais: 'Singapur', codigo: '+65' },
  { pais: 'Siria', codigo: '+963' },
  { pais: 'Somalia', codigo: '+252' },
  { pais: 'Sri Lanka', codigo: '+94' },
  { pais: 'Sudáfrica', codigo: '+27' },
  { pais: 'Sudán', codigo: '+249' },
  { pais: 'Sudán del Sur', codigo: '+211' },
  { pais: 'Suecia', codigo: '+46' },
  { pais: 'Suiza', codigo: '+41' },
  { pais: 'Surinam', codigo: '+597' },
  { pais: 'Tailandia', codigo: '+66' },
  { pais: 'Tanzania', codigo: '+255' },
  { pais: 'Tayikistán', codigo: '+992' },
  { pais: 'Timor Oriental', codigo: '+670' },
  { pais: 'Togo', codigo: '+228' },
  { pais: 'Tonga', codigo: '+676' },
  { pais: 'Trinidad y Tobago', codigo: '+1' },
  { pais: 'Túnez', codigo: '+216' },
  { pais: 'Turkmenistán', codigo: '+993' },
  { pais: 'Turquía', codigo: '+90' },
  { pais: 'Tuvalu', codigo: '+688' },
  { pais: 'Ucrania', codigo: '+380' },
  { pais: 'Uganda', codigo: '+256' },
  { pais: 'Uruguay', codigo: '+598' },
  { pais: 'Uzbekistán', codigo: '+998' },
  { pais: 'Vanuatu', codigo: '+678' },
  { pais: 'Venezuela', codigo: '+58' },
  { pais: 'Vietnam', codigo: '+84' },
  { pais: 'Yemen', codigo: '+967' },
  { pais: 'Yibuti', codigo: '+253' },
  { pais: 'Zambia', codigo: '+260' },
  { pais: 'Zimbabue', codigo: '+263' },
];

// Rellena un <select> con todos los prefijos telefónicos, ordenados por país.
function poblarSelectorPrefijos(id, prefijoPorDefecto) {
  const sel = document.getElementById(id);
  if (!sel) return;
  sel.innerHTML = PREFIJOS_TELEFONO.map(p =>
    `<option value="${p.codigo}">${p.pais} (${p.codigo})</option>`
  ).join('');
  if (prefijoPorDefecto) sel.value = prefijoPorDefecto;
}

// Deja el input de teléfono solo con dígitos y lo limita a 9 cifras.
function limitarNumeroTelefono(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 9);
  });
}

const PRECIO_ACTUAL = 22.99;
const PRECIO_RETRO = 27.99;

/* PRECIO ANTERIOR (rebaja): se enseña tachado al lado del precio actual.
   Solo es legal si de verdad las vendiste a ese precio: el "antes" tiene que ser
   el precio más bajo que cobraste en los 30 días anteriores a bajarlo.
   A partir de REBAJA_HASTA deja de enseñarse solo (cámbialo o pon '' para quitarlo ya). */
const PRECIO_ANTES_ACTUAL = 29.99;
const PRECIO_ANTES_RETRO = 34.99;
const REBAJA_HASTA = '2027-01-31';

function rebajaActiva() {
  return !!REBAJA_HASTA && Date.now() <= Date.parse(REBAJA_HASTA + 'T23:59:59');
}

function precioAntes(precio) {
  if (!rebajaActiva()) return null;
  if (precio === PRECIO_ACTUAL) return PRECIO_ANTES_ACTUAL;
  if (precio === PRECIO_RETRO) return PRECIO_ANTES_RETRO;
  return null;
}

/* =========================================================
   OFERTAS POR CANTIDAD
   Precio de lote por nº de camisetas del MISMO tipo (normal/retro).
   Se calcula con programación dinámica para que también beneficie a
   cantidades intermedias/mayores combinando lotes (p. ej. 21 = 15+6).
========================================================= */
const OFERTAS_CANTIDAD = [
  { cantidad: 6, normal: 130, retro: 150 },
  { cantidad: 10, normal: 200, retro: 240 },
  { cantidad: 15, normal: 330, retro: 400 },
];

function calcularPrecioPorTipo(cantidad, tipo) {
  const precioUnidad = tipo === 'retro' ? PRECIO_RETRO : PRECIO_ACTUAL;
  if (!cantidad || cantidad <= 0) return 0;

  const costes = new Array(cantidad + 1).fill(0);
  for (let n = 1; n <= cantidad; n++) {
    let mejor = costes[n - 1] + precioUnidad;
    OFERTAS_CANTIDAD.forEach(oferta => {
      if (n >= oferta.cantidad) {
        const precioLote = tipo === 'retro' ? oferta.retro : oferta.normal;
        mejor = Math.min(mejor, costes[n - oferta.cantidad] + precioLote);
      }
    });
    costes[n] = Math.round(mejor * 100) / 100;
  }
  return costes[cantidad];
}

// Agrupa los artículos del carrito por tipo (actual/retro) y aplica las
// ofertas por cantidad a cada grupo. Devuelve el subtotal ya con descuento.
function calcularSubtotalConOfertas(items) {
  const unidadesPorTipo = {};
  items.forEach(it => {
    unidadesPorTipo[it.tipo] = (unidadesPorTipo[it.tipo] || 0) + it.cantidad;
  });
  const total = Object.keys(unidadesPorTipo).reduce(
    (suma, tipo) => suma + calcularPrecioPorTipo(unidadesPorTipo[tipo], tipo),
    0
  );
  return Math.round(total * 100) / 100;
}


/* =========================================================
   PARCHES
   - Equipos de club: parche de su propia liga + Champions / Europa
     League / Conference League (todos opcionales, el cliente marca
     los que quiera).
   - Selecciones: parche del Mundial (opcional).
========================================================= */

const PARCHES_COMPETICIONES_EUROPEAS = [
  { id: 'champions', nombre: 'UEFA Champions League' },
  { id: 'europa-league', nombre: 'UEFA Europa League' },
  { id: 'conference-league', nombre: 'UEFA Conference League' },
];

/* Ligas cuyos equipos no juegan competiciones europeas UEFA:
   solo llevan el parche de su propia liga (sin Champions/Europa/Conference). */
const LIGAS_SIN_COMPETICIONES_EUROPEAS = [
  'Campeonato Brasileiro Série A',
  'EFL Championship',
  'La Liga 2',
  'MLS',
  'J1 League',
  'Liga MX',
  'Argentina LPF League',
  'Saudi Arabian League',
  'Serie B',
  '2. Bundesliga',
];

/* =========================================================
   CAMISETAS RETRO REALES (fotos de producto reales, sin filtro).
   Por cada id de equipo que tenga modelos retro disponibles, se
   listan como opciones seleccionables al elegir "Retro".
========================================================= */
const RETRO_PRODUCTOS = {
  'ar-boca': [
    { nombre: 'Boca Juniors 99-00 visitante', img: 'img/retro/ar-boca/boca-juniors-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Boca Juniors 13-14 visitante', img: 'img/retro/ar-boca/boca-juniors-retro-away-s-xxl.webp' },
    { nombre: 'Boca Juniors 13-14 local', img: 'img/retro/ar-boca/boca-juniors-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Boca Juniors 99-00 local', img: 'img/retro/ar-boca/boca-juniors-retro-home-s-xxl.webp' },
  ],
  'ar-river': [
    { nombre: 'River Plate 91-92', img: 'img/retro/ar-river/river-plate-retro-away-jersey-s-xxl.webp' },
    { nombre: 'River Plate 96-97', img: 'img/retro/ar-river/river-plate-retro-home-s-xxl.webp' },
    { nombre: 'River Plate 00-01', img: 'img/retro/ar-river/river-plate-retro-third-away-jersey-s-xxl.webp' },
  ],
  'bl-bayern': [
    { nombre: 'Bayern Munich 98-99', img: 'img/retro/bl-bayern/bayern-munich-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Bayern Munich 93-94 visitante', img: 'img/retro/bl-bayern/bayern-munich-retro-away-s-xxl.webp' },
    { nombre: 'Bayern Munich 21-22', img: 'img/retro/bl-bayern/bayern-munich-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Bayern Munich 95-96', img: 'img/retro/bl-bayern/bayern-munich-retro-home-s-xxl.webp' },
    { nombre: 'Bayern Munich 93-94 local', img: 'img/retro/bl-bayern/bayern-munich-away-s-xxxl.webp' },
  ],
  'bl-dortmund': [
    { nombre: 'Dortmund96-97 visitante', img: 'img/retro/bl-dortmund/dortmund-retro-away-s-xxl.webp' },
    { nombre: 'Dortmund 97-98', img: 'img/retro/bl-dortmund/dortmund-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Dortmund 96-97 local', img: 'img/retro/bl-dortmund/dortmund-retro-home-s-xxl.webp' },
  ],
  'br-corinthians': [
    { nombre: 'Corinthians 09-10', img: 'img/retro/br-corinthians/corinthians-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Corinthians 99-00', img: 'img/retro/br-corinthians/corinthians-retro-home-s-4xl.webp' },
    { nombre: 'Corinthians 10-11 local', img: 'img/retro/br-corinthians/corinthians-retro-home-s-xxl.webp' },
    { nombre: 'Corinthians 10-11 visitante', img: 'img/retro/br-corinthians/corinthians-retro-third-away-s-xxl.webp' },
    { nombre: 'Corinthians 07-08', img: 'img/retro/br-corinthians/corinthians-retro-away-s-xxl.webp' },
  ],
  'br-flamengo': [
    { nombre: 'Flamengo 06-07', img: 'img/retro/br-flamengo/flamengo-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Flamengo 94-95 local', img: 'img/retro/br-flamengo/flamengo-retro-home-jersey-s-xxl.webp' },
    { nombre: 'flamengo 94-95 visitante', img: 'img/retro/br-flamengo/flamengo-retro-third-away-s-xxl.webp' },
  ],
  'br-fluminense': [
    { nombre: 'Fluminense 12-13', img: 'img/retro/br-fluminense/fluminense-retro-home-jersey-s-xxl.webp' },
  ],
  'br-gremio': [
    { nombre: 'Gremio 95-96', img: 'img/retro/br-gremio/gremio-retro-home-s-xxl.webp' },
  ],
  'br-palmeiras': [
    { nombre: 'Palmeiras 98-99', img: 'img/retro/br-palmeiras/palmeiras-retro-away-s-xxl.webp' },
    { nombre: 'Palmeiras 92-93', img: 'img/retro/br-palmeiras/palmeiras-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Palmeiras 13-14', img: 'img/retro/br-palmeiras/palmeiras-retro-s-xxl.webp' },
  ],
  'br-santos': [
    { nombre: 'Santos 11-12', img: 'img/retro/br-santos/santos-pink-retro-jersey-s-xxl.webp' },
  ],
  'ch-sunderland': [
    { nombre: 'Sunderland 92-93', img: 'img/retro/ch-sunderland/sunderland-second-retro-away-jersey-s-xxl.webp' },
  ],
  'l1-lille': [
    { nombre: 'Lille 95-96', img: 'img/retro/l1-lille/lille-retro-away-s-4xl.webp' },
  ],
  'l1-lyon': [
    { nombre: 'Olympique Lyon 08-09', img: 'img/retro/l1-lyon/olympique-lyonnais-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Olympique Lyon 10-11', img: 'img/retro/l1-lyon/olympique-lyonnais-retro-home-s-xxl.webp' },
  ],
  'l1-marsella': [
    { nombre: 'Marsella 11-12', img: 'img/retro/l1-marsella/marseille-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Marsella 90-91', img: 'img/retro/l1-marsella/olympique-de-marseille-retro-home-jersey-s-xxl.webp' },
  ],
  'l1-psg': [
    { nombre: 'PSG 19/20', img: 'img/retro/l1-psg/psg-4-retro-away-s-xxl.webp' },
    { nombre: 'PSG 91-92', img: 'img/retro/l1-psg/psg-retro-home-jersey-s-xxl.webp' },
    { nombre: 'PSG 21-22', img: 'img/retro/l1-psg/psg-away-s-xxxl.webp' },
  ],
  'l2-granada': [
    { nombre: 'Granada 96-98', img: 'img/retro/l2-granada/granada-retro-home-jersey-s-xxl.webp' },
  ],
  'l2-racing': [
    { nombre: 'Racing de Santander 97-98', img: 'img/retro/l2-racing/racing-de-santander-9798-retro-home-jersey-s-xxl.webp' },
  ],
  'l2-sporting': [
    { nombre: 'Sporting Gijon 15-16', img: 'img/retro/l2-sporting/sporting-gijon-retro-away-s-xxl.webp' },
    { nombre: 'Sporting Gijon 09-09', img: 'img/retro/l2-sporting/sporting-gijon-retro-home-size-s-xxl.webp' },
  ],
  'l2-valladolid': [
    { nombre: 'Real Valladolid 84-85', img: 'img/retro/l2-valladolid/real-valladolid-retro-home-jersey-s-xxl.webp' },
  ],
  'l2-zaragoza': [
    { nombre: 'Zaragoza 92-93', img: 'img/retro/l2-zaragoza/real-zaragoza-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Zaragoza04-05', img: 'img/retro/l2-zaragoza/zaragoza-retro-away-jersey-s-4xl.webp' },
    { nombre: 'Zaragoza 83-84', img: 'img/retro/l2-zaragoza/zaragoza-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Zaragoza 01-02', img: 'img/retro/l2-zaragoza/zaragoza-retro-away-s-xxl.webp' },
    { nombre: 'Zaragoza 99-00', img: 'img/retro/l2-zaragoza/zaragoza-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Zaragoza 95-96', img: 'img/retro/l2-zaragoza/zaragoza-retro-home-s-4xl.webp' },
    { nombre: 'Zaragoza 96-97', img: 'img/retro/l2-zaragoza/zaragoza-second-retro-away-jersey-s-xxl.webp' },
  ],
  'll-athletic': [
    { nombre: 'Athletic Bilbao 95-97', img: 'img/retro/ll-athletic/athletic-bilbao-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Athletic Bilbao 11-12', img: 'img/retro/ll-athletic/athletic-bilbao-retro-away-s-xxl.webp' },
  ],
  'll-atletico': [
    { nombre: 'Atletico Madrid Centenary', img: 'img/retro/ll-atletico/atletico-madrid-centenary-home-jersey-s-xxl.webp' },
    { nombre: 'Atletico Madrid 90-93', img: 'img/retro/ll-atletico/atletico-madrid-retro-away-jersey-s-4xl.webp' },
    { nombre: 'Atletico Madrid 11-12', img: 'img/retro/ll-atletico/atletico-madrid-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Atletico Madrid 14-15', img: 'img/retro/ll-atletico/atletico-madrid-retro-away-s-xxl.webp' },
    { nombre: 'Atletico Madrid 82-83', img: 'img/retro/ll-atletico/atletico-madrid-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Atletico Madrid 96-97 local', img: 'img/retro/ll-atletico/atletico-madrid-retro-home-s-xxl.webp' },
    { nombre: 'Atletico de Madrid 96-97 visitante', img: 'img/retro/ll-atletico/atletico-de-madrid-retro-third-s-xxl.webp' },
  ],
  'll-barcelona': [
    { nombre: 'Barcelona 07-08', img: 'img/retro/ll-barcelona/barcelona-player-version-retro-home-jersey-s-3xl.webp' },
    { nombre: 'Barcelona 13-14 visitante', img: 'img/retro/ll-barcelona/barcelona-player-version-retro-third-jersey-s-3xl.webp' },
    { nombre: 'Barcelona 95-96', img: 'img/retro/ll-barcelona/barcelona-retro-away-jersey-s-4xl.webp' },
    { nombre: 'Barcelona 12-13', img: 'img/retro/ll-barcelona/barcelona-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Barcelona 16-17', img: 'img/retro/ll-barcelona/barcelona-retro-away-s-xxl.webp' },
    { nombre: 'Barcelona 10-11 local', img: 'img/retro/ll-barcelona/barcelona-retro-home-jersey-s-4xl.webp' },
    { nombre: 'Barcelona 17-18', img: 'img/retro/ll-barcelona/barcelona-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Barcelona 02-03', img: 'img/retro/ll-barcelona/barcelona-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Barcelona 10-11 local', img: 'img/retro/ll-barcelona/barcelona-retro-home-s-4xl.webp' },
    { nombre: 'Barcelona 01-02', img: 'img/retro/ll-barcelona/barcelona-retro-home-s-xxl.webp' },
    { nombre: 'Barcelona 13-14 tercera', img: 'img/retro/ll-barcelona/barcelona-retro-third-away-s-xxl.webp' },
    { nombre: 'Barcelona 08-098', img: 'img/retro/ll-barcelona/barcelona-uefa-champions-league-retro-home-s-xxl.webp' },
  ],
  'll-betis': [
    { nombre: 'Real Betis 88-89', img: 'img/retro/ll-betis/real-betis-retro-home-s-xxl.webp' },
  ],
  'll-celta': [
    { nombre: 'Celta de Vigo 02-04', img: 'img/retro/ll-celta/celta-de-vigo-retro-home-s-xxl.webp' },
  ],
  'll-deportivo': [
    { nombre: 'Deportivo La Coruña 98-99 ', img: 'img/retro/ll-deportivo/deportivo-la-coruna-9899-retro-third-away-s-xxl.webp' },
    { nombre: 'Deportivo La Coruña 99-00 visitante', img: 'img/retro/ll-deportivo/deportivo-la-coruna-retro-away-s-xxl.webp' },
    { nombre: 'Deportivo La Coruña 94-95', img: 'img/retro/ll-deportivo/deportivo-la-coruna-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Deportivo La Coruna 99-00 visitante 2', img: 'img/retro/ll-deportivo/deportivo-la-coruna-retro-third-away-s-xxl.webp' },
    { nombre: 'Deportivo de La Coruna 02-04', img: 'img/retro/ll-deportivo/deportivo-de-la-coruna-retro-home-jersey-s-xxl.webp' },
  ],
  'll-elche': [
    { nombre: 'Elche 99-00', img: 'img/retro/ll-elche/elche-retro-home-jersey-s-xxl.webp' },
  ],
  'll-espanyol': [
    { nombre: 'Espanyol 99-00', img: 'img/retro/ll-espanyol/espanyol-retro-home-s-xxl.webp' },
  ],
  'll-malaga': [
    { nombre: 'Malaga 25-26', img: 'img/retro/ll-malaga/malaga-home-jersey-s-4xl.webp' },
    { nombre: 'Malaga 97-98', img: 'img/retro/ll-malaga/malaga-retro-away-s-xxl.webp' },
    { nombre: 'Malaga 98-99', img: 'img/retro/ll-malaga/malaga-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Malaga 12-13', img: 'img/retro/ll-malaga/malaga-retro-third-away-jersey-s-xxl.webp' },
  ],
  'll-realmadrid': [
    { nombre: 'Real Madrid 12-13', img: 'img/retro/ll-realmadrid/real-madrid-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Real Madrid 86-87', img: 'img/retro/ll-realmadrid/real-madrid-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Real Madrid 17-18', img: 'img/retro/ll-realmadrid/real-madrid-retro-home-s-xxl.webp' },
    { nombre: 'Real Madrid 99-00 visitante', img: 'img/retro/ll-realmadrid/real-madrid-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Real Madrid 06-07', img: 'img/retro/ll-realmadrid/real-madrid-retro-third-away-s-xxl.webp' },
    { nombre: 'Real Madrid 16-17', img: 'img/retro/ll-realmadrid/real-madrid-retro-away-s-xxl.webp' },
    { nombre: 'Real Madrid 99-00 local', img: 'img/retro/ll-realmadrid/real-madrid-retro-home-s-4xl.webp' },
  ],
  'll-sevilla': [
    { nombre: 'Sevilla FC 92-93', img: 'img/retro/ll-sevilla/sevilla-fc-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Sevilla 94-96', img: 'img/retro/ll-sevilla/sevilla-retro-away-s-4xl.webp' },
  ],
  'll-valencia': [
    { nombre: 'Valencia 80-82', img: 'img/retro/ll-valencia/valencia-retro-home-s-xxl.webp' },
    { nombre: 'Valencia 99-00', img: 'img/retro/ll-valencia/valencia-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Valencia 06-07', img: 'img/retro/ll-valencia/valencia-retro-away-s-xxl.webp' },
  ],
  'll-villarreal': [
    { nombre: 'Villarreal 10-11', img: 'img/retro/ll-villarreal/villarreal-retro-home-s-xxl.webp' },
  ],
  'mas-besiktas': [
    { nombre: 'Besiktas 96-97', img: 'img/retro/mas-besiktas/besiktas-retro-away-jersey-s-xxl.webp' },
  ],
  'mas-galatasaray': [
    { nombre: 'Galatasaray 99-00 visitante', img: 'img/retro/mas-galatasaray/galatasaray-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Galatasaray 99-00 local', img: 'img/retro/mas-galatasaray/galatasaray-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Galatasaray 00-01 local', img: 'img/retro/mas-galatasaray/galatasaray-retro-home-s-xxl.webp' },
    { nombre: 'Galatasaray 98-99', img: 'img/retro/mas-galatasaray/galatasaray-retro-third-away-s-xxl.webp' },
    { nombre: 'Galatasaray 00-01 visitante', img: 'img/retro/mas-galatasaray/galatasaray-retro-home-size-s-xxl.webp' },
  ],
  'mas-olympiacos': [
    { nombre: 'Olympiacos 04-05', img: 'img/retro/mas-olympiacos/olympiacos-retro-away-jersey-s-xxl.webp' },
  ],
  'mundial-alemania': [
    { nombre: 'German Originals Germany Adicolor Classics 3-Stripes', img: 'img/retro/mundial-alemania/german-special-edition-retro-s-3xl.webp' },
    { nombre: 'Germany 1984 visitante', img: 'img/retro/mundial-alemania/germany-green-retro-s-xxl.webp' },
    { nombre: 'Germany 2014', img: 'img/retro/mundial-alemania/germany-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Germany 1994', img: 'img/retro/mundial-alemania/germany-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Germany 2006', img: 'img/retro/mundial-alemania/germany-retro-home-s-xxl.webp' },
    { nombre: 'Germany 1984 local', img: 'img/retro/mundial-alemania/germany-white-retro-s-xxl.webp' },
    { nombre: 'Germany 2018', img: 'img/retro/mundial-alemania/germany-world-cup-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-argentina': [
    { nombre: 'Argentina 2006', img: 'img/retro/mundial-argentina/argentina-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-brasil': [
    { nombre: 'Brasil Corteiz visitante', img: 'img/retro/mundial-brasil/brazil-retro-away-corteiz-jersey-s-xxl.webp' },
    { nombre: 'Brasil 2011', img: 'img/retro/mundial-brasil/brazil-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Brasil Corteiz local ', img: 'img/retro/mundial-brasil/brazil-retro-home-corteiz-jersey-s-xxl.webp' },
    { nombre: 'Brasil 2006', img: 'img/retro/mundial-brasil/brazil-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Brasil 2010', img: 'img/retro/mundial-brasil/brazil-retro-home-s-xxl.webp' },
  ],
  'mundial-colombia': [
    { nombre: 'Colombia 1990', img: 'img/retro/mundial-colombia/colombia-originals-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Commemorative Edition Colombia Centennial', img: 'img/retro/mundial-colombia/commemorative-edition-colombia-centennial-s-4xl.webp' },
  ],
  'mundial-croacia': [
    { nombre: 'Croacia 2018', img: 'img/retro/mundial-croacia/croatia-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Croacia 2010-12', img: 'img/retro/mundial-croacia/croatia-retro-away-s-xxl.webp' },
  ],
  'mundial-espana': [
    { nombre: 'España 1996', img: 'img/retro/mundial-espana/spain-retro-away-jersey-s-xxl.webp' },
    { nombre: 'España 2010-11', img: 'img/retro/mundial-espana/spain-retro-away-s-xxl.webp' },
    { nombre: 'España 2010 local', img: 'img/retro/mundial-espana/spain-retro-home-s-xxl.webp' },
  ],
  'mundial-estados-unidos': [
    { nombre: 'EEUU 1988', img: 'img/retro/mundial-estados-unidos/usa-retro-away-jersey-s-xxl.webp' },
  ],
  'mundial-francia': [
    { nombre: 'France 120th Anniversary Blue', img: 'img/retro/mundial-francia/france-120th-anniversary-blue-retro-jersey-s-xxl.webp' },
    { nombre: 'Francia 1984', img: 'img/retro/mundial-francia/france-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Francia 1992-94', img: 'img/retro/mundial-francia/france-retro-home-s-xxl.webp' },
  ],
  'mundial-italia': [
    { nombre: 'Italia 2006', img: 'img/retro/mundial-italia/italy-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-jamaica': [
    { nombre: 'Jamaica 1998 visitante', img: 'img/retro/mundial-jamaica/jamaica-away-jersey-s-xxl.webp' },
    { nombre: 'Jamaica 1998 local', img: 'img/retro/mundial-jamaica/jamaica-home-jersey-s-xxl.webp' },
  ],
  'mundial-japon': [
    { nombre: 'Japon 1998', img: 'img/retro/mundial-japon/japan-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Japon 2018', img: 'img/retro/mundial-japon/japan-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-mexico': [
    { nombre: 'Mexico 1999', img: 'img/retro/mundial-mexico/mexico-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-paises-bajos': [
    { nombre: 'Paises Bajos 1988', img: 'img/retro/mundial-paises-bajos/holland-retro-home-s-xxl.webp' },
    { nombre: 'Paises Bajos 1994', img: 'img/retro/mundial-paises-bajos/netherlands-retro-home-jersey-s-xxl.webp' },
  ],
  'mundial-portugal': [
    { nombre: 'Portugal 2016 visitante', img: 'img/retro/mundial-portugal/portugal-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Portugal 1992-94', img: 'img/retro/mundial-portugal/portugal-retro-away-s-xxl.webp' },
    { nombre: 'Portugal 2016 local', img: 'img/retro/mundial-portugal/portugal-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Portugal 1998', img: 'img/retro/mundial-portugal/portugal-retro-home-s-xxl.webp' },
    { nombre: 'Portugal 2004', img: 'img/retro/mundial-portugal/portugal-retro-home-s-4xl.webp' },
  ],
  'mundial-suecia': [
    { nombre: 'Suecia 1994', img: 'img/retro/mundial-suecia/sweden-retro-home-s-xxl.webp' },
  ],
  'mundial-uruguay': [
    { nombre: 'Uruguay 1990', img: 'img/retro/mundial-uruguay/uruguay-retro-home-jersey.webp' },
  ],
  'mundial-venezuela': [
    { nombre: 'Venezuela 2000', img: 'img/retro/mundial-venezuela/venezuela-retro-home-jersey-s-xxl.webp' },
  ],
  'nl-psv': [
    { nombre: 'PSV 93-94', img: 'img/retro/nl-psv/psv-1994-retro-away-s-xxl.webp' },
    { nombre: '98-99', img: 'img/retro/nl-psv/psv-retro-home-s-xxl.webp' },
  ],
  'pl-arsenal': [
    { nombre: 'Arsenal 01-02', img: 'img/retro/pl-arsenal/arsenal-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Arsenal 125th Anniversary', img: 'img/retro/pl-arsenal/arsenal-retro-home-125th-anniversary-s-xxl.webp' },
    { nombre: 'Arsenal 94-96', img: 'img/retro/pl-arsenal/arsenal-retro-home-jersey.webp' },
    { nombre: 'Arsenal 04-05', img: 'img/retro/pl-arsenal/arsenal-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Arsenal 98-99', img: 'img/retro/pl-arsenal/arsenal-retro-home-s-xxl.webp' },
    { nombre: 'Arsenal 07-08', img: 'img/retro/pl-arsenal/arsenal-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Arsenal 05-06', img: 'img/retro/pl-arsenal/arsenal-retro-away-s-xxl.webp' },
  ],
  'pl-chelsea': [
    { nombre: 'Chelsea 10-11', img: 'img/retro/pl-chelsea/chelsea-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Chelsea 14/15', img: 'img/retro/pl-chelsea/chelsea-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Chelsea 11/12', img: 'img/retro/pl-chelsea/chelsea-retro-home-champions-league-player-version-jersey-s-xxl.webp' },
  ],
  'pl-mancity': [
    { nombre: 'Manchester City 07-08', img: 'img/retro/pl-mancity/manchester-city-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Manchester City 97-98', img: 'img/retro/pl-mancity/manchester-city-retro-away-s-xxl.webp' },
    { nombre: 'Manchester City 89-90', img: 'img/retro/pl-mancity/manchester-city-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Manchester City 19-20', img: 'img/retro/pl-mancity/manchester-city-retro-home-s-xxl.webp' },
  ],
  'pl-manutd': [
    { nombre: 'Manchester United 05-06', img: 'img/retro/pl-manutd/manchester-united-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Manchester United 21-22 local', img: 'img/retro/pl-manutd/manchester-united-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Manchester United 06-07', img: 'img/retro/pl-manutd/manchester-united-retro-away-s-xxl.webp' },
    { nombre: 'Manchester United 17-18', img: 'img/retro/pl-manutd/manchester-united-home-jersey-s-4xl.webp' },
    { nombre: 'Manchester United 20-21', img: 'img/retro/pl-manutd/manchester-united-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'Manchester United 18-19', img: 'img/retro/pl-manutd/manchester-united-retro-home-s-xxl.webp' },
    { nombre: 'Manchester United 21-22 visitante', img: 'img/retro/pl-manutd/manchester-united-away-s-xxxl.webp' },
  ],
  'pl-newcastle': [
    { nombre: 'Newcastle United 98-99', img: 'img/retro/pl-newcastle/newcastle-united-retro-away-s-xxl.webp' },
  ],
  'pl-tottenham': [
    { nombre: 'Tottenham Hotspur 19-20', img: 'img/retro/pl-tottenham/tottenham-hotspur-retro-home-jersey-s-xxl.webp' },
  ],
  'pt-benfica': [
    { nombre: 'Benfica 98-99', img: 'img/retro/pt-benfica/benfica-retro-away-s-2xl.webp' },
  ],
  'pt-porto': [
    { nombre: 'Porto 94-95', img: 'img/retro/pt-porto/porto-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Porto 97-98', img: 'img/retro/pt-porto/porto-retro-home-s-xxl.webp' },
  ],
  'pt-sporting': [
    { nombre: 'Sporting CP 02-03 Visitante', img: 'img/retro/pt-sporting/sporting-cp-0203-third-away-retro-jersey-s-xxl.webp' },
    { nombre: 'Sporting CP 00-01', img: 'img/retro/pt-sporting/sporting-cp-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Sporting CP 03-04', img: 'img/retro/pt-sporting/sporting-lisbon-retro-home-jersey-s-xxl.webp' },
  ],
  'sa-fiorentina': [
    { nombre: 'Fiorentina 97-98', img: 'img/retro/sa-fiorentina/fiorentina-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Fiorentina 99-00', img: 'img/retro/sa-fiorentina/fiorentina-retro-away-s-xxl.webp' },
  ],
  'sa-inter': [
    { nombre: 'Inter Milan 15-16', img: 'img/retro/sa-inter/inter-milan-player-version-retro-home-jersey-s-3xl.webp' },
    { nombre: 'Inter Milan 21-22', img: 'img/retro/sa-inter/inter-milan-retro-away-jersey-s-xxl.webp' },
    { nombre: 'Inter Milan 98-99', img: 'img/retro/sa-inter/inter-milan-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Inter Milan 09-10', img: 'img/retro/sa-inter/inter-milan-retro-home-s-xxl.webp' },
    { nombre: 'Inter Milan 96-97', img: 'img/retro/sa-inter/inter-milan-retro-third-jersey-s-xxl.webp' },
    { nombre: 'Inter Milan 92-94', img: 'img/retro/sa-inter/inter-milan-retro-third-away-s-xxl.webp' },
  ],
  'sa-lazio': [
    { nombre: 'Lazio 92-94', img: 'img/retro/sa-lazio/lazio-retro-away-s-xxl.webp' },
    { nombre: 'Lazio 99-00', img: 'img/retro/sa-lazio/lazio-retro-home-s-xxl.webp' },
    { nombre: 'Lazio 98-99', img: 'img/retro/sa-lazio/retro-shirt-lazio-yellow-s-xxl.webp' },
  ],
  'sa-milan': [
    { nombre: 'AC MILAN 02-03', img: 'img/retro/sa-milan/ac-milan-retro-away-jersey-s-xxl.webp' },
    { nombre: 'AC Milan 120th Anniversary', img: 'img/retro/sa-milan/ac-milan-120th-anniversary-retro-jersey-s-xxl.webp' },
    { nombre: 'AC Milan 97-98', img: 'img/retro/sa-milan/ac-milan-retro-away-s-xxl.webp' },
    { nombre: 'AC Milan 04-05', img: 'img/retro/sa-milan/ac-milan-retro-home-jersey-s-xxl.webp' },
    { nombre: 'AC Milan 95-96', img: 'img/retro/sa-milan/ac-milan-retro-home-s-xxl.webp' },
    { nombre: 'AC Milan 06-07', img: 'img/retro/sa-milan/ac-milan-retro-third-away-jersey-s-xxl.webp' },
    { nombre: 'AC Milan 11-12', img: 'img/retro/sa-milan/ac-milan-retro-home-s-4xl.webp' },
    { nombre: 'AC Milan Special Edition', img: 'img/retro/sa-milan/ac-milan-special-edition-s-xxl.webp' },
  ],
  'sa-napoli': [
    { nombre: 'Napoles 90-91 local', img: 'img/retro/sa-napoli/napoli-retro-home-jersey-s-xxl.webp' },
    { nombre: 'Napoles 90-91 visitante', img: 'img/retro/sa-napoli/napoli-retro-away-s-xxl.webp' },
    { nombre: 'Napoles 90-91 local 2', img: 'img/retro/sa-napoli/napoli-retro-home-s-xxl.webp' },
    { nombre: 'Napoles 19-20', img: 'img/retro/sa-napoli/napoli-white-retro-s-xxl.webp' },
  ],
  'sa-roma': [
    { nombre: 'Roma 1992', img: 'img/retro/sa-roma/roma-retro-third-away-s-xxl.webp' },
  ],
};

/* =========================================================
   SVG de camiseta simple, coloreado con los colores del equipo
========================================================= */
function svgCamiseta(c1, c2, claseExtra) {
  return `
  <svg class="${claseExtra}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 8 L10 22 L18 38 L28 32 L28 92 L72 92 L72 32 L82 38 L90 22 L70 8
             C70 8 64 16 50 16 C36 16 30 8 30 8 Z"
          fill="${c1}" stroke="rgba(0,0,0,0.25)" stroke-width="1.5"/>
    <path d="M30 8 C30 8 36 16 50 16 C64 16 70 8 70 8 L64 4 C64 4 58 12 50 12 C42 12 36 4 36 4 Z"
          fill="${c2}"/>
    <rect x="46" y="30" width="8" height="44" fill="${c2}" opacity="0.55"/>
  </svg>`;
}

/* =========================================================
   ESTADO
========================================================= */
let carrito = JSON.parse(localStorage.getItem('carritoFutbol') || '[]');
// Saneado: los artículos guardados en el navegador (de visitas anteriores, con precios
// antiguos) se actualizan siempre al precio base vigente para que los totales cuadren.
carrito = carrito.map(it => {
  it.precioUnidad = it.tipo === 'retro' ? PRECIO_RETRO : PRECIO_ACTUAL;
  return it;
});
localStorage.setItem('carritoFutbol', JSON.stringify(carrito));
let productoActivo = null;
let tipoActivo = 'actual';
let versionActiva = 'local';
let retroIndiceActivo = 0;
let ligaActiva = LIGAS[0].id;
let parchesDisponibles = [];

function guardarCarrito() {
  localStorage.setItem('carritoFutbol', JSON.stringify(carrito));
  actualizarContadorCarrito();
}

/* =========================================================
   ESCUDOS DISPONIBLES
   Solo se muestran los escudos suministrados que tienen una
   camiseta correspondiente en el catálogo.
========================================================= */
const ESCUDOS = {
  "mundial-alemania": "img/escudos/mundial/alemania.jpg",
  "mundial-arabia-saudi": "img/escudos/mundial/arabiasaudita.jpg",
  "mundial-argelia": "img/escudos/mundial/argelia.jpg",
  "mundial-argentina": "img/escudos/mundial/argentina.jpg",
  "mundial-austria": "img/escudos/mundial/austria.jpg",
  "mundial-belgica": "img/escudos/mundial/belgica.jpg",
  "mundial-brasil": "img/escudos/mundial/brasil.jpg",
  "mundial-cabo-verde": "img/escudos/mundial/caboverde.jpg",
  "mundial-canada": "img/escudos/mundial/canada.jpg",
  "mundial-chequia": "img/escudos/mundial/republicacheca.jpg",
  "mundial-colombia": "img/escudos/mundial/colombia.jpg",
  "mundial-corea-del-sur": "img/escudos/mundial/coreadelsur.jpg",
  "mundial-croacia": "img/escudos/mundial/croacia.jpg",
  "mundial-curazao": "img/escudos/mundial/curazao.jpg",
  "mundial-egipto": "img/escudos/mundial/egipto.jpg",
  "mundial-escocia": "img/escudos/mundial/escocia.jpg",
  "mundial-espana": "img/escudos/mundial/espana.jpg",
  "mundial-estados-unidos": "img/escudos/mundial/estadosunidos.jpg",
  "mundial-francia": "img/escudos/mundial/francia.jpg",
  "mundial-ghana": "img/escudos/mundial/ghana.jpg",
  "mundial-inglaterra": "img/escudos/mundial/inglaterra.jpg",
  "mundial-japon": "img/escudos/mundial/japon.jpg",
  "mundial-jordania": "img/escudos/mundial/jordania.jpg",
  "mundial-marruecos": "img/escudos/mundial/marruecos.jpg",
  "mundial-mexico": "img/escudos/mundial/mexico.jpg",
  "mundial-noruega": "img/escudos/mundial/noruega.jpg",
  "mundial-paises-bajos": "img/escudos/mundial/paisesbajos.jpg",
  "mundial-paraguay": "img/escudos/mundial/paraguay.jpg",
  "mundial-portugal": "img/escudos/mundial/portugal.jpg",
  "mundial-qatar": "img/escudos/mundial/qatar.jpg",
  "mundial-senegal": "img/escudos/mundial/senegal.jpg",
  "mundial-sudafrica": "img/escudos/mundial/sudafrica.jpg",
  "mundial-suecia": "img/escudos/mundial/suecia.jpg",
  "mundial-suiza": "img/escudos/mundial/suiza.jpg",
  "mundial-tunez": "img/escudos/mundial/tunez.jpg",
  "mundial-turquia": "img/escudos/mundial/turquia.jpg",
  "mundial-uruguay": "img/escudos/mundial/uruguay.jpg",
  "pl-manutd": "img/escudos/premier-league/manunited.webp",
  "pl-mancity": "img/escudos/premier-league/mancity.webp",
  "pl-liverpool": "img/escudos/premier-league/liverpool.webp",
  "pl-chelsea": "img/escudos/premier-league/chelsea.webp",
  "pl-arsenal": "img/escudos/premier-league/arsenal.webp",
  "pl-tottenham": "img/escudos/premier-league/tottenham.webp",
  "pl-newcastle": "img/escudos/premier-league/newcastle.webp",
  "pl-astonvilla": "img/escudos/premier-league/astonvilla.webp",
  "ll-realmadrid": "img/escudos/laliga/realmadrid.webp",
  "ll-barcelona": "img/escudos/laliga/barcelona.webp",
  "ll-atletico": "img/escudos/laliga/atlmadrid.webp",
  "ll-sevilla": "img/escudos/laliga/sevilla.webp",
  "ll-espanyol": "img/escudos/laliga/espanyol.webp",
  "ll-realsociedad": "img/escudos/laliga/realsociedad.webp",
  "ll-betis": "img/escudos/laliga/betis.webp",
  "ll-athletic": "img/escudos/laliga/athletic.webp",
  "ll-valencia": "img/escudos/laliga/valencia.webp",
  "ll-alaves": "img/escudos/laliga/alaves.webp",
  "ll-celta": "img/escudos/laliga/celta.webp",
  "ll-deportivo": "img/escudos/laliga/deportivocoruna.webp",
  "ll-getafe": "img/escudos/laliga/getafe.webp",
  "ll-levante": "img/escudos/laliga/levante.webp",
  "ll-malaga": "img/escudos/laliga/malaga.webp",
  "ll-osasuna": "img/escudos/laliga/osasuna.webp",
  "ll-villarreal": "img/escudos/laliga/villarreal.webp",
  "ll-elche": "img/escudos/laliga/elche.webp",
  "sa-juventus": "img/escudos/serie-a/juventus.webp",
  "sa-milan": "img/escudos/serie-a/milan.webp",
  "sa-inter": "img/escudos/serie-a/inter.webp",
  "sa-napoli": "img/escudos/serie-a/napoli.webp",
  "sa-roma": "img/escudos/serie-a/roma.webp",
  "sa-lazio": "img/escudos/serie-a/lazio.webp",
  "sa-fiorentina": "img/escudos/serie-a/fiorentina.webp",
  "sa-torino": "img/escudos/serie-a/torino.webp",
  "sa-cagliari": "img/escudos/serie-a/cagliari.webp",
  "sa-bologna": "img/escudos/serie-a/bologna.webp",
  "sa-atalanta": "img/escudos/serie-a/atalanta.webp",
  "bl-bayern": "img/escudos/bundesliga/bayernmmunchen.webp",
  "bl-dortmund": "img/escudos/bundesliga/borussiadortmund.webp",
  "bl-leipzig": "img/escudos/bundesliga/rbleipzig.webp",
  "bl-leverkusen": "img/escudos/bundesliga/bayerleverkusen.webp",
  "bl-frankfurt": "img/escudos/bundesliga/eintrachtfrankfurt.webp",
  "bl-gladbach": "img/escudos/bundesliga/bmonchengladbach.webp",
  "bl-stuttgart": "img/escudos/bundesliga/stuttgart.webp",
  "bl-koln": "img/escudos/bundesliga/koln.webp",
  "l1-psg": "img/escudos/ligue-1/psg.webp",
  "l1-marsella": "img/escudos/ligue-1/olympiquemarsella.webp",
  "l1-lyon": "img/escudos/ligue-1/lyon.webp",
  "l1-monaco": "img/escudos/ligue-1/monaco.webp",
  "l1-lille": "img/escudos/ligue-1/lille.webp",
  "l1-nice": "img/escudos/ligue-1/niza.webp",
  "l1-rennes": "img/escudos/ligue-1/staderennais.webp",
  "l1-lens": "img/escudos/ligue-1/racinglens.webp",
  "l2-racing": "img/escudos/laliga2/racingsantander.webp",
  "l2-zaragoza": "img/escudos/laliga2/zaragoza.webp",
  "l2-sporting": "img/escudos/laliga2/sporting.webp",
  "l2-eibar": "img/escudos/laliga2/eibar.webp",
  "l2-tenerife": "img/escudos/laliga2/tenerife.webp",
  "l2-granada": "img/escudos/laliga2/granada.webp",
  "l2-valladolid": "img/escudos/laliga2/valladolid.webp",
  "pt-benfica": "img/escudos/liga-portugal/benfica.webp",
  "pt-porto": "img/escudos/liga-portugal/porto.webp",
  "pt-sporting": "img/escudos/liga-portugal/sporting.webp",
  "pt-braga": "img/escudos/liga-portugal/braga.webp",
  "mls-lagalaxy": "img/escudos/mls/losangelesgalaxy.webp",
  "mls-nycfc": "img/escudos/mls/newyorkcity.webp",
  "mls-montreal": "img/escudos/mls/montreal.webp",
  "mls-toronto": "img/escudos/mls/toronto.webp",
  "ar-boca": "img/escudos/argentina/boca.webp",
  "ar-river": "img/escudos/argentina/river.webp",
  "sau-alhilal": "img/escudos/saudi/al_hilal.webp",
  "sau-alnassr": "img/escudos/saudi/al_nassr.webp",
  "mas-olympiacos": "img/equipos/mas/olympiacos-png.webp",
  //"mas-fenerbahce": "img/equipos/mas/fenerbache.webp",
  "mas-besiktas": "img/equipos/mas/besiktas-png.webp",
  "mas-galatasaray": "img/equipos/mas/galatasaray-png.webp",
  "ch-sunderland": "img/escudos/efl-championship/sunderland.webp",
  "sb-parma": "img/escudos/serie-b/parma.webp",
  "sb-venezia": "img/escudos/serie-b/venezia.webp",
  "b2-hamburgo": "img/escudos/2-bundesliga/hamburgo.webp",
  "mls-lafc": "img/escudos/mls/lafc.webp"
};

function escudoSrc(producto) {
  return producto && ESCUDOS[producto.id] ? ESCUDOS[producto.id] : null;
}

function miniCamisetas(producto) {
  const items = [];
  if (producto.imgLocal) items.push({src: producto.imgLocal, label: 'Local'});
  if (producto.imgVisitante) items.push({src: producto.imgVisitante, label: 'Visitante'});
  const retros = retrosDisponibles(producto);
  if (retros.length) items.push({src: retros[0].img, label: 'Retro'});
  return items.slice(0, 3).map(item => `
    <div class="equipo-mini-camiseta" title="${item.label}">
      <img src="${item.src}" alt="${item.label}" loading="lazy">
      <span>${item.label}</span>
    </div>
  `).join('');
}

function renderTeamCards(lista, contenedorId, categoria, soloConEscudo = false) {
  const cont = document.getElementById(contenedorId);
  const visibles = soloConEscudo ? lista.filter(p => escudoSrc(p)) : lista;
  cont.innerHTML = visibles.map(p => {
    const shield = escudoSrc(p);
    const camisetas = miniCamisetas(p);
    const fallback = p.imgLocal || p.imgVisitante;
    return `
      <article class="equipo-escudo-card" data-id="${p.id}" data-categoria="${categoria}">
        <div class="equipo-escudo-card__shield">
          ${shield ? `<img src="${shield}" alt="Escudo de ${p.nombre}" loading="lazy">` : (fallback ? `<img src="${fallback}" alt="Camiseta ${p.nombre}" loading="lazy">` : svgCamiseta(p.c1,p.c2,'mini-camiseta'))}
        </div>
        <div class="equipo-escudo-card__body">
          <h3>${p.nombre}</h3>
          <div class="equipo-mini-camisetas">${camisetas || '<span class="sin-camisetas">Camisetas disponibles en el catálogo</span>'}</div>
          <p class="equipo-escudo-card__cta">Ver camisetas y personalizar →</p>
        </div>
      </article>
    `;
  }).join('') || '<p class="catalogo-vacio">No hay equipos con escudo y camiseta disponibles.</p>';

  cont.querySelectorAll('.equipo-escudo-card').forEach(el => {
    el.addEventListener('click', () => {
      const producto = visibles.find(p => p.id === el.dataset.id);
      if (producto) abrirModalProducto(producto, categoria);
    });
  });
}

/* =========================================================
   RENDER CATÁLOGO
========================================================= */
function renderGrid(lista, contenedorId, categoria) {
  renderTeamCards(lista, contenedorId, categoria, false);
}

/* =========================================================
   MUNDIAL · ESCUDOS + CAMISETAS
========================================================= */
/* =========================================================
   NAVEGACIÓN: Inicio → Mundiales / Ligas → Escudos → Camisetas
   Mundiales: escudos de selecciones → todas sus camisetas.
   Ligas: logos de liga → escudos de sus equipos → todas sus camisetas.
========================================================= */
const R = 'img/escudos/rest/';
const N = ''; // escudos nuevos: están en la raíz de /public (chile.webp, botafogo.webp...)
Object.assign(ESCUDOS, {
  'sco-aberdeen': R+'aberdeen.webp', 'nl-ajax': R+'ajax.webp', 'l2-albacete': R+'albacete.webp',
  'mas-alahly': R+'al_ahly.webp', 'sau-alshabab': R+'al_shabab.webp', 'mx-america': R+'america.webp',
  'sco-celtic': R+'celtic.webp', 'sb-cremonese': R+'cremonese.webp', 'nl-feyenoord': R+'feyenoord.webp',
  'b2-dusseldorf': R+'dusseldorf.webp', 'sco-hearts': R+'heart_of_midlothian.webp', 'b2-hertha': R+'hertha.webp',
  'py-olimpia': R+'olimpia.webp', 'sb-palermo': R+'palermo.webp', 'uy-penarol': R+'penarol.webp',
  'ch-portsmouth': R+'portsmouth.webp', 'nl-psv': R+'psv.webp', 'sco-rangers': R+'rangers.webp',
  'sb-sampdoria': R+'sampdoria.webp', 'pe-sportingcristal': R+'sportingcristal.webp',
  'b2-stpauli': R+'stpauli.webp', 'mx-tijuana': R+'tijuana.webp',
  'br-botafogo': N+'botafogo.webp', 'br-corinthians': N+'corinthians.webp', 'br-palmeiras': N+'palmeiras.webp',
  'br-gremio': N+'gremio.webp', 'br-flamengo': N+'flamengo.webp', 'br-internacional': N+'internacional.webp',
  'br-fluminense': N+'fluminense.webp', 'br-santos': N+'santos.webp', 'br-saopaulo': N+'saopaulo.webp',
  'b2-nuremberg': N+'nurnberg.webp', 'sau-alittihad': N+'al_ittihad.webp',
  'mundial-islandia': N+'islandia.webp', 'mundial-venezuela': N+'venezuela.webp', 'mundial-ucrania': N+'ucrania.webp',
  'mundial-costa-rica': N+'costa_rica.webp', 'mundial-gales': N+'gales.webp', 'mundial-jamaica': N+'jamaica.svg',
  'mundial-italia': N+'italia.webp', 'mundial-peru': N+'peru.webp', 'mundial-hungria': N+'hungria.webp',
  'mundial-chile': N+'chile.webp', 'mundial-mali': N+'mali.webp'
});
// Logos de liga: todos en la raíz de /public
const LOGOS_LIGA = {
  'bundesliga': 'alemania.webp', 'argentina-lpf': 'argentina.webp', 'brasileirao': 'brasil.webp', 'scottish-premiership': 'escocia.webp',
  'laliga': 'espana.webp', 'ligue-1': 'francia.webp', 'premier-league': 'inglaterra.webp', 'serie-a': 'italia%20(1).webp',
  'mas': 'mas_equipos.webp', 'liga-mx': 'mexico.webp', 'eredivisie': 'paisesbajos.webp', 'liga-portugal': 'portugal.webp',
  'otras-sudamerica': 'sudamerica.webp', 'serie-b': 'serieb.webp', 'efl-championship': 'efl.webp', 'mls': 'mls.webp',
  'laliga2': 'liga2.webp', '2-bundesliga': 'bundes2.webp', 'saudi-league': 'arabia.webp'
};
function logoLiga(l) {
  return LOGOS_LIGA[l.id] || `img/escudos/ligas-${l.id}.svg`;
}
// Retro suelto que estaba en la carpeta pero no en el catálogo
(RETRO_PRODUCTOS['nl-psv'] = RETRO_PRODUCTOS['nl-psv'] || []);
if (!RETRO_PRODUCTOS['nl-psv'].some(r => r.img.includes('psv-eindhoven-retro-home'))) {
  RETRO_PRODUCTOS['nl-psv'].push({ nombre: 'PSV Eindhoven retro local', img: 'img/retro/nl-psv/psv-eindhoven-retro-home-jersey-s-xxl.webp' });
}
// Se mantienen por compatibilidad con el buscador (ya no hay pestañas de liga)
function renderLigasTabs() {}
function renderEquiposGrid() {}

const vista = document.getElementById('vistaCat');
const pilaVistas = [];

function pintarVista() {
  const v = pilaVistas[pilaVistas.length - 1];
  document.getElementById('vistaTitulo').textContent = v.titulo;
  document.getElementById('vistaVolver').style.visibility = pilaVistas.length > 1 ? 'visible' : 'hidden';
  const body = document.getElementById('vistaBody');
  v.render(body);
  body.scrollTop = 0;
}
function abrirVista(titulo, render) {
  pilaVistas.push({ titulo, render });
  pintarVista();
  vista.classList.add('abierto');
  document.body.style.overflow = 'hidden';
}
function cerrarVista() {
  pilaVistas.length = 0;
  vista.classList.remove('abierto');
  document.body.style.overflow = '';
}
function volverVista() {
  pilaVistas.pop();
  if (pilaVistas.length) pintarVista(); else cerrarVista();
}
document.getElementById('vistaVolver').addEventListener('click', volverVista);
document.getElementById('vistaCerrar').addEventListener('click', cerrarVista);

// Todas las camisetas de un equipo: local, visitante y todas las retro.
function camisetasDe(t) {
  const lista = [];
  if (t.imgLocal) lista.push({ nombre: t.nombre + ' · Local', img: t.imgLocal, retro: false });
  if (t.imgVisitante) lista.push({ nombre: t.nombre + ' · Visitante', img: t.imgVisitante, retro: false });
  (t.extras || []).forEach(x => lista.push({ nombre: x.nombre, img: x.img, retro: false }));
  (RETRO_PRODUCTOS[t.id] || []).forEach(r => lista.push({
    nombre: r.nombre.charAt(0).toUpperCase() + r.nombre.slice(1), img: r.img, retro: true
  }));
  return lista;
}

function itemEscudo(img, nombre, sub, alt) {
  return `<button type="button" class="escudo-item"><span class="escudo-item__img">${img}</span><strong>${nombre}</strong><small>${sub}</small></button>`;
}

// Escudo "vacío" (para equipos a los que todavía no se les ha subido el escudo).
function svgEscudoVacio(t) {
  const ini = String(t.nombre || '?').replace(/[^A-Za-zÀ-ÿ0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
  return `<svg viewBox="0 0 100 120" role="img" aria-label="Escudo de ${t.nombre}" style="width:100%;height:100%;max-width:100%;max-height:100%">
    <path d="M50 4 L92 18 V58 C92 86 72 106 50 116 C28 106 8 86 8 58 V18 Z" fill="#1f5c3a" stroke="#d9d9d9" stroke-width="4"/>
    <text x="50" y="72" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="#ffffff">${ini}</text>
  </svg>`;
}

function gridEscudos(body, equipos, categoria) {
  body.innerHTML = '<div class="vista__grid">' + equipos.map(t => {
    // Aquí solo van ESCUDOS. Las camisetas se ven al pinchar en el equipo.
    // Si el equipo aún no tiene escudo, se muestra un escudo vacío con sus iniciales.
    const s = escudoSrc(t), n = camisetasDe(t).length;
    const img = s ? `<img src="${s}" alt="Escudo de ${t.nombre}" loading="lazy">` : svgEscudoVacio(t);
    return itemEscudo(img, t.nombre + etiquetaCompeticion(t.nombre), n ? `${n} camiseta${n > 1 ? 's' : ''}` : 'Próximamente');
  }).join('') + '</div>';
  body.querySelectorAll('.escudo-item').forEach((b, i) => b.addEventListener('click', () => abrirCamisetasEquipo(equipos[i], categoria)));
}

function precioCamisetaHTML(nombre, precio) {
  const antes = precioAntes(precio);
  const enCompeticion = competicionesDe(nombre).length > 0;
  const final = enCompeticion ? precioConDescuentoCompeticion(precio) : precio;
  if (!antes && !enCompeticion) return `${precio.toFixed(2)} €`;
  const tachado = antes || precio;
  return `<s style="opacity:.6">${tachado.toFixed(2)} €</s> <b style="color:#e11d48">${final.toFixed(2)} €</b>`
    + (antes ? ` <span class="tb-rebaja">-${Math.round((1 - final / antes) * 100)}%</span>` : '')
    + (enCompeticion ? ' ' + etiquetaCompeticion(nombre) : '');
}

function abrirCamisetasEquipo(t, categoria) {
  abrirVista(t.nombre, body => {
    const lista = camisetasDe(t);
    if (!lista.length) { body.innerHTML = '<p class="catalogo-vacio">Las camisetas de este equipo llegarán pronto.</p>'; return; }
    body.innerHTML = '<div class="vista__grid vista__grid--camis">' + lista.map(c => `
      <button type="button" class="camiseta-item">
        <span class="camiseta-item__img"><img src="${c.img}" alt="${c.nombre}" loading="lazy"></span>
        <strong>${c.nombre}</strong><small>${precioCamisetaHTML(c.nombre, c.retro ? PRECIO_RETRO : PRECIO_ACTUAL)}</small>
      </button>`).join('') + '</div>';
    body.querySelectorAll('.camiseta-item').forEach((b, i) => b.addEventListener('click', () => comprarCamiseta(t, categoria, lista[i], i)));
  });
}

// Abre la ficha de compra de UNA camiseta concreta, sin selector Actual/Retro:
// el tipo (y el precio) lo marca la propia camiseta elegida.
function comprarCamiseta(t, categoria, c, i) {
  abrirModalProducto({ id: t.id + '__' + i, nombre: c.nombre, c1: t.c1 || '#1f5c3a', c2: t.c2 || '#ffffff', imgLocal: c.img, imgVisitante: null }, categoria);
  tipoActivo = c.retro ? 'retro' : 'actual';
  document.querySelectorAll('#prodTipo button').forEach(b => b.classList.toggle('activo', b.dataset.tipo === tipoActivo));
  document.getElementById('prodTipo').parentElement.style.display = 'none';
  actualizarPrecioModal();
}

function abrirMundiales() {
  abrirVista('🌍 Mundiales', body => gridEscudos(body, SELECCIONES, 'Selección'));
}
function abrirLigas() {
  abrirVista('🏆 Ligas', body => {
    body.innerHTML = '<div class="vista__grid">' + LIGAS.map(l =>
      itemEscudo(`<img src="${logoLiga(l)}" alt="Logo de ${l.nombre}" loading="lazy">`, l.nombre, `${l.equipos.length} equipos`)
    ).join('') + '</div>';
    body.querySelectorAll('.escudo-item').forEach((b, i) => b.addEventListener('click', () => {
      const liga = LIGAS[i];
      abrirVista(liga.nombre, cuerpo => gridEscudos(cuerpo, liga.equipos, liga.nombre));
    }));
  });
}

document.getElementById('hubMundiales').addEventListener('click', abrirMundiales);
document.getElementById('hubLigas').addEventListener('click', abrirLigas);
function actualizarContadoresHub() {
  document.getElementById('hubNumMundial').textContent = SELECCIONES.length + ' selecciones';
  document.getElementById('hubNumLigas').textContent = LIGAS.length + ' ligas · ' + LIGAS.reduce((n, l) => n + l.equipos.length, 0) + ' equipos';
}
actualizarContadoresHub();

/* =========================================================
   CAMISETAS SUBIDAS DESDE EL PANEL DE ADMIN (Cloudinary)
   Se piden al servidor y se mezclan con el catálogo como si estuvieran
   escritas a mano: normales -> local/visitante/extras (precio actual),
   retro -> RETRO_PRODUCTOS (precio retro). El precio sale del tipo,
   igual que en el resto de camisetas.
========================================================= */
const ADMIN_CAMISETAS_APLICADAS = new Set();
function normalizarNombreEquipo(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function buscarOCrearEquipoAdmin(c) {
  const norm = normalizarNombreEquipo(c.equipoNombre);
  const idNuevo = 'adm-' + norm.replace(/ /g, '-');
  let lista, liga = null;
  if (c.categoria === 'mundial') {
    lista = SELECCIONES;
  } else {
    liga = LIGAS.find(l => l.id === c.ligaId);
    if (!liga) return null;
    lista = liga.equipos;
  }
  let equipo = (c.equipoId && lista.find(t => t.id === c.equipoId))
    || lista.find(t => normalizarNombreEquipo(t.nombre) === norm);
  if (!equipo) {
    equipo = { id: idNuevo, nombre: c.equipoNombre, c1: '#1f5c3a', c2: '#ffffff', imgLocal: null, imgVisitante: null };
    lista.push(equipo);
    if (c.categoria === 'mundial') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  }
  return equipo;
}
function aplicarCamisetasAdmin(camisetas) {
  camisetas.forEach(c => {
    if (!c || !c.img || ADMIN_CAMISETAS_APLICADAS.has(c.id)) return;
    const equipo = buscarOCrearEquipoAdmin(c);
    if (!equipo) return;
    ADMIN_CAMISETAS_APLICADAS.add(c.id);

    if (c.tipo === 'escudo') { ESCUDOS[equipo.id] = c.thumb || c.img; return; } // va a la lista de escudos (versión ligera); el último subido manda
    if (c.tipo === 'retro') {
      (RETRO_PRODUCTOS[equipo.id] = RETRO_PRODUCTOS[equipo.id] || []).push({
        nombre: c.nombre || (equipo.nombre + ' retro'), img: c.img
      });
      return;
    }
    if (c.variante === 'local' && !equipo.imgLocal) { equipo.imgLocal = c.img; return; }
    if (c.variante === 'visitante' && !equipo.imgVisitante) { equipo.imgVisitante = c.img; return; }
    const etiqueta = { local: 'Local', visitante: 'Visitante' }[c.variante] || 'Camiseta';
    (equipo.extras = equipo.extras || []).push({ nombre: c.nombre || (equipo.nombre + ' · ' + etiqueta), img: c.img });
  });
}
// Diagnóstico: abre la tienda con ?debug al final de la dirección (ej: tuweb.com/?debug) y sale un recuadro
// con lo que la tienda ha recibido de Cloudinary (equipo, tipo y dónde lo ha puesto).
function panelDebugEscudos(titulo, lineas) {
  if (!/[?&]debug/.test(location.search)) return;
  let box = document.getElementById('debugEscudos');
  if (!box) {
    box = document.createElement('pre');
    box.id = 'debugEscudos';
    box.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;max-height:45vh;overflow:auto;z-index:99999;margin:0;padding:10px;background:#000;color:#7CFC9A;font:12px/1.4 monospace;border:2px solid #7CFC9A;border-radius:8px;white-space:pre-wrap;';
    document.body.appendChild(box);
  }
  box.textContent = titulo + '\n' + lineas.join('\n');
}
panelDebugEscudos('app.js NUEVO cargado (escudos v3). Esperando datos de /api/camisetas-admin…', []);
fetch('/api/camisetas-admin')
  .then(r => r.json())
  .then(d => {
    panelDebugEscudos(
      'app.js NUEVO cargado (escudos v3). Fotos recibidas: ' + ((d && d.camisetas && d.camisetas.length) || 0),
      ((d && d.camisetas) || []).map(c => `${c.equipoNombre} | tipo=${c.tipo} | ${c.variante || '-'} | ${c.tipo === 'escudo' ? '-> LISTA DE ESCUDOS' : c.tipo === 'retro' ? '-> dentro del equipo (retro)' : '-> dentro del equipo (camiseta)'}`)
    );
    if (!d || !d.ok || !Array.isArray(d.camisetas) || !d.camisetas.length) return;
    aplicarCamisetasAdmin(d.camisetas);
    actualizarContadoresHub();
    if (typeof window.sincronizarMenuEquipos === 'function') window.sincronizarMenuEquipos();
    if (typeof window.reconstruirIndiceBuscador === 'function') window.reconstruirIndiceBuscador();
    if (pilaVistas.length) pintarVista(); // por si abrieron una pantalla antes de que llegaran
  })
  .catch(e => { panelDebugEscudos('app.js NUEVO cargado, pero /api/camisetas-admin falló', [String(e)]); /* sin conexión con el servidor: se queda el catálogo normal */ });
document.getElementById('hubLogosMundial').innerHTML = '<img class="hub__foto" src="img/marca/mundial-campeones-2.webp" alt="Selección campeona del Mundial">';
document.getElementById('hubLogosLigas').innerHTML = ['inglaterra', 'espana', 'italia', 'alemania'].map(n => `<img src="img/escudos/ligas/${n}.webp" alt="">`).join('');
// Los enlaces antiguos "Ver selecciones" / "Ver equipos" abren directamente estas pantallas
document.querySelectorAll('a[href="#selecciones"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); abrirMundiales(); }));
document.querySelectorAll('a[href="#equipos"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); abrirLigas(); }));

// Selector de prefijo + restricción numérica en el teléfono del checkout
poblarSelectorPrefijos('clienteTelefonoPrefijo', '+34');
limitarNumeroTelefono('clienteTelefono');

/* =========================================================
   MODAL PRODUCTO
========================================================= */
const overlayProducto = document.getElementById('overlayProducto');

function esSeleccionNacional(categoria) {
  return categoria === 'Selección';
}

function calcularParchesDisponibles(categoria) {
  if (esSeleccionNacional(categoria)) {
    return [{ id: 'mundial', nombre: 'Parche del Mundial' }];
  }
  // Equipo de club de liga sin competiciones UEFA: solo el parche de su liga.
  if (LIGAS_SIN_COMPETICIONES_EUROPEAS.includes(categoria)) {
    return [{ id: 'liga', nombre: 'Parche ' + categoria }];
  }
  // Resto de equipos de club: parche de su propia liga + las tres competiciones europeas.
  return [
    { id: 'liga', nombre: 'Parche ' + categoria },
    ...PARCHES_COMPETICIONES_EUROPEAS.map(p => ({ id: p.id, nombre: 'Parche ' + p.nombre })),
  ];
}

function renderParchesModal() {
  const wrap = document.getElementById('prodParchesWrap');
  const lista = document.getElementById('prodParchesLista');

  if (parchesDisponibles.length === 0) {
    wrap.classList.remove('visible');
    lista.innerHTML = '';
    return;
  }

  wrap.classList.add('visible');
  lista.innerHTML = parchesDisponibles.map(p => `
    <label class="parche-opcion">
      <input type="checkbox" class="prod-parche-check" value="${p.id}" data-nombre="${p.nombre}">
      <span>${p.nombre}</span>
      <small>Gratis</small>
    </label>
  `).join('');

  lista.querySelectorAll('.prod-parche-check').forEach(chk => {
    chk.addEventListener('change', actualizarPrecioModal);
  });
}

function tieneVersionesMundial(producto) {
  return !!(producto.imgLocal || producto.imgVisitante);
}

// Devuelve la lista de modelos retro reales disponibles para un producto (o [] si no hay).
function retrosDisponibles(producto) {
  return (producto && RETRO_PRODUCTOS[producto.id]) || [];
}

function actualizarPreviewCamiseta() {
  const cont = document.getElementById('previewCamiseta');
  const esRetro = tipoActivo === 'retro';
  const retros = retrosDisponibles(productoActivo);

  cont.classList.remove('camiseta-preview--retro');

  if (esRetro && retros.length) {
    const retro = retros[retroIndiceActivo] || retros[0];
    cont.innerHTML = `<img src="${retro.img}" alt="Camiseta retro ${productoActivo.nombre} - ${retro.nombre}" class="camiseta-preview__foto">`;
    return;
  }

  if (tieneVersionesMundial(productoActivo)) {
    const src = versionActiva === 'visitante'
      ? (productoActivo.imgVisitante || productoActivo.imgLocal)
      : (productoActivo.imgLocal || productoActivo.imgVisitante);
    cont.innerHTML = `<img src="${src}" alt="Camiseta ${productoActivo.nombre} - ${versionActiva === 'visitante' ? 'Visitante' : 'Local'}" class="camiseta-preview__foto">`;
  } else {
    cont.innerHTML = svgCamiseta(productoActivo.c1, productoActivo.c2, 'camiseta-preview');
  }
}

// Muestra u oculta el botón "Retro" según si el equipo tiene camisetas
// retro reales disponibles, y oculta el selector Local/Visitante en
// cuanto se está viendo la versión retro (cada modelo retro ya indica
// en su propio nombre si es local o visitante).
function actualizarVisibilidadTipo() {
  const btnRetro = document.querySelector('#prodTipo button[data-tipo="retro"]');
  const wrapVersion = document.getElementById('prodVersionMundialWrap');
  const tieneRetro = retrosDisponibles(productoActivo).length > 0;
  const tieneAmbasVersiones = !!(productoActivo.imgLocal && productoActivo.imgVisitante);

  btnRetro.style.display = tieneRetro ? '' : 'none';

  if (tipoActivo === 'retro') {
    wrapVersion.style.display = 'none';
  } else {
    wrapVersion.style.display = tieneAmbasVersiones ? '' : 'none';
  }
}

// Selector de modelo retro: solo se muestra si el equipo tiene más de una
// camiseta retro real disponible (fotos reales de producto, sin filtro).
function actualizarSelectorRetro() {
  const wrap = document.getElementById('prodRetroWrap');
  const select = document.getElementById('prodRetroSelect');
  const retros = retrosDisponibles(productoActivo);

  if (tipoActivo === 'retro' && retros.length > 1) {
    select.innerHTML = retros.map((r, i) => `<option value="${i}">${r.nombre}</option>`).join('');
    select.value = String(retroIndiceActivo);
    wrap.style.display = '';
  } else {
    wrap.style.display = 'none';
  }
}

function abrirModalProducto(producto, categoria) {
  document.getElementById('prodTipo').parentElement.style.display = '';
  productoActivo = producto;
  tipoActivo = 'actual';
  retroIndiceActivo = 0;
  parchesDisponibles = calcularParchesDisponibles(categoria);

  document.getElementById('prodCategoria').textContent = categoria;
  document.getElementById('prodNombre').textContent = producto.nombre;
  document.getElementById('prodNombreTexto').value = '';
  document.getElementById('prodDorsal').value = '';
  document.getElementById('prodTalla').value = 'M';
  document.getElementById('prodCantidad').value = 1;

  document.querySelectorAll('#prodTipo button').forEach(b => b.classList.toggle('activo', b.dataset.tipo === 'actual'));

  // Selector Local / Visitante: solo se muestra si el producto tiene ambas fotos
  // (y solo en la versión Actual; en Retro cada modelo ya indica local/visitante).
  if (producto.imgLocal && producto.imgVisitante) {
    versionActiva = 'local';
    document.querySelectorAll('#prodVersionMundial button').forEach(b => b.classList.toggle('activo', b.dataset.version === 'local'));
  } else {
    versionActiva = producto.imgVisitante && !producto.imgLocal ? 'visitante' : 'local';
  }
  actualizarVisibilidadTipo();
  actualizarSelectorRetro();
  actualizarPreviewCamiseta();

  renderParchesModal();
  actualizarPrecioModal();
  overlayProducto.classList.add('abierto');
}

document.querySelectorAll('#prodVersionMundial button').forEach(btn => {
  btn.addEventListener('click', () => {
    versionActiva = btn.dataset.version;
    document.querySelectorAll('#prodVersionMundial button').forEach(b => b.classList.toggle('activo', b === btn));
    actualizarPreviewCamiseta();
  });
});

document.querySelectorAll('#prodTipo button').forEach(btn => {
  btn.addEventListener('click', () => {
    tipoActivo = btn.dataset.tipo;
    retroIndiceActivo = 0;
    document.querySelectorAll('#prodTipo button').forEach(b => b.classList.toggle('activo', b === btn));
    actualizarVisibilidadTipo();
    actualizarSelectorRetro();
    actualizarPreviewCamiseta();
    actualizarPrecioModal();
  });
});

document.getElementById('prodRetroSelect').addEventListener('change', (e) => {
  retroIndiceActivo = parseInt(e.target.value, 10) || 0;
  actualizarPreviewCamiseta();
});

document.getElementById('prodMenos').addEventListener('click', () => {
  const input = document.getElementById('prodCantidad');
  input.value = Math.max(1, parseInt(input.value || '1', 10) - 1);
  actualizarPrecioModal();
});
document.getElementById('prodMas').addEventListener('click', () => {
  const input = document.getElementById('prodCantidad');
  input.value = parseInt(input.value || '1', 10) + 1;
  actualizarPrecioModal();
});
document.getElementById('prodCantidad').addEventListener('input', actualizarPrecioModal);

function obtenerParchesSeleccionados() {
  return Array.from(document.querySelectorAll('.prod-parche-check:checked'))
    .map(chk => chk.dataset.nombre);
}

function calcularPrecioUnidad() {
  // El nombre y el dorsal van incluidos en el precio de la camiseta, sin coste extra.
  return tipoActivo === 'retro' ? PRECIO_RETRO : PRECIO_ACTUAL;
}

function actualizarPrecioModal() {
  const cantidad = Math.max(1, parseInt(document.getElementById('prodCantidad').value || '1', 10));
  const precioUnidad = calcularPrecioUnidad();
  const precioConOferta = calcularPrecioPorTipo(cantidad, tipoActivo);

  const compes = productoActivo ? competicionesDe(productoActivo.nombre) : [];
  const precioFinal = compes.length ? precioConDescuentoCompeticion(precioConOferta) : precioConOferta;
  document.getElementById('prodPrecioTotal').textContent = precioFinal.toFixed(2) + ' €';
  let texto;
  const antesUnidad = precioAntes(precioUnidad);
  if (precioConOferta < precioUnidad * cantidad) {
    texto = `(oferta por cantidad aplicada, antes ${((antesUnidad || precioUnidad) * cantidad).toFixed(2)} €)`;
  } else if (antesUnidad) {
    texto = `(${precioUnidad.toFixed(2)} €/ud · antes ${antesUnidad.toFixed(2)} €)`;
  } else {
    texto = `(${precioUnidad.toFixed(2)} €/ud)`;
  }
  if (compes.length) {
    texto += ` · 🔥 -${Number(COMPETICIONES.porcentaje)}% por seguir vivo en ${compes.join(', ')}`;
  }
  document.getElementById('prodPrecioUnidad').textContent = texto;
}

function limitarDorsal(e) {
  // Solo dígitos, máximo 2 cifras (dorsal entre 0 y 99)
  let v = e.target.value.replace(/\D/g, '').slice(0, 2);
  if (v !== '' && parseInt(v, 10) > 99) v = '99';
  e.target.value = v;
}

document.getElementById('prodNombreTexto').addEventListener('input', actualizarPrecioModal);
document.getElementById('prodDorsal').addEventListener('input', limitarDorsal);
document.getElementById('prodDorsal').addEventListener('input', actualizarPrecioModal);

document.getElementById('btnAnadirCarrito').addEventListener('click', () => {
  const cantidad = Math.max(1, parseInt(document.getElementById('prodCantidad').value || '1', 10));
  const precioUnidad = calcularPrecioUnidad();

  const esMundial = tieneVersionesMundial(productoActivo);
  const tieneAmbasVersiones = !!(productoActivo.imgLocal && productoActivo.imgVisitante);
  const etiquetaVersion = esMundial ? (versionActiva === 'visitante' ? 'Visitante' : 'Local') : '';
  const retros = retrosDisponibles(productoActivo);
  const esRetroConFoto = tipoActivo === 'retro' && retros.length > 0;
  const retroElegida = esRetroConFoto ? (retros[retroIndiceActivo] || retros[0]) : null;
  const imgSrc = retroElegida
    ? retroElegida.img
    : (esMundial
      ? (versionActiva === 'visitante' ? (productoActivo.imgVisitante || productoActivo.imgLocal) : (productoActivo.imgLocal || productoActivo.imgVisitante))
      : null);

  carrito.push({
    idLinea: 'l' + Date.now() + Math.random().toString(16).slice(2),
    equipoId: productoActivo.id,
    // Si hay ambas versiones, se indica cuál se ha elegido en el propio nombre
    // del equipo, así queda reflejado también en el email del pedido.
    equipo: productoActivo.nombre
      + (retroElegida ? ` (${retroElegida.nombre})` : (tieneAmbasVersiones ? ` (${etiquetaVersion})` : '')),
    c1: productoActivo.c1,
    c2: productoActivo.c2,
    imgSrc,
    tipo: tipoActivo,
    nombreCamiseta: document.getElementById('prodNombreTexto').value.trim().toUpperCase(),
    dorsal: document.getElementById('prodDorsal').value.replace(/\D/g, '').slice(0, 2),
    talla: document.getElementById('prodTalla').value,
    parches: obtenerParchesSeleccionados(),
    cantidad,
    precioUnidad
  });

  guardarCarrito();
  overlayProducto.classList.remove('abierto');
  abrirCarrito();
});

/* =========================================================
   CARRITO
========================================================= */
const overlayCarrito = document.getElementById('overlayCarrito');

function abrirCarrito() {
  renderCarrito();
  overlayCarrito.classList.add('abierto');
}

document.getElementById('btnAbrirCarrito').addEventListener('click', abrirCarrito);

function actualizarContadorCarrito() {
  const total = carrito.reduce((s, it) => s + it.cantidad, 0);
  document.getElementById('cartCount').textContent = total;
}

/* Gastos de envío: 5 € para pedidos de menos de 6 camisetas.
   A partir de 6 camisetas (inclusive), el envío es gratis.
   (No se aplica al amigo invisible.) */
/* =========================================================
   CÓDIGOS DE DESCUENTO
   El servidor valida el código (al aplicarlo y otra vez al enviar el
   pedido). Aquí solo se guarda el código aplicado y se calcula el importe.
========================================================= */
var cuponCarrito = null;
var cuponAmigo = null;

/* Sin pedido mínimo: basta con 1 camiseta (los pedidos pequeños llevan recargo). */
const MIN_CAMISETAS_PEDIDO = 1;

function contarCamisetas(items) {
  return items.reduce((s, it) => s + (Number(it.cantidad) || 0), 0);
}

/* =========================================================
   DESCUENTO AUTOMÁTICO: EQUIPOS QUE SIGUEN VIVOS EN COMPETICIONES
   (Champions, Europa League, Conference, Copa del Rey...).
   La lista la da el servidor (/api/competiciones). La forma de comparar
   nombres es la misma que en server.js: si cambias una, cambia la otra.
========================================================= */
let COMPETICIONES = { activo: false, porcentaje: 0, competiciones: [] };
const PALABRAS_VACIAS_EQUIPO = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'the']);

function tokensEquipo(texto) {
  return String(texto || '')
    .replace(/[øØ]/g, 'o').replace(/[æÆ]/g, 'ae').replace(/ß/g, 'ss').replace(/[łŁ]/g, 'l').replace(/[đĐ]/g, 'd').replace(/ı/g, 'i')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    .split(' ').filter(t => t && !PALABRAS_VACIAS_EQUIPO.has(t));
}

function equipoEnLista(nombreCamiseta, equipos) {
  const palabras = new Set(tokensEquipo(nombreCamiseta));
  return (equipos || []).some(entrada => String(entrada).split('/').some(alt => {
    const t = tokensEquipo(alt);
    return t.length > 0 && t.every(x => palabras.has(x));
  }));
}

// Devuelve los nombres de las competiciones en las que sigue vivo el equipo de esta camiseta
function competicionesDe(nombreCamiseta) {
  if (!COMPETICIONES.activo || !(Number(COMPETICIONES.porcentaje) > 0)) return [];
  return (COMPETICIONES.competiciones || [])
    .filter(c => equipoEnLista(nombreCamiseta, c.equipos))
    .map(c => c.nombre);
}

function precioConDescuentoCompeticion(precio) {
  return Math.round(precio * (100 - (Number(COMPETICIONES.porcentaje) || 0))) / 100;
}

// Importe a descontar: el % sobre la parte del subtotal de camisetas de equipos en competición
function calcularDescuentoCompeticion(items, subtotal) {
  let total = 0, conDescuento = 0;
  items.forEach(it => {
    const n = Math.max(0, Math.floor(Number(it.cantidad) || 0));
    total += n;
    if (competicionesDe(it.equipo).length) conDescuento += n;
  });
  if (!total || !conDescuento) return 0;
  // Mismo cálculo y redondeo que el servidor (redondear2)
  return Math.round((subtotal * (conDescuento / total) * (Number(COMPETICIONES.porcentaje) || 0) / 100) * 100) / 100;
}

function etiquetaCompeticion(nombreCamiseta) {
  const lista = competicionesDe(nombreCamiseta);
  if (!lista.length) return '';
  return `<span class="tb-compe" title="Sigue vivo en: ${lista.join(', ')}">🔥 -${Number(COMPETICIONES.porcentaje)}%</span>`;
}

/* Recargo por pedido pequeño: 1 camiseta = 5 €, 2 camisetas = 2 €, 3 o más = sin recargo.
   (El servidor calcula lo mismo en server.js -> calcularRecargo) */
function calcularRecargo(items) {
  const unidades = contarCamisetas(items);
  if (unidades === 1) return 5;
  if (unidades === 2) return 2;
  return 0;
}

// Pinta la fila "Recargo" de un resumen (se oculta si no hay recargo)
function pintarRecargo(idFila, idImporte, recargo) {
  const fila = document.getElementById(idFila);
  if (!fila) return;
  fila.style.display = recargo > 0 ? '' : 'none';
  document.getElementById(idImporte).textContent = recargo.toFixed(2) + ' €';
}

function avisarMinimoCamisetas(estado) {
  const texto = 'Añade al menos una camiseta para poder enviar el pedido.';
  estado.className = 'form-envio__estado error';
  estado.textContent = texto;
  alert(texto);
}

function crearGestorCupon({ inputId, btnId, estadoId, getSubtotal, getUnidades, onChange }) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  const estado = document.getElementById(estadoId);
  let aplicado = null;

  function mensaje(texto, tipo) {
    estado.className = 'form-envio__estado' + (tipo ? ' ' + tipo : '');
    estado.textContent = texto;
  }

  function quitar() {
    aplicado = null;
    input.disabled = false;
    input.value = '';
    btn.textContent = 'Aplicar';
    mensaje('');
    onChange();
  }

  async function aplicar() {
    if (aplicado) return quitar();

    const codigo = input.value.trim();
    if (!codigo) return mensaje('Escribe un código de descuento.', 'error');

    const subtotal = getSubtotal();
    if (subtotal <= 0) return mensaje('Añade camisetas antes de aplicar un código.', 'error');

    btn.disabled = true;
    mensaje('Comprobando código...');
    try {
      const resp = await fetch('/api/descuento/validar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo, subtotal, unidades: getUnidades() })
      });
      const data = await resp.json();

      if (data.ok) {
        aplicado = { codigo: data.codigo, tipo: data.tipo, valor: data.valor, minCamisetas: Number(data.minCamisetas) || 0 };
        input.value = data.codigo;
        input.disabled = true;
        btn.textContent = 'Quitar';
        mensaje(`Código ${data.codigo} aplicado (${data.tipo === 'porcentaje' ? data.valor + '%' : Number(data.valor).toFixed(2) + ' €'} de descuento).`, 'ok');
      } else {
        mensaje(data.error || 'No se pudo comprobar el código.', 'error');
      }
    } catch (err) {
      mensaje('Error de conexión. Inténtalo de nuevo.', 'error');
    } finally {
      btn.disabled = false;
      onChange();
    }
  }

  /* Si el cliente quita camisetas y se queda por debajo del mínimo del código, se retira. */
  function revisarMinimo() {
    if (!aplicado || !aplicado.minCamisetas) return;
    const unidades = getUnidades();
    if (unidades >= aplicado.minCamisetas) return;
    const codigo = aplicado.codigo;
    const min = aplicado.minCamisetas;
    quitar();
    mensaje(`Se ha quitado el código ${codigo}: requiere un mínimo de ${min} camisetas y ahora tienes ${unidades}.`, 'error');
  }

  btn.addEventListener('click', aplicar);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); aplicar(); }
  });

  return {
    get: () => aplicado,
    reset: quitar,
    revisarMinimo,
    importe(subtotal) {
      if (!aplicado) return 0;
      const bruto = aplicado.tipo === 'porcentaje' ? subtotal * aplicado.valor / 100 : aplicado.valor;
      return Math.round(Math.min(Math.max(0, bruto), subtotal) * 100) / 100;
    }
  };
}

const ENVIO_COSTE = 5;
const ENVIO_UNIDADES_GRATIS = 6;

function calcularEnvio(items) {
  const unidades = items.reduce((s, it) => s + it.cantidad, 0);
  if (unidades === 0) return 0;
  return unidades < ENVIO_UNIDADES_GRATIS ? ENVIO_COSTE : 0;
}

const NODO_CARRITO_VACIO = document.getElementById('carritoVacioMsg');

function renderCarrito() {
  const lista = document.getElementById('listaCarrito');
  const vacio = NODO_CARRITO_VACIO;

  if (carrito.length === 0) {
    lista.innerHTML = '';
    lista.appendChild(vacio);
  } else {
    lista.innerHTML = carrito.map(it => `
      <div class="item-carrito">
        <div class="item-carrito__icono">${it.imgSrc ? `<img src="${it.imgSrc}" alt="${it.equipo}" class="item-carrito__foto">` : svgCamiseta(it.c1, it.c2, 'item-carrito__icono')}</div>
        <div class="item-carrito__info">
          <h5>${it.equipo} · ${it.tipo === 'retro' ? 'Retro' : 'Actual'}</h5>
          <p>Talla ${it.talla} ${it.nombreCamiseta ? '· ' + it.nombreCamiseta : ''} ${it.dorsal ? '· Nº' + it.dorsal : ''} · x${it.cantidad}</p>
          ${it.parches && it.parches.length ? `<p class="item-carrito__parches">Parches: ${it.parches.join(', ')}</p>` : ''}
          <button class="item-carrito__quitar" data-id="${it.idLinea}">Quitar</button>
        </div>
        <div class="item-carrito__precio">${(it.precioUnidad * it.cantidad).toFixed(2)} €</div>
      </div>
    `).join('');

    lista.querySelectorAll('.item-carrito__quitar').forEach(btn => {
      btn.addEventListener('click', () => {
        carrito = carrito.filter(it => it.idLinea !== btn.dataset.id);
        guardarCarrito();
        renderCarrito();
      });
    });
  }

  if (cuponCarrito) cuponCarrito.revisarMinimo();

  const sinDescuento = carrito.reduce((s, it) => s + it.precioUnidad * it.cantidad, 0);
  const subtotal = calcularSubtotalConOfertas(carrito);
  const descuento = sinDescuento - subtotal;
  const envio = calcularEnvio(carrito);

  const filaDescuento = document.getElementById('resDescuentoWrap');
  if (descuento > 0.004) {
    filaDescuento.style.display = '';
    document.getElementById('resDescuento').textContent = '-' + descuento.toFixed(2) + ' €';
  } else {
    filaDescuento.style.display = 'none';
  }

  const dCompe = calcularDescuentoCompeticion(carrito, subtotal);
  const filaCompe = document.getElementById('resCompeWrap');
  if (filaCompe) {
    filaCompe.style.display = dCompe > 0 ? '' : 'none';
    document.getElementById('resCompeLabel').textContent = `Equipos en competición (-${Number(COMPETICIONES.porcentaje)}%)`;
    document.getElementById('resCompe').textContent = '-' + dCompe.toFixed(2) + ' €';
  }

  const importeCupon = cuponCarrito ? cuponCarrito.importe(subtotal - dCompe) : 0;
  const filaCupon = document.getElementById('resCuponWrap');
  if (importeCupon > 0) {
    filaCupon.style.display = '';
    document.getElementById('resCuponLabel').textContent = 'Código ' + cuponCarrito.get().codigo;
    document.getElementById('resCupon').textContent = '-' + importeCupon.toFixed(2) + ' €';
  } else {
    filaCupon.style.display = 'none';
  }

  document.getElementById('resSubtotal').textContent = subtotal.toFixed(2) + ' €';
  document.getElementById('resEnvio').textContent = envio > 0 ? envio.toFixed(2) + ' €' : 'Gratis';
  const recargo = calcularRecargo(carrito);
  pintarRecargo('resRecargoWrap', 'resRecargo', recargo);
  document.getElementById('resTotal').textContent = (subtotal - dCompe - importeCupon + envio + recargo).toFixed(2) + ' €';

  actualizarContadorCarrito();
}

document.getElementById('btnIrEnvio').addEventListener('click', () => {
  if (carrito.length === 0) return;
  document.getElementById('formEnvio').classList.add('mostrar');
  document.getElementById('btnIrEnvio').style.display = 'none';
});

/* Texto de confirmación tras enviar el pedido, con el descuento aplicado. */
function mensajePedidoEnviado(data) {
  let txt = `¡Pedido #${data.pedidoId} enviado!`;
  const r = data.resumen;

  if (r) {
    const partes = [];
    if (r.descuentoCantidad > 0.004) {
      partes.push(`oferta por cantidad -${Number(r.descuentoCantidad).toFixed(2)} €`);
    }
    if (r.descuentoCompeticion > 0) {
      partes.push(`equipos en competición -${Number(r.descuentoCompeticion).toFixed(2)} €`);
    }
    if (r.descuentoCodigo) {
      const dc = r.descuentoCodigo;
      const valor = dc.tipo === 'porcentaje' ? `-${Number(dc.valor)}%` : `-${Number(dc.valor).toFixed(2)} €`;
      partes.push(`código ${dc.codigo} (${valor}) -${Number(dc.importe).toFixed(2)} €`);
    }
    if (partes.length) txt += ` Descuentos aplicados: ${partes.join(' y ')}.`;
    txt += ` Total a pagar: ${Number(r.total).toFixed(2)} €.`;
  }

  return txt + ' Puedes pagar por PayPal enviando el importe a trakeballer@gmail.com (sin poner concepto) o por transferencia bancaria: el IBAN te llegará al correo del pedido (si has puesto tu email) y tienes que poner el número de pedido como concepto. '
    + 'Después, mándanos el comprobante y el número de pedido a trakeballer@gmail.com.';
}

/* =========================================================
   MÉTODO DE PAGO (tarjeta con Stripe o PayPal / transferencia)
========================================================= */
function metodoPagoElegido(nombre) {
  const marcado = document.querySelector(`input[name="${nombre}"]:checked`);
  return marcado && marcado.value === 'paypal' ? 'paypal' : 'tarjeta';
}

// Enseña la info de PayPal solo si se elige PayPal y cambia el texto del botón
function prepararSelectorPago(nombre, idInfo, idBoton) {
  const actualizar = () => {
    const metodo = metodoPagoElegido(nombre);
    const info = document.getElementById(idInfo);
    const boton = document.getElementById(idBoton);
    if (info) info.style.display = metodo === 'paypal' ? '' : 'none';
    if (boton) boton.textContent = metodo === 'paypal' ? 'Enviar pedido' : 'Ir a pagar con tarjeta';
  };
  document.querySelectorAll(`input[name="${nombre}"]`).forEach(r => r.addEventListener('change', actualizar));
  actualizar();
}

prepararSelectorPago('metodoPago', 'infoPaypal', 'btnEnviarPedido');
prepararSelectorPago('metodoPagoAmigo', 'infoPaypalAmigo', 'btnAmigoEnviarPedido');

// Lleva al cliente a la página de pago de Stripe
function irAPagar(data, estado) {
  estado.className = 'form-envio__estado ok';
  estado.textContent = `Pedido #${data.pedidoId} creado. Te llevamos al pago seguro con tarjeta...`;
  window.location.href = data.urlPago;
}

/* Envío del pedido al servidor.
   - Cada envío lleva un idCliente: si hay un corte de conexión se reintenta solo y el
     servidor NO duplica el pedido.
   - Si falla, el mensaje incluye el motivo técnico para poder diagnosticarlo. */
async function enviarPedidoAlServidor(pedido) {
  pedido.idioma = window.tkIdioma === 'en' ? 'en' : 'es'; // para la página de pago de Stripe
  pedido.idCliente = (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : 'p' + Date.now() + Math.random().toString(36).slice(2, 10);

  const MAX_INTENTOS = 3;
  let ultimo = { status: 0, error: '', detalle: '' };

  for (let intento = 1; intento <= MAX_INTENTOS; intento++) {
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), 45000);

    try {
      const resp = await fetch('/api/pedido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido),
        signal: control.signal
      });
      clearTimeout(temporizador);

      let data = null;
      try { data = await resp.json(); } catch (_) { /* respuesta que no es JSON (p. ej. 502) */ }

      if (data && data.ok) return data;
      // Error de validación real (falta un dato, código inválido...): no se reintenta.
      if (data && resp.status >= 400 && resp.status < 500) return data;

      ultimo = { status: resp.status, error: (data && data.error) || '', detalle: (data && data.detalle) || '' };
    } catch (err) {
      clearTimeout(temporizador);
      ultimo = { status: 0, error: '', detalle: err.name === 'AbortError' ? 'tiempo de espera agotado' : 'sin conexión con el servidor' };
    }

    console.error(`[pedido] Intento ${intento}/${MAX_INTENTOS} fallido:`, ultimo);

    if (intento < MAX_INTENTOS) {
      await new Promise(r => setTimeout(r, 1500 * intento));
    }
  }

  const tecnico = [ultimo.status ? `HTTP ${ultimo.status}` : '', ultimo.detalle].filter(Boolean).join(' - ');

  // El servidor respondió con un error suyo (ya sabemos que NO se registró)
  if (ultimo.status === 500 && ultimo.error) {
    return { ok: false, error: `${ultimo.error}${tecnico ? ` (${tecnico})` : ''}` };
  }

  return {
    ok: false,
    error: `No hemos podido confirmar si tu pedido se envió${tecnico ? ` (${tecnico})` : ''}. Antes de repetirlo, revisa tu correo o escríbenos a trakeballer@gmail.com con tu nombre.`
  };
}

/* Envío del pedido */
document.getElementById('formEnvio').addEventListener('submit', async (e) => {
  e.preventDefault();

  const estado = document.getElementById('estadoPedido');
  const boton = document.getElementById('btnEnviarPedido');

  if (contarCamisetas(carrito) < MIN_CAMISETAS_PEDIDO) {
    avisarMinimoCamisetas(estado);
    return;
  }

  const subtotal = calcularSubtotalConOfertas(carrito);
  const envio = calcularEnvio(carrito);
  const dCompe = calcularDescuentoCompeticion(carrito, subtotal);
  const importeCupon = cuponCarrito ? cuponCarrito.importe(subtotal - dCompe) : 0;
  const recargo = calcularRecargo(carrito);
  const total = Math.round((subtotal - dCompe - importeCupon + envio + recargo) * 100) / 100;

  const prefijoTelefono = document.getElementById('clienteTelefonoPrefijo').value;
  const numeroTelefono = document.getElementById('clienteTelefono').value.trim();

  const pedido = {
    items: carrito,
    subtotal,
    envio,
    total,
    codigoDescuento: cuponCarrito && cuponCarrito.get() ? cuponCarrito.get().codigo : '',
    metodoPago: metodoPagoElegido('metodoPago'),
    cliente: {
      nombre: document.getElementById('clienteNombre').value.trim(),
      direccion: document.getElementById('clienteDireccion').value.trim(),
      telefono: numeroTelefono ? `${prefijoTelefono} ${numeroTelefono}` : '',
      email: document.getElementById('clienteEmail').value.trim()
    }
  };

  boton.disabled = true;
  estado.className = 'form-envio__estado';
  estado.textContent = 'Enviando pedido...';

  let enviadoOk = false;

  try {
    const data = await enviarPedidoAlServidor(pedido);

    if (data.ok && data.urlPago) {
      // Pago con tarjeta: el carrito se vacía al volver de Stripe con el pago hecho
      enviadoOk = true;
      irAPagar(data, estado);
      return;
    }

    if (data.ok) {
      enviadoOk = true;
      estado.className = 'form-envio__estado ok';
      estado.textContent = mensajePedidoEnviado(data);
      carrito = [];
      guardarCarrito();
      try { if (cuponCarrito) cuponCarrito.reset(); } catch (e) { console.error(e); }
      document.getElementById('formEnvio').reset();
      setTimeout(() => {
        document.getElementById('formEnvio').classList.remove('mostrar');
        document.getElementById('btnIrEnvio').style.display = 'block';
        overlayCarrito.classList.remove('abierto');
        estado.textContent = '';
      }, 20000);
    } else {
      estado.className = 'form-envio__estado error';
      estado.textContent = data.error || 'No se pudo enviar el pedido.';
    }
  } catch (err) {
    console.error('[pedido] Error tras enviar:', err);
    // Si el pedido ya se envió, un fallo al limpiar el formulario NO debe mostrarse como error.
    if (!enviadoOk) {
      estado.className = 'form-envio__estado error';
      estado.textContent = 'Error de conexión. Inténtalo de nuevo.';
    }
  } finally {
    boton.disabled = false;
    renderCarrito();
  }
});

/* =========================================================
   AMIGO INVISIBLE
========================================================= */
const overlayAmigo = document.getElementById('overlayAmigo');

document.getElementById('btnAbrirAmigoInvisible').addEventListener('click', () => {
  overlayAmigo.classList.add('abierto');
});

// Tallas disponibles: id del input -> etiqueta que se manda en el pedido
const TALLAS_AMIGO = [
  { input: 'amigoCantidadXS', talla: 'XS' },
  { input: 'amigoCantidadS', talla: 'S' },
  { input: 'amigoCantidadM', talla: 'M' },
  { input: 'amigoCantidadL', talla: 'L' },
  { input: 'amigoCantidadXL', talla: 'XL' },
  { input: 'amigoCantidadXXL', talla: 'XXL' },
  { input: 'amigoCantidadNino8', talla: 'Niño 8' },
  { input: 'amigoCantidadNino10', talla: 'Niño 10' },
  { input: 'amigoCantidadNino12', talla: 'Niño 12' }
];

/* Resumen (subtotal / código / total) del amigo invisible */
function itemsAmigoActuales() {
  return TALLAS_AMIGO
    .map(t => ({ tipo: 'actual', cantidad: Math.max(0, parseInt(document.getElementById(t.input).value, 10) || 0) }))
    .filter(t => t.cantidad > 0);
}

function actualizarResumenAmigo() {
  if (cuponAmigo) cuponAmigo.revisarMinimo();
  const subtotal = calcularSubtotalConOfertas(itemsAmigoActuales());
  const importe = cuponAmigo ? cuponAmigo.importe(subtotal) : 0;
  const fila = document.getElementById('amigoResCuponWrap');

  if (importe > 0) {
    fila.style.display = '';
    document.getElementById('amigoResCuponLabel').textContent = 'Código ' + cuponAmigo.get().codigo;
    document.getElementById('amigoResCupon').textContent = '-' + importe.toFixed(2) + ' €';
  } else {
    fila.style.display = 'none';
  }
  document.getElementById('amigoResSubtotal').textContent = subtotal.toFixed(2) + ' €';
  const recargo = calcularRecargo(itemsAmigoActuales());
  pintarRecargo('amigoResRecargoWrap', 'amigoResRecargo', recargo);
  document.getElementById('amigoResTotal').textContent = (subtotal - importe + recargo).toFixed(2) + ' €';
}

cuponCarrito = crearGestorCupon({
  inputId: 'cuponCarritoInput',
  btnId: 'cuponCarritoBtn',
  estadoId: 'cuponCarritoEstado',
  getSubtotal: () => {
    const s = calcularSubtotalConOfertas(carrito);
    return s - calcularDescuentoCompeticion(carrito, s);
  },
  getUnidades: () => contarCamisetas(carrito),
  onChange: renderCarrito
});

cuponAmigo = crearGestorCupon({
  inputId: 'cuponAmigoInput',
  btnId: 'cuponAmigoBtn',
  estadoId: 'cuponAmigoEstado',
  getSubtotal: () => calcularSubtotalConOfertas(itemsAmigoActuales()),
  getUnidades: () => contarCamisetas(itemsAmigoActuales()),
  onChange: actualizarResumenAmigo
});

TALLAS_AMIGO.forEach(t => {
  document.getElementById(t.input).addEventListener('input', actualizarResumenAmigo);
});
actualizarResumenAmigo();

/* Enviar el pedido del amigo invisible (dispara el email al correo general) */
document.getElementById('btnAmigoEnviarPedido').addEventListener('click', async () => {
  const estado = document.getElementById('amigoEstadoPedido');
  const boton = document.getElementById('btnAmigoEnviarPedido');

  const numPersonas = Math.max(1, parseInt(document.getElementById('amigoNumPersonas').value, 10) || 1);
  const observaciones = document.getElementById('amigoObservaciones').value.trim();
  const nombreComprador = document.getElementById('amigoCompradorNombre').value.trim();
  const contacto = document.getElementById('amigoCompradorContacto').value.trim();
  const direccion = document.getElementById('amigoDireccion').value.trim();

  const precioUnidad = PRECIO_ACTUAL;
  const items = TALLAS_AMIGO
    .map(t => ({
      talla: t.talla,
      cantidad: Math.max(0, parseInt(document.getElementById(t.input).value, 10) || 0)
    }))
    .filter(t => t.cantidad > 0)
    .map(t => ({
      equipo: 'Amigo invisible (camiseta al azar)',
      tipo: 'actual',
      talla: t.talla,
      dorsal: '',
      nombreCamiseta: '',
      cantidad: t.cantidad,
      precioUnidad,
      idLinea: 'ai-' + t.talla + '-' + Date.now()
    }));

  if (items.length === 0) {
    estado.className = 'form-envio__estado error';
    estado.textContent = 'Indica la cantidad de camisetas que necesitas en al menos una talla.';
    return;
  }
  if (!nombreComprador || !contacto) {
    estado.className = 'form-envio__estado error';
    estado.textContent = 'Indica tu nombre y un teléfono o email de contacto.';
    return;
  }
  if (!direccion) {
    estado.className = 'form-envio__estado error';
    estado.textContent = 'Indica la dirección de envío.';
    return;
  }

  if (contarCamisetas(items) < MIN_CAMISETAS_PEDIDO) {
    avisarMinimoCamisetas(estado);
    return;
  }

  const subtotal = calcularSubtotalConOfertas(items);
  const importeCupon = cuponAmigo ? cuponAmigo.importe(subtotal) : 0;
  const total = Math.round((subtotal - importeCupon + calcularRecargo(items)) * 100) / 100;
  const esEmail = contacto.includes('@');

  const pedido = {
    tipo: 'amigo-invisible',
    notas: `Pedido del amigo invisible para ${numPersonas} persona(s). Las camisetas se eligen al azar (sin equipo, nombre ni dorsal).${observaciones ? ` Observaciones del cliente: ${observaciones}` : ''}`,
    items,
    subtotal,
    total,
    codigoDescuento: cuponAmigo && cuponAmigo.get() ? cuponAmigo.get().codigo : '',
    metodoPago: metodoPagoElegido('metodoPagoAmigo'),
    cliente: {
      nombre: nombreComprador,
      direccion,
      telefono: esEmail ? '' : contacto,
      email: esEmail ? contacto : ''
    }
  };

  boton.disabled = true;
  estado.className = 'form-envio__estado';
  estado.textContent = 'Enviando pedido...';

  let enviadoOk = false;

  try {
    const data = await enviarPedidoAlServidor(pedido);

    if (data.ok && data.urlPago) {
      enviadoOk = true;
      irAPagar(data, estado);
      return;
    }

    if (data.ok) {
      enviadoOk = true;
      estado.className = 'form-envio__estado ok';
      estado.textContent = mensajePedidoEnviado(data);
      TALLAS_AMIGO.forEach(t => { document.getElementById(t.input).value = 0; });
      document.getElementById('amigoNumPersonas').value = 1;
      document.getElementById('amigoObservaciones').value = '';
      document.getElementById('amigoCompradorNombre').value = '';
      document.getElementById('amigoCompradorContacto').value = '';
      document.getElementById('amigoDireccion').value = '';
      try { if (cuponAmigo) cuponAmigo.reset(); actualizarResumenAmigo(); } catch (e) { console.error(e); }
    } else {
      estado.className = 'form-envio__estado error';
      estado.textContent = data.error || 'No se pudo enviar el pedido.';
    }
  } catch (err) {
    console.error('[pedido] Error tras enviar:', err);
    if (!enviadoOk) {
      estado.className = 'form-envio__estado error';
      estado.textContent = 'Error de conexión. Inténtalo de nuevo.';
    }
  } finally {
    boton.disabled = false;
  }
});

/* =========================================================
   SUGERENCIA DE CAMISETA
========================================================= */
const formSugerencia = document.getElementById('formSugerencia');
if (formSugerencia) {
  formSugerencia.addEventListener('submit', async (e) => {
    e.preventDefault();
    const boton = document.getElementById('btnSugerencia');
    const estado = document.getElementById('estadoSugerencia');
    const mensaje = document.getElementById('sugerenciaMensaje').value.trim();

    if (!mensaje) {
      estado.className = 'form-envio__estado error';
      estado.textContent = 'Cuéntanos qué camiseta te falta.';
      return;
    }

    boton.disabled = true;
    estado.className = 'form-envio__estado';
    estado.textContent = 'Enviando sugerencia...';

    try {
      const resp = await fetch('/api/sugerencia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensaje,
          nombre: document.getElementById('sugerenciaNombre').value.trim(),
          email: document.getElementById('sugerenciaEmail').value.trim()
        })
      });
      const data = await resp.json();

      if (data.ok) {
        estado.className = 'form-envio__estado ok';
        estado.textContent = '¡Gracias! Hemos recibido tu sugerencia.';
        formSugerencia.reset();
      } else {
        estado.className = 'form-envio__estado error';
        estado.textContent = data.error || 'No se pudo enviar la sugerencia.';
      }
    } catch (err) {
      estado.className = 'form-envio__estado error';
      estado.textContent = 'Error de conexión. Inténtalo de nuevo.';
    } finally {
      boton.disabled = false;
    }
  });
}

/* =========================================================
   BUSCADOR DE PRODUCTOS
   Junta selecciones + todos los equipos de todas las ligas en un
   único índice, para poder buscar por nombre desde la cabecera.
========================================================= */
(function initBuscador() {
  const btnAbrir = document.getElementById('btnAbrirBuscador');
  const btnCerrar = document.getElementById('btnCerrarBuscador');
  const searchBar = document.getElementById('searchBar');
  const input = document.getElementById('inputBuscador');
  const resultados = document.getElementById('searchResultados');
  if (!btnAbrir || !searchBar) return;

  let indice = [];
  function construirIndice() {
    indice = [
    ...SELECCIONES.map(p => ({ producto: p, categoria: 'Selección' })),
    ...LIGAS.flatMap(l => l.equipos.map(p => ({ producto: p, categoria: l.nombre }))),
    // Modelos retro reales: se indexan aparte para poder encontrarlos también
    // por el nombre del modelo (p.ej. "Barcelona Home" o solo "Retro").
    ...LIGAS.flatMap(l => l.equipos.flatMap(p =>
      retrosDisponibles(p).map((r, i) => ({
        producto: p, categoria: l.nombre, esRetro: true, retroIndice: i,
        nombreBusqueda: `${p.nombre} ${r.nombre} Retro`, retro: r,
      }))
    )),
    ...SELECCIONES.flatMap(p =>
      retrosDisponibles(p).map((r, i) => ({
        producto: p, categoria: 'Selección', esRetro: true, retroIndice: i,
        nombreBusqueda: `${p.nombre} ${r.nombre} Retro`, retro: r,
      }))
    ),
    ];
  }
  construirIndice();
  window.reconstruirIndiceBuscador = construirIndice;

  function abrirBuscador() {
    searchBar.classList.add('abierto');
    input.value = '';
    resultados.innerHTML = '';
    setTimeout(() => input.focus(), 50);
  }
  function cerrarBuscador() {
    searchBar.classList.remove('abierto');
  }

  btnAbrir.addEventListener('click', abrirBuscador);
  btnCerrar.addEventListener('click', cerrarBuscador);

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultados.innerHTML = '';
      return;
    }
    // En inglés también vale "germany", "spain"... (window.tkVariantesBusqueda lo pone index.html)
    const variantes = window.tkVariantesBusqueda ? window.tkVariantesBusqueda(q) : [q];
    const encontrados = indice.filter(it => {
      const texto = (it.nombreBusqueda || it.producto.nombre).toLowerCase();
      return variantes.some(v => texto.includes(v));
    }).slice(0, 20);
    if (encontrados.length === 0) {
      resultados.innerHTML = '<p class="search-resultados__vacio">No hemos encontrado ninguna camiseta con ese nombre.</p>';
      return;
    }
    resultados.innerHTML = encontrados.map((it, i) => {
      const foto = it.esRetro ? it.retro.img : (it.producto.imgLocal || it.producto.imgVisitante);
      const visual = foto
        ? `<img src="${foto}" alt="" class="search-resultado__foto" loading="lazy">`
        : svgCamiseta(it.producto.c1, it.producto.c2, 'search-resultado__svg');
      const titulo = it.esRetro ? `${it.producto.nombre} · ${it.retro.nombre}` : it.producto.nombre;
      const subtitulo = it.esRetro ? `${it.categoria} · Retro` : it.categoria;
      return `
      <button type="button" class="search-resultado" data-indice="${i}">
        ${visual}
        <span class="search-resultado__info">
          <strong>${titulo}</strong>
          <small>${subtitulo}</small>
        </span>
      </button>`;
    }).join('');

    resultados.querySelectorAll('.search-resultado').forEach(btn => {
      btn.addEventListener('click', () => {
        const it = encontrados[Number(btn.dataset.indice)];
        cerrarBuscador();
        // Si es un equipo de liga (no selección), activamos su liga en los
        // tabs para que quede coherente si el usuario vuelve a esa sección.
        const liga = LIGAS.find(l => l.equipos.includes(it.producto));
        if (liga) {
          ligaActiva = liga.id;
          renderLigasTabs();
          renderEquiposGrid();
        }
        abrirModalProducto(it.producto, it.categoria);
        if (it.esRetro) {
          tipoActivo = 'retro';
          retroIndiceActivo = it.retroIndice;
          document.querySelectorAll('#prodTipo button').forEach(b => b.classList.toggle('activo', b.dataset.tipo === 'retro'));
          actualizarVisibilidadTipo();
          actualizarSelectorRetro();
          actualizarPreviewCamiseta();
          actualizarPrecioModal();
        }
      });
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarBuscador();
  });
})();

/* =========================================================
   RESEÑAS DE CLIENTES
========================================================= */
(function initResenas() {
  const lista = document.getElementById('listaResenas');
  const form = document.getElementById('formResena');
  if (!lista) return;

  function renderEstrellas(valor) {
    return '★★★★★☆☆☆☆☆'.slice(5 - valor, 10 - valor);
  }

  async function cargarResenas() {
    try {
      const resp = await fetch('/api/resenas');
      const data = await resp.json();
      if (!data.ok || !data.resenas.length) {
        lista.innerHTML = '<p class="resenas__vacio">Todavía no hay reseñas. ¡Sé el primero en dejar la tuya!</p>';
        return;
      }
      lista.innerHTML = data.resenas.map(r => `
        <div class="resena">
          <div class="resena__cabecera">
            <strong>${r.nombre}</strong>
            <span class="resena__estrellas" aria-label="${r.valoracion} de 5 estrellas">${renderEstrellas(r.valoracion)}</span>
          </div>
          <p class="resena__mensaje">${r.mensaje}</p>
          <small class="resena__fecha">${r.fecha}</small>
        </div>
      `).join('');
    } catch (err) {
      lista.innerHTML = '<p class="resenas__vacio">No se han podido cargar las reseñas ahora mismo.</p>';
    }
  }

  cargarResenas();

  if (form) {
    let valoracionElegida = 0;
    const botonesEstrellas = document.querySelectorAll('.resena-estrella');
    const inputValoracion = document.getElementById('resenaValoracion');

    function pintarEstrellas(valor) {
      botonesEstrellas.forEach(b => b.classList.toggle('activa', Number(b.dataset.valor) <= valor));
    }

    botonesEstrellas.forEach(btn => {
      btn.addEventListener('click', () => {
        valoracionElegida = Number(btn.dataset.valor);
        inputValoracion.value = valoracionElegida;
        pintarEstrellas(valoracionElegida);
      });
      btn.addEventListener('mouseenter', () => pintarEstrellas(Number(btn.dataset.valor)));
    });
    document.getElementById('resenaEstrellas').addEventListener('mouseleave', () => pintarEstrellas(valoracionElegida));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const boton = document.getElementById('btnResena');
      const estado = document.getElementById('estadoResena');
      const nombre = document.getElementById('resenaNombre').value.trim();
      const mensaje = document.getElementById('resenaMensaje').value.trim();

      if (!nombre || !mensaje) {
        estado.className = 'form-envio__estado error';
        estado.textContent = 'Rellena tu nombre y tu opinión.';
        return;
      }
      if (!valoracionElegida) {
        estado.className = 'form-envio__estado error';
        estado.textContent = 'Elige una valoración de 1 a 5 estrellas.';
        return;
      }

      boton.disabled = true;
      estado.className = 'form-envio__estado';
      estado.textContent = 'Enviando reseña...';

      try {
        const resp = await fetch('/api/resena', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, valoracion: valoracionElegida, mensaje })
        });
        const data = await resp.json();

        if (data.ok) {
          estado.className = 'form-envio__estado ok';
          estado.textContent = '¡Gracias por tu reseña!';
          form.reset();
          valoracionElegida = 0;
          inputValoracion.value = 0;
          pintarEstrellas(0);
          cargarResenas();
        } else {
          estado.className = 'form-envio__estado error';
          estado.textContent = data.error || 'No se pudo enviar la reseña.';
        }
      } catch (err) {
        estado.className = 'form-envio__estado error';
        estado.textContent = 'Error de conexión. Inténtalo de nuevo.';
      } finally {
        boton.disabled = false;
      }
    });
  }
})();

/* =========================================================
   CIERRE DE OVERLAYS
========================================================= */
document.querySelectorAll('[data-cerrar]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.cerrar).classList.remove('abierto');
  });
});
document.querySelectorAll('.overlay').forEach(ov => {
  ov.addEventListener('click', (e) => {
    if (e.target === ov) ov.classList.remove('abierto');
  });
});

/* =========================================================
   ZOOM DE CAMISETAS AL PASAR EL RATÓN
   Aplica tanto a las fotos de las tarjetas (grid/lateral) como
   a la foto grande del modal de personalizar. El zoom sigue la
   posición del ratón dentro de la propia imagen.
========================================================= */
(function initZoomCamisetas() {
  const ZOOM = 5;
  const SELECTOR = '.camiseta-preview__foto';

  document.addEventListener('mousemove', (e) => {
    const img = e.target.closest(SELECTOR);
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`;
    img.style.transform = `scale(${ZOOM})`;
  });

  document.addEventListener('mouseleave', (e) => {
    const img = e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!img) return;
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  }, true);
})();

/* =========================================================
   VUELTA DESDE STRIPE (?pago=ok o ?pago=cancelado)
========================================================= */
(function avisoVueltaPago() {
  const params = new URLSearchParams(location.search);
  const pago = params.get('pago');
  if (!pago) return;
  const numPedido = (params.get('pedido') || '').replace(/\D/g, '');

  const ok = pago === 'ok';
  if (ok) {
    try {
      carrito = [];
      guardarCarrito();
      if (cuponCarrito) cuponCarrito.reset();
    } catch (e) { console.error(e); }
  }

  const aviso = document.createElement('div');
  aviso.setAttribute('role', 'status');
  aviso.style.cssText = 'position:fixed;left:50%;top:20px;transform:translateX(-50%);z-index:99999;max-width:92vw;width:460px;'
    + 'padding:16px 44px 16px 18px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-family:inherit;line-height:1.45;'
    + (ok ? 'background:#effaf2;color:#14532d;border:2px solid #1a7f37;' : 'background:#fff7ed;color:#7c2d12;border:2px solid #ea580c;');
  aviso.innerHTML = ok
    ? `<strong>✅ ¡Pago completado!</strong><br>Tu pedido${numPedido ? ' #' + numPedido : ''} está pagado. Te llegará un correo con el justificante y te avisaremos con el código de seguimiento cuando lo enviemos.`
    : `<strong>Pago cancelado.</strong><br>No se ha cobrado nada. Tus camisetas siguen en el carrito: puedes intentarlo de nuevo cuando quieras.`;

  const cerrar = document.createElement('button');
  cerrar.type = 'button';
  cerrar.textContent = '✕';
  cerrar.setAttribute('aria-label', 'Cerrar');
  cerrar.style.cssText = 'position:absolute;top:8px;right:10px;background:none;border:none;font-size:18px;cursor:pointer;color:inherit;';
  cerrar.addEventListener('click', () => aviso.remove());
  aviso.appendChild(cerrar);
  document.body.appendChild(aviso);
  setTimeout(() => aviso.remove(), 15000);

  // Quita ?pago=... de la dirección para que no salga otra vez al recargar
  history.replaceState(null, '', location.pathname + location.hash);
})();

/* =========================================================
   CONTADOR DE VISITAS (anónimo): cada vez que alguien abre la web suma 1.
   No cuenta si en este navegador se ha entrado al panel de admin.
========================================================= */
(function contarVisita() {
  try {
    if (localStorage.getItem('tbNoContarVisitas') === '1') return;

    let id = localStorage.getItem('tbVisitante');
    if (!id) {
      id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'v' + Date.now() + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('tbVisitante', id);
    }

    const params = new URLSearchParams(location.search);
    fetch('/api/visita', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        referrer: document.referrer || '',
        utm: params.get('utm_source') || '',
        tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ''),
        idioma: navigator.language || ''
      }),
      keepalive: true
    }).catch(() => {});
  } catch (e) { /* el contador nunca debe romper la web */ }
})();

/* =========================================================
   COMPETICIONES: carga, pantalla "En competición" y banner
========================================================= */
(function estilosCompeticion() {
  const css = document.createElement('style');
  css.textContent = `
    .tb-compe{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:#e11d48;color:#fff;font-size:.72em;font-weight:800;vertical-align:middle;white-space:nowrap}
    .tb-promo{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:0 0 18px;padding:14px 16px;border-radius:14px;background:linear-gradient(90deg,#e11d48,#f97316);color:#fff;box-shadow:0 8px 24px rgba(225,29,72,.25)}
    .tb-promo strong{font-size:1.05rem}.tb-promo small{display:block;opacity:.92}
    .tb-promo__btns{display:flex;gap:8px;flex-wrap:wrap}
    .tb-promo button{border:none;border-radius:999px;padding:9px 14px;font-weight:800;cursor:pointer}
    .tb-promo .tb-ver{background:#fff;color:#e11d48}.tb-promo .tb-share{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.5)}
    .tb-compe-titulo{margin:18px 4px 8px;font-size:1.05rem}
    .tb-rebaja{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:6px;background:#111;color:#fff;font-size:.72em;font-weight:800;vertical-align:middle}`;
  document.head.appendChild(css);
})();

function equiposCatalogoEn(competicion) {
  const lista = [];
  LIGAS.forEach(l => l.equipos.forEach(t => {
    if (equipoEnLista(t.nombre, competicion.equipos)) lista.push({ t, liga: l.nombre });
  }));
  return lista;
}

function abrirCompeticiones() {
  abrirVista(`🔥 En competición -${Number(COMPETICIONES.porcentaje)}%`, body => {
    const bloques = (COMPETICIONES.competiciones || []).map(c => ({ c, equipos: equiposCatalogoEn(c) })).filter(b => b.equipos.length);
    if (!bloques.length) { body.innerHTML = '<p class="catalogo-vacio">Ahora mismo no hay equipos con descuento.</p>'; return; }
    const todos = [];
    body.innerHTML = `<p style="margin:4px 4px 0;opacity:.85">Camisetas de los equipos que siguen vivos, con un ${Number(COMPETICIONES.porcentaje)}% de descuento aplicado automáticamente en el carrito. La lista se actualiza cada jornada.</p>`
      + bloques.map(b => `<h3 class="tb-compe-titulo">${b.c.nombre}${b.c.fase ? ` · <small style="opacity:.7">${b.c.fase}</small>` : ''}</h3>
        <div class="vista__grid">${b.equipos.map(({ t, liga }) => {
          todos.push({ t, liga });
          const s = escudoSrc(t), n = camisetasDe(t).length;
          const img = s ? `<img src="${s}" alt="Escudo de ${t.nombre}" loading="lazy">` : svgEscudoVacio(t);
          return itemEscudo(img, t.nombre, n ? `${n} camiseta${n > 1 ? 's' : ''}` : 'Próximamente');
        }).join('')}</div>`).join('');
    body.querySelectorAll('.escudo-item').forEach((btn, i) => btn.addEventListener('click', () => abrirCamisetasEquipo(todos[i].t, todos[i].liga)));
  });
}

function compartirWeb() {
  const texto = `🔥 Camisetas de fútbol con un ${Number(COMPETICIONES.porcentaje)}% de descuento en los equipos que siguen vivos en Champions, Europa League, Conference y Copa del Rey. Mira:`;
  const url = location.origin + '/?utm_source=compartir';
  if (navigator.share) {
    navigator.share({ title: 'TrakeKits', text: texto, url }).catch(() => {});
  } else {
    window.open('https://wa.me/?text=' + encodeURIComponent(texto + ' ' + url), '_blank', 'noopener');
  }
}

function pintarBannerCompeticiones() {
  const hub = document.querySelector('.hub');
  if (!hub) return;
  let banner = document.getElementById('tbPromoCompe');
  const hayAlguno = (COMPETICIONES.competiciones || []).some(c => equiposCatalogoEn(c).length);
  if (!COMPETICIONES.activo || !(Number(COMPETICIONES.porcentaje) > 0) || !hayAlguno) {
    if (banner) banner.remove();
    return;
  }
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'tbPromoCompe';
    banner.className = 'tb-promo';
    hub.parentNode.insertBefore(banner, hub);
  }
  const nombres = (COMPETICIONES.competiciones || []).map(c => c.nombre).join(', ');
  banner.innerHTML = `<div><strong>🔥 -${Number(COMPETICIONES.porcentaje)}% en los equipos que siguen vivos</strong><small>${nombres}. Se aplica solo al añadirla al carrito.</small></div>
    <div class="tb-promo__btns"><button type="button" class="tb-ver">Ver equipos</button><button type="button" class="tb-share">Compartir</button></div>`;
  banner.querySelector('.tb-ver').addEventListener('click', abrirCompeticiones);
  banner.querySelector('.tb-share').addEventListener('click', compartirWeb);
}

function cargarCompeticionesWeb() {
  fetch('/api/competiciones')
    .then(r => r.json())
    .then(d => {
      if (!d || !d.ok) return;
      COMPETICIONES = { activo: !!d.activo, porcentaje: Number(d.porcentaje) || 0, competiciones: d.competiciones || [] };
      pintarBannerCompeticiones();
      renderCarrito();
      if (pilaVistas.length) pintarVista();
    })
    .catch(() => { /* sin descuentos si el servidor no responde */ });
}
cargarCompeticionesWeb();

// Botones Actual / Retro de la ficha: enseñan también el precio de antes
(function preciosAntesEnBotones() {
  if (!rebajaActiva()) return;
  const b = document.querySelector('#prodTipo button[data-tipo="actual"]');
  const r = document.querySelector('#prodTipo button[data-tipo="retro"]');
  if (b) b.innerHTML = `Actual · <s style="opacity:.6">${PRECIO_ANTES_ACTUAL.toFixed(2).replace('.', ',')}€</s> ${PRECIO_ACTUAL.toFixed(2).replace('.', ',')}€`;
  if (r) r.innerHTML = `Retro · <s style="opacity:.6">${PRECIO_ANTES_RETRO.toFixed(2).replace('.', ',')}€</s> ${PRECIO_RETRO.toFixed(2).replace('.', ',')}€`;
})();

/* Estado inicial */
actualizarContadorCarrito();
