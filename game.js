'use strict';

/* ═══════════════════════════════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════════════════════════════ */

const NATIONS = [
  {name:'Brazil',flag:'🇧🇷'},{name:'Argentina',flag:'🇦🇷'},{name:'France',flag:'🇫🇷'},
  {name:'Germany',flag:'🇩🇪'},{name:'Spain',flag:'🇪🇸'},{name:'Portugal',flag:'🇵🇹'},
  {name:'England',flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿'},{name:'Netherlands',flag:'🇳🇱'},{name:'Italy',flag:'🇮🇹'},
  {name:'Belgium',flag:'🇧🇪'},{name:'Croatia',flag:'🇭🇷'},{name:'Uruguay',flag:'🇺🇾'},
  {name:'Mexico',flag:'🇲🇽'},{name:'Colombia',flag:'🇨🇴'},{name:'USA',flag:'🇺🇸'},
  {name:'Japan',flag:'🇯🇵'},{name:'South Korea',flag:'🇰🇷'},{name:'Australia',flag:'🇦🇺'},
  {name:'Senegal',flag:'🇸🇳'},{name:'Morocco',flag:'🇲🇦'},{name:'Nigeria',flag:'🇳🇬'},
  {name:'Ghana',flag:'🇬🇭'},{name:'Egypt',flag:'🇪🇬'},{name:'Cameroon',flag:'🇨🇲'},
  {name:'Switzerland',flag:'🇨🇭'},{name:'Denmark',flag:'🇩🇰'},{name:'Poland',flag:'🇵🇱'},
  {name:'Sweden',flag:'🇸🇪'},{name:'Saudi Arabia',flag:'🇸🇦'},{name:'Iran',flag:'🇮🇷'},
  {name:'Chile',flag:'🇨🇱'},{name:'Ecuador',flag:'🇪🇨'}
];

const STRENGTH = {
  Brazil:93, Argentina:92, France:91, Spain:89, Germany:88, England:87, Portugal:86,
  Netherlands:85, Belgium:84, Italy:83, Croatia:81, Uruguay:80, Denmark:79, Morocco:78,
  Mexico:76, Colombia:75, USA:74, Japan:73, Switzerland:72, Senegal:71,
  'South Korea':70, Australia:68, Poland:67, Sweden:66, Chile:65, Ecuador:64,
  Ghana:63, Nigeria:62, Cameroon:61, Egypt:60, 'Saudi Arabia':58, Iran:57
};

const SQUADS = {
  Brazil:      ['Vinicius Jr.','Rodrygo','Endrick','Raphinha','Paquetá','Casemiro','Bruno Guimarães','Marquinhos','Militão','Alisson'],
  Argentina:   ['Messi','Lautaro Martínez','Julián Álvarez','Di María','De Paul','Enzo Fernández','Mac Allister','Otamendi','Romero','Dibu Martínez'],
  France:      ['Mbappé','Griezmann','Thuram','Camavinga','Tchouaméni','Hernández','Pavard','Dembélé','Upamecano','Maignan'],
  Germany:     ['Müller','Musiala','Gnabry','Havertz','Kimmich','Goretzka','Rüdiger','Sané','Wirtz','Neuer'],
  Spain:       ['Morata','Pedri','Gavi','Yamal','Olmo','Busquets','Alba','Laporte','Carvajal','Unai Simón'],
  Portugal:    ['Ronaldo','Félix','Leão','B.Fernandes','B.Silva','Cancelo','Pepe','Rúben Dias','Neto','R.Patrício'],
  England:     ['Kane','Rashford','Bellingham','Rice','Saka','Foden','Trippier','Maguire','Walker','Pickford'],
  Netherlands: ['Depay','Gakpo','De Jong','Van Dijk','De Ligt','Dumfries','Koopmeiners','Bergwijn','Blind','Noppert'],
  Italy:       ['Immobile','Chiesa','Verratti','Barella','Jorginho','Bonucci','Di Lorenzo','Raspadori','Chiellini','Donnarumma'],
  Belgium:     ['De Bruyne','Lukaku','Hazard','Tielemans','Witsel','Alderweireld','Doku','Chadli','Vertonghen','Courtois'],
  Croatia:     ['Modrić','Kramarić','Perisić','Brozović','Gvardiol','Kovacic','Rebić','Budimir','Vlasić','Livakovic'],
  Uruguay:     ['Suárez','Cavani','Valverde','Betancur','Godín','Araújo','Núñez','De Arrascaeta','Bentancur','Muslera'],
  Morocco:     ['Ziyech','En-Nesyri','Boufal','Amrabat','Ounahi','Aguerd','Hakimi','Mazraoui','Cheddira','Bono'],
  Japan:       ['Minamino','Mitoma','Kamada','Endo','Yoshida','Nagatomo','Doan','Asano','Itakura','Gonda'],
  USA:         ['Pulisic','Weah','McKennie','Adams','Dest','Reyna','Ferreira','Yedlin','Acosta','Turner'],
  Mexico:      ['Lozano','Jiménez','Vega','Herrera','Guardado','Moreno','Álvarez','Antuna','Sánchez','Ochoa'],
  Senegal:     ['Mané','Sarr','Kouyaté','Gana Guèye','Koulibaly','Diatta','Sabaly','Diallo','Diaw','Mendy'],
  Denmark:     ['Eriksen','Hojlund','Dolberg','Delaney','Christensen','Kjaer','Bah','Maehle','Wind','Schmeichel'],
  Switzerland: ['Shaqiri','Embolo','Seferovic','Freuler','Zakaria','Akanji','Rodriguez','Vargas','Sow','Kobel'],
  Poland:      ['Lewandowski','Milik','Zielinski','Krychowiak','Bereszynski','Glik','Szymanski','Frankowski','Buksa','Szczesny'],
  Sweden:      ['Isak','Kulusevski','Forsberg','Larsson','Ekdal','Danielson','Lindelöf','Svanberg','Claesson','Olsen'],
  Colombia:    ['Falcao','Cuadrado','James','Barrios','Arias','Mina','Borré','Morelos','Díaz','Ospina'],
  'South Korea':['Son','Hwang','Lee Kang-in','Jung Woo-young','Kim Min-jae','Lee Jae-sung','Na Sang-ho','Hwang In-beom','Cho Gue-sung','Kim Seung-gyu'],
  Australia:   ['Leckie','Irvine','Rowles','Karacic','Degenek','McGree','Maclaren','Goodwin','Tilio','Ryan'],
  Nigeria:     ['Osimhen','Iheanacho','Moses Simon','Ndidi','Troost-Ekong','Balogun','Aribo','Lookman','Onyekachi','Uzoho'],
  Ghana:       ['Kudus','Ayew','Partey','Amartey','Salis','Baba Rahman','Fatawu','Kyereh','Forson','Wollacott'],
  Egypt:       ['Salah','Trezeguet','Hegazy','Omar Kamal','Amr El Sulaya','Ramadan Sobhi','Mostafa Mohamed','El Neny','Kouka','El Shenawy'],
  Cameroon:    ['Mbeumo','Aboubakar','Anguissa','Toko Ekambi','Castelletto','Fai','Nkoulou','Hongla','Wooh','Onana'],
  'Saudi Arabia':['Al-Dawsari','Al-Shahrani','Kanno','Al-Bulayhi','Bahbir','Al-Malki','Al-Ghannam','Aldawsari','Asiri','Al-Owais'],
  Iran:        ['Azmoun','Taremi','Ansarifard','Jahanbakhsh','Pouraliganji','Mohammadi','Hosseini','Ezatolahi','Ghoddos','Beiranvand'],
  Chile:       ['Sanchez','Vidal','Valdivia','Medel','Isla','Maripan','Arias','Fuenzalida','Pulgar','Bravo'],
  Ecuador:     ['Valencia','Caicedo','Ibarra','Plata','Mena','Hincapié','Torres','Preciado','Estrada','Galíndez'],
  default:     ['Silva','Costa','García','Müller','Dupont','Johnson','Kim','Petrov','Hassan','Osei']
};

const SPEED_MS = { slow:500, normal:150, fast:40, ultra:8 };

// Penalty zone success rates (taking) — zones 1-9, top-left to bottom-right
const PEN_ZONE = {1:.83,2:.70,3:.83,4:.72,5:.26,6:.72,7:.68,8:.52,9:.68};

/* ── Power Meter Moments (with tactical decision phase) ──────────────── */
const MOMENTS = {
  attack: [
    {desc:"You're through on goal — 1v1 with {keeper}. Stay composed!",icon:'⚽',type:'SHOOTING CHANCE',
     decisions:[{label:'⚽ Shoot',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'SHOT ACCURACY'},
                {label:'🎯 Set up {mate}',effect:'assist',speedMod:0.72,greenMod:1.35,barLabel:'PASS PRECISION'}]},
    {desc:"The cross from {mate} drops perfectly — attack the far post!",icon:'⚽',type:'HEADER',
     decisions:[{label:'💥 Attack the ball',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'HEADING POWER'},
                {label:'🤚 Flick on for {mate}',effect:'assist',speedMod:0.75,greenMod:1.3,barLabel:'FLICK PRECISION'}]},
    {desc:"Free kick from 22 yards — the wall is set. Make it count!",icon:'🎯',type:'FREE KICK',
     decisions:[{label:'🌀 Curl top corner',effect:'goal',speedMod:0.95,greenMod:1.05,barLabel:'CURL ACCURACY'},
                {label:'💨 Drive it low',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'POWER & TIMING'}]},
    {desc:"The cutback from {mate} arrives at your feet in the box!",icon:'⚽',type:'FINISH',
     decisions:[{label:'⚽ Shoot first time',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'SHOT TIMING'},
                {label:'↩️ Recycle to {mate}',effect:'assist',speedMod:0.7,greenMod:1.4,barLabel:'PASS PRECISION'}]},
    {desc:"Counter-attack! You carry the ball — {keeper} braces in goal!",icon:'⚡',type:'COUNTER',
     decisions:[{label:'⚽ Shoot early',effect:'goal',speedMod:1.05,greenMod:0.95,barLabel:'SHOT PLACEMENT'},
                {label:'🎯 Slip {mate} through',effect:'assist',speedMod:0.75,greenMod:1.3,barLabel:'THROUGH BALL'}]},
    {desc:"{rival}'s sloppy back pass falls right to you, 18 yards out!",icon:'⚽',type:'HALF-VOLLEY',
     decisions:[{label:'💥 Half-volley first time',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'VOLLEY TIMING'},
                {label:'⏸ Bring it down',effect:'goal',speedMod:0.7,greenMod:1.35,barLabel:'COMPOSE & SHOOT'}]},
    {desc:"You spin your marker brilliantly — the goal is open!",icon:'⚽',type:'TURN & SHOOT',
     decisions:[{label:'🔫 Shoot on the turn',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'QUICK SHOT'},
                {label:'🏃 Take one touch',effect:'goal',speedMod:0.75,greenMod:1.35,barLabel:'COMPOSED FINISH'}]},
    {desc:"Long ball over the top — you and {keeper} race for it!",icon:'⚽',type:'ONE ON ONE',
     decisions:[{label:'⚽ Chip the keeper',effect:'goal',speedMod:0.9,greenMod:1.0,barLabel:'CHIP PRECISION'},
                {label:'💨 Round and slot',effect:'goal',speedMod:1.1,greenMod:0.85,barLabel:'COMPOSURE'}]},
    {desc:"You arrive in space at the far post — volley chance!",icon:'⚽',type:'VOLLEY',
     decisions:[{label:'💥 Volley it',effect:'goal',speedMod:1.15,greenMod:0.85,barLabel:'VOLLEY TIMING'},
                {label:'🤚 Chest and shoot',effect:'goal',speedMod:0.75,greenMod:1.3,barLabel:'CONTROL SHOT'}]},
    {desc:"Corner cleared to the edge — falls to you perfectly!",icon:'⚽',type:'SECOND BALL',
     decisions:[{label:'💥 Hit it first time',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'STRIKE TIMING'},
                {label:'🎯 Pass to {mate}',effect:'assist',speedMod:0.7,greenMod:1.4,barLabel:'PASS ACCURACY'}]},
    {desc:"You're clipped in the box — the referee points to the SPOT!",icon:'🎯',type:'penalty',effect:'goal'},
    {desc:"Handball in the box — PENALTY awarded! Step up and deliver.",icon:'🎯',type:'penalty',effect:'goal'},
  ],
  cam: [
    {desc:"A perfectly-timed run from {mate} — thread it through now!",icon:'🎯',type:'KEY PASS',
     decisions:[{label:'🎯 Thread through ball',effect:'assist',speedMod:0.8,greenMod:1.2,barLabel:'PASS WEIGHT'},
                {label:'⚽ Shoot from here',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'SHOT ACCURACY'}]},
    {desc:"You receive between the lines — half a yard of space!",icon:'⚽',type:'SHOOT',
     decisions:[{label:'⚽ Shoot immediately',effect:'goal',speedMod:1.05,greenMod:0.95,barLabel:'SHOT PLACEMENT'},
                {label:'🔀 Dribble and shoot',effect:'goal',speedMod:0.75,greenMod:1.3,barLabel:'COMPOSED FINISH'}]},
    {desc:"Your striker dummies — the ball falls to you perfectly!",icon:'⚽',type:'FINISH',
     decisions:[{label:'💥 Hit it first time',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'FIRST TOUCH SHOT'},
                {label:'⏸ Take a touch',effect:'goal',speedMod:0.75,greenMod:1.35,barLabel:'COMPOSED SHOT'}]},
    {desc:"1v1 with {keeper} after a devastating run from deep!",icon:'⚽',type:'ONE ON ONE',
     decisions:[{label:'⚽ Shoot low',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'PLACEMENT'},
                {label:'🤸 Go around keeper',effect:'goal',speedMod:1.15,greenMod:0.85,barLabel:'DRIBBLE TIMING'}]},
    {desc:"{rival} misplays the ball — you pounce on the error!",icon:'⚽',type:'STEAL & SHOOT',
     decisions:[{label:'💥 Shoot first time',effect:'goal',speedMod:1.1,greenMod:0.9,barLabel:'QUICK SHOT'},
                {label:'🎯 Square to {mate}',effect:'assist',speedMod:0.7,greenMod:1.4,barLabel:'PASS ACCURACY'}]},
    {desc:"The gap between the centre-backs opens — ping it through!",icon:'🎯',type:'THROUGH BALL',
     decisions:[{label:'🎯 Play through ball',effect:'assist',speedMod:0.8,greenMod:1.2,barLabel:'PASS PRECISION'},
                {label:'⚽ Shoot into space',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'SHOT POWER'}]},
    {desc:"Second ball from the corner — you arrive late unmarked!",icon:'⚽',type:'SECOND BALL',
     decisions:[{label:'💥 Volley it',effect:'goal',speedMod:1.15,greenMod:0.85,barLabel:'VOLLEY TIMING'},
                {label:'⏸ Control and drive',effect:'goal',speedMod:0.75,greenMod:1.3,barLabel:'COMPOSURE'}]},
    {desc:"This is your moment — the crowd rises as you receive!",icon:'⭐',type:'CLUTCH',
     decisions:[{label:'⚽ Go for glory',effect:'goal',speedMod:1.05,greenMod:0.9,barLabel:'CLUTCH TIMING'},
                {label:'🎯 Play safe to {mate}',effect:'assist',speedMod:0.7,greenMod:1.35,barLabel:'COMPOSURE'}]},
    {desc:"You're tripped just inside the area — PENALTY!",icon:'🎯',type:'penalty',effect:'goal'},
  ],
  mid: [
    {desc:"{rival} receives the ball — win it back before they turn!",icon:'🛡️',type:'TACKLE',
     decisions:[{label:'⚡ Tackle now',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'TACKLE TIMING'},
                {label:'🕴 Hold position',effect:'stop',speedMod:0.7,greenMod:1.4,barLabel:'POSITIONING',statMult:0.75}]},
    {desc:"High press! {rival} is under pressure — step in!",icon:'🛡️',type:'INTERCEPTION',
     decisions:[{label:'⚡ Intercept',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'INTERCEPTION TIMING'},
                {label:'🛡️ Drop and cover',effect:'stop',speedMod:0.7,greenMod:1.35,barLabel:'POSITIONING',statMult:0.7}]},
    {desc:"Transition — {rival} is free ahead of you. Sprint!",icon:'🏃',type:'COVER SPRINT',
     decisions:[{label:'🏃 Sprint to cut off',effect:'stop',speedMod:1.05,greenMod:0.95,barLabel:'SPRINT TIMING'},
                {label:'🛡️ Organise defence',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'POSITIONING',statMult:0.8}]},
    {desc:"{rival} winger shapes to cut inside — stay with them!",icon:'🛡️',type:'TRACK',
     decisions:[{label:'⚡ Tight tackle',effect:'stop',speedMod:1.05,greenMod:0.9,barLabel:'TACKLE TIMING'},
                {label:'🛡️ Track and block',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'BLOCKING',statMult:0.8}]},
    {desc:"Vision! {mate} makes a perfectly timed run through!",icon:'🎯',type:'KEY PASS',
     decisions:[{label:'🎯 Thread it through',effect:'assist',speedMod:0.85,greenMod:1.15,barLabel:'PASS WEIGHT'},
                {label:'⚽ Shoot from distance',effect:'goal',speedMod:1.05,greenMod:0.9,barLabel:'LONG SHOT'}]},
    {desc:"{rival} has space to shoot 25 yards out — close down!",icon:'🛡️',type:'CLOSE DOWN',
     decisions:[{label:'⚡ Sprint to close',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'SPRINT TIMING'},
                {label:'🛡️ Block path',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'POSITIONING',statMult:0.7}]},
    {desc:"Your late run from deep creates the chance!",icon:'⚽',type:'LATE RUN',
     decisions:[{label:'⚽ Shoot first time',effect:'goal',speedMod:1.05,greenMod:0.95,barLabel:'SHOT TIMING'},
                {label:'🎯 Lay off to {mate}',effect:'assist',speedMod:0.75,greenMod:1.3,barLabel:'PASS ACCURACY'}]},
    {desc:"Counter-press! The ball is loose — win it back!",icon:'⚡',type:'PRESS',
     decisions:[{label:'⚡ Press now',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'PRESS TIMING'},
                {label:'🛡️ Hold shape',effect:'stop',speedMod:0.7,greenMod:1.4,barLabel:'POSITIONING',statMult:0.75}]},
    {desc:"Your team wins a penalty — you step up to take it!",icon:'🎯',type:'penalty',effect:'goal'},
  ],
  defender: [
    {desc:"{rival} breaks in behind — last man. Stay on your feet!",icon:'🛡️',type:'1v1 DEFEND',
     decisions:[{label:'🕴 Jockey and delay',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'POSITIONING'},
                {label:'⚡ Slide tackle',effect:'stop',speedMod:1.15,greenMod:0.85,barLabel:'TACKLE TIMING'}]},
    {desc:"High ball into the box — win the aerial duel!",icon:'🛡️',type:'AERIAL DUEL',
     decisions:[{label:'💥 Attack the ball',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'JUMP TIMING'},
                {label:'🤚 Hold ground',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'POSITIONING',statMult:0.75}]},
    {desc:"{rival} shapes to shoot from close range — block it!",icon:'🛡️',type:'SHOT BLOCK',
     decisions:[{label:'🛡️ Throw body in line',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'BLOCK TIMING'},
                {label:'🤚 Stay on feet',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'REACTION',statMult:0.8}]},
    {desc:"Corner swings in — win the ball before {rival}!",icon:'🛡️',type:'CLEARANCE',
     decisions:[{label:'💥 Head it powerfully',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'HEADING POWER'},
                {label:'🦵 Punch clear',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'CLEARANCE',statMult:0.8}]},
    {desc:"{rival} makes a run in behind — hold the line!",icon:'🛡️',type:'OFFSIDE TRAP',
     decisions:[{label:'📐 Hold line perfectly',effect:'stop',speedMod:0.9,greenMod:1.1,barLabel:'TIMING'},
                {label:'🏃 Sprint back to cover',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'SPRINT TIMING'}]},
    {desc:"Ball falls to you in the box — clear it away!",icon:'🛡️',type:'CLEARANCE',
     decisions:[{label:'💥 First-time clear',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'CLEARANCE TIMING'},
                {label:'⏸ Chest and clear',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'CONTROL CLEAR',statMult:0.8}]},
    {desc:"{rival} tries to go around you — read the movement!",icon:'🛡️',type:'READ PLAY',
     decisions:[{label:'⚡ Intercept',effect:'stop',speedMod:1.05,greenMod:0.95,barLabel:'INTERCEPTION TIMING'},
                {label:'🕴 Block the lane',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'POSITIONING',statMult:0.75}]},
    {desc:"Your team on the ball — drive forward and start a counter!",icon:'⚽',type:'CARRY FORWARD',
     decisions:[{label:'🏃 Drive forward',effect:'goal',speedMod:1.0,greenMod:1.0,barLabel:'CARRY TIMING'},
                {label:'🎯 Pass to {mate}',effect:'assist',speedMod:0.75,greenMod:1.3,barLabel:'PASS ACCURACY'}]},
    {desc:"Cross whipped in — {rival} threatens at the back post!",icon:'🛡️',type:'MARKING',
     decisions:[{label:'💥 Attack the ball',effect:'stop',speedMod:1.05,greenMod:0.95,barLabel:'TIMING'},
                {label:'🕴 Stay goal-side',effect:'stop',speedMod:0.75,greenMod:1.3,barLabel:'POSITIONING',statMult:0.75}]},
  ],
  gk: [
    {desc:"Powerful shot rising to your top-left corner!",icon:'🧤',type:'TOP CORNER',
     decisions:[{label:'🤸 Full-stretch dive',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'DIVE TIMING'},
                {label:'🤚 Set and tip over',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'REACTION TIME',statMult:0.8}]},
    {desc:"{rival} dribbles into the box 1v1 — narrow the angle!",icon:'🧤',type:'ANGLE SAVE',
     decisions:[{label:'🏃 Rush out to close',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'TIMING'},
                {label:'🕴 Hold your line',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'POSITIONING',statMult:0.8}]},
    {desc:"Corner comes in — {rival} attackers crowd the area!",icon:'🧤',type:'CATCH',
     decisions:[{label:'✊ Come and claim',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'CATCH TIMING'},
                {label:'✊ Punch to safety',effect:'stop',speedMod:0.85,greenMod:1.15,barLabel:'PUNCH TIMING',statMult:0.85}]},
    {desc:"Shot deflects off {mate}'s leg — pure reaction!",icon:'🧤',type:'DEFLECTION',
     decisions:[{label:'🤸 React and dive',effect:'stop',speedMod:1.1,greenMod:0.85,barLabel:'REACTION TIMING'},
                {label:'🤚 Parry to safety',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'PARRY',statMult:0.85}]},
    {desc:"Header from 6 yards — throw your body across!",icon:'🧤',type:'POINT-BLANK',
     decisions:[{label:'💥 Full-stretch save',effect:'stop',speedMod:1.15,greenMod:0.85,barLabel:'REFLEX TIMING'},
                {label:'🤚 Smother the ball',effect:'stop',speedMod:0.85,greenMod:1.15,barLabel:'SMOTHER',statMult:0.85}]},
    {desc:"Long-range screamer from 30 yards — get set!",icon:'🧤',type:'LONG RANGE',
     decisions:[{label:'🤸 Dive early',effect:'stop',speedMod:1.0,greenMod:0.95,barLabel:'DIVE TIMING'},
                {label:'⏱ Set and react',effect:'stop',speedMod:0.85,greenMod:1.2,barLabel:'REACTION',statMult:0.85}]},
    {desc:"Free kick bending over the wall — dive early!",icon:'🧤',type:'FREE KICK',
     decisions:[{label:'🤸 Dive to your left',effect:'stop',speedMod:1.05,greenMod:0.95,barLabel:'DIVE TIMING'},
                {label:'🕴 Wait and react',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'REACTION',statMult:0.8}]},
    {desc:"Low drive to your bottom corner — get down fast!",icon:'🧤',type:'LOW SAVE',
     decisions:[{label:'🤸 Full dive',effect:'stop',speedMod:1.1,greenMod:0.9,barLabel:'DIVE TIMING'},
                {label:'🦵 Parry wide',effect:'stop',speedMod:0.8,greenMod:1.2,barLabel:'REACTION',statMult:0.85}]},
    {desc:"Chip attempt from outside the box!",icon:'🧤',type:'CHIP SAVE',
     decisions:[{label:'🔙 Backpedal fast',effect:'stop',speedMod:1.0,greenMod:1.0,barLabel:'BACKPEDAL TIMING'},
                {label:'🤚 Hold line',effect:'stop',speedMod:0.85,greenMod:1.15,barLabel:'POSITIONING',statMult:0.8}]},
    {desc:"PENALTY against! The striker steps up — guess the right way!",icon:'🧤',type:'penalty-save',effect:'stop'},
    {desc:"Penalty kick in a crucial moment — read the shooter!",icon:'🧤',type:'penalty-save',effect:'stop'},
  ],
};

function getMomentsFor(pos) {
  if (['ST','RW','LW'].includes(pos)) return MOMENTS.attack;
  if (pos === 'CAM')                   return MOMENTS.cam;
  if (['CM','CDM'].includes(pos))      return MOMENTS.mid;
  if (['CB','LB','RB'].includes(pos))  return MOMENTS.defender;
  if (pos === 'GK')                    return MOMENTS.gk;
  return MOMENTS.attack;
}

/* ═══════════════════════════════════════════════════════════════════════
   SCENARIO BANKS
   {mate} = random teammate, {rival} = opponent star, {keeper} = opp keeper
   effect: 'goal'|'stop'  certainty: prob correct answer works (0-1)
   type: 'choice'|'penalty'|'penalty-save'
═══════════════════════════════════════════════════════════════════════ */

const SC = {
  attack: [
    {prompt:"Clean through! {keeper} rushes off his line — chip or blast?",
     opts:["Chip the keeper delicately","Blast past with raw power","Cut right and shoot from angle","Pull back for {mate}"],correct:0,effect:'goal',certainty:.80},
    {prompt:"Free kick, 22 yards out. The wall lines up — this is your moment.",
     opts:["Curl it into the top-right corner","Blast straight through the wall","Dummy for {mate} to run at","Drive it low and hard left"],correct:0,effect:'goal',certainty:.75},
    {prompt:"Corner swings in — you arrive unmarked at the far post.",
     opts:["Power a header toward goal","Let it bounce and volley","Chest it back across","Flick it on blindly"],correct:0,effect:'goal',certainty:.78},
    {prompt:"1v1 — {keeper} rushes out. Space opens to your right.",
     opts:["Shoot early before the angle closes","Go around the keeper","Cut inside onto weaker foot","Pull back for a late runner"],correct:0,effect:'goal',certainty:.77},
    {prompt:"Loose ball drops in the box. {keeper} is slightly off his line.",
     opts:["Chip it over the keeper","Volley hard at the near post","Control then shoot","Wait for {mate}"],correct:0,effect:'goal',certainty:.82},
    {prompt:"Through ball behind the line. Half a second to decide.",
     opts:["Take a touch then shoot","First-time finish with stronger foot","Check run for offside trap","Look for {mate} on overlap"],correct:1,effect:'goal',certainty:.78},
    {prompt:"Low cross comes in hard from the left — you arrive at the near post.",
     opts:["Redirect first-time into the far corner","Chest it down and shoot","Dummy it for {mate}","Head it back across"],correct:0,effect:'goal',certainty:.76},
    {prompt:"Long ball over the top — it drops perfectly 18 yards out.",
     opts:["Volley first-time","Chest it down then shoot","Head it into danger zone","Let {rival} head it"],correct:0,effect:'goal',certainty:.74},
    {prompt:"Counter-attack, 3v2. {mate} wide left. You have the ball centrally.",
     opts:["Shoot from the edge of box","Pass left to {mate} in space","Thread it to the striker run","Pass right to overlapping back"],correct:1,effect:'goal',certainty:.81},
    {prompt:"You win a penalty! Spot kick — no pressure.",
     opts:[],correct:-1,effect:'goal',certainty:.78,type:'penalty'},
    {prompt:"Bicycle kick chance — ball floated into box at shoulder height.",
     opts:["Attempt the bicycle kick","Chest it down first","Header toward goal","Let it run for {mate}"],correct:0,effect:'goal',certainty:.55},
    {prompt:"Cutback from {mate} at the penalty spot — two yards of space.",
     opts:["Drive low to far corner","Blast it centrally","Attempt a chip","Lay it off again"],correct:0,effect:'goal',certainty:.82},
    {prompt:"Scramble in the box — ball bobbles at your feet, 6 yards out, {keeper} down.",
     opts:["Side-foot into open net","Blast as hard as possible","Attempt a chip","Pass to {mate}"],correct:0,effect:'goal',certainty:.90},
    {prompt:"{rival} defender misjudges a pass — it falls to you 20 yards out, no pressure.",
     opts:["Shoot immediately on the turn","Drive forward two steps then shoot","Look for better-placed {mate}","Slow down and hold up"],correct:1,effect:'goal',certainty:.80},
    {prompt:"Corner cleared — falls to you 25 yards out on the volley.",
     opts:["Half-volley first-time","Take a touch then drive","Square to {mate}","Head it back in"],correct:0,effect:'goal',certainty:.72},
    {prompt:"Free kick from 20 yards — this could be a goal.",
     opts:[],correct:-1,effect:'goal',certainty:.72,type:'penalty'},
    {prompt:"1v1 wide right, full-back backing off. {mate} makes overlap run.",
     opts:["Burst past on the outside","Cut inside and curl toward goal","Pull it back to {mate}","Shoot from wide angle"],correct:1,effect:'goal',certainty:.79},
    {prompt:"You're in space 30 yards out — the defence is disorganised. What's the move?",
     opts:["Shoot immediately from distance","Dribble closer then shoot","Pass wide to {mate}","Hold up and wait for runners"],correct:1,effect:'goal',certainty:.76},
    {prompt:"The ball drops perfectly over the defence — you and {keeper} race for it.",
     opts:["Get there first and finish calmly","Knock it past them and run through","Lob the keeper from the edge","Signal to {mate} for an overlap"],correct:0,effect:'goal',certainty:.81},
    {prompt:"You receive inside the box — two defenders converge but there's a gap.",
     opts:["Thread the ball through the gap low","Fake right then shoot left","Pass back to {mate} for a shot","Wait to be tackled and win a pen"],correct:0,effect:'goal',certainty:.77},
    {prompt:"You're through on goal after a brilliant {mate} pass — pure class moment.",
     opts:["Chip the keeper in first touch","Side-foot across goal","Take one touch then shoot calmly","Slow down to compose yourself"],correct:2,effect:'goal',certainty:.83},
    {prompt:"Cross comes in — you outjump {rival} at the back post.",
     opts:["Power it back across goal","Glance it toward the near post","Flick it on for {mate}","Head it down for a tap-in"],correct:0,effect:'goal',certainty:.75},
  ],
  cam: [
    {prompt:"You receive between the lines — press arriving. {mate} makes a run.",
     opts:["Turn quickly and drive at goal","Lay off sideways","Slip through ball to {mate}","Back to the defender"],correct:2,effect:'goal',certainty:.79},
    {prompt:"Played in behind midfield line, running at two centre-backs. {mate} overlaps.",
     opts:["Drive at the gap and shoot","Slip {mate} through on goal","Hold and wait for support","Drag it wide"],correct:1,effect:'goal',certainty:.80},
    {prompt:"3v2 counter. You carry centrally. {rival} defender caught out of position.",
     opts:["Shoot from edge of box","Pass wide left to {mate}","Thread it to the striker","Pass wide right"],correct:2,effect:'goal',certainty:.81},
    {prompt:"You get the ball in the box — defender backs off, {keeper} slightly left.",
     opts:["Shoot top-right corner","Dribble to create more space","Square to {mate}","Flick-on to far post"],correct:0,effect:'goal',certainty:.78},
    {prompt:"The striker dummies the pass — ball runs through to you, 22 yards out.",
     opts:["Hit it on the run first-time","Take a touch then compose","Pass wide to {mate}","Wait and hold up"],correct:0,effect:'goal',certainty:.76},
    {prompt:"You've won a penalty — step up.",
     opts:[],correct:-1,effect:'goal',certainty:.78,type:'penalty'},
    {prompt:"{mate} wins a corner — you pick up the second ball 22 yards out.",
     opts:["Half volley it at goal","Dummy and let it run","Lay off to {mate}","Control and hold"],correct:0,effect:'goal',certainty:.72},
    {prompt:"Free kick from 23 yards — you and the specialist both approach the ball.",
     opts:["Step up and curl top corner","Let the specialist take it","Dummy-run to confuse wall","Drive it low and hard"],correct:0,effect:'goal',certainty:.70},
    {prompt:"{rival} loses ball on halfway line — you're in on goal before defence recovers.",
     opts:["Shoot early","Dribble around the keeper","Chip the keeper","Wait for {mate}"],correct:1,effect:'goal',certainty:.79},
    {prompt:"You've been awarded a penalty.",
     opts:[],correct:-1,effect:'goal',certainty:.78,type:'penalty'},
    {prompt:"Ball falls to you 35 yards out — defence wide open after set piece.",
     opts:["Drive at full pace into the box","Shoot first-time from distance","Pass square to {mate}","Look for the diagonal ball"],correct:0,effect:'goal',certainty:.77},
    {prompt:"Pull-back from {mate} at the edge of the area — clean contact available.",
     opts:["Side-foot it low and across","Blast it with power","Try the chip","Lay it back for {mate}"],correct:0,effect:'goal',certainty:.80},
    {prompt:"You intercept a careless pass in the attacking third — open space ahead.",
     opts:["Drive forward immediately","Look for {mate} in a better spot","Take a heavy touch forward","Recycle back to midfield"],correct:0,effect:'goal',certainty:.78},
    {prompt:"1v1 with the keeper after a defence-splitting pass. Calm down.",
     opts:["Dink it over the advancing keeper","Plant and shoot hard to near post","Knock it to the side and round them","Look for a teammate who isn't there"],correct:0,effect:'goal',certainty:.79},
    {prompt:"Set piece routine — you spin off your marker at the near post.",
     opts:["Attack the ball aggressively","Wait for the bounce","Call off for {mate}","Hold your run"],correct:0,effect:'goal',certainty:.76},
  ],
  mid: [
    {prompt:"You win the ball deep — opposition presses high. {mate} is wide left in space.",
     opts:["Quick pass to {mate}","Drive forward yourself","Switch wide right","Recycle back to the defender"],correct:0,effect:'goal',certainty:.82},
    {prompt:"{mate} makes a diagonal run behind the line. Thread it now or wait?",
     opts:["Thread the through ball first-time","Recycle sideways","Play it safe to keeper","Hold it — run isn't on yet"],correct:0,effect:'goal',certainty:.78},
    {prompt:"You intercept 30 yards from goal. Two teammates sprint forward in 3v2.",
     opts:["Drive forward yourself","Pass to {mate}'s feet","Loft ball over defence to {mate}","Pass wide to overlapping back"],correct:2,effect:'goal',certainty:.80},
    {prompt:"30 yards out, shape open but no run yet. The defence is scrambling.",
     opts:["Shoot from distance","Hold and wait","Recycle to the back","Drive at disorganised defence"],correct:3,effect:'goal',certainty:.72},
    {prompt:"Penalty box scramble — ball falls to you 18 yards out, no pressure.",
     opts:["Shoot first-time","One touch then shoot","Square to {mate}","Dummy and dribble"],correct:0,effect:'goal',certainty:.80},
    {prompt:"{rival} is about to receive a through ball — you can intercept.",
     opts:["Step across and cut out the pass","Hold position and track runner","Sprint and foul off the ball","Drop deeper"],correct:0,effect:'stop',certainty:.78},
    {prompt:"{rival} winger shapes to cross. You can close quickly.",
     opts:["Close aggressively to block cross","Hold and track runner into box","Sprint and foul before cross","Drop centrally"],correct:0,effect:'stop',certainty:.76},
    {prompt:"{rival} has ball 25 yards out — no one closing. They look up to shoot.",
     opts:["Sprint to close them down","Hold your shape","Back off and track","Shout to a teammate"],correct:0,effect:'stop',certainty:.77},
    {prompt:"{rival} receives pass back to goal in your zone — you're right behind.",
     opts:["Pounce and nick the ball","Back off and give no room to turn","Signal defenders to press","Retreat to cover space"],correct:0,effect:'stop',certainty:.78},
    {prompt:"Long ball drops between your lines — {rival} is favourite to win it.",
     opts:["Attack the ball and head clear","Wait for {rival} to control then tackle","Drop off to protect space","Hold position"],correct:0,effect:'stop',certainty:.75},
    {prompt:"The opposition is switching play — {rival} will receive in acres of space.",
     opts:["Sprint to cut off the switch early","Hold your shape","Track the nearest runner","Tell {mate} to press"],correct:0,effect:'stop',certainty:.77},
    {prompt:"You're on the ball in midfield — two options: {mate} forward or {mate} wide.",
     opts:["Slip {mate} through on goal","Pass wide to the open {mate}","Drive at the defence yourself","Hold up and let play develop"],correct:0,effect:'goal',certainty:.78},
    {prompt:"Corner cleared to edge of box — half volley chance presents itself.",
     opts:["Hit the half volley first-time","Take a touch and drive at goal","Square to {mate}","Head it back in"],correct:0,effect:'goal',certainty:.74},
    {prompt:"{rival} striker drops deep to receive — your chance to intercept.",
     opts:["Follow them and win the ball","Track but give them space","Hold your position and cover","Drop to support defender"],correct:0,effect:'stop',certainty:.76},
    {prompt:"You win a penalty for your team! Step up and take it.",
     opts:[],correct:-1,effect:'goal',certainty:.78,type:'penalty'},
  ],
  defender: [
    {prompt:"{rival} has you 1v1 — driving at pace. Keeper shouts behind you.",
     opts:["Hold ground and stay on feet","Dive in for sliding tackle","Shepherd toward corner","Sprint back centrally"],correct:0,effect:'stop',certainty:.82},
    {prompt:"High ball drops in box — you and {rival} arrive together jumping.",
     opts:["Head it powerfully clear","Punch clear instinctively","Let {keeper} claim it","Shield for a corner"],correct:0,effect:'stop',certainty:.80},
    {prompt:"{rival} cuts inside and shapes to shoot from 20 yards.",
     opts:["Block the shot with your body","Drop and cover far post","Slide tackle them","Step off and call to {keeper}"],correct:0,effect:'stop',certainty:.81},
    {prompt:"{rival} makes a run behind the line — tight offside call.",
     opts:["Hold line and raise your hand","Sprint back to track","Let {keeper} deal with it","Take them out early"],correct:0,effect:'stop',certainty:.79},
    {prompt:"Corner arrives in box — chaos. Ball drops at your feet.",
     opts:["Hack it clear first-time","Take a touch and play short","Head it powerfully clear","Carry it out of danger"],correct:0,effect:'stop',certainty:.83},
    {prompt:"You're last man. {rival} has ball outside box, 1v1 with you.",
     opts:["Dive in to steal ball","Stand off, stall, hold shape","Sprint past to get goal-side","Call {keeper} out"],correct:1,effect:'stop',certainty:.80},
    {prompt:"Ball played over the top — you and {keeper} can both get there.",
     opts:["Call {keeper} off and head clear","Leave it for {keeper}","Head gently back to {keeper}","Chest down and play out"],correct:0,effect:'stop',certainty:.81},
    {prompt:"Cross whipped in — unmarked {rival} at far post.",
     opts:["Step out and intercept cross","Hold tight on {rival} to deny header","Step off to close crosser","Shout and organise"],correct:1,effect:'stop',certainty:.79},
    {prompt:"Under high press — two {rival} players closing you down with the ball.",
     opts:["Quick pass wide to {mate} in space","Hold and ride the press","Hoof it long","Nutmeg the presser and drive out"],correct:0,effect:'stop',certainty:.82},
    {prompt:"{rival} shoots from close range — ball coming right at you.",
     opts:["Throw yourself in front of shot","Jump and head clear","Step aside for {keeper}","Turn and shield"],correct:0,effect:'stop',certainty:.78},
    {prompt:"{rival} striker latches onto loose ball 10 yards out — you're between them and goal.",
     opts:["Block shot with your body","Back off to cover angle","Foul them before shot","Shout to {keeper}"],correct:0,effect:'stop',certainty:.80},
    {prompt:"Corner swung in — three {rival} players crowd the back post.",
     opts:["Attack the ball first","Hold your ground on your zone","Track nearest {rival} runner","Call loudly to {keeper}"],correct:0,effect:'stop',certainty:.76},
    {prompt:"{mate} plays a back pass under pressure — {rival} closes fast.",
     opts:["Clear first-time up pitch","Chest and play wide to {mate}","Dribble past the presser","Let {keeper} take it"],correct:0,effect:'stop',certainty:.79},
    {prompt:"{rival} receives pass with space to shoot from 25 yards.",
     opts:["Sprint out to close shot down","Hold your shape","Back off and track","Signal {mate} to press"],correct:0,effect:'stop',certainty:.78},
    {prompt:"You can step up and intercept a wayward pass intended for {rival}.",
     opts:["Step up decisively","Hold your line","Drop back to cover","Push forward and press"],correct:0,effect:'stop',certainty:.81},
    {prompt:"Chaos in box — {rival} dummies shot and it falls to another attacker.",
     opts:["React fast and slide block","Hold position between them and goal","Foul the second attacker","Shout to {keeper}"],correct:1,effect:'stop',certainty:.79},
    {prompt:"Your keeper is off their line — {rival} tries a chip from 35 yards.",
     opts:["Backpedal immediately to cover","Step forward to close the chip","Hold position in box","Point at your keeper to recover"],correct:0,effect:'stop',certainty:.77},
    {prompt:"{rival} wins corner after your clearance — reorganise quickly.",
     opts:["Pick up the biggest attacker in box","Stay near post","Hold on six-yard line","Hover outside the area"],correct:0,effect:'stop',certainty:.80},
  ],
  gk: [
    {prompt:"A powerful shot rises to your top-left corner from 18 yards.",
     opts:["Dive full-stretch left","Step into line and punch","Hold ground centrally","Tip it up over the bar"],correct:3,effect:'stop',certainty:.79},
    {prompt:"{rival} rounds you after you rushed out — shooting into open net.",
     opts:["Dive desperately right","Get up and sprawl to narrow angle","Take them down for penalty","Scramble back toward goal"],correct:1,effect:'stop',certainty:.76},
    {prompt:"Free kick dipping under your wall.",
     opts:["Dive early to your right","Stay central and react","Trust the wall","Drop quickly to your left"],correct:3,effect:'stop',certainty:.75},
    {prompt:"Penalty awarded against your team. You're the last line of defence.",
     opts:[],correct:-1,effect:'stop',certainty:.35,type:'penalty-save'},
    {prompt:"Corner swings in — three {rival} attackers crowd the far post.",
     opts:["Come decisively and claim ball","Hold your line","Punch it before they reach","Stay and shout to defenders"],correct:0,effect:'stop',certainty:.78},
    {prompt:"Shot deflected wickedly off defender — looping over your head.",
     opts:["Claw at it as it drops","Backpedal and tip it over bar","Punch it over","Trust the crossbar"],correct:1,effect:'stop',certainty:.77},
    {prompt:"Powerful header at the near post — straight at you.",
     opts:["Hold it cleanly","Parry safely to the side","Tip over bar","Catch and redistribute"],correct:0,effect:'stop',certainty:.82},
    {prompt:"Your defender plays a back pass — {rival} closes you down rapidly.",
     opts:["Kick long first-time","Take touch and play wide to {mate}","Try to dribble past","Blast it into the stands"],correct:1,effect:'stop',certainty:.80},
    {prompt:"{rival} latches onto through ball — 1v1 at edge of your box.",
     opts:["Rush out to close the angle","Stay on line and wait","Dive at feet to smother","Back off slowly staying tall"],correct:2,effect:'stop',certainty:.77},
    {prompt:"Cross floats in — three attackers in the box. Come or stay?",
     opts:["Come decisively and claim it","Hold the line and trust defenders","Punch clear under challenge","Shout 'Keeper!' but hold"],correct:0,effect:'stop',certainty:.78},
    {prompt:"{rival} drills low shot to your bottom-left corner from 20 yards.",
     opts:["Dive low and left","Stay central","Push off right foot diving left","React and go right"],correct:2,effect:'stop',certainty:.80},
    {prompt:"{rival} fakes the shot — you're committed. Can you recover?",
     opts:["Plant feet and don't commit","Dive anyway and stretch wide","Fall to cover near post","Shout at defender to cover"],correct:0,effect:'stop',certainty:.74},
    {prompt:"Chip attempt from 30 yards — {rival} tries to lob you!",
     opts:["Backpedal and tip over bar","Come off line to catch","Hold your ground","Punch it clear"],correct:0,effect:'stop',certainty:.76},
    {prompt:"{rival} has free header at back post from 6 yards.",
     opts:["Throw yourself across goal","Dive right to cover","Get in line with header","Shout for defender to block"],correct:0,effect:'stop',certainty:.68},
    {prompt:"Second penalty of the match. Pressure is extreme.",
     opts:[],correct:-1,effect:'stop',certainty:.35,type:'penalty-save'},
    {prompt:"Long-range screamer — top corner, 30 yards out. Pure instinct needed.",
     opts:["Full-stretch dive to corner","Get your body behind it","Punch it away instinctively","Stay central and hope"],correct:0,effect:'stop',certainty:.72},
    {prompt:"Your defence is all over the place — {rival} has an open header 8 yards out.",
     opts:["Sprint off line to close down","Spread yourself wide","Position on near post","Dive to opposite corner"],correct:1,effect:'stop',certainty:.75},
    {prompt:"{rival} takes a swerving shot from outside the box — difficult to track.",
     opts:["Dive to where ball is swerving","Stay central until last moment","Parry it away from danger","Come off line to cut off angle"],correct:1,effect:'stop',certainty:.78},
  ],
};

/* ═══════════════════════════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════════════════════════ */

let G = {};

function resetState() {
  G = {
    player: { name:'', nation:null, pos:'', skill:50, fame:50 },

    // Tournament data
    groups: [],          // 8 groups × 4 teams
    groupStandings: [],  // live standings for player group (group 0)
    otherGroupResults: [], // [2 teams] × 7 (non-player groups top-2)
    groupMatchIdx: 0,    // 0/1/2 for group stage
    phase: 'group',      // 'group' | 'knockout'
    round: 'r16',        // current knockout round

    bracket: {           // knockout bracket data
      r16:   [],  // 8 matches
      qf:    [],  // 4 matches
      sf:    [],  // 2 matches
      final: []   // 1 match
    },
    playerBracketSlot: 0, // which slot in each round the player occupies

    // Current match simulation
    sim: {
      homeTeam: null, awayTeam: null,
      homeGoals: 0, awayGoals: 0,
      minute: 0,
      maxMinutes: 90,
      phase: 'regulation',   // 'regulation' | 'extra-time'
      events: [],             // all pre-generated events sorted by minute
      scenariosTotal: 0,
      scenariosDone: 0,
      paused: false,
      intervalId: null,
      speed: 'normal',
      label: '',
      pendingNext: null,      // what to do after match result dismissed
      momentum: 50,           // 0=away dominated, 100=home dominated, 50=balanced
    },

    // Penalty shootout
    shootout: {
      active: false,
      round: 0,       // 0–4 for first 5, then sudden death
      homeKicks: [],   // true/false
      awayKicks: [],
    },

    // Career stats
    stats: {
      matches: 0,
      goalsScored: 0,
      defensiveStops: 0,
      correct: 0,
      total: 0,
      teamW: 0, teamD: 0, teamL: 0,
      teamGF: 0, teamGA: 0,
      penGoals: 0, penMissed: 0, penSaves: 0,
      assists: 0,
      yellowCards: 0,
      suspended: false,
      roundReached: 'Group Stage',
      groupFinishPos: 0,   // 1 = won group, 2 = runner-up
      wonShootout: false,
      bestMatchGoals: 0,   // highest goals in a single match
    },

    matchHistory: [],
    allGroupFixtures: [],  // all 42 group stage matches (groups B-H) with scorers
    groupAOtherEvents: [], // goal events from Group A non-player matches
    usedScenarioPrompts: new Set(),
    pendingMatch: null,   // { homeTeam, awayTeam, label } queued for pre-match screen
    _groupScoresPopulated: false,
  };
}

/* ═══════════════════════════════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════════════════════════════ */

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = 0 | (Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function rand(lo, hi) { return lo + (0 | (Math.random() * (hi - lo + 1))); }
function pick(arr, n) { return shuffle(arr).slice(0, n); }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function poisson(lambda) {
  if (lambda <= 0) return 0;
  const L = Math.exp(-Math.min(lambda, 10));
  let k = 0, p = 1;
  do { k++; p *= Math.random(); } while (p > L);
  return Math.min(k - 1, 6);
}

function getStrength(name) { return STRENGTH[name] || 65; }

function getSquad(teamName) {
  return SQUADS[teamName] || SQUADS.default;
}

function resolveNames(text, homeTeam, awayTeam) {
  if (!text) return '';
  const hSquad = getSquad(homeTeam.name);
  const aSquad = getSquad(awayTeam.name);
  return text
    .replace(/\{mate\}/g, () => pick(hSquad, 1)[0])
    .replace(/\{rival\}/g, () => pick(aSquad, 1)[0])
    .replace(/\{keeper\}/g, () => aSquad[aSquad.length - 1]);
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  void el.offsetWidth; // force reflow so fadeIn animation replays
  el.classList.add('active');
  window.scrollTo(0, 0);
}

function getScenariosFor(pos) {
  if (['ST','RW','LW'].includes(pos)) return SC.attack;
  if (pos === 'CAM') return SC.cam;
  if (['CM','CDM'].includes(pos)) return SC.mid;
  if (['CB','LB','RB'].includes(pos)) return SC.defender;
  if (pos === 'GK') return SC.gk;
  return SC.attack;
}

function zoneAdjacent(z1, z2) {
  const r1 = (0 | ((z1-1)/3)), c1 = (z1-1)%3;
  const r2 = (0 | ((z2-1)/3)), c2 = (z2-1)%3;
  return Math.abs(r1-r2) + Math.abs(c1-c2) <= 1;
}

/* ═══════════════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════════════ */

window.addEventListener('DOMContentLoaded', () => {
  resetState();
  populateNationDropdown();
  initTheme();

  document.getElementById('btn-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-kickoff').addEventListener('click', onKickoff);
  document.getElementById('btn-start-groups').addEventListener('click', onStartGroups);
  document.getElementById('btn-continue').addEventListener('click', onMatchContinue);
  document.getElementById('btn-bracket-continue').addEventListener('click', onBracketContinue);
  document.getElementById('btn-play-again').addEventListener('click', onPlayAgain);
  document.getElementById('pen-next-btn').addEventListener('click', onPenNextBtn);

  // Pre-match kick-off
  document.getElementById('btn-pm-start').addEventListener('click', () => {
    if (G.pendingMatch) {
      const { homeTeam, awayTeam, label } = G.pendingMatch;
      G.pendingMatch = null;
      beginMatch(homeTeam, awayTeam, label);
    }
  });

  // Hub screen buttons
  document.getElementById('hub-btn-play').addEventListener('click', () => {
    if (_hubActionFn) { const fn = _hubActionFn; _hubActionFn = null; fn(); }
  });
  document.getElementById('hub-btn-table').addEventListener('click', () => {
    const ex = document.getElementById('hub-expand');
    if (!ex.classList.contains('hidden') && ex.dataset.active === 'table') {
      ex.classList.add('hidden'); ex.dataset.active = ''; return;
    }
    ex.dataset.active = 'table';
    ex.classList.remove('hidden');
    renderHubTable(ex);
  });
  document.getElementById('hub-btn-mystats').addEventListener('click', () => {
    const ex = document.getElementById('hub-expand');
    if (!ex.classList.contains('hidden') && ex.dataset.active === 'mystats') {
      ex.classList.add('hidden'); ex.dataset.active = ''; return;
    }
    ex.dataset.active = 'mystats';
    ex.classList.remove('hidden');
    renderHubMyStats(ex);
  });
  document.getElementById('hub-btn-tourn').addEventListener('click', () => {
    const ex = document.getElementById('hub-expand');
    if (!ex.classList.contains('hidden') && ex.dataset.active === 'tourn') {
      ex.classList.add('hidden'); ex.dataset.active = ''; return;
    }
    ex.dataset.active = 'tourn';
    ex.classList.remove('hidden');
    renderHubTournStats(ex);
  });
  document.getElementById('hub-btn-fixtures').addEventListener('click', () => {
    showFixtures('screen-hub');
  });

  document.getElementById('pm-stop-btn').addEventListener('click', handlePowerMeterStop);
  document.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (_pmActive) handlePowerMeterStop();
      else if (_penBarActive) handlePenBarStop();
    }
  });
  document.getElementById('pen-bar-stop').addEventListener('click', handlePenBarStop);

  // Match content tabs
  document.getElementById('match-tabs-bar').addEventListener('click', e => {
    const btn = e.target.closest('.mtab');
    if (btn) switchMatchTab(btn.dataset.tab);
  });

  // Stats screen tabs
  document.querySelector('.stats-tabs-bar').addEventListener('click', e => {
    const btn = e.target.closest('.stab');
    if (btn) switchStatsTab(btn.dataset.stab);
  });

  let _fixturesSimWasRunning = false;
  document.getElementById('btn-open-fixtures').addEventListener('click', () => {
    _fixturesSimWasRunning = !!G.sim.intervalId && !G.sim.paused;
    stopSimulation();
    showFixtures('screen-match');
  });
  document.getElementById('btn-bracket-fixtures').addEventListener('click', () => {
    showFixtures('screen-bracket');
  });
  document.getElementById('btn-fixtures-back').addEventListener('click', () => {
    showScreen(_fixturesFromScreen);
    if (_fixturesFromScreen === 'screen-match' && _fixturesSimWasRunning) {
      startSimulation();
    }
  });
  document.getElementById('btn-mdo-close').addEventListener('click', () => {
    document.getElementById('match-detail-overlay').classList.add('hidden');
  });

  document.getElementById('speed-controls').addEventListener('click', e => {
    const btn = e.target.closest('.speed-btn');
    if (!btn) return;
    const speed = btn.dataset.speed;
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', b.dataset.speed === speed));
    G.sim.speed = speed;
    if (G.sim.intervalId) {
      stopSimulation();
      if (!G.sim.paused) startSimulation();
    }
  });

  document.querySelectorAll('.gz').forEach(btn => {
    btn.addEventListener('click', () => handleZoneClick(+btn.dataset.zone));
  });
});

function populateNationDropdown() {
  const sel = document.getElementById('player-nation');
  [...NATIONS].sort((a,b) => a.name.localeCompare(b.name)).forEach(n => {
    const opt = document.createElement('option');
    opt.value = n.name;
    opt.textContent = `${n.flag}  ${n.name}`;
    sel.appendChild(opt);
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   THEME
═══════════════════════════════════════════════════════════════════════ */

function initTheme() {
  const saved = localStorage.getItem('wcs-theme') || 'dark';
  const isLight = saved === 'light';
  document.documentElement.dataset.theme = isLight ? 'light' : '';
  document.getElementById('btn-theme').textContent = isLight ? '🌙' : '☀️';
}

function toggleTheme() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const next = isLight ? 'dark' : 'light';
  document.documentElement.dataset.theme = next === 'light' ? 'light' : '';
  localStorage.setItem('wcs-theme', next);
  document.getElementById('btn-theme').textContent = next === 'light' ? '🌙' : '☀️';
}

/* ═══════════════════════════════════════════════════════════════════════
   PRE-MATCH PREVIEW SCREEN
═══════════════════════════════════════════════════════════════════════ */

function showPreMatch(homeTeam, awayTeam, label) {
  G.pendingMatch = { homeTeam, awayTeam, label };

  const hStr = getStrength(homeTeam.name);
  const aStr = getStrength(awayTeam.name);

  document.getElementById('pm-round-badge').textContent = label;
  document.getElementById('pm-home-flag').textContent   = homeTeam.flag;
  document.getElementById('pm-home-name').textContent   = homeTeam.name;
  document.getElementById('pm-away-flag').textContent   = awayTeam.flag;
  document.getElementById('pm-away-name').textContent   = awayTeam.name;
  document.getElementById('pm-home-bar').style.width    = `${hStr}%`;
  document.getElementById('pm-away-bar').style.width    = `${aStr}%`;
  document.getElementById('pm-home-str').textContent    = hStr;
  document.getElementById('pm-away-str').textContent    = aStr;

  const diff = hStr - aStr;
  const verdictEl = document.getElementById('pm-verdict');
  if (Math.abs(diff) <= 5) {
    verdictEl.textContent  = '⚖️ Evenly Matched';
    verdictEl.className    = 'pm-verdict even';
  } else if (diff > 0) {
    verdictEl.textContent  = '⭐ You Are Favourites';
    verdictEl.className    = 'pm-verdict fav';
  } else {
    verdictEl.textContent  = '🔥 You Are Underdogs';
    verdictEl.className    = 'pm-verdict underdog';
  }

  _populatePMObjectives(homeTeam, awayTeam, hStr, aStr);
  _populatePMIntel(awayTeam, aStr);
  _populatePMConditions();

  // Suspension banner
  const suspEl = document.getElementById('pm-suspension-banner');
  if (suspEl) {
    if (G.stats.suspended) {
      suspEl.textContent = '🟨🟨 You are SUSPENDED this match — no decisions, match auto-simulates.';
      suspEl.classList.remove('hidden');
    } else {
      suspEl.classList.add('hidden');
    }
  }

  const recent = G.matchHistory.slice(-3);
  const formSection = document.getElementById('pm-form-section');
  if (recent.length === 0) {
    formSection.classList.add('hidden');
  } else {
    formSection.classList.remove('hidden');
    document.getElementById('pm-form-body').innerHTML = recent.map(m => {
      const cls = m.result === 'win' ? 'win' : m.result === 'loss' ? 'loss' : 'draw';
      const ltr = m.result === 'win' ? 'W'  : m.result === 'loss' ? 'L'   : 'D';
      return `<div class="pm-form-entry">
        <div class="pm-form-dot ${cls}"></div>
        <span class="pm-form-result ${cls}">${ltr}</span>
        <span class="pm-form-score">${m.homeGoals}–${m.awayGoals} vs ${m.away.flag} ${m.away.name}</span>
      </div>`;
    }).join('');
  }

  showScreen('screen-prematch');
}

function _populatePMObjectives(homeTeam, awayTeam, hStr, aStr) {
  const pos = G.player.pos;
  const isAtk = ['ST','RW','LW','CAM'].includes(pos);
  const isDef = ['CB','LB','RB','CDM'].includes(pos);
  const isGK  = pos === 'GK';

  const objs = [{ icon:'⚽', text:'Win the match', pts:'+Skill +Fame' }];
  if (isAtk)         objs.push({ icon:'🎯', text:'Score at least 1 goal', pts:'+Skill' });
  else if (isDef || isGK) objs.push({ icon:'🛡️', text:'Keep a clean sheet', pts:'+Skill' });
  else               objs.push({ icon:'⭐', text:'Make 2+ correct decisions', pts:'+Skill' });
  if (aStr - hStr > 8) objs.push({ icon:'🔥', text:`Upset ${awayTeam.name}`, pts:'+Fame Bonus' });
  else                 objs.push({ icon:'💪', text:'Get all decisions right', pts:'+Skill Bonus' });

  document.getElementById('pm-objectives').innerHTML = objs.map(o =>
    `<div class="pm-obj-item">
      <span class="pm-obj-icon">${o.icon}</span>
      <span class="pm-obj-text">${o.text}</span>
      <span class="pm-obj-pts">${o.pts}</span>
    </div>`
  ).join('');
}

function _populatePMIntel(awayTeam, aStr) {
  const hStr   = getStrength(G.player.nation.name);
  const squad  = getSquad(awayTeam.name);
  const threat = aStr >= 85 ? 'Very High 🔴' : aStr >= 75 ? 'High 🟠' : aStr >= 65 ? 'Medium 🟡' : 'Low 🟢';
  const style  = aStr >= 85 ? 'High Press & Pace' : aStr >= 75 ? 'Counter-Attack' : 'Compact & Defensive';

  const diff = hStr - aStr;
  let oppLabel, oppColor;
  if      (diff >=  25) { oppLabel = 'Very High — expect 4-5 chances';  oppColor = '#4caf50'; }
  else if (diff >=  10) { oppLabel = 'High — expect 3-4 chances';       oppColor = '#8bc34a'; }
  else if (diff >=  -9) { oppLabel = 'Moderate — expect 2-3 chances';   oppColor = '#ffc107'; }
  else if (diff >= -24) { oppLabel = 'Low — expect 1-2 chances';        oppColor = '#ff9800'; }
  else                  { oppLabel = 'Very Low — expect 0-1 chances';   oppColor = '#f44336'; }

  const intel = [
    { key:'Rating',      val:`${aStr} / 100` },
    { key:'Threat',      val:threat },
    { key:'Play Style',  val:style },
    { key:'Your Chances',val:`<span style="color:${oppColor};font-weight:700">${oppLabel}</span>` },
    { key:'Key Player',  val:squad[0] },
    { key:'GK',          val:squad[squad.length - 1] },
  ];

  document.getElementById('pm-intel').innerHTML = intel.map(i =>
    `<div class="pm-intel-item">
      <span class="pm-intel-key">${i.key}</span>
      <span class="pm-intel-val">${i.val}</span>
    </div>`
  ).join('');
}

const _STADIUMS = [
  'Lusail Iconic Stadium','Al Bayt Stadium','Education City Stadium',
  'Ahmad Bin Ali Stadium','Al Janoub Stadium','Stadium 974',
  'MetLife Stadium','SoFi Stadium','AT&T Stadium','Levi\'s Stadium',
  'Rose Bowl','Arrowhead Stadium','Gillette Stadium','Hard Rock Stadium',
  'Lincoln Financial Field','Camping World Stadium',
];
const _WEATHER_CONDITIONS = [
  { icon:'☀️', label:'Clear skies', temp:'28°C', effect:'' },
  { icon:'🌤️', label:'Partly cloudy', temp:'22°C', effect:'' },
  { icon:'⛅', label:'Overcast', temp:'18°C', effect:'' },
  { icon:'🌧️', label:'Rain', temp:'15°C', effect:'Slippery pitch — passes harder to execute' },
  { icon:'🌩️', label:'Thunderstorm', temp:'14°C', effect:'Difficult conditions — unpredictable play' },
  { icon:'🌡️', label:'Extreme heat', temp:'37°C', effect:'High fatigue — momentum swings bigger' },
  { icon:'🌬️', label:'Strong wind', temp:'16°C', effect:'Long passes affected — stay tight' },
];

function _populatePMConditions() {
  const stadium = _STADIUMS[Math.floor(Math.random() * _STADIUMS.length)];
  const weather = _WEATHER_CONDITIONS[Math.floor(Math.random() * _WEATHER_CONDITIONS.length)];
  const el = document.getElementById('pm-conditions');
  if (!el) return;
  el.innerHTML = `
    <div class="pm-cond-row"><span class="pm-cond-icon">🏟️</span><span class="pm-cond-text">${stadium}</span></div>
    <div class="pm-cond-row">
      <span class="pm-cond-icon">${weather.icon}</span>
      <span class="pm-cond-text">${weather.label} · ${weather.temp}</span>
    </div>
    ${weather.effect ? `<div class="pm-cond-effect">${weather.effect}</div>` : ''}`;
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH CONTENT TABS
═══════════════════════════════════════════════════════════════════════ */

function switchMatchTab(tabId) {
  document.querySelectorAll('.mtab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  ['timeline','live-stats','live-table'].forEach(id => {
    document.getElementById(`mtab-${id}`).classList.toggle('hidden', id !== tabId);
  });
  if (tabId === 'live-stats') renderLiveStats();
  if (tabId === 'live-table') renderLiveTable();
}

function renderLiveStats() {
  const panel = document.getElementById('live-stats-panel');
  if (!panel || !G.sim.homeTeam) return;

  const h = G.sim.homeTeam;
  const a = G.sim.awayTeam;
  const hStr = getStrength(h.name);
  const aStr = getStrength(a.name);
  const totalStr = hStr + aStr;
  const elapsed = Math.min(G.sim.minute / 90, 1);

  const homePoss = clamp(Math.round((hStr / totalStr) * 100), 33, 67);
  const awayPoss = 100 - homePoss;

  const baseH = 4 + Math.round((hStr - 65) * 0.1);
  const baseA = 4 + Math.round((aStr - 65) * 0.1);
  const homeShots = G.sim.homeGoals + clamp(Math.round(elapsed * baseH), 0, 18);
  const awayShots = G.sim.awayGoals + clamp(Math.round(elapsed * baseA), 0, 18);
  const homeSOT   = Math.max(G.sim.homeGoals, Math.round(homeShots * 0.48));
  const awaySOT   = Math.max(G.sim.awayGoals, Math.round(awayShots * 0.48));

  function statRow(label, hVal, aVal, isPct) {
    const total = hVal + aVal;
    const hW = total > 0 ? Math.round((hVal / total) * 100) : (isPct ? hVal : 50);
    const aW = 100 - hW;
    return `<div class="ls-row">
      <div class="ls-bar-row">
        <span class="ls-val">${hVal}${isPct ? '%' : ''}</span>
        <div class="ls-bar-track">
          <div class="ls-bar-home" style="width:${isPct ? hVal : hW}%"></div>
          <div class="ls-bar-away" style="width:${isPct ? aVal : aW}%"></div>
        </div>
        <span class="ls-val right">${aVal}${isPct ? '%' : ''}</span>
      </div>
      <div class="ls-label">${label}</div>
    </div>`;
  }

  panel.innerHTML = `
    <div class="ls-title">Live Match Statistics · ${G.sim.minute}'</div>
    <div class="ls-team-headers">
      <span class="ls-team-hdr">${h.flag} ${h.name}</span>
      <span class="ls-team-hdr">${a.flag} ${a.name}</span>
    </div>
    ${statRow('Possession', homePoss, awayPoss, true)}
    ${statRow('Shots', homeShots, awayShots, false)}
    ${statRow('On Target', homeSOT, awaySOT, false)}
    ${statRow('Goals', G.sim.homeGoals, G.sim.awayGoals, false)}
  `;
}

function renderLiveTable() {
  const panel = document.getElementById('live-table-panel');
  if (!panel) return;

  if (G.phase === 'group') {
    const sorted = [...G.groupStandings].sort((a, b) =>
      b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf
    );
    const playerName = G.player.nation.name;
    const rows = sorted.map((t, i) => {
      const isPlayer = t.name === playerName;
      const cls = isPlayer ? 'lt-player' : (i < 2 ? 'lt-advance' : 'lt-out');
      const gd = t.gf - t.ga;
      return `<tr class="${cls}">
        <td class="lt-pos">${i + 1}</td>
        <td>${t.flag}</td>
        <td>${t.name}</td>
        <td class="lt-num">${t.pts}</td>
        <td class="lt-num">${t.gf}</td>
        <td class="lt-num">${t.ga}</td>
        <td class="lt-num">${gd >= 0 ? '+' : ''}${gd}</td>
      </tr>`;
    }).join('');

    panel.innerHTML = `
      <div class="lt-title">Group A — Live Standings</div>
      <table class="lt-table">
        <tr><th></th><th></th><th>Team</th><th class="r">Pts</th><th class="r">GF</th><th class="r">GA</th><th class="r">GD</th></tr>
        ${rows}
      </table>
      <div style="font-size:0.7rem;color:var(--muted);margin-top:8px;text-align:center">🟢 Top 2 advance to Round of 16</div>
    `;
  } else {
    const labels = { r16:'Round of 16', qf:'Quarter-Final', sf:'Semi-Final', final:'The Final' };
    const rounds = ['r16', 'qf', 'sf', 'final'];
    const curIdx = rounds.indexOf(G.round);
    panel.innerHTML = `
      <div class="lt-title">Your Knockout Journey</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${rounds.map((r, i) => {
          const done = i < curIdx;
          const active = i === curIdx;
          return `<div style="flex:1;min-width:72px;text-align:center;padding:10px 4px;
            background:${active ? 'rgba(245,183,49,.1)' : 'var(--surface-2)'};
            border:1px solid ${active ? 'var(--gold)' : 'var(--border)'};
            border-radius:var(--radius-sm);opacity:${i > curIdx ? 0.38 : 1}">
            <div style="font-size:0.66rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:${active ? 'var(--gold)' : 'var(--muted)'}">${labels[r].replace(' of 16','16')}</div>
            <div style="font-size:1rem;margin-top:4px">${done ? '✅' : active ? G.player.nation.flag : '–'}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="lt-knockout-info">Currently playing: ${labels[G.round]}</div>
    `;
  }
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH NEWS GENERATOR
═══════════════════════════════════════════════════════════════════════ */

function generateMatchNews(resultType, homeGoals, awayGoals, ms) {
  const name  = G.player.name;
  const home  = G.sim.homeTeam.name;
  const away  = G.sim.awayTeam.name;
  const diff  = homeGoals - awayGoals;
  const pGoals = ms.goals + ms.penGoals;
  const lines = [];

  if (resultType === 'win') {
    if (diff >= 3)      lines.push(`${home} put on a show — dominant ${homeGoals}–${awayGoals} victory stuns ${away}`);
    else if (diff === 1) lines.push(`Nail-biting finish as ${home} edge ${away} ${homeGoals}–${awayGoals}`);
    else                lines.push(`${home} seal vital win against ${away} ${homeGoals}–${awayGoals}`);
  } else if (resultType === 'loss') {
    if (Math.abs(diff) >= 3) lines.push(`Difficult day — ${away} outclass ${home} ${awayGoals}–${homeGoals}`);
    else                     lines.push(`Narrow defeat: ${away} advance at ${home}'s expense`);
  } else {
    lines.push(`It ends ${homeGoals}–${awayGoals} — ${home} and ${away} share the points`);
  }

  if (pGoals >= 3)       lines.push(`⭐ Hat-trick hero! ${name} writes their name in history with stunning treble`);
  else if (pGoals === 2) lines.push(`⭐ Brace from ${name} — world class on the big stage`);
  else if (pGoals === 1) lines.push(`⭐ ${name}'s goal proves decisive in the final reckoning`);
  else if (ms.penSaves >= 1) lines.push(`⭐ ${name} saves the penalty — the crowd goes absolutely wild`);
  else if (ms.stops >= 3)    lines.push(`⭐ Defensive heroics from ${name} — ${ms.stops} crucial stops`);
  else if (ms.correct >= 3 && resultType === 'win') lines.push(`⭐ Tactically brilliant — ${name}'s decision-making earns plaudits`);

  return lines.slice(0, 2);
}

/* ═══════════════════════════════════════════════════════════════════════
   STATS SCREEN TABS
═══════════════════════════════════════════════════════════════════════ */

function switchStatsTab(tabId) {
  document.querySelectorAll('.stab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.stab === tabId);
  });
  ['overview','history','achievements'].forEach(id => {
    document.getElementById(`stab-${id}`).classList.toggle('hidden', id !== tabId);
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   PLAYER CREATION
═══════════════════════════════════════════════════════════════════════ */

function onKickoff() {
  const name = document.getElementById('player-name').value.trim();
  const nationName = document.getElementById('player-nation').value;
  const pos = document.getElementById('player-pos').value;
  if (!name) { document.getElementById('player-name').focus(); return; }
  const nation = NATIONS.find(n => n.name === nationName);
  G.player = { name, nation, pos, skill: 50, fame: 50 };
  setupTournament();
  renderGroupDraw();
  showScreen('screen-draw');
}

/* ═══════════════════════════════════════════════════════════════════════
   TOURNAMENT SETUP
═══════════════════════════════════════════════════════════════════════ */

function setupTournament() {
  const player = G.player.nation;
  const others = shuffle(NATIONS.filter(n => n.name !== player.name));

  // Group 0 = player's group
  G.groups = [];
  G.groups.push([player, ...others.splice(0, 3)]);
  for (let i = 0; i < 7; i++) G.groups.push(others.splice(0, 4));

  // Init standings for player group
  G.groupStandings = G.groups[0].map(n => ({ ...n, pts:0, gf:0, ga:0 }));

  // Simulate non-player groups (get top-2 from each)
  const letters = 'ABCDEFGH';
  G.otherGroupResults = [];
  G.allGroupFixtures = [];
  for (let g = 1; g < 8; g++) {
    const teams = G.groups[g].map(n => ({ ...n, pts:0, gf:0, ga:0 }));
    const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
    const pairMatchday = [1, 2, 3, 3, 2, 1]; // which matchday each pair belongs to
    pairs.forEach(([a,b], pi) => {
      const ag = rand(0,3), bg = rand(0,3);
      teams[a].gf += ag; teams[a].ga += bg;
      teams[b].gf += bg; teams[b].ga += ag;
      if (ag > bg) teams[a].pts += 3;
      else if (ag === bg) { teams[a].pts += 1; teams[b].pts += 1; }
      else teams[b].pts += 3;
      G.allGroupFixtures.push({
        group: letters[g],
        home: teams[a], away: teams[b],
        homeScore: ag, awayScore: bg,
        scorers: generateGoalEvents(teams[a], ag, teams[b], bg),
        playerMatch: false,
        matchday: pairMatchday[pi],
      });
    });
    const sorted = [...teams].sort((a,b) => b.pts - a.pts || (b.gf-b.ga) - (a.gf-a.ga));
    G.otherGroupResults.push(sorted); // all 4 sorted; [0]=1st, [1]=2nd used for bracket
  }

}

function renderGroupDraw() {
  const letters = 'ABCDEFGH';
  const grid = document.getElementById('groups-grid');
  grid.innerHTML = '';
  G.groups.forEach((group, gi) => {
    const card = document.createElement('div');
    card.className = 'group-card' + (gi === 0 ? ' player-group' : '');
    const title = document.createElement('h4');
    title.textContent = `Group ${letters[gi]}`;
    card.appendChild(title);
    group.forEach(team => {
      const row = document.createElement('div');
      const isP = team.name === G.player.nation.name;
      row.className = 'group-team' + (isP ? ' is-player' : '');
      row.innerHTML = `<span class="g-flag">${team.flag}</span><span>${team.name}</span>`;
      card.appendChild(row);
    });
    grid.appendChild(card);
  });
  document.getElementById('draw-subtitle').textContent =
    `You are playing for ${G.player.nation.flag} ${G.player.nation.name} — Group A`;
}

/* ═══════════════════════════════════════════════════════════════════════
   GROUP STAGE
═══════════════════════════════════════════════════════════════════════ */

function onStartGroups() {
  G.groupMatchIdx = 0;
  G.phase = 'group';
  startNextGroupMatch();
}

function startNextGroupMatch() {
  const group = G.groups[0];
  const opponents = group.filter(n => n.name !== G.player.nation.name);
  const opponent = opponents[G.groupMatchIdx];
  const label = `Group A — Match ${G.groupMatchIdx + 1} of 3`;
  G.pendingMatch = { homeTeam: G.player.nation, awayTeam: opponent, label };
  showHub(() => showPreMatch(G.player.nation, opponent, label));
}

function updateGroupStandings(homeGoals, awayGoals, opponentName) {
  const ps = G.groupStandings.find(t => t.name === G.player.nation.name);
  const os = G.groupStandings.find(t => t.name === opponentName);
  if (!ps || !os) return;
  ps.gf += homeGoals; ps.ga += awayGoals;
  os.gf += awayGoals; os.ga += homeGoals;
  if (homeGoals > awayGoals) { ps.pts += 3; }
  else if (homeGoals === awayGoals) { ps.pts += 1; os.pts += 1; }
  else { os.pts += 3; }
}

function simulateGroupMatchdayOther(matchdayIdx) {
  // One concurrent non-player match per matchday:
  //  MD0: nonPlayer[1] vs nonPlayer[2]
  //  MD1: nonPlayer[0] vs nonPlayer[2]
  //  MD2: nonPlayer[0] vs nonPlayer[1]
  const pairsByMD = [[1,2],[0,2],[0,1]];
  const pair = pairsByMD[matchdayIdx];
  if (!pair) return;
  const [a, b] = pair;
  const group = G.groups[0];
  const nonPlayer = group.filter(n => n.name !== G.player.nation.name);
  if (nonPlayer.length < 3) return;

  const ag = rand(0,2), bg = rand(0,2);
  const sa = G.groupStandings.find(t => t.name === nonPlayer[a].name);
  const sb = G.groupStandings.find(t => t.name === nonPlayer[b].name);
  if (!sa || !sb) return;
  sa.gf += ag; sa.ga += bg;
  sb.gf += bg; sb.ga += ag;
  if (ag > bg) sa.pts += 3;
  else if (ag === bg) { sa.pts += 1; sb.pts += 1; }
  else sb.pts += 3;
  const events = generateGoalEvents(nonPlayer[a], ag, nonPlayer[b], bg);
  G.groupAOtherEvents.push(...events);
}

function getGroupStandingsSorted() {
  return [...G.groupStandings].sort((a,b) => b.pts - a.pts || (b.gf-b.ga)-(a.gf-a.ga));
}

function showGroupResult() {
  G._groupScoresPopulated = true;

  const sorted = getGroupStandingsSorted();
  const playerPos = sorted.findIndex(t => t.name === G.player.nation.name);
  const advances = playerPos < 2;

  const overlay = document.getElementById('match-result-overlay');
  const inner   = document.getElementById('mro-inner');

  document.getElementById('mro-match-stats').classList.add('hidden');
  document.getElementById('mro-rating').classList.add('hidden');
  document.getElementById('mro-news').classList.add('hidden');
  document.getElementById('mro-icon').textContent = advances ? '✅' : '❌';
  const headEl = document.getElementById('mro-headline');
  headEl.textContent = advances ? 'Group Stage Complete' : 'Eliminated';
  headEl.className   = 'mro-headline ' + (advances ? 'win' : 'loss');
  document.getElementById('mro-score').textContent = '';
  document.getElementById('mro-detail').textContent = advances
    ? `${G.player.nation.name} finish ${['1st','2nd'][playerPos]} in Group A and advance to the Round of 16.`
    : `${G.player.nation.name} finish ${['3rd','4th'][playerPos-2]} and are eliminated from the tournament.`;

  // Inject standings table
  const prev = inner.querySelector('.group-standing-table');
  if (prev) prev.remove();
  const table = document.createElement('table');
  table.className = 'group-standing-table';
  table.innerHTML = `<thead><tr><th>Team</th><th>Pts</th><th>GF</th><th>GA</th><th>GD</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  sorted.forEach((t,i) => {
    const isP = t.name === G.player.nation.name;
    const tr = document.createElement('tr');
    tr.className = isP ? 'player-row' : (i < 2 ? 'advance-row' : 'eliminate-row');
    tr.innerHTML = `<td><span class="table-flag">${t.flag}</span>${t.name}</td>
      <td>${t.pts}</td><td>${t.gf}</td><td>${t.ga}</td><td>${t.gf-t.ga}</td>`;
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  document.getElementById('mro-detail').after(table);

  // Show the player's 3 group match scores above the standings table
  const groupMatches = G.matchHistory.filter(m => m.label && m.label.startsWith('Group A'));
  if (groupMatches.length > 0) {
    const matchSummary = document.createElement('div');
    matchSummary.className = 'group-match-summary';
    matchSummary.innerHTML = '<div class="gms-title">Your Group Matches</div>' +
      groupMatches.map(m => {
        const rCls = m.result === 'win' ? 'green' : m.result === 'loss' ? 'red' : 'gold';
        const rLbl = m.result === 'win' ? 'W' : m.result === 'loss' ? 'L' : 'D';
        return `<div class="gms-row">
          <span class="gms-badge ${rCls}">${rLbl}</span>
          <span class="gms-score">${m.home.flag} ${m.homeGoals} – ${m.awayGoals} ${m.away.flag}</span>
          <span class="gms-opp">${m.away.name}</span>
        </div>`;
      }).join('');
    document.getElementById('mro-detail').after(matchSummary);
  }

  // All groups section
  const prev2 = inner.querySelector('.all-groups-section');
  if (prev2) prev2.remove();
  const letters = 'ABCDEFGH';
  const allGroupsDiv = document.createElement('div');
  allGroupsDiv.className = 'all-groups-section';
  allGroupsDiv.innerHTML = '<div class="ags-title">All Group Standings</div>';
  // Group A = player's group, use live standings
  const allGroups = [getGroupStandingsSorted(), ...G.otherGroupResults];
  allGroups.forEach((teams, gi) => {
    const grpEl = document.createElement('div');
    grpEl.className = 'ags-group';
    const playerNation = G.player.nation.name;
    grpEl.innerHTML = `<div class="ags-group-label">Group ${letters[gi]}</div>` +
      teams.map((t, rank) => {
        const isP = t.name === playerNation;
        const adv = rank < 2 ? 'ags-advance' : 'ags-out';
        return `<div class="ags-row ${adv}${isP ? ' ags-player' : ''}">
          <span class="ags-flag">${t.flag}</span>
          <span class="ags-name">${t.name}</span>
          <span class="ags-pts">${t.pts}pts</span>
        </div>`;
      }).join('');
    allGroupsDiv.appendChild(grpEl);
  });
  inner.appendChild(allGroupsDiv);

  const btnEl = document.getElementById('btn-continue');
  if (advances) {
    G.phase = 'knockout';
    G.round = 'r16';
    G.stats.roundReached = 'Round of 16';
    buildBracket(playerPos, sorted);
    overlay.dataset.next = 'to-r16';
    btnEl.textContent = 'Round of 16 →';
  } else {
    overlay.dataset.next = 'eliminated';
    btnEl.textContent = 'See My Stats';
  }
  overlay.classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════════════════════════
   KNOCKOUT BRACKET
═══════════════════════════════════════════════════════════════════════ */

const ROUND_ORDER = ['r16','qf','sf','final'];
const ROUND_LABELS = { r16:'Round of 16', qf:'Quarter-Final', sf:'Semi-Final', final:'The Final' };

function buildBracket(playerGroupPos, sorted) {
  G.stats.groupFinishPos = playerGroupPos + 1; // 1 = won group, 2 = runner-up
  // Player is group A. Standard WC pairing: 1A vs 2B, 2A vs 1B.
  // Other pairs: 1C vs 2D, 1D vs 2C, 1E vs 2F, 1F vs 2E, 1G vs 2H, 1H vs 2G
  const groupAFirst  = sorted[0];
  const groupASecond = sorted[1];
  const groupBFirst  = G.otherGroupResults[0][0];
  const groupBSecond = G.otherGroupResults[0][1];

  let playerVs;
  if (playerGroupPos === 0) {
    // Player finished 1st → faces 2nd of group B
    playerVs = groupBSecond;
    G.playerBracketSlot = 0;
  } else {
    // Player finished 2nd → faces 1st of group B
    playerVs = groupBFirst;
    G.playerBracketSlot = 1;
  }

  // Build all 8 R16 matches
  G.bracket.r16 = [];
  // Match 0: 1A vs 2B (player might be here)
  const r16m0home = groupAFirst;
  const r16m0away = groupBSecond;
  G.bracket.r16.push({ home:r16m0home, away:r16m0away, homeScore:null, awayScore:null, played:false,
    playerMatch: G.player.nation.name === r16m0home.name || G.player.nation.name === r16m0away.name });
  // Match 1: 2A vs 1B
  G.bracket.r16.push({ home:groupASecond, away:groupBFirst, homeScore:null, awayScore:null, played:false,
    playerMatch: G.player.nation.name === groupASecond.name || G.player.nation.name === groupBFirst.name });
  // Matches 2-7: WC R16 pairings (1C vs 2D, 1D vs 2C, 1E vs 2F, 1F vs 2E, 1G vs 2H, 1H vs 2G)
  // otherGroupResults indices: 0=B, 1=C, 2=D, 3=E, 4=F, 5=G, 6=H
  const gpairs = [[1,2],[2,1],[3,4],[4,3],[5,6],[6,5]];
  gpairs.forEach(([g1, g2]) => {
    const h = G.otherGroupResults[g1][0];  // 1st place
    const a = G.otherGroupResults[g2][1];  // 2nd place
    G.bracket.r16.push({ home:h, away:a, homeScore:null, awayScore:null, played:false, playerMatch:false });
  });
  // Simulate all non-player R16 matches now
  G.bracket.r16.forEach(m => {
    if (!m.playerMatch) simulateBracketMatch(m);
  });

  // QF, SF, Final will be built as rounds are revealed
  G.bracket.qf = [];
  G.bracket.sf = [];
  G.bracket.final = [];
}

function simulateBracketMatch(m) {
  const hStr = getStrength(m.home.name), aStr = getStrength(m.away.name);
  const hLambda = Math.max(0.3, 1.1 + (hStr - aStr) / 35);
  const aLambda = Math.max(0.3, 1.1 + (aStr - hStr) / 35);
  m.homeScore = poisson(hLambda);
  m.awayScore = poisson(aLambda);
  // Knockout: if draw → random winner via penalties (reflected in score)
  if (m.homeScore === m.awayScore) {
    if (Math.random() > 0.5) m.homeScore++; else m.awayScore++;
  }
  m.scorers = generateGoalEvents(m.home, m.homeScore, m.away, m.awayScore);
  m.played = true;
}

function getR16Winner(matchIdx) {
  const m = G.bracket.r16[matchIdx];
  if (!m || !m.played) return null;
  return m.homeScore >= m.awayScore ? m.home : m.away;
}
function getQFWinner(matchIdx) {
  const m = G.bracket.qf[matchIdx];
  if (!m || !m.played) return null;
  return m.homeScore >= m.awayScore ? m.home : m.away;
}
function getSFWinner(matchIdx) {
  const m = G.bracket.sf[matchIdx];
  if (!m || !m.played) return null;
  return m.homeScore >= m.awayScore ? m.home : m.away;
}

function buildQFBracket() {
  G.bracket.qf = [];
  for (let i = 0; i < 4; i++) {
    const h = getR16Winner(i * 2);
    const a = getR16Winner(i * 2 + 1);
    if (!h || !a) continue;
    const isPlayer = G.player.nation.name === h.name || G.player.nation.name === a.name;
    const m = { home:h, away:a, homeScore:null, awayScore:null, played:false, playerMatch:isPlayer };
    if (!isPlayer) simulateBracketMatch(m);
    G.bracket.qf.push(m);
  }
}
function buildSFBracket() {
  G.bracket.sf = [];
  for (let i = 0; i < 2; i++) {
    const h = getQFWinner(i * 2);
    const a = getQFWinner(i * 2 + 1);
    if (!h || !a) continue;
    const isPlayer = G.player.nation.name === h.name || G.player.nation.name === a.name;
    const m = { home:h, away:a, homeScore:null, awayScore:null, played:false, playerMatch:isPlayer };
    if (!isPlayer) simulateBracketMatch(m);
    G.bracket.sf.push(m);
  }
}
function buildFinalBracket() {
  const h = getSFWinner(0);
  const a = getSFWinner(1);
  if (!h || !a) return;
  const isPlayer = G.player.nation.name === h.name || G.player.nation.name === a.name;
  const m = { home:h, away:a, homeScore:null, awayScore:null, played:false, playerMatch:isPlayer };
  if (!isPlayer) simulateBracketMatch(m);
  G.bracket.final = [m];
}

function markPlayerMatchResult(round, homeGoals, awayGoals) {
  const arr = G.bracket[round];
  const m = arr.find(x => x.playerMatch);
  if (!m) return;
  // beginMatch always puts player as home team, so homeGoals = player goals.
  // But in the bracket the player may be m.away — flip scores if so.
  if (m.home.name === G.player.nation.name) {
    m.homeScore = homeGoals; m.awayScore = awayGoals;
  } else {
    m.homeScore = awayGoals; m.awayScore = homeGoals;
  }
  m.played = true;
}

function startKnockoutMatch() {
  const label = ROUND_LABELS[G.round];
  G.stats.roundReached = label;

  // Find the player's match in this round's bracket
  const arr = G.bracket[G.round];
  const playerMatch = arr.find(m => m.playerMatch);
  let opponent;
  if (playerMatch) {
    opponent = playerMatch.home.name === G.player.nation.name ? playerMatch.away : playerMatch.home;
  } else {
    // Fallback: random opponent
    const used = G.groups[0].map(n => n.name);
    const pool = NATIONS.filter(n => !used.includes(n.name));
    opponent = shuffle(pool)[0];
  }
  G.pendingMatch = { homeTeam: G.player.nation, awayTeam: opponent, label };
  showHub(() => showPreMatch(G.player.nation, opponent, label));
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH ENGINE
═══════════════════════════════════════════════════════════════════════ */

function beginMatch(homeTeam, awayTeam, label) {
  stopSimulation();

  // Clear timeline
  const tl = document.getElementById('event-timeline');
  tl.innerHTML = '<p class="timeline-empty">Waiting for kick-off…</p>';

  document.getElementById('scenario-overlay').classList.add('hidden');
  document.getElementById('match-result-overlay').classList.add('hidden');
  document.getElementById('mro-rating').classList.add('hidden');
  document.getElementById('mro-news').classList.add('hidden');
  document.getElementById('live-stats-panel').innerHTML = '';
  document.getElementById('live-table-panel').innerHTML = '';
  switchMatchTab('timeline');
  const mroInner = document.getElementById('mro-inner');
  mroInner.querySelector('.group-standing-table') && mroInner.querySelector('.group-standing-table').remove();
  mroInner.querySelector('.group-match-summary')  && mroInner.querySelector('.group-match-summary').remove();
  mroInner.querySelector('.all-groups-section')   && mroInner.querySelector('.all-groups-section').remove();
  updateFormDots();

  const events = generateMatchEvents(homeTeam, awayTeam);

  G.sim = {
    homeTeam, awayTeam,
    homeGoals: 0, awayGoals: 0,
    minute: 0,
    maxMinutes: 90,
    phase: 'regulation',
    events,
    scenariosTotal: G.stats.suspended ? 0 : events.filter(e => e.type === 'player-scenario').length,
    scenariosDone: 0,
    paused: false,
    intervalId: null,
    speed: G.sim.speed || 'normal',
    label,
    pendingNext: null,
    momentum: 50,           // 0=away dominated, 100=home dominated, 50=balanced
    matchStats: { goals:0, stops:0, penGoals:0, penSaves:0, correct:0, total:0, perfectMoments:0, poorMoments:0, rating:5 },
    playerGoals: [],  // { minute, scorer } entries for fixtures display
  };

  document.getElementById('match-round-label').textContent = label;
  document.getElementById('sb-home-flag').textContent  = homeTeam.flag;
  document.getElementById('sb-home-name').textContent  = homeTeam.name;
  document.getElementById('sb-away-flag').textContent  = awayTeam.flag;
  document.getElementById('sb-away-name').textContent  = awayTeam.name;
  document.getElementById('sb-home-goals').textContent = '0';
  document.getElementById('sb-away-goals').textContent = '0';
  document.getElementById('sb-minute').textContent     = "0'";
  document.getElementById('sb-phase-label').textContent = '';

  renderBars();
  showScreen('screen-match');

  if (G.stats.suspended) {
    G.stats.suspended = false;
    setTimeout(() => {
      addTimelineEvent(1, '🟨', `${G.player.name} is serving a one-match suspension — watching from the stands.`, 'ev-away-goal');
    }, 800);
  } else {
    const hStr = getStrength(homeTeam.name), aStr = getStrength(awayTeam.name);
    const diff = hStr - aStr;
    if (diff <= -25) {
      setTimeout(() => {
        addTimelineEvent(1, '😬', `${awayTeam.name} (${aStr}) are far stronger — ${G.player.name} will get very few chances today.`, 'ev-away-goal');
      }, 900);
    } else if (diff <= -10) {
      setTimeout(() => {
        addTimelineEvent(1, '⚠️', `Tough match — ${awayTeam.name} are the better side. Limited opportunities expected.`, 'ev-away-goal');
      }, 900);
    } else if (diff >= 25) {
      setTimeout(() => {
        addTimelineEvent(1, '💪', `${homeTeam.name} are strong favourites — expect plenty of chances today!`, 'ev-home-goal');
      }, 900);
    }
  }

  setTimeout(startSimulation, 700);
}

function generateMatchEvents(home, away) {
  const events = [];
  const hStr = getStrength(home.name), aStr = getStrength(away.name);

  // Expected goals
  const hLambda = Math.max(0.15, 1.05 + (hStr - aStr) / 38);
  const aLambda = Math.max(0.15, 1.05 + (aStr - hStr) / 38);
  const hGoals  = poisson(hLambda);
  const aGoals  = poisson(aLambda);

  const hSquad = getSquad(home.name);
  const aSquad = getSquad(away.name);

  for (let i = 0; i < hGoals; i++) {
    const scorer = pick(hSquad.slice(0, 6), 1)[0];
    events.push({ minute: rand(4,88), type:'home-goal', scorerName: scorer, text:`${scorer} scores for ${home.name}!` });
  }
  for (let i = 0; i < aGoals; i++) {
    const scorer = pick(aSquad.slice(0, 6), 1)[0];
    events.push({ minute: rand(4,88), type:'away-goal', scorerName: scorer, text:`${scorer} scores for ${away.name}!` });
  }

  // Scenario count scales with strength differential — weaker teams get fewer chances
  const strDiff = hStr - aStr; // positive = player team stronger
  let minSc, maxSc;
  if      (strDiff >=  25) { minSc = 4; maxSc = 5; }  // dominant favourite
  else if (strDiff >=  10) { minSc = 3; maxSc = 4; }  // clear favourite
  else if (strDiff >=  -9) { minSc = 2; maxSc = 3; }  // even contest
  else if (strDiff >= -24) { minSc = 1; maxSc = 2; }  // clear underdog
  else                     { minSc = 0; maxSc = 1; }  // heavy underdog

  const fullPool = getMomentsFor(G.player.pos);
  const freshPool = fullPool.filter(m => !G.usedScenarioPrompts.has(m.desc));
  const pool = freshPool.length >= 2 ? freshPool : fullPool;
  const numSc = rand(minSc, maxSc);
  const chosen = pick(pool, numSc);
  chosen.forEach(m => G.usedScenarioPrompts.add(m.desc));
  const minGap = numSc >= 4 ? 10 : 14; // tighter spacing when many scenarios
  const usedMins = [];
  chosen.forEach(m => {
    let mi, tries = 0;
    do { mi = rand(10, 85); tries++; }
    while (tries < 40 && (events.some(e => Math.abs(e.minute - mi) < 3) || usedMins.some(u => Math.abs(u - mi) < minGap)));
    usedMins.push(mi);
    const resolvedDesc = resolveNames(m.desc, home, away);
    events.push({ minute: mi, type:'player-scenario',
      scenario: { ...m, desc: resolvedDesc } });
  });

  // Flavor / atmosphere events
  const flavorPool = [
    `${pick(hSquad,1)[0]} wins a free kick on the right`,
    `${pick(aSquad,1)[0]} goes into the referee's notebook`,
    `${pick(hSquad,1)[0]} tests the keeper with a long-range effort — just wide`,
    `${pick(aSquad,1)[0]} hits the post! Lucky escape`,
    `${home.name} earning more possession now`,
    `VAR checks a potential handball — play continues`,
    `${pick(hSquad,1)[0]} makes a mazy run down the flank`,
    `${pick(aSquad,1)[0]} receives treatment on the pitch`,
    `Corner for ${away.name}`,
    `Substitution — ${pick(hSquad,1)[0]} comes off for ${home.name}`,
  ];
  const numFlavor = rand(3, 5);
  for (let i = 0; i < numFlavor; i++) {
    let m, tries = 0;
    do { m = rand(5, 89); tries++; }
    while (tries < 20 && events.some(e => Math.abs(e.minute - m) < 4));
    events.push({ minute: m, type:'flavor', text: pick(flavorPool, 1)[0] });
  }

  // Sort all events by minute (fixes chronological bug)
  events.sort((a, b) => a.minute - b.minute || (a.type === 'player-scenario' ? 1 : -1));
  return events;
}

/* ═══════════════════════════════════════════════════════════════════════
   SIMULATION LOOP
═══════════════════════════════════════════════════════════════════════ */

function startSimulation() {
  if (G.sim.intervalId) clearInterval(G.sim.intervalId);
  G.sim.paused = false;
  G.sim.intervalId = setInterval(tickSimulation, SPEED_MS[G.sim.speed]);
}

function stopSimulation() {
  if (G.sim.intervalId) { clearInterval(G.sim.intervalId); G.sim.intervalId = null; }
}

function tickSimulation() {
  G.sim.minute++;
  document.getElementById('sb-minute').textContent = `${G.sim.minute}'`;

  // Find events exactly at this minute
  const now = G.sim.events.filter(e => e.minute === G.sim.minute && !e.triggered);
  now.forEach(e => {
    e.triggered = true;
    processEvent(e);
  });

  // End of phase
  if (G.sim.minute >= G.sim.maxMinutes) {
    stopSimulation();
    endMatch();
  }
}

function updateMomentum(delta) {
  G.sim.momentum = Math.max(0, Math.min(100, G.sim.momentum + delta));
  renderMomentum();
}

function renderMomentum() {
  const fill = document.getElementById('mom-fill');
  if (!fill) return;
  const pct = G.sim.momentum;
  fill.style.width = pct + '%';
  fill.style.background = pct > 60 ? 'var(--green)' : pct < 40 ? 'var(--red)' : 'var(--gold)';
}

function showOnFire() {
  const toast = document.getElementById('on-fire-toast');
  if (!toast) return;
  toast.classList.remove('hidden');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.add('hidden'), 2500);
}

function flashScoreboard() {
  const sb = document.querySelector('.scoreboard-block');
  sb.classList.remove('goal-flash');
  void sb.offsetWidth;
  sb.classList.add('goal-flash');
  setTimeout(() => sb.classList.remove('goal-flash'), 600);
}

function processEvent(ev) {
  if (ev.type === 'home-goal') {
    G.sim.homeGoals++;
    updateScoreboard('home');
    addTimelineEvent(ev.minute, '⚽', ev.text, 'ev-home-goal');
    flashScoreboard();
    updateMomentum(10);
  } else if (ev.type === 'away-goal') {
    G.sim.awayGoals++;
    updateScoreboard('away');
    addTimelineEvent(ev.minute, '⚽', ev.text, 'ev-away-goal');
    flashScoreboard();
    updateMomentum(-10);
  } else if (ev.type === 'player-scenario') {
    addTimelineEvent(ev.minute, '⭐', `Your moment — decision required!`, 'ev-scenario');
    pauseForScenario(ev.scenario);
  } else if (ev.type === 'flavor') {
    addTimelineEvent(ev.minute, '📋', ev.text, 'ev-flavor');
  }
  // Refresh live tabs if open
  const activeTab = document.querySelector('.mtab.active');
  if (activeTab) {
    if (activeTab.dataset.tab === 'live-stats') renderLiveStats();
    if (activeTab.dataset.tab === 'live-table') renderLiveTable();
  }
}

function addTimelineEvent(minute, icon, text, cls) {
  const tl = document.getElementById('event-timeline');
  const empty = tl.querySelector('.timeline-empty');
  if (empty) empty.remove();

  const row = document.createElement('div');
  row.className = `tl-event ${cls}`;
  row.innerHTML = `<span class="tl-min">${minute}'</span><span class="tl-icon">${icon}</span><span class="tl-text">${text}</span>`;
  tl.appendChild(row);
  tl.scrollTop = tl.scrollHeight;
}

function updateScoreboard(side) {
  const el = document.getElementById(`sb-${side}-goals`);
  el.textContent = side === 'home' ? G.sim.homeGoals : G.sim.awayGoals;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function renderBars() {
  const skill = clamp(G.player.skill, 0, 100);
  const fame  = clamp(G.player.fame,  0, 100);
  document.getElementById('bar-skill').style.width = skill + '%';
  document.getElementById('bar-pop').style.width   = fame  + '%';
  document.getElementById('val-skill').textContent = skill;
  document.getElementById('val-pop').textContent   = fame;
}

function applyStatDelta(sd, fd) {
  G.player.skill = clamp(G.player.skill + sd, 0, 100);
  G.player.fame  = clamp(G.player.fame  + fd, 0, 100);
  renderBars();
}

/* ═══════════════════════════════════════════════════════════════════════
   SCENARIO UI — CHOICE
═══════════════════════════════════════════════════════════════════════ */

let _currentSc = null;  // active scenario
let _scenarioTimerId = null;
let _pmAnimFrame    = null;
let _pmPos          = 0;
let _pmDir          = 1;
let _pmSpeed        = 1.4;
let _pmGreen        = { start: 35, width: 25 };
let _pmActive       = false;
let _momentStreak      = 0;
let _pmChosenDecision  = null;  // decision chosen in phase 1

function startScenarioTimer() {
  clearScenarioTimer();
  const isKnockout = G.phase === 'knockout';
  const secs = isKnockout ? 5 : 7;
  const fill = document.getElementById('sc-timer-fill');
  if (!fill) return;
  fill.style.transition = 'none';
  fill.style.width = '100%';
  void fill.offsetWidth;
  fill.style.transition = `width ${secs}s linear`;
  fill.style.width = '0%';
  _scenarioTimerId = setTimeout(() => {
    const overlay = document.getElementById('scenario-overlay');
    if (!overlay || overlay.classList.contains('hidden')) return;
    // Auto-wrong: dismiss overlay and punish
    G.stats.total++;
    G.sim.matchStats.total++;
    G.sim.scenariosDone++;
    applyStatDelta(-3, -4);
    clearScenarioTimer();
    overlay.classList.add('hidden');
    G.sim.paused = false;
    addTimelineEvent(G.sim.minute, '⏱️', `${G.player.name} hesitated at the crucial moment!`, 'ev-away-goal');
    startSimulation();
  }, secs * 1000);
}

function clearScenarioTimer() {
  if (_scenarioTimerId) { clearTimeout(_scenarioTimerId); _scenarioTimerId = null; }
  const fill = document.getElementById('sc-timer-fill');
  if (fill) { fill.style.transition = 'none'; fill.style.width = '100%'; }
}

function pauseForScenario(sc) {
  stopSimulation();
  G.sim.paused = true;
  _currentSc = sc;

  if (sc.type === 'penalty' || sc.type === 'penalty-save') {
    showPenaltyUI(sc);
  } else {
    showPowerMeterScenario(sc);
  }
  document.getElementById('scenario-overlay').classList.remove('hidden');
}

function showPowerMeterScenario(sc) {
  document.getElementById('sc-powermeter').classList.remove('hidden');
  document.getElementById('sc-choice').classList.add('hidden');
  document.getElementById('sc-penalty').classList.add('hidden');

  document.getElementById('pm-min-el').textContent  = `${G.sim.minute}'`;
  document.getElementById('pm-icon-el').textContent = sc.icon || '⚽';
  document.getElementById('pm-type-el').textContent = sc.type || 'MOMENT';
  document.getElementById('pm-desc-el').textContent = sc.desc || sc.prompt || '';

  // Pips
  const pipsEl = document.getElementById('pm-pips');
  pipsEl.innerHTML = '';
  for (let i = 0; i < G.sim.scenariosTotal; i++) {
    const pip = document.createElement('div');
    pip.className = 'pip' + (i < G.sim.scenariosDone ? ' done-correct' : (i === G.sim.scenariosDone ? ' active' : ''));
    pipsEl.appendChild(pip);
  }

  // Decision phase
  _pmChosenDecision = null;
  const btnsEl = document.getElementById('pm-decision-btns');
  btnsEl.innerHTML = '';
  const decisions = sc.decisions || [];
  if (decisions.length > 0) {
    document.getElementById('pm-decision-phase').classList.remove('hidden');
    document.getElementById('pm-bar-phase').classList.add('hidden');
    decisions.forEach(dec => {
      const btn = document.createElement('button');
      btn.className = 'pm-dec-btn';
      btn.innerHTML = dec.label.replace('{mate}', resolveNames('{mate}', G.sim.homeTeam, G.sim.awayTeam));
      btn.addEventListener('click', () => onDecisionChosen(dec, sc));
      btnsEl.appendChild(btn);
    });
  } else {
    // No decisions — go straight to bar
    document.getElementById('pm-decision-phase').classList.add('hidden');
    _pmChosenDecision = { effect: sc.effect || 'goal', speedMod: 1.0, greenMod: 1.0, barLabel: 'PRECISION', statMult: 1.0 };
    startPowerMeterBar(sc);
  }

  const fb = document.getElementById('pm-feedback');
  fb.className = 'sc-feedback hidden'; fb.textContent = '';
}

function onDecisionChosen(dec, sc) {
  _pmChosenDecision = dec;
  document.getElementById('pm-decision-phase').classList.add('hidden');
  document.getElementById('pm-bar-phase').classList.remove('hidden');
  document.getElementById('pm-action-label').textContent = dec.barLabel || 'EXECUTION';
  if (document.activeElement) document.activeElement.blur();
  startPowerMeterBar(sc);
}

function startPowerMeterBar(sc) {
  const dec = _pmChosenDecision || { speedMod: 1.0, greenMod: 1.0 };
  const isKnockout = G.phase === 'knockout';

  // Green zone — tight window, harder in knockouts
  const baseGreen = isKnockout ? (5 + Math.random() * 4) : (7 + Math.random() * 5);
  const greenWidth = Math.max(4, baseGreen * (dec.greenMod || 1.0));
  const greenStart = 8 + Math.random() * (84 - greenWidth);
  _pmGreen = { start: greenStart, width: greenWidth };

  // "Good" buffer is also smaller now — harder to land near-perfect
  const yL = Math.max(0, greenStart - 9);
  const yR = Math.min(100, greenStart + greenWidth + 9);
  document.getElementById('pm-bar').style.background =
    `linear-gradient(90deg,#6b0e0e 0%,#6b0e0e ${yL}%,#b36800 ${yL}%,#b36800 ${greenStart}%,#166b38 ${greenStart}%,#166b38 ${greenStart+greenWidth}%,#b36800 ${greenStart+greenWidth}%,#b36800 ${yR}%,#6b0e0e ${yR}%,#6b0e0e 100%)`;

  // Speed: much faster base — group 1.9-2.7, knockout 2.6-3.6
  const baseSpeed = isKnockout ? (2.6 + Math.random() * 1.0) : (1.9 + Math.random() * 0.8);
  const momentumFactor = 0.8 + (G.sim.momentum / 100) * 0.4;
  const pressureFactor = G.sim.minute >= 85 ? 1.45 : G.sim.minute >= 75 ? 1.2 : 1.0;
  _pmSpeed = baseSpeed * (dec.speedMod || 1.0) * momentumFactor * pressureFactor;

  // Show pressure banner in final stretch
  const lbl = document.getElementById('pm-action-label');
  if (G.sim.minute >= 85) {
    lbl.innerHTML = `<span style="color:#ff4444;animation:pulse 0.6s infinite alternate">🔥 PRESSURE! ${G.sim.minute}'</span>`;
  }

  _pmPos = 0; _pmDir = 1; _pmActive = true;
  document.getElementById('pm-feedback').className = 'sc-feedback hidden';
  document.getElementById('pm-stop-btn').classList.remove('hidden');

  cancelAnimationFrame(_pmAnimFrame);
  animatePowerMeter();
}

function animatePowerMeter() {
  if (!_pmActive) return;
  _pmPos += _pmDir * _pmSpeed;
  if (_pmPos >= 100) { _pmPos = 100; _pmDir = -1; }
  if (_pmPos <= 0)   { _pmPos = 0;   _pmDir = 1;  }
  const cursor = document.getElementById('pm-cursor');
  if (cursor) cursor.style.left = _pmPos + '%';
  _pmAnimFrame = requestAnimationFrame(animatePowerMeter);
}

function handlePowerMeterStop() {
  if (!_pmActive) return;
  _pmActive = false;
  cancelAnimationFrame(_pmAnimFrame);
  _pmAnimFrame = null;

  const sc = _currentSc;
  if (!sc) return;
  const dec = _pmChosenDecision || { effect: sc.effect || 'goal', statMult: 1.0 };

  document.getElementById('pm-stop-btn').classList.add('hidden');

  // Determine tier — good buffer matches startPowerMeterBar (±9)
  const { start, width } = _pmGreen;
  const yL = Math.max(0, start - 9);
  const yR = Math.min(100, start + width + 9);
  let tier, rate;
  if (_pmPos >= start && _pmPos <= start + width) {
    tier = 'perfect'; rate = 0.90;
  } else if ((_pmPos >= yL && _pmPos < start) || (_pmPos > start + width && _pmPos <= yR)) {
    tier = 'good'; rate = 0.55;
  } else {
    tier = 'poor'; rate = 0.07;
  }

  G.stats.total++;
  G.sim.matchStats.total++;
  G.sim.scenariosDone++;

  if (tier === 'perfect') {
    G.stats.correct++;
    G.sim.matchStats.correct++;
    G.sim.matchStats.perfectMoments++;
    _momentStreak = Math.max(0, _momentStreak) + 1;
  } else if (tier === 'good') {
    G.stats.correct++;
    G.sim.matchStats.correct++;
    _momentStreak = 0;
  } else {
    G.sim.matchStats.poorMoments++;
    _momentStreak = Math.min(0, _momentStreak) - 1;
  }

  const success = Math.random() < rate;
  const statMult = dec.statMult || 1.0;
  let feedbackText = '', feedbackClass = '';

  // Flash cursor
  const cursor = document.getElementById('pm-cursor');
  if (cursor) {
    cursor.classList.add(`pm-hit-${tier}`);
    setTimeout(() => cursor.classList.remove(`pm-hit-${tier}`), 700);
  }

  const effect = dec.effect || sc.effect || 'goal';

  if (success && effect === 'goal') {
    G.sim.homeGoals++;
    G.stats.goalsScored++;
    G.sim.matchStats.goals++;
    updateScoreboard('home');
    flashScoreboard();
    G.sim.playerGoals.push({ minute: G.sim.minute, scorer: G.player.name });
    const msg = tier === 'perfect' ? '(Inch-perfect!)' : '(Well taken)';
    addTimelineEvent(G.sim.minute, '⚽', `${G.player.name} scores! ${msg}`, 'ev-home-goal');
    feedbackText = tier === 'perfect' ? '⚽ PERFECT! Unstoppable!' : '⚽ Goal! Well timed!';
    feedbackClass = 'correct';
    applyStatDelta(Math.round(5 * statMult * (tier==='perfect'?1.3:1)), Math.round(8 * statMult * (tier==='perfect'?1.3:1)));
    updateMomentum(13);
  } else if (success && effect === 'assist') {
    // Teammate scores from player's assist
    const squad = getSquad(G.sim.homeTeam.name);
    const mates = squad.filter(n => n !== G.player.name).slice(0, 6);
    const scorer = mates[Math.floor(Math.random() * mates.length)] || 'Teammate';
    G.sim.homeGoals++;
    G.stats.assists++;
    G.sim.matchStats.goals++;
    updateScoreboard('home');
    flashScoreboard();
    G.sim.playerGoals.push({ minute: G.sim.minute, scorer, assister: G.player.name });
    addTimelineEvent(G.sim.minute, '⚽', `${scorer} scores! (${G.player.name} with the assist)`, 'ev-home-goal');
    feedbackText = tier === 'perfect' ? `🎯 PERFECT ASSIST! ${scorer} scores!` : `🎯 Assist! ${scorer} taps it in!`;
    feedbackClass = 'correct';
    applyStatDelta(Math.round(3 * statMult), Math.round(6 * statMult));
    updateMomentum(11);
  } else if (success && effect === 'stop') {
    G.sim.awayGoals = Math.max(0, G.sim.awayGoals - 1);
    G.stats.defensiveStops++;
    G.sim.matchStats.stops++;
    document.getElementById('sb-away-goals').textContent = G.sim.awayGoals;
    const msg = tier === 'perfect' ? 'Incredible!' : 'Solid.';
    addTimelineEvent(G.sim.minute, '🛡️', `${G.player.name} — ${msg}`, 'ev-home-goal');
    feedbackText = tier === 'perfect' ? '🛡️ PERFECT! Outstanding read!' : '🛡️ Good — danger cleared!';
    feedbackClass = 'correct';
    applyStatDelta(Math.round(4 * statMult * (tier==='perfect'?1.2:1)), Math.round(6 * statMult * (tier==='perfect'?1.2:1)));
    updateMomentum(10);
  } else if (tier === 'poor') {
    // Poor miss — penalty
    if (effect === 'goal' || effect === 'assist') {
      addTimelineEvent(G.sim.minute, '😬', `${G.player.name} — terrible timing, chance wasted.`, 'ev-away-goal');
      feedbackText = '❌ Poor timing! Chance wasted.';
    } else {
      G.sim.awayGoals++;
      updateScoreboard('away');
      flashScoreboard();
      addTimelineEvent(G.sim.minute, '⚽', `${G.player.name} mistimed — opposition capitalise!`, 'ev-away-goal');
      feedbackText = '❌ Poor timing! Goal conceded.';
    }
    feedbackClass = 'wrong';
    applyStatDelta(-3, -4);
    updateMomentum(-14);

    // Yellow card chance on poor defensive/midfield decisions
    const scType = (_currentSc || {}).type || '';
    const isPhysical = /TACKLE|PRESS|DEFENSIVE|DUEL|CHALLENGE|BLOCK/i.test(scType);
    if (isPhysical && Math.random() < 0.30) {
      G.stats.yellowCards++;
      addTimelineEvent(G.sim.minute, '🟨', `${G.player.name} shown a yellow card!`, 'ev-away-goal');
      const cardMsg = G.stats.yellowCards >= 2
        ? ' 🟨🟨 TWO YELLOWS — you are suspended for the next match!'
        : ' 🟨 Booking! One more and you\'re suspended.';
      feedbackText += cardMsg;
    }
  } else {
    // Good/perfect but unlucky
    feedbackText = tier === 'perfect' ? '😤 Perfect timing — unlucky! The outcome wasn\'t there.' : 'Good effort — nearly!';
    feedbackClass = 'unlucky';
    applyStatDelta(tier === 'perfect' ? 2 : 0, tier === 'perfect' ? 3 : 1);
    updateMomentum(tier === 'perfect' ? 4 : 2);
  }

  // Update pips
  const pips = document.querySelectorAll('#pm-pips .pip');
  const doneIdx = G.sim.scenariosDone - 1;
  if (pips[doneIdx]) {
    pips[doneIdx].classList.remove('active');
    pips[doneIdx].classList.add(tier === 'poor' ? 'done-wrong' : 'done-correct');
  }

  const fb = document.getElementById('pm-feedback');
  fb.textContent = feedbackText;
  fb.className = `sc-feedback ${feedbackClass}`;

  if (_momentStreak >= 2) showOnFire();

  setTimeout(() => {
    document.getElementById('scenario-overlay').classList.add('hidden');
    G.sim.paused = false;
    _currentSc = null;
    _pmChosenDecision = null;
    startSimulation();
  }, 2100);
}

function applyEffect(effect, success) {
  if (!success) return;
  if (effect === 'goal') {
    G.sim.homeGoals++;
    G.stats.goalsScored++;
    G.sim.matchStats.goals++;
    updateScoreboard('home');
    flashScoreboard();
    G.sim.playerGoals.push({ minute: G.sim.minute, scorer: G.player.name });
    const scorer = G.player.name;
    addTimelineEvent(G.sim.minute, '⚽', `${scorer} scores! (Your decision paid off)`, 'ev-home-goal');
  } else if (effect === 'stop') {
    if (G.sim.awayGoals > 0) {
      // Defensive stop denies an already-counted goal
    }
    G.sim.awayGoals = Math.max(0, G.sim.awayGoals - 1);
    G.stats.defensiveStops++;
    G.sim.matchStats.stops++;
    document.getElementById('sb-away-goals').textContent = G.sim.awayGoals;
    addTimelineEvent(G.sim.minute, '🛡️', `${G.player.name} — brilliant defensive action`, 'ev-home-goal');
  }
}

/* ═══════════════════════════════════════════════════════════════════════
   PENALTY / SHOOTOUT UI
═══════════════════════════════════════════════════════════════════════ */

let _penKeeperZone = null;   // 'left','center','right' for taking
let _penShotZone   = null;   // zone number for saving
let _penBarActive  = false;
let _penBarPos     = 0;
let _penBarDir     = 1;
let _penBarSpeed   = 1.1;
let _penBarFrame   = null;
let _penBarZone    = null;   // zone player clicked, held for after bar
let _penBarGreen   = { start: 30, width: 30 };

function showPenaltyBar(zone) {
  _penBarActive = true;
  _penBarZone   = zone;
  _penBarPos    = 0; _penBarDir = 1;
  _penBarSpeed  = 0.9 + Math.random() * 0.6;

  const greenWidth = 25 + Math.random() * 12; // wider than regular bar
  const greenStart = 10 + Math.random() * (80 - greenWidth);
  _penBarGreen  = { start: greenStart, width: greenWidth };

  const yL = Math.max(0, greenStart - 15);
  const yR = Math.min(100, greenStart + greenWidth + 15);
  document.getElementById('pen-bar').style.background =
    `linear-gradient(90deg,#6b0e0e 0%,#6b0e0e ${yL}%,#b36800 ${yL}%,#b36800 ${greenStart}%,#166b38 ${greenStart}%,#166b38 ${greenStart+greenWidth}%,#b36800 ${greenStart+greenWidth}%,#b36800 ${yR}%,#6b0e0e ${yR}%,#6b0e0e 100%)`;

  document.getElementById('pen-bar-wrap').classList.remove('hidden');
  document.getElementById('pen-bar-stop').classList.remove('hidden');
  document.getElementById('pen-instruction').classList.add('hidden');
  document.getElementById('pen-bar-cursor').style.left = '0%';

  cancelAnimationFrame(_penBarFrame);
  animatePenBar();
}

function animatePenBar() {
  if (!_penBarActive) return;
  _penBarPos += _penBarDir * _penBarSpeed;
  if (_penBarPos >= 100) { _penBarPos = 100; _penBarDir = -1; }
  if (_penBarPos <= 0)   { _penBarPos = 0;   _penBarDir = 1;  }
  const cur = document.getElementById('pen-bar-cursor');
  if (cur) cur.style.left = _penBarPos + '%';
  _penBarFrame = requestAnimationFrame(animatePenBar);
}

function handlePenBarStop() {
  if (!_penBarActive) return;
  _penBarActive = false;
  cancelAnimationFrame(_penBarFrame);
  _penBarFrame = null;

  document.getElementById('pen-bar-stop').classList.add('hidden');
  document.getElementById('pen-bar-wrap').classList.add('hidden');

  const { start, width } = _penBarGreen;
  const yL = Math.max(0, start - 15);
  const yR = Math.min(100, start + width + 15);
  let barTier;
  if (_penBarPos >= start && _penBarPos <= start + width) barTier = 'perfect';
  else if ((_penBarPos >= yL && _penBarPos < start) || (_penBarPos > start + width && _penBarPos <= yR)) barTier = 'good';
  else barTier = 'poor';

  // Modify base penalty rates with bar quality
  const isSave = _currentSc && _currentSc.type === 'penalty-save';
  if (!isSave) {
    // Taking a penalty — apply bar quality
    const zone    = _penBarZone;
    const sc      = _currentSc;
    const keeperSide = _penKeeperZone;
    const zoneSide   = getZoneSide(zone);
    const selectedBtn = document.querySelector(`.gz[data-zone="${zone}"]`);

    animateGKDive(zoneSide);

    const sameZone = keeperSide === zoneSide;
    let baseRate = sameZone ? 0.65 : 0.99;
    if (barTier === 'perfect')    baseRate = Math.min(0.99, baseRate * 1.05);
    else if (barTier === 'poor')  baseRate = baseRate * 0.40;

    const success = Math.random() < baseRate;
    let feedbackText, feedbackClass;

    setTimeout(() => {
      if (success) {
        if (selectedBtn) selectedBtn.classList.add('gz-goal');
        G.sim.homeGoals++;
        G.stats.goalsScored++;
        G.stats.penGoals++;
        G.sim.matchStats.penGoals++;
        updateScoreboard('home');
        flashScoreboard();
        G.sim.playerGoals.push({ minute: G.sim.minute, scorer: G.player.name });
        addTimelineEvent(G.sim.minute, '⚽', `${G.player.name} scores from the spot! ${barTier === 'perfect' ? '(Perfect execution!)' : ''}`, 'ev-home-goal');
        feedbackText = barTier === 'perfect' ? '⚽ PERFECT PENALTY! Unstoppable!' : '⚽ Penalty scored!';
        feedbackClass = 'correct';
        applyStatDelta(4, 8);
      } else {
        if (selectedBtn) selectedBtn.classList.add('gz-saved');
        G.stats.penMissed++;
        addTimelineEvent(G.sim.minute, '🧤', `Penalty saved! ${barTier === 'poor' ? 'Poor execution.' : 'The keeper read it.'}`, 'ev-away-goal');
        feedbackText = barTier === 'poor' ? '❌ Poor execution — saved easily.' : 'Saved! Close!';
        feedbackClass = 'wrong';
        applyStatDelta(-3, -4);
      }
      document.getElementById('pen-instruction').classList.remove('hidden');
      finishPenaltyScenario(success, feedbackText, feedbackClass, sc);
    }, 350);
  }
}

function showPenaltyUI(sc) {
  document.getElementById('sc-choice').classList.add('hidden');
  document.getElementById('sc-penalty').classList.remove('hidden');

  const isSave = sc.type === 'penalty-save';
  document.getElementById('pen-minute-label').textContent = `${G.sim.minute}' — ${isSave ? 'Penalty Kick Against!' : 'Penalty!'}`;
  document.getElementById('pen-type-tag').textContent = isSave ? 'Save The Penalty' : 'Take The Penalty';
  document.getElementById('pen-instruction').textContent = isSave
    ? 'Dive to the zone where you think the ball will go!'
    : 'Click where you want to shoot!';

  // Reset goal zones
  document.querySelectorAll('.gz').forEach(btn => {
    btn.disabled = false;
    btn.className = 'gz';
  });
  document.getElementById('gk-figure').className = 'gk-figure';
  const ballEl = document.getElementById('ball-figure');
  ballEl.className = 'ball-figure hidden';

  // Keeper dives left or right only — centre never produces visible animation
  _penKeeperZone = Math.random() < 0.5 ? 'left' : 'right';

  // Pre-generate shot zone (for saving)
  const zoneWeights = [1,3,3,3,1,3,1,3,1]; // higher = more likely to be shot there
  const total = zoneWeights.reduce((a,b)=>a+b,0);
  let r = Math.random() * total, cumulative = 0;
  _penShotZone = 1;
  for (let z = 1; z <= 9; z++) {
    cumulative += zoneWeights[z-1];
    if (r <= cumulative) { _penShotZone = z; break; }
  }

  document.getElementById('pen-feedback').className = 'sc-feedback hidden';
  document.getElementById('pen-feedback').textContent = '';
  document.getElementById('pen-next-btn').classList.add('hidden');
}

function handleZoneClick(zone) {
  // Check which panel is active
  if (document.getElementById('sc-penalty').classList.contains('hidden')) return;
  const sc = _currentSc;
  if (!sc) return;

  // Disable all zones
  document.querySelectorAll('.gz').forEach(btn => btn.disabled = true);
  document.getElementById(`goal-net .gz[data-zone="${zone}"]`);

  const selectedBtn = document.querySelector(`.gz[data-zone="${zone}"]`);
  if (selectedBtn) selectedBtn.classList.add('gz-selected');

  const isSave = sc.type === 'penalty-save';
  let success, feedbackText, feedbackClass;

  if (isSave) {
    // GK save: player chose dive zone, compare with shot zone
    const shotZone = _penShotZone;
    const shotBtn  = document.querySelector(`.gz[data-zone="${shotZone}"]`);
    if (shotBtn) shotBtn.classList.add('gz-shot-zone');

    // Show ball landing
    const ballEl = document.getElementById('ball-figure');
    ballEl.classList.remove('hidden');
    positionBallInZone(ballEl, shotZone);

    if (zone === shotZone) {
      success = Math.random() < 0.85; // exact match: 85% save
    } else if (zoneAdjacent(zone, shotZone)) {
      success = Math.random() < 0.30;
    } else {
      success = false;
    }

    if (success) {
      if (selectedBtn) selectedBtn.classList.add('gz-goal');
      addTimelineEvent(G.sim.minute, '🧤', `${G.player.name} saves the penalty!`, 'ev-home-goal');
      feedbackText = '🧤 Penalty saved! Brilliant read!';
      feedbackClass = 'correct';
      G.stats.penSaves++;
      G.sim.matchStats.penSaves++;
      G.stats.defensiveStops++;
      G.sim.matchStats.stops++;
      applyStatDelta(5, 6);
    } else {
      if (shotBtn) shotBtn.classList.add('gz-goal');
      if (selectedBtn) selectedBtn.classList.add('gz-saved');
      G.sim.awayGoals++;
      updateScoreboard('away');
      const scorer = pick(getSquad(G.sim.awayTeam.name), 1)[0];
      addTimelineEvent(G.sim.minute, '⚽', `${scorer} converts the penalty for ${G.sim.awayTeam.name}`, 'ev-away-goal');
      feedbackText = 'Penalty conceded — good effort though.';
      feedbackClass = 'wrong';
      applyStatDelta(-1, -1);
    }
    // Animate keeper to dive zone
    animateGKSave(zone);

  } else {
    // Taking penalty: player chose shoot zone → show precision bar
    showPenaltyBar(zone);
    return;
  }

  // GK save path: stats tracked inside finishPenaltyScenario
  finishPenaltyScenario(success, feedbackText, feedbackClass, sc);
}

function finishPenaltyScenario(success, text, cls, sc) {
  G.stats.total++;
  G.sim.matchStats.total++;
  G.sim.scenariosDone++;

  const fb = document.getElementById('pen-feedback');
  fb.textContent = text;
  fb.className = `sc-feedback ${cls}`;

  document.getElementById('pen-next-btn').classList.remove('hidden');
}

function onPenNextBtn() {
  clearScenarioTimer();
  document.getElementById('scenario-overlay').classList.add('hidden');
  G.sim.paused = false;
  _currentSc = null;
  startSimulation();
}

function animateGKDive(side) {
  const gk = document.getElementById('gk-figure');
  gk.className = 'gk-figure';
  void gk.offsetWidth;
  gk.classList.add(`dive-${side}`);
}

function animateGKSave(playerZone) {
  const side = getZoneSide(playerZone);
  animateGKDive(side);
}

function positionBallInZone(ballEl, zone) {
  const col = (zone - 1) % 3;
  const row = 0 | ((zone - 1) / 3);
  const net = document.getElementById('goal-net');
  const nr = net.getBoundingClientRect();
  const zoneW = nr.width / 3, zoneH = nr.height / 3;
  ballEl.style.left = (col * zoneW + zoneW / 2 - 12) + 'px';
  ballEl.style.top  = (row * zoneH + zoneH / 2 - 12 + 8) + 'px';
}

function getZoneSide(zone) {
  const col = (zone - 1) % 3;
  return col === 0 ? 'left' : col === 1 ? 'center' : 'right';
}

/* ═══════════════════════════════════════════════════════════════════════
   END OF MATCH / EXTRA TIME / SHOOTOUT
═══════════════════════════════════════════════════════════════════════ */

function endMatch() {
  const home = G.sim.homeGoals, away = G.sim.awayGoals;
  const isKnockout = G.phase === 'knockout';

  if (isKnockout && home === away && G.sim.phase === 'regulation') {
    // Start extra time
    startExtraTime();
    return;
  }

  if (isKnockout && home === away && G.sim.phase === 'extra-time') {
    // Go to penalty shootout
    startPenaltyShootout();
    return;
  }

  finishMatch();
}

function startExtraTime() {
  G.sim.phase = 'extra-time';
  G.sim.maxMinutes = 120;
  document.getElementById('sb-phase-label').textContent = 'EXTRA TIME';
  addTimelineEvent(90, '⏱️', 'EXTRA TIME — 30 more minutes!', 'ev-phase');

  // Add 1 extra power-meter moment in ET
  const pool = getMomentsFor(G.player.pos);
  const etSc = pick(pool, 1)[0];
  const etMin = rand(95, 118);
  const resolvedDesc = resolveNames(etSc.desc, G.sim.homeTeam, G.sim.awayTeam);
  G.sim.events.push({ minute: etMin, type:'player-scenario', triggered: false,
    scenario: { ...etSc, desc: resolvedDesc } });
  G.sim.scenariosTotal++;

  // Possibly one more goal event in ET
  if (Math.random() < 0.3) {
    const squad = Math.random() < 0.5 ? getSquad(G.sim.homeTeam.name) : getSquad(G.sim.awayTeam.name);
    const scorer = pick(squad, 1)[0];
    const side   = squad === getSquad(G.sim.homeTeam.name) ? 'home-goal' : 'away-goal';
    const team   = side === 'home-goal' ? G.sim.homeTeam.name : G.sim.awayTeam.name;
    G.sim.events.push({ minute: rand(92,117), type: side, scorerName: scorer, text: `${scorer} scores in extra time for ${team}!` });
  }

  startSimulation();
}

/* ── Penalty Shootout ─────────────────────────────────────────────────── */

function startPenaltyShootout() {
  G.shootout = { active: true, round: 0, homeKicks: [], awayKicks: [] };
  document.getElementById('sb-phase-label').textContent = 'PENALTY SHOOTOUT';
  addTimelineEvent(120, '⚽', 'PENALTY SHOOTOUT!', 'ev-phase');
  shootoutNextKick();
}

function shootoutNextKick() {
  const { round, homeKicks, awayKicks } = G.shootout;

  // Check if result already decided
  if (round >= 5) {
    // After 5 rounds, check scores
    const homeTotal = homeKicks.filter(Boolean).length;
    const awayTotal = awayKicks.filter(Boolean).length;
    const awayRemain = 5 - awayKicks.length;
    const homeRemain = 5 - homeKicks.length;
    if (homeTotal > awayTotal + awayRemain || awayTotal > homeTotal + homeRemain) {
      finishShootout(); return;
    }
    if (homeKicks.length === 5 && awayKicks.length === 5 && homeTotal !== awayTotal) {
      finishShootout(); return;
    }
  }

  // Alternate: home kick first each round
  const homeKicksLeft = homeKicks.length <= awayKicks.length;
  if (homeKicksLeft) {
    // Player's team kicks — show penalty UI
    const fakeSc = { type:'penalty', prompt:'Step up for the shootout kick.', opts:[], correct:-1, certainty:.78 };
    _currentSc = fakeSc;
    _penKeeperZone = ['left','center','right'][rand(0,2)];
    showPenaltyUIShootout('kick', round + 1);
    document.getElementById('scenario-overlay').classList.remove('hidden');
  } else {
    // Opponent kicks — simulate
    const opponentStr = getStrength(G.sim.awayTeam.name);
    const penSuccess = Math.random() < (0.55 + opponentStr / 600);
    G.shootout.awayKicks.push(penSuccess);
    const scorer = pick(getSquad(G.sim.awayTeam.name), 1)[0];
    addTimelineEvent(120, penSuccess ? '⚽' : '❌', `${scorer} — ${penSuccess ? 'SCORED' : 'MISSED'} for ${G.sim.awayTeam.name}`, penSuccess ? 'ev-away-goal' : 'ev-flavor');
    setTimeout(checkShootoutProgress, 800);
  }
}

function showPenaltyUIShootout(type, kickNum) {
  document.getElementById('sc-choice').classList.add('hidden');
  document.getElementById('sc-penalty').classList.remove('hidden');
  document.getElementById('pen-minute-label').textContent = `Shootout — Kick ${kickNum}`;
  document.getElementById('pen-type-tag').textContent = 'Penalty Kick';
  document.getElementById('pen-instruction').textContent = 'Click where you want to shoot!';

  document.querySelectorAll('.gz').forEach(btn => {
    btn.disabled = false;
    btn.className = 'gz';
    // Override click for shootout
    btn.onclick = () => handleShootoutKick(+btn.dataset.zone);
  });

  document.getElementById('gk-figure').className = 'gk-figure';
  document.getElementById('ball-figure').className = 'ball-figure hidden';
  document.getElementById('pen-feedback').className = 'sc-feedback hidden';
  document.getElementById('pen-next-btn').classList.add('hidden');
}

function handleShootoutKick(zone) {
  document.querySelectorAll('.gz').forEach(btn => { btn.disabled = true; btn.onclick = null; });

  const keeperSide = _penKeeperZone;
  const zoneSide   = getZoneSide(zone);
  animateGKDive(keeperSide);

  const selectedBtn = document.querySelector(`.gz[data-zone="${zone}"]`);
  if (selectedBtn) selectedBtn.classList.add('gz-selected');

  setTimeout(() => {
    let baseRate;
    if (keeperSide === zoneSide) {
      baseRate = PEN_ZONE[zone] * 0.38;
    } else {
      baseRate = 0.82;
    }
    const success = Math.random() < baseRate;

    G.shootout.homeKicks.push(success);
    if (selectedBtn) selectedBtn.classList.add(success ? 'gz-goal' : 'gz-saved');

    const fb = document.getElementById('pen-feedback');
    fb.textContent = success ? `⚽ Scored! (${G.shootout.homeKicks.filter(Boolean).length}-${G.shootout.awayKicks.filter(Boolean).length})` : `❌ Missed!`;
    fb.className = `sc-feedback ${success ? 'correct' : 'wrong'}`;

    addTimelineEvent(120, success ? '⚽' : '❌', `${G.player.name} — ${success ? 'SCORED' : 'MISSED'}`, success ? 'ev-home-goal' : 'ev-flavor');

    document.getElementById('pen-next-btn').classList.remove('hidden');
    document.getElementById('pen-next-btn').onclick = () => {
      document.getElementById('scenario-overlay').classList.add('hidden');
      document.getElementById('pen-next-btn').onclick = null;
      checkShootoutProgress();
    };
  }, 350);
}

function checkShootoutProgress() {
  const { round, homeKicks, awayKicks } = G.shootout;
  const homeTotal = homeKicks.filter(Boolean).length;
  const awayTotal = awayKicks.filter(Boolean).length;

  // Check if decided
  const homeLeft = 5 - homeKicks.length;
  const awayLeft = 5 - awayKicks.length;
  const decided = homeTotal > awayTotal + awayLeft || awayTotal > homeTotal + homeLeft ||
    (homeKicks.length >= 5 && awayKicks.length >= 5 && homeTotal !== awayTotal);

  if (decided) {
    finishShootout();
    return;
  }

  // If both teams kicked for this round, advance round
  if (homeKicks.length === awayKicks.length) {
    G.shootout.round = homeKicks.length;
  }

  if (homeKicks.length >= 5 && awayKicks.length >= 5) {
    // Sudden death
    _penKeeperZone = ['left','center','right'][rand(0,2)];
    if (homeKicks.length === awayKicks.length) {
      // Player kicks next in SD
      showPenaltyUIShootout('kick', homeKicks.length + 1);
      document.getElementById('scenario-overlay').classList.remove('hidden');
    } else {
      // Opponent kicks
      const ps = Math.random() < 0.72;
      G.shootout.awayKicks.push(ps);
      const sc = pick(getSquad(G.sim.awayTeam.name),1)[0];
      addTimelineEvent(120, ps ? '⚽':'❌', `${sc} — ${ps?'SCORED':'MISSED'}`, ps?'ev-away-goal':'ev-flavor');
      setTimeout(checkShootoutProgress, 600);
    }
    return;
  }

  // Continue normal shootout
  _penKeeperZone = ['left','center','right'][rand(0,2)];
  setTimeout(shootoutNextKick, 400);
}

function finishShootout() {
  const h = G.shootout.homeKicks.filter(Boolean).length;
  const a = G.shootout.awayKicks.filter(Boolean).length;
  const playerWins = h > a;

  document.getElementById('scenario-overlay').classList.add('hidden');

  if (playerWins) {
    G.stats.wonShootout = true;
    addTimelineEvent(120, '🏆', `${G.sim.homeTeam.name} win the penalty shootout ${h}-${a}!`, 'ev-phase');
  } else {
    addTimelineEvent(120, '💔', `${G.sim.awayTeam.name} win the shootout ${a}-${h}. Eliminated.`, 'ev-phase');
  }

  setTimeout(() => finishMatch(true, playerWins), 1200);
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH RESULT
═══════════════════════════════════════════════════════════════════════ */

function finishMatch(fromShootout, playerWonShootout) {
  const home = G.sim.homeGoals, away = G.sim.awayGoals;
  G.stats.matches++;
  G.stats.teamGF += home;
  G.stats.teamGA += away;

  let resultType, icon, headline, detail;

  if (fromShootout) {
    if (playerWonShootout) {
      resultType = 'win'; G.stats.teamW++;
      icon = '🎉'; headline = 'Victory on Penalties!';
      detail = `${G.sim.homeTeam.name} advance after a penalty shootout. Score was ${home}–${away} after extra time.`;
    } else {
      resultType = 'loss'; G.stats.teamL++;
      icon = '💔'; headline = 'Eliminated on Penalties';
      detail = `${G.sim.awayTeam.name} go through after a shootout. Score was ${home}–${away} after extra time.`;
    }
  } else if (home > away) {
    resultType = 'win'; G.stats.teamW++;
    icon = '🎉'; headline = 'Victory!';
    detail = `${G.sim.homeTeam.name} win ${home}–${away}`;
  } else if (home < away) {
    resultType = 'loss'; G.stats.teamL++;
    icon = '😞'; headline = 'Defeat';
    detail = `${G.sim.homeTeam.name} lose ${home}–${away}`;
  } else {
    // Only reaches here in group stage draws
    resultType = 'draw'; G.stats.teamD++;
    icon = '🤝'; headline = 'Draw';
    detail = `${home}–${away} — a point each`;
  }

  // Update group standings and simulate concurrent non-player Group A match
  if (G.phase === 'group') {
    updateGroupStandings(home, away, G.sim.awayTeam.name);
    simulateGroupMatchdayOther(G.groupMatchIdx);
  }

  // Record result in bracket for knockout
  if (G.phase === 'knockout') {
    markPlayerMatchResult(G.round, home, away);
  }

  const overlay = document.getElementById('match-result-overlay');
  document.getElementById('mro-icon').textContent = icon;
  const headEl = document.getElementById('mro-headline');
  headEl.textContent = headline;
  headEl.className = 'mro-headline ' + resultType;
  document.getElementById('mro-score').textContent = `${home} — ${away}`;
  document.getElementById('mro-detail').textContent = detail;

  // Determine next step
  let next = '';
  if (G.phase === 'group') {
    if (G.groupMatchIdx < 2) {
      G.groupMatchIdx++;
      next = 'next-group-match';
      document.getElementById('btn-continue').textContent = 'Next Match →';
    } else {
      next = 'group-result';
      document.getElementById('btn-continue').textContent = 'See Group Standings';
    }
  } else {
    // Knockout
    if (resultType === 'win') {
      if (G.round === 'final') {
        G.stats.roundReached = 'World Cup Champion 🏆';
        next = 'champion';
        document.getElementById('btn-continue').textContent = 'See My Stats';
      } else {
        next = 'show-bracket';
        document.getElementById('btn-continue').textContent = 'View Bracket';
      }
    } else {
      next = 'eliminated';
      document.getElementById('btn-continue').textContent = 'See My Stats';
    }
  }

  // Capture goal events from the simulation for the fixtures browser
  const simScorers = G.sim.events
    .filter(e => (e.type === 'home-goal' || e.type === 'away-goal') && e.minute <= G.sim.minute)
    .map(e => ({ minute: e.minute, scorer: e.scorerName || G.player.name, side: e.type === 'home-goal' ? 'home' : 'away' }));
  // Player scenario goals (player scored via decision or penalty)
  G.sim.playerGoals.forEach(g => {
    simScorers.push({ minute: g.minute, scorer: g.scorer, assist: g.assister || null, side: 'home' });
  });
  simScorers.sort((a, b) => a.minute - b.minute);

  // Calculate match rating (1-10)
  const ms_calc = G.sim.matchStats;
  let rating = 5.0;
  rating += ms_calc.goals * 0.9;
  rating += ms_calc.penGoals * 0.6;
  rating += ms_calc.stops * 0.5;
  rating += ms_calc.penSaves * 0.9;
  rating += ms_calc.perfectMoments * 0.5;
  rating -= ms_calc.poorMoments * 0.5;
  if (resultType === 'win')  rating += 0.5;
  if (resultType === 'loss') rating -= 0.4;
  G.sim.matchStats.rating = Math.max(1.0, Math.min(10.0, Math.round(rating * 10) / 10));

  // Record to match history
  G.matchHistory.push({
    label: G.sim.label,
    home: G.sim.homeTeam,
    away: G.sim.awayTeam,
    homeGoals: home,
    awayGoals: away,
    result: resultType,
    fromShootout: !!fromShootout,
    scorers: simScorers,
    isGroupMatch: G.phase === 'group',
    // matchday 1/2/3 — count based on how many group matches are already recorded
    matchday: G.phase === 'group' ? G.matchHistory.filter(m => m.isGroupMatch).length + 1 : null,
    playerMatch: true,
  });

  // Populate per-match performance block
  const ms = G.sim.matchStats;
  const matchGoals = ms.goals + ms.penGoals;
  if (matchGoals > G.stats.bestMatchGoals) G.stats.bestMatchGoals = matchGoals;

  const pos = G.player.pos;
  const isAtk = ['ST','RW','LW','CAM'].includes(pos);
  const isDef = ['CB','LB','RB','CDM'].includes(pos);
  const isGK  = pos === 'GK';
  const mItems = [];
  if (isAtk || ms.goals > 0)  mItems.push(['Goals', ms.goals]);
  if (isDef)                   mItems.push(['Def. Stops', ms.stops]);
  if (isGK)                    mItems.push(['Saves', ms.stops]);
  if (ms.penGoals  > 0)        mItems.push(['Pen. Goals', ms.penGoals]);
  if (ms.penSaves  > 0)        mItems.push(['Pen. Saves', ms.penSaves]);
  if (G.stats.assists > 0) mItems.push(['Assists', G.stats.assists]);
  mItems.push(['Decisions', `${ms.correct}/${ms.total}`]);
  const stars = ms.rating >= 9 ? '⭐⭐⭐⭐⭐' : ms.rating >= 7 ? '⭐⭐⭐⭐' : ms.rating >= 5 ? '⭐⭐⭐' : ms.rating >= 3 ? '⭐⭐' : '⭐';
  const isMOTM = ms.rating >= 7.5;
  const ratingEl = document.getElementById('mro-rating');
  if (ratingEl) {
    ratingEl.classList.remove('hidden');
    document.getElementById('mro-rating-stars').textContent = stars;
    document.getElementById('mro-rating-val').textContent = ms.rating.toFixed(1);
    document.getElementById('mro-rating-label').textContent = ms.rating >= 9 ? 'World Class' : ms.rating >= 7 ? 'Excellent' : ms.rating >= 5 ? 'Good' : ms.rating >= 3 ? 'Below Par' : 'Poor';
  }
  const mStatEl = document.getElementById('mro-match-stats');
  const motmBadge = isMOTM ? `<div class="motm-badge">🏅 MAN OF THE MATCH — ${G.player.name}</div>` : '';
  const ycBadge = G.stats.yellowCards >= 2
    ? `<div class="yc-badge">🟨🟨 SUSPENDED for next match</div>`
    : G.stats.yellowCards === 1
    ? `<div class="yc-badge yc-warn">🟨 On a booking — one more = suspended</div>` : '';
  mStatEl.innerHTML = motmBadge + ycBadge + '<h4>Your Performance</h4><div class="mstat-grid">' +
    mItems.map(([l,v]) => `<div class="mstat-item"><span>${l}</span><span class="mv">${v}</span></div>`).join('') +
    '</div>';
  mStatEl.classList.remove('hidden');

  // Suspension handling — if 2 yellows, clear for next match but mark suspended
  if (G.stats.yellowCards >= 2) {
    G.stats.suspended = true;
    G.stats.yellowCards = 0; // reset after serving suspension
  }

  // News headlines
  const newsLines = generateMatchNews(resultType, home, away, ms);
  const newsEl = document.getElementById('mro-news');
  if (newsLines.length > 0) {
    newsEl.innerHTML = newsLines.map(n =>
      `<div class="mro-news-headline"><span class="mro-news-icon">📰</span><span class="mro-news-text">${n}</span></div>`
    ).join('');
    newsEl.classList.remove('hidden');
  } else {
    newsEl.classList.add('hidden');
  }

  // Champion confetti
  if (next === 'champion') launchConfetti();

  overlay.dataset.next = next;
  overlay.classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH CONTINUE HANDLER
═══════════════════════════════════════════════════════════════════════ */

function onMatchContinue() {
  const next = document.getElementById('match-result-overlay').dataset.next;
  const overlay = document.getElementById('match-result-overlay');

  if (next === 'next-group-match') {
    overlay.classList.add('hidden');
    startNextGroupMatch();

  } else if (next === 'group-result') {
    showGroupResult(); // modifies the same overlay content

  } else if (next === 'to-r16') {
    overlay.classList.add('hidden');
    startKnockoutMatch(); // G.round is already 'r16' from showGroupResult

  } else if (next === 'show-bracket') {
    overlay.classList.add('hidden');
    advanceKnockoutRound(); // builds next round bracket
    renderBracket();
    showScreen('screen-bracket');

  } else if (next === 'champion') {
    showStats();

  } else if (next === 'eliminated') {
    showStats();
  }
}

function advanceKnockoutRound() {
  if (G.round === 'r16')    { G.round = 'qf';    buildQFBracket();    G.stats.roundReached = 'Quarter-Final'; }
  else if (G.round === 'qf'){ G.round = 'sf';    buildSFBracket();    G.stats.roundReached = 'Semi-Final'; }
  else if (G.round === 'sf'){ G.round = 'final'; buildFinalBracket(); G.stats.roundReached = 'The Final'; }
}


/* ═══════════════════════════════════════════════════════════════════════
   BRACKET SCREEN
═══════════════════════════════════════════════════════════════════════ */

function renderBracket() {
  document.getElementById('bracket-title').textContent = 'Tournament Bracket';
  document.getElementById('bracket-subtitle').textContent =
    `Showing results through ${ROUND_LABELS[G.round] || 'Round of 16'}`;

  const visual = document.getElementById('bracket-visual');
  visual.innerHTML = '';

  const rounds = [
    { key:'r16', label:'Round of 16' },
    { key:'qf',  label:'Quarter-Finals' },
    { key:'sf',  label:'Semi-Finals' },
    { key:'final', label:'Final' },
  ];

  rounds.forEach(({ key, label }) => {
    const arr = G.bracket[key];
    if (!arr || arr.length === 0) return;

    const col = document.createElement('div');
    col.className = 'bracket-round';

    const title = document.createElement('div');
    title.className = 'bracket-round-title';
    title.textContent = label;
    col.appendChild(title);

    const matches = document.createElement('div');
    matches.className = 'bracket-matches';

    arr.forEach(m => {
      const card = document.createElement('div');
      card.className = 'bm-card' + (m.playerMatch ? ' player-match' : '');

      const homeWon = m.played && m.homeScore > m.awayScore;
      const awayWon = m.played && m.awayScore > m.homeScore;

      card.innerHTML = `
        <div class="bm-team-row ${m.played ? (homeWon ? 'winner' : 'loser') : 'tbd'}">
          <span class="bm-name">${m.home.flag} ${m.home.name}</span>
          <span class="bm-score">${m.played ? m.homeScore : '—'}</span>
        </div>
        <div class="bm-divider"></div>
        <div class="bm-team-row ${m.played ? (awayWon ? 'winner' : 'loser') : 'tbd'}">
          <span class="bm-name">${m.away.flag} ${m.away.name}</span>
          <span class="bm-score">${m.played ? m.awayScore : '—'}</span>
        </div>`;
      matches.appendChild(card);
    });

    col.appendChild(matches);
    visual.appendChild(col);
  });
}

function onBracketContinue() {
  startKnockoutMatch();
}

/* ═══════════════════════════════════════════════════════════════════════
   MATCH RATING
═══════════════════════════════════════════════════════════════════════ */

function calcMatchRating(ms, resultType) {
  let r = 6.0;
  if (ms.total > 0) r += (ms.correct / ms.total - 0.5) * 2.0;
  r += (ms.goals + ms.penGoals) * 0.9;
  r += ms.stops * 0.6;
  r += ms.penSaves * 1.0;
  if (resultType === 'win')  r += 0.4;
  if (resultType === 'loss') r -= 0.4;
  return +Math.min(10, Math.max(3.5, Math.round(r * 10) / 10)).toFixed(1);
}

/* ═══════════════════════════════════════════════════════════════════════
   FORM DOTS
═══════════════════════════════════════════════════════════════════════ */

function updateFormDots() {
  const el = document.getElementById('form-dots');
  if (!el) return;
  const recent = G.matchHistory.slice(-3);
  el.innerHTML = recent.map(m => {
    const cls = m.result === 'win' ? 'win' : m.result === 'loss' ? 'loss' : 'draw';
    return `<span class="form-dot ${cls}" title="${m.result.toUpperCase()}"></span>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════════════════════════
   CONFETTI
═══════════════════════════════════════════════════════════════════════ */

function launchConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#f5b731','#ffd980','#2ecc71','#4a9eff','#ffffff','#ff7a2a','#ff6b9d','#9a6fff'];
  for (let i = 0; i < 110; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    const size = 6 + Math.random() * 9;
    p.style.cssText = `left:${Math.random()*100}%;background:${colors[i%colors.length]};`
      + `width:${size}px;height:${size*(Math.random()>.5?.5:1.6)}px;`
      + `animation-delay:${Math.random()*2}s;animation-duration:${2.8+Math.random()*2.5}s;`;
    container.appendChild(p);
  }
  setTimeout(() => container.remove(), 7000);
}

/* ═══════════════════════════════════════════════════════════════════════
   ACHIEVEMENTS
═══════════════════════════════════════════════════════════════════════ */

function getAchievements() {
  const totalGoals = G.stats.goalsScored + G.stats.penGoals;
  const pct = G.stats.total > 0 ? G.stats.correct / G.stats.total : 0;
  const r = G.stats.roundReached;
  return [
    { icon:'🏆', label:'World Champion',     desc:'Win the World Cup',                     earned: r.includes('Champion') },
    { icon:'🥈', label:'Finalist',            desc:'Reach the World Cup Final',             earned: r.includes('The Final') || r.includes('Champion') },
    { icon:'🥉', label:'Semifinalist',        desc:'Reach the Semi-Finals',                 earned: ['Semi-Final','The Final','Champion'].some(s=>r.includes(s)) },
    { icon:'📋', label:'Group Leader',        desc:'Finish 1st in your group',              earned: G.stats.groupFinishPos === 1 },
    { icon:'👟', label:'Golden Boot',         desc:'Score 5+ goals in the tournament',      earned: totalGoals >= 5 },
    { icon:'⭐', label:'Hat-Trick Hero',      desc:'Score 3+ goals in a single match',      earned: G.stats.bestMatchGoals >= 3 },
    { icon:'🎯', label:'Penalty King',        desc:'Convert 3+ penalties',                  earned: G.stats.penGoals >= 3 },
    { icon:'🧱', label:'The Wall',            desc:'Make 5+ saves or defensive stops',      earned: G.stats.defensiveStops >= 5 },
    { icon:'🧤', label:'Penalty Stopper',     desc:'Save at least one penalty',             earned: G.stats.penSaves >= 1 },
    { icon:'🧊', label:'Ice Veins',           desc:'Win a penalty shootout',                earned: G.stats.wonShootout },
    { icon:'💎', label:'Clutch',              desc:'80%+ decisions right (min 5)',          earned: G.stats.total >= 5 && pct >= 0.8 },
    { icon:'✨', label:'Flawless',            desc:'100% decision accuracy (min 4)',        earned: G.stats.total >= 4 && G.stats.correct === G.stats.total },
  ];
}

/* ═══════════════════════════════════════════════════════════════════════
   GOAL EVENTS GENERATOR (for fixtures browser)
═══════════════════════════════════════════════════════════════════════ */

function generateGoalEvents(homeTeam, homeGoals, awayTeam, awayGoals) {
  const events = [];
  const hSquad = getSquad(homeTeam.name);
  const aSquad = getSquad(awayTeam.name);
  for (let i = 0; i < homeGoals; i++) {
    const scorer = hSquad[rand(0, Math.min(5, hSquad.length - 1))];
    const assistIdx = rand(0, Math.min(5, hSquad.length - 1));
    const assist = Math.random() > 0.35 && hSquad[assistIdx] !== scorer ? hSquad[assistIdx] : null;
    events.push({ minute: rand(3, 90), scorer, assist, side: 'home' });
  }
  for (let i = 0; i < awayGoals; i++) {
    const scorer = aSquad[rand(0, Math.min(5, aSquad.length - 1))];
    const assistIdx = rand(0, Math.min(5, aSquad.length - 1));
    const assist = Math.random() > 0.35 && aSquad[assistIdx] !== scorer ? aSquad[assistIdx] : null;
    events.push({ minute: rand(3, 90), scorer, assist, side: 'away' });
  }
  return events.sort((a, b) => a.minute - b.minute);
}

/* ═══════════════════════════════════════════════════════════════════════
   FIXTURES BROWSER
═══════════════════════════════════════════════════════════════════════ */

let _fixturesFromScreen = 'screen-match';
let _hubActionFn = null;  // called when "Play Next Match" clicked on hub

function showHub(actionFn) {
  _hubActionFn = actionFn;

  // Populate hub header
  const phase = G.phase === 'group' ? `Group Stage` : (ROUND_LABELS[G.round] || 'Knockout');
  document.getElementById('hub-subtitle').textContent = phase;

  // Populate next match info from pendingMatch (set before calling showHub via startNextGroupMatch/startKnockoutMatch)
  const pm = G.pendingMatch;
  if (pm) {
    document.getElementById('hub-next-opp').textContent = `${pm.awayTeam.flag} vs ${pm.awayTeam.name}`;
    document.getElementById('hub-card-play-sub').textContent = `vs ${pm.awayTeam.name}`;
  }

  // Reset expand panel
  document.getElementById('hub-expand').classList.add('hidden');
  document.getElementById('hub-expand').innerHTML = '';

  // Stats summary bar
  const { stats } = G;
  document.getElementById('hub-record').textContent =
    `${stats.teamW}W ${stats.teamD}D ${stats.teamL}L · ${stats.teamGF} goals scored`;

  showScreen('screen-hub');
}

function renderHubTable(el) {
  if (G.phase === 'group') {
    const sorted = [...G.groupStandings].sort((a,b) =>
      b.pts-a.pts || (b.gf-b.ga)-(a.gf-a.ga) || b.gf-a.gf
    );
    const playerName = G.player.nation.name;
    const rows = sorted.map((t,i) => {
      const cls = t.name === playerName ? 'lt-player' : (i < 2 ? 'lt-advance' : 'lt-out');
      const gd = t.gf - t.ga;
      return `<tr class="${cls}"><td class="lt-pos">${i+1}</td><td>${t.flag}</td><td>${t.name}</td>
        <td class="lt-num">${t.pts}</td><td class="lt-num">${t.gf}</td><td class="lt-num">${t.ga}</td>
        <td class="lt-num">${gd>=0?'+':''}${gd}</td></tr>`;
    }).join('');
    el.innerHTML = `<div class="hub-ex-title">Group A Standings</div>
      <table class="lt-table"><tr><th></th><th></th><th>Team</th>
      <th class="r">Pts</th><th class="r">GF</th><th class="r">GA</th><th class="r">GD</th></tr>
      ${rows}</table>
      <div style="font-size:.72rem;color:var(--muted);margin-top:8px">🟢 Top 2 advance to R16</div>`;
  } else {
    const labels = {r16:'Round of 16',qf:'Quarter-Final',sf:'Semi-Final',final:'The Final'};
    el.innerHTML = `<div class="hub-ex-title">Your Journey</div>
      <div class="lt-knockout-info">Currently in: <strong>${labels[G.round]||G.round}</strong></div>`;
  }
}

function renderHubMyStats(el) {
  const { stats, player } = G;
  const pct = stats.total > 0 ? Math.round(stats.correct/stats.total*100) : 0;
  el.innerHTML = `<div class="hub-ex-title">${player.name} — ${player.pos}</div>
    <div class="hub-stat-grid">
      <div class="hub-stat-item"><span class="hub-stat-val">${stats.matches}</span><span class="hub-stat-lbl">Matches</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val" style="color:var(--green)">${stats.teamW}</span><span class="hub-stat-lbl">Wins</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val" style="color:var(--gold)">${stats.goalsScored+stats.penGoals}</span><span class="hub-stat-lbl">Goals</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val" style="color:#4a9eff">${stats.assists||0}</span><span class="hub-stat-lbl">Assists</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val" style="color:var(--blue)">${pct}%</span><span class="hub-stat-lbl">Decisions</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val">${stats.defensiveStops}</span><span class="hub-stat-lbl">Stops</span></div>
      <div class="hub-stat-item"><span class="hub-stat-val">${stats.penSaves}</span><span class="hub-stat-lbl">Pen Saves</span></div>
    </div>`;
}

function renderHubTournStats(el) {
  const playerName = G.player.name;
  const scorerMap = {}, assistMap = {};

  function ingest(events) {
    (events || []).forEach(s => {
      if (s.scorer) scorerMap[s.scorer] = (scorerMap[s.scorer] || 0) + 1;
      if (s.assist) assistMap[s.assist] = (assistMap[s.assist] || 0) + 1;
    });
  }

  // Only show data for matchdays that have actually been played
  const completedMDs = G.matchHistory.filter(m => m.isGroupMatch).length;
  if (completedMDs > 0) {
    // Groups B-H: only fixtures whose matchday ≤ completed matchdays (same gate as fixture browser)
    G.allGroupFixtures
      .filter(f => f.matchday <= completedMDs)
      .forEach(f => ingest(f.scorers));
    // Group A non-player events are pushed one-per-matchday in simulateGroupMatchdayOther — all are "played"
    ingest(G.groupAOtherEvents);
  }
  // Player's own played matches (always)
  G.matchHistory.forEach(m => ingest(m.scorers));
  // Knockout non-player matches — only those already played
  ['r16', 'qf', 'sf', 'final'].forEach(round => {
    (G.bracket[round] || []).forEach(m => { if (!m.playerMatch && m.played) ingest(m.scorers); });
  });

  const topScorers = Object.entries(scorerMap).sort((a,b) => b[1] - a[1]).slice(0, 15);
  const topAssists = Object.entries(assistMap).sort((a,b) => b[1] - a[1]).slice(0, 15);

  function buildTable(entries, icon) {
    if (entries.length === 0) return `<div style="color:var(--muted);font-size:.84rem;padding:8px 0">No data yet — play more matches!</div>`;
    return entries.map(([name, val], i) =>
      `<div class="top-scorer-row ${name === playerName ? 'ts-player' : ''}">
        <span class="ts-rank">${i + 1}</span>
        <span class="ts-name">${name}${name === playerName ? ' 👑' : ''}</span>
        <span class="ts-goals">${val} ${icon}</span>
      </div>`
    ).join('');
  }

  el.innerHTML =
    `<div class="hub-ex-title">🌍 Tournament Stats</div>
     <div class="tourn-tabs">
       <button class="tourn-tab active" data-ttab="scorers">⚽ Top Scorers</button>
       <button class="tourn-tab" data-ttab="assists">🎯 Top Assists</button>
     </div>
     <div id="ttab-scorers" class="ttab-pane">${buildTable(topScorers, '⚽')}</div>
     <div id="ttab-assists" class="ttab-pane" style="display:none">${buildTable(topAssists, '🎯')}</div>`;

  el.querySelectorAll('.tourn-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('.tourn-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      el.querySelectorAll('.ttab-pane').forEach(p => p.style.display = 'none');
      el.querySelector(`#ttab-${btn.dataset.ttab}`).style.display = '';
    });
  });
}

function showFixtures(fromScreen) {
  _fixturesFromScreen = fromScreen || 'screen-match';

  const tabsEl = document.getElementById('fixture-round-tabs');
  const listEl = document.getElementById('fixture-list');
  tabsEl.innerHTML = '';
  listEl.innerHTML = '';

  // Only show tabs that have data worth showing
  const allTabs = [
    { id: 'groups', label: 'Group Stage' },
    { id: 'r16',    label: 'Round of 16' },
    { id: 'qf',     label: 'Quarter-Finals' },
    { id: 'sf',     label: 'Semi-Finals' },
    { id: 'final',  label: 'Final' },
  ];
  const tabs = allTabs.filter(t => {
    if (t.id === 'groups') return G.matchHistory.some(m => m.isGroupMatch);
    return (G.bracket[t.id] || []).some(m => m.played);
  });

  if (!tabs.length) {
    listEl.innerHTML = '<div class="mdo-no-events">No matches played yet.</div>';
    showScreen('screen-fixtures');
    return;
  }

  tabs.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = 'fixture-tab-btn';
    btn.textContent = tab.label;
    btn.dataset.tab = tab.id;
    btn.addEventListener('click', () => {
      tabsEl.querySelectorAll('.fixture-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFixtureList(tab.id);
    });
    tabsEl.appendChild(btn);
  });

  // Default to the most recently played round (last tab)
  const lastTab = tabsEl.querySelector('.fixture-tab-btn:last-child');
  lastTab.classList.add('active');
  renderFixtureList(tabs[tabs.length - 1].id);

  showScreen('screen-fixtures');
}

function renderFixtureList(tabId) {
  const listEl = document.getElementById('fixture-list');
  listEl.innerHTML = '';
  const letters = 'ABCDEFGH';

  if (tabId === 'groups') {
    // How many matchdays the player has completed
    const completedMDs = G.matchHistory.filter(m => m.isGroupMatch).length;
    if (completedMDs === 0) {
      listEl.innerHTML = '<div class="mdo-no-events">No group matches played yet.</div>';
      return;
    }

    // Player group fixtures from matchHistory (up to completedMDs)
    const playerFixtures = G.matchHistory
      .filter(m => m.isGroupMatch)
      .map(m => ({
        group: 'A', home: m.home, away: m.away,
        homeScore: m.homeGoals, awayScore: m.awayGoals,
        scorers: m.scorers || [], playerMatch: true,
        label: m.label, matchday: m.matchday,
      }));

    // Group all fixtures by group letter, filtered by matchday
    const byGroup = {};
    for (const ltr of letters) byGroup[ltr] = [];
    playerFixtures.forEach(f => byGroup['A'].push(f));
    G.allGroupFixtures
      .filter(f => f.matchday <= completedMDs)
      .forEach(f => byGroup[f.group].push(f));

    // Sort each group's fixtures by matchday
    for (const ltr of letters) byGroup[ltr].sort((a, b) => (a.matchday||0) - (b.matchday||0));

    for (const ltr of letters) {
      const fixtures = byGroup[ltr];
      if (!fixtures.length) continue;
      const hdr = document.createElement('div');
      hdr.className = 'fixture-group-header';
      hdr.textContent = `Group ${ltr}`;
      listEl.appendChild(hdr);
      fixtures.forEach(f => listEl.appendChild(buildFixtureCard(f)));
    }
  } else {
    const roundLabel = { r16: 'Round of 16', qf: 'Quarter-Finals', sf: 'Semi-Finals', final: 'Final' };
    const matches = (G.bracket[tabId] || []).filter(m => m.played);
    if (!matches.length) {
      listEl.innerHTML = '<div class="mdo-no-events">This round has not been played yet.</div>';
      return;
    }
    // For player matches, attach scorers from matchHistory if not already present
    const playerKnockoutMatches = G.matchHistory.filter(m => !m.isGroupMatch);
    matches.forEach(m => {
      if (m.playerMatch && !m.scorers) {
        const hist = playerKnockoutMatches.find(h =>
          (h.home.name === m.home.name || h.home.name === m.away.name) &&
          (h.away.name === m.home.name || h.away.name === m.away.name)
        );
        m.scorers = hist ? hist.scorers : [];
      }
      const f = {
        home: m.home, away: m.away,
        homeScore: m.homeScore, awayScore: m.awayScore,
        scorers: m.scorers || [], playerMatch: m.playerMatch,
        label: roundLabel[tabId], played: true,
      };
      listEl.appendChild(buildFixtureCard(f));
    });
  }
}

function buildFixtureCard(f) {
  const card = document.createElement('div');
  card.className = 'fixture-card' + (f.playerMatch ? ' player-fixture' : '');

  const played = f.homeScore !== null && f.homeScore !== undefined;
  const homeWon = played && f.homeScore > f.awayScore;
  const awayWon = played && f.awayScore > f.homeScore;

  card.innerHTML = `
    <div class="fc-teams">
      <div class="fc-team-row ${homeWon ? 'winner' : awayWon ? 'loser' : ''}">
        <span class="fc-flag">${f.home ? f.home.flag : '🏳️'}</span>
        <span class="fc-name">${f.home ? f.home.name : '—'}</span>
        <span class="fc-score">${played ? f.homeScore : '—'}</span>
      </div>
      <div class="fc-divider"></div>
      <div class="fc-team-row ${awayWon ? 'winner' : homeWon ? 'loser' : ''}">
        <span class="fc-flag">${f.away ? f.away.flag : '🏳️'}</span>
        <span class="fc-name">${f.away ? f.away.name : '—'}</span>
        <span class="fc-score">${played ? f.awayScore : '—'}</span>
      </div>
    </div>
    <span class="fc-expand-hint">▶</span>
  `;

  if (played) {
    card.addEventListener('click', () => showMatchDetail(f));
  }
  return card;
}

function showMatchDetail(f) {
  const overlay = document.getElementById('match-detail-overlay');
  const hdr = document.getElementById('mdo-header');
  const evEl = document.getElementById('mdo-events');

  hdr.innerHTML = `
    <div class="mdo-round">${f.label || ''}</div>
    <div class="mdo-teams">${f.home ? f.home.flag + ' ' + f.home.name : '—'} vs ${f.away ? f.away.flag + ' ' + f.away.name : '—'}</div>
    <div class="mdo-score">${f.homeScore} — ${f.awayScore}</div>
  `;

  if (!f.scorers || !f.scorers.length) {
    evEl.innerHTML = '<div class="mdo-no-events">No scorer details available.</div>';
  } else {
    evEl.innerHTML = f.scorers.map(s => {
      const teamObj = s.side === 'home' ? f.home : f.away;
      const flag = teamObj ? teamObj.flag : '';
      const assistText = s.assist ? `<span class="mdo-event-assist"> (assist: ${s.assist})</span>` : '';
      return `<div class="mdo-event">
        <span class="mdo-event-min">${s.minute}'</span>
        <span class="mdo-event-icon">⚽</span>
        <span class="mdo-event-text">${flag} ${s.scorer}${assistText}</span>
      </div>`;
    }).join('');
  }

  overlay.classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════════════════════════
   TOP SCORERS GENERATOR
═══════════════════════════════════════════════════════════════════════ */

function generateTopScorers() {
  const scorers = [];
  const playerGoals = G.stats.goalsScored + G.stats.penGoals;
  scorers.push({
    name: G.player.name,
    team: `${G.player.nation.flag} ${G.player.nation.name}`,
    goals: playerGoals,
    isPlayer: true,
  });

  const seen = new Set([G.player.nation.name]);
  ['r16', 'qf', 'sf', 'final'].forEach(round => {
    (G.bracket[round] || []).forEach(m => {
      [m.home, m.away].forEach(team => {
        if (!team || seen.has(team.name)) return;
        seen.add(team.name);
        const squad = getSquad(team.name);
        const depth = ['r16','qf','sf','final'].indexOf(round);
        const goals = poisson(0.4 + depth * 0.55);
        if (goals > 0) {
          scorers.push({ name: squad[0], team: `${team.flag} ${team.name}`, goals, isPlayer: false });
        }
      });
    });
  });

  return scorers.sort((a, b) => b.goals - a.goals).slice(0, 8);
}

/* ═══════════════════════════════════════════════════════════════════════
   STATS SCREEN
═══════════════════════════════════════════════════════════════════════ */

function showStats() {
  switchStatsTab('overview');
  const { player, stats } = G;
  const pos = player.pos;
  const isAtk = ['ST','RW','LW','CAM'].includes(pos);
  const isMid = ['CM','CDM'].includes(pos);
  const isDef = ['CB','LB','RB'].includes(pos);
  const isGK  = pos === 'GK';

  document.getElementById('stats-trophy-icon').textContent = G.stats.roundReached.includes('Champion') ? '🏆' : '⭐';
  document.getElementById('stats-headline').textContent = G.stats.roundReached.includes('Champion') ? 'World Champion!' : 'Tournament Over';
  document.getElementById('stats-sub').textContent =
    `${player.nation.flag} ${player.name} · ${pos} · ${player.nation.name} — ${stats.roundReached}`;

  const skill = clamp(player.skill, 0, 100);
  const fame  = clamp(player.fame,  0, 100);
  document.getElementById('final-bar-skill').style.width = skill + '%';
  document.getElementById('final-bar-pop').style.width   = fame  + '%';
  document.getElementById('final-val-skill').textContent = skill;
  document.getElementById('final-val-pop').textContent   = fame;

  document.getElementById('player-stats-title').textContent = `${player.name} — ${pos}`;

  const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
  const pRows = [
    { label:'Matches Played',   val: stats.matches },
    { label:'Decisions Made',   val: `${stats.correct} / ${stats.total}` },
    { label:'Decision Rate',    val: `${pct}%`, cls: pct >= 67 ? 'green' : '' },
  ];
  if (isAtk || isMid) {
    pRows.push({ label:'Goals Scored', val: stats.goalsScored, cls: stats.goalsScored > 0 ? 'gold' : '' });
    pRows.push({ label:'Penalties Scored', val: stats.penGoals });
  }
  if (isMid || isDef || isGK) {
    pRows.push({ label: isGK ? 'Saves Made' : 'Defensive Stops', val: stats.defensiveStops, cls: stats.defensiveStops > 0 ? 'green' : '' });
  }
  if (isGK) {
    pRows.push({ label:'Penalties Saved', val: stats.penSaves, cls: stats.penSaves > 0 ? 'green' : '' });
  }

  const psBody = document.getElementById('player-stats-body');
  psBody.innerHTML = '';
  pRows.forEach(r => {
    const row = document.createElement('div');
    row.className = 'stat-row';
    row.innerHTML = `<span class="stat-label">${r.label}</span><span class="stat-val ${r.cls||''}">${r.val}</span>`;
    psBody.appendChild(row);
  });

  const tRows = [
    { label:'Wins',          val: stats.teamW, cls: stats.teamW > 0 ? 'green' : '' },
    { label:'Draws',         val: stats.teamD },
    { label:'Losses',        val: stats.teamL, cls: stats.teamL > 0 ? 'red' : '' },
    { label:'Goals For',     val: stats.teamGF },
    { label:'Goals Against', val: stats.teamGA },
    { label:'Stage Reached', val: stats.roundReached, cls:'gold' },
  ];
  const tsBody = document.getElementById('team-stats-body');
  tsBody.innerHTML = '';
  tRows.forEach(r => {
    const row = document.createElement('div');
    row.className = 'stat-row';
    row.innerHTML = `<span class="stat-label">${r.label}</span><span class="stat-val ${r.cls||''}">${r.val}</span>`;
    tsBody.appendChild(row);
  });

  // Tournament top scorers
  const topScorersBody = document.getElementById('top-scorers-body');
  if (topScorersBody) {
    const scorers = generateTopScorers();
    topScorersBody.innerHTML = scorers.length
      ? scorers.map((s, i) =>
          `<div class="top-scorer-row${s.isPlayer ? ' ts-player' : ''}">
            <span class="ts-rank">#${i+1}</span>
            <span class="ts-name">${s.team} — ${s.name}${s.isPlayer ? ' ★' : ''}</span>
            <span class="ts-goals">${s.goals} ⚽</span>
          </div>`
        ).join('')
      : '<div class="stat-row"><span class="stat-label">No goals scored this tournament.</span></div>';
  }

  // Match history
  const mhBody = document.getElementById('match-history-body');
  if (mhBody && G.matchHistory.length > 0) {
    mhBody.innerHTML = G.matchHistory.map(m => {
      const icon = m.result === 'win' ? 'W' : m.result === 'draw' ? 'D' : 'L';
      const cls  = m.result === 'win' ? 'green' : m.result === 'loss' ? 'red' : '';
      const pen  = m.fromShootout ? ' <span style="color:var(--muted);font-size:.75rem">(pens)</span>' : '';
      return `<div class="mh-row">
        <span class="mh-result ${cls}">${icon}</span>
        <span class="mh-label">${m.label}</span>
        <span class="mh-score">${m.home.flag} ${m.homeGoals} – ${m.awayGoals} ${m.away.flag}${pen}</span>
      </div>`;
    }).join('');
  }

  // Achievements
  const achBody = document.getElementById('achievements-body');
  if (achBody) {
    const achs = getAchievements();
    const earned = achs.filter(a => a.earned);
    achBody.innerHTML = achs.map(a => `
      <div class="achievement-badge ${a.earned ? 'earned' : 'unearned'}">
        <span class="ach-icon">${a.icon}</span>
        <div class="ach-text">
          <div class="ach-name">${a.label}</div>
          <div class="ach-desc">${a.desc}</div>
          <div class="ach-check">${a.earned ? '✓ Unlocked' : '—'}</div>
        </div>
      </div>`).join('');
    // Update card header with earned count
    const achCard = achBody.closest('.achievements-card');
    if (achCard) {
      const h3 = achCard.querySelector('h3');
      if (h3) h3.textContent = `Achievements (${earned.length}/${achs.length})`;
    }
  }

  showScreen('screen-stats');
}

/* ═══════════════════════════════════════════════════════════════════════
   PLAY AGAIN
═══════════════════════════════════════════════════════════════════════ */

function onPlayAgain() {
  stopSimulation();
  resetState();
  document.getElementById('player-name').value = '';
  document.getElementById('player-nation').selectedIndex = 0;
  document.getElementById('player-pos').selectedIndex = 0;
  document.getElementById('bar-skill').style.width = '50%';
  document.getElementById('bar-pop').style.width   = '50%';
  document.getElementById('val-skill').textContent = '50';
  document.getElementById('val-pop').textContent   = '50';
  showScreen('screen-create');
}
