// Illustrations originales (SVG) — Formation SNT, Bruxelles
// Une couleur et une illustration par temps de la séance et par diaporama.
const THEME = {
  accueil:{c:"#2563EB", l:"#E8F0FF", nom:"Accueil"},
  tour:   {c:"#7C3AED", l:"#F1EBFF", nom:"Tour de table"},
  rs:     {c:"#DB2777", l:"#FDE9F3", nom:"Réseaux sociaux"},
  rgpd:   {c:"#0284C7", l:"#E3F4FC", nom:"Données"},
  env:    {c:"#059669", l:"#E2F6EE", nom:"Environnement"},
  ia:     {c:"#4F46E5", l:"#ECEBFF", nom:"Intelligence artificielle"},
  iam:    {c:"#4338CA", l:"#E9E8FF", nom:"IA · la machine"},
  iaa:    {c:"#6D28D9", l:"#F0E9FF", nom:"IA · apprendre"},
  iad:    {c:"#9333EA", l:"#F5E8FF", nom:"IA · dépendance"},
  iat:    {c:"#4F46E5", l:"#ECEBFF", nom:"IA · enseigner"},
  pause:  {c:"#D97706", l:"#FEF3DC", nom:"Pause"},
  debat:  {c:"#EA580C", l:"#FFEDE2", nom:"Débat"},
  seance: {c:"#0D9488", l:"#E0F5F2", nom:"Projet"},
  bilan:  {c:"#2563EB", l:"#E8F0FF", nom:"Bilan"}
};
// Diaporama → illustration
const DECK_ILL = {fil:"fil", tel:"rs", sante:"rs", impact:"fil", diff:"fil", rs:"rs", rgpd:"rgpd", dpo:"rgpd", env:"env", envplus:"env", ia:"ia", chapeaux:"debat", infox:"infox", inter:"seance", souv:"souv", eco:"eco"};

const ILL = (()=>{
  const sv = (b, label) => `<svg viewBox="0 0 400 260" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  const blob = (f) => `<path d="M58 128C46 64 112 22 196 26s170 26 176 98-40 118-138 124S70 198 58 128Z" fill="${f}"/>`;
  const dots = (f) => `<g fill="${f}" opacity=".5"><circle cx="40" cy="40" r="4"/><circle cx="360" cy="214" r="5"/><circle cx="352" cy="44" r="3"/><circle cx="30" cy="210" r="3"/></g>`;
  const person = (x,y,skin,shirt,hair) => `<g transform="translate(${x} ${y})"><path d="M-22 60c0-22 10-34 22-34s22 12 22 34z" fill="${shirt}"/><circle cy="10" r="14" fill="${skin}"/><path d="M-14 6c0-12 8-18 15-18s14 6 13 18c-4-6-10-8-14-8s-10 2-14 8z" fill="${hair}"/></g>`;
  return {
  accueil: sv(`${blob("#E8F0FF")}${dots("#2563EB")}
    <rect x="70" y="92" width="150" height="110" rx="6" fill="#fff" stroke="#C7D7FB" stroke-width="3"/>
    <path d="M60 96l85-46 85 46z" fill="#2563EB"/><rect x="138" y="26" width="3" height="30" fill="#1E3A8A"/><path d="M141 28h24l-6 7 6 7h-24z" fill="#F59E0B"/>
    <g fill="#DBE7FE"><rect x="88" y="112" width="26" height="22" rx="3"/><rect x="132" y="112" width="26" height="22" rx="3"/><rect x="176" y="112" width="26" height="22" rx="3"/><rect x="88" y="148" width="26" height="22" rx="3"/><rect x="176" y="148" width="26" height="22" rx="3"/></g>
    <rect x="130" y="150" width="30" height="52" rx="3" fill="#93B4F7"/>
    <rect x="248" y="60" width="86" height="150" rx="16" fill="#1E293B"/><rect x="255" y="72" width="72" height="124" rx="9" fill="#fff"/>
    <g fill="#1E293B"><rect x="266" y="88" width="16" height="16"/><rect x="300" y="88" width="16" height="16"/><rect x="266" y="122" width="16" height="16"/><rect x="288" y="110" width="8" height="8"/><rect x="304" y="126" width="12" height="12"/><rect x="284" y="130" width="8" height="8"/></g>
    <g fill="#fff"><rect x="270" y="92" width="8" height="8"/><rect x="304" y="92" width="8" height="8"/><rect x="270" y="126" width="8" height="8"/></g>
    <rect x="266" y="152" width="50" height="10" rx="5" fill="#2563EB"/><rect x="272" y="170" width="38" height="6" rx="3" fill="#CBD5E1"/>
    <circle cx="350" cy="74" r="16" fill="#F59E0B"/><path d="M343 74l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,"Un lycée et un téléphone avec un QR code"),

  tour: sv(`${blob("#F1EBFF")}${dots("#7C3AED")}
    <ellipse cx="200" cy="196" rx="130" ry="30" fill="#DDD0FB"/>
    ${person(110,150,"#F2C6A0","#7C3AED","#3B2A1A")}${person(200,140,"#C68B5E","#F59E0B","#1F1A17")}${person(290,150,"#FAD9B8","#0EA5E9","#B45309")}
    <g><rect x="44" y="40" width="96" height="44" rx="14" fill="#fff" stroke="#C4B5FD" stroke-width="2.5"/><path d="M92 84l-8 14 18-14z" fill="#fff" stroke="#C4B5FD" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 84h18" stroke="#fff" stroke-width="4"/><rect x="58" y="54" width="56" height="7" rx="3.5" fill="#7C3AED"/><rect x="58" y="67" width="38" height="7" rx="3.5" fill="#DDD6FE"/></g>
    <g><rect x="160" y="22" width="80" height="44" rx="14" fill="#7C3AED"/><path d="M196 66l4 14 10-14z" fill="#7C3AED"/><text x="200" y="52" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="22" font-weight="700" fill="#fff">SNT ?</text></g>
    <g><rect x="262" y="44" width="96" height="44" rx="14" fill="#fff" stroke="#C4B5FD" stroke-width="2.5"/><path d="M300 88l-6 14 16-14z" fill="#fff" stroke="#C4B5FD" stroke-width="2.5" stroke-linejoin="round"/><path d="M294 88h16" stroke="#fff" stroke-width="4"/><circle cx="286" cy="66" r="5" fill="#F59E0B"/><circle cx="304" cy="66" r="5" fill="#F59E0B"/><circle cx="322" cy="66" r="5" fill="#F59E0B"/></g>`,"Trois enseignants autour d'une table qui échangent"),

  rs: sv(`${blob("#FDE9F3")}${dots("#DB2777")}
    <rect x="140" y="30" width="120" height="210" rx="22" fill="#1E293B"/><rect x="150" y="46" width="100" height="178" rx="12" fill="#fff"/>
    <rect x="160" y="58" width="80" height="58" rx="8" fill="#FBCFE8"/><circle cx="182" cy="80" r="9" fill="#fff"/><path d="M160 116l26-24 18 16 14-10 22 18z" fill="#F472B6"/>
    <circle cx="168" cy="132" r="7" fill="#DB2777"/><rect x="180" y="128" width="48" height="7" rx="3.5" fill="#E2E8F0"/>
    <rect x="160" y="148" width="80" height="44" rx="8" fill="#FCE7F3"/><rect x="160" y="200" width="56" height="7" rx="3.5" fill="#E2E8F0"/>
    <g transform="translate(286 70)"><circle r="26" fill="#DB2777"/><path d="M0 11l-11-11a7 7 0 0110-10l1 1 1-1a7 7 0 0110 10z" fill="#fff"/></g>
    <g transform="translate(96 96)"><rect x="-30" y="-18" width="60" height="36" rx="18" fill="#fff" stroke="#F9A8D4" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="18" fill="#DB2777">+99</text></g>
    <g transform="translate(300 168)"><circle r="20" fill="#F59E0B"/><path d="M-6-8v10h12" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(92 176)" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"><path d="M-18 0a18 18 0 0136 0"/><path d="M-10 0a10 10 0 0120 0"/><circle cy="2" r="3" fill="#DB2777"/></g>`,"Un smartphone, des notifications et des likes"),

  rgpd: sv(`${blob("#E3F4FC")}${dots("#0284C7")}
    <path d="M200 34l74 26v56c0 52-34 86-74 102-40-16-74-50-74-102V60z" fill="#0284C7"/>
    <path d="M200 52l56 20v44c0 40-26 68-56 82-30-14-56-42-56-82V72z" fill="#E0F2FE"/>
    <rect x="176" y="110" width="48" height="40" rx="7" fill="#0284C7"/><path d="M186 110v-12a14 14 0 0128 0v12" stroke="#0284C7" stroke-width="7" fill="none"/>
    <circle cx="200" cy="126" r="5" fill="#fff"/><rect x="198" y="128" width="4" height="10" rx="2" fill="#fff"/>
    <g transform="translate(70 80)"><rect width="62" height="76" rx="8" fill="#fff" stroke="#BAE6FD" stroke-width="2.5"/><circle cx="31" cy="26" r="11" fill="#7DD3FC"/><rect x="12" y="46" width="38" height="6" rx="3" fill="#0284C7"/><rect x="16" y="58" width="30" height="6" rx="3" fill="#E2E8F0"/></g>
    <g transform="translate(286 70)"><rect width="56" height="66" rx="8" fill="#fff" stroke="#BAE6FD" stroke-width="2.5"/><path d="M14 22h28M14 34h28M14 46h18" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(300 168)"><circle r="20" fill="#F59E0B"/><text y="7" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="16" fill="#fff">15</text></g>`,"Un bouclier et un cadenas qui protègent des données"),

  env: sv(`${blob("#E2F6EE")}${dots("#059669")}
    <circle cx="190" cy="132" r="80" fill="#38BDF8"/>
    <path d="M140 84c18-8 32 4 30 18s-22 12-24 28 14 22 8 36-30 6-40-14 4-60 26-68zM210 62c22 2 44 16 50 34-10 6-26-2-34 8s6 26-6 34-26-6-24-26-10-36 14-50zM218 168c14-6 30-2 36 8-6 16-24 28-42 30 0-14-4-30 6-38z" fill="#34D399"/>
    <path d="M110 132a80 80 0 00160 0" fill="none" stroke="#0EA5E9" stroke-width="2" opacity=".4"/>
    <g transform="translate(300 60)"><rect width="66" height="104" rx="8" fill="#334155"/><g fill="#475569"><rect x="8" y="10" width="50" height="18" rx="3"/><rect x="8" y="34" width="50" height="18" rx="3"/><rect x="8" y="58" width="50" height="18" rx="3"/></g><g fill="#34D399"><circle cx="16" cy="19" r="3"/><circle cx="16" cy="43" r="3"/></g><circle cx="16" cy="67" r="3" fill="#F59E0B"/><path d="M33 84c8 0 12 6 12 12H21c0-6 4-12 12-12z" fill="#64748B"/></g>
    <g transform="translate(66 170)"><path d="M0 40C0 10 20-6 52-8 50 26 30 42 0 40z" fill="#059669"/><path d="M2 38C14 24 26 14 42 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(66 52)" fill="#F59E0B"><circle r="18"/><g stroke="#F59E0B" stroke-width="4" stroke-linecap="round"><path d="M0-30v-6M0 30v6M-30 0h-6M30 0h6M-21-21l-4-4M21 21l4 4M21-21l4-4M-21 21l-4 4"/></g></g>`,"La Terre, une feuille et un serveur"),

  ia: sv(`${blob("#ECEBFF")}${dots("#4F46E5")}
    <rect x="128" y="56" width="144" height="128" rx="34" fill="#4F46E5"/><rect x="146" y="78" width="108" height="72" rx="22" fill="#EEF2FF"/>
    <circle cx="178" cy="112" r="11" fill="#4F46E5"/><circle cx="222" cy="112" r="11" fill="#4F46E5"/><circle cx="182" cy="108" r="3.5" fill="#fff"/><circle cx="226" cy="108" r="3.5" fill="#fff"/>
    <path d="M186 134q14 9 28 0" stroke="#4F46E5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="196" y="30" width="8" height="26" rx="4" fill="#4F46E5"/><circle cx="200" cy="26" r="10" fill="#F59E0B"/>
    <rect x="110" y="100" width="18" height="40" rx="9" fill="#818CF8"/><rect x="272" y="100" width="18" height="40" rx="9" fill="#818CF8"/>
    <rect x="160" y="190" width="80" height="36" rx="12" fill="#A5B4FC"/>
    <g transform="translate(46 58)"><rect width="72" height="46" rx="14" fill="#fff" stroke="#C7D2FE" stroke-width="2.5"/><text x="36" y="31" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="22" font-weight="700" fill="#4F46E5">?</text></g>
    <g transform="translate(290 168)"><rect width="78" height="46" rx="14" fill="#fff" stroke="#C7D2FE" stroke-width="2.5"/><path d="M14 18h50M14 30h32" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></g>
    <g stroke="#A5B4FC" stroke-width="2.5" fill="#fff"><path d="M300 54l26 18 22-26" fill="none"/><circle cx="300" cy="54" r="7"/><circle cx="326" cy="72" r="7"/><circle cx="348" cy="46" r="7"/></g>`,"Un robot conversationnel et une question"),

  pause: sv(`${blob("#FEF3DC")}${dots("#D97706")}
    <path d="M140 110h110v48c0 30-24 54-55 54s-55-24-55-54z" fill="#fff" stroke="#FCD34D" stroke-width="3"/>
    <path d="M250 124h16a20 20 0 010 40h-20" fill="none" stroke="#FCD34D" stroke-width="10"/>
    <ellipse cx="195" cy="110" rx="55" ry="10" fill="#92400E"/>
    <ellipse cx="195" cy="222" rx="90" ry="10" fill="#FDE68A"/>
    <g stroke="#D97706" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"><path d="M172 88c-10-14 10-20 0-36"/><path d="M196 92c-10-16 12-24 0-44"/><path d="M220 88c-10-14 10-20 0-36"/></g>
    <g transform="translate(300 60)"><rect width="56" height="70" rx="6" fill="#fff" stroke="#FCD34D" stroke-width="2.5"/><path d="M12 20h32M12 32h32M12 44h20" stroke="#D97706" stroke-width="4" stroke-linecap="round"/></g>`,"Une tasse de café fumante"),

  debat: sv(`${blob("#FFEDE2")}${dots("#EA580C")}
    ${[["#2563EB",80,92],["#F8FAFC",160,72],["#DC2626",240,92],["#1E293B",112,170],["#FACC15",200,160],["#16A34A",288,170]].map(([c,x,y])=>`<g transform="translate(${x} ${y})"><ellipse cy="28" rx="40" ry="10" fill="${c}" stroke="${c==="#F8FAFC"?"#CBD5E1":"none"}" stroke-width="2"/><path d="M-24 28c0-30 6-44 24-44s24 14 24 44z" fill="${c}" stroke="${c==="#F8FAFC"?"#CBD5E1":"none"}" stroke-width="2"/><rect x="-24" y="14" width="48" height="8" fill="${c==="#1E293B"?"#475569":"rgba(0,0,0,.15)"}"/></g>`).join("")}`,"Six chapeaux de couleurs différentes"),

  seance: sv(`${blob("#E0F5F2")}${dots("#0D9488")}
    <g stroke="#fff" stroke-width="4" stroke-linejoin="round">
    <path d="M90 70h70v24a14 14 0 1028 0V70h12v70h-24a14 14 0 100 28h24v12H90z" fill="#0D9488"/>
    <path d="M200 70h80v110h-80v-12h24a14 14 0 100-28h-24z" fill="#F59E0B"/>
    <path d="M90 180h110v12a14 14 0 1028 0v-12h52v40H90z" fill="#7C3AED"/></g>
    ${person(336,150,"#C68B5E","#0D9488","#1F1A17")}${person(52,150,"#F2C6A0","#DB2777","#7C2D12")}
    <g transform="translate(300 40)"><circle r="16" fill="#F59E0B"/><path d="M0-6v12M-6 0h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,"Des pièces de puzzle assemblées par une équipe"),

  bilan: sv(`${blob("#E8F0FF")}${dots("#2563EB")}
    <path d="M50 214L150 92l46 54 42-60 112 128z" fill="#93C5FD"/><path d="M150 92l22 26-12 4-10-10-12 14-10-6z" fill="#fff"/><path d="M238 86l22 32-12 2-10-12-8 10-8-4z" fill="#fff"/>
    <path d="M90 214c40-20 60-40 100-46s70-40 50-80" stroke="#2563EB" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/>
    <rect x="236" y="40" width="4" height="48" fill="#1E3A8A"/><path d="M240 42h40l-10 11 10 11h-40z" fill="#F59E0B"/>
    <circle cx="90" cy="214" r="9" fill="#2563EB"/><circle cx="190" cy="168" r="7" fill="#2563EB"/>`,"Un chemin qui mène à un drapeau au sommet"),

  prog: sv(`${blob("#E8F0FF")}${dots("#2563EB")}
    <rect x="96" y="46" width="176" height="168" rx="14" fill="#fff" stroke="#BFDBFE" stroke-width="3"/>
    <rect x="96" y="46" width="176" height="40" rx="14" fill="#2563EB"/><rect x="96" y="70" width="176" height="16" fill="#2563EB"/>
    <rect x="128" y="34" width="8" height="26" rx="4" fill="#1E3A8A"/><rect x="232" y="34" width="8" height="26" rx="4" fill="#1E3A8A"/>
    <g fill="#DBEAFE">${[0,1,2,3,4].map(c=>[0,1,2].map(r=>`<rect x="${112+c*30}" y="${100+r*34}" width="22" height="24" rx="5"/>`).join("")).join("")}</g>
    <rect x="232" y="168" width="22" height="24" rx="5" fill="#F59E0B"/><text x="243" y="186" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="12" fill="#fff">27</text>
    <g transform="translate(300 120)"><path d="M0 0h46v80H0z" fill="#7C3AED"/><path d="M8 0h46v80H8z" fill="#A78BFA"/><path d="M18 20h26M18 32h26M18 44h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,"Un calendrier et un programme"),

  souv: sv(`${blob("#E8F0FF")}${dots("#1D4ED8")}
    <circle cx="200" cy="128" r="76" fill="#1D4ED8"/>
    <g fill="#FACC15">${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6; return `<path transform="translate(${(200+52*Math.cos(a)).toFixed(1)} ${(128+52*Math.sin(a)).toFixed(1)})" d="M0-8l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L0 4.5-5 7.3l1.2-5.6L-8-2.1l5.6-.6z"/>`;}).join("")}</g>
    <path d="M168 136a20 20 0 012-40 28 28 0 0153 6 18 18 0 01-1 34z" fill="#fff"/>
    <rect x="186" y="124" width="28" height="22" rx="4" fill="#1D4ED8"/><path d="M193 124v-6a7 7 0 0114 0v6" stroke="#1D4ED8" stroke-width="4" fill="none"/>
    <g transform="translate(46 172)"><rect width="74" height="48" rx="8" fill="#334155"/><g fill="#475569"><rect x="8" y="8" width="58" height="12" rx="3"/><rect x="8" y="27" width="58" height="12" rx="3"/></g><circle cx="16" cy="14" r="3" fill="#34D399"/><circle cx="16" cy="33" r="3" fill="#34D399"/></g>
    <g transform="translate(300 46)"><rect width="66" height="46" rx="10" fill="#fff" stroke="#BFDBFE" stroke-width="2.5"/><path d="M14 24l10 8 18-18" stroke="#16A34A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,"Le cercle d'étoiles européen et un nuage protégé"),

  eco: sv(`${blob("#FEF3DC")}${dots("#D97706")}
    <rect x="150" y="40" width="100" height="180" rx="20" fill="#1E293B"/><rect x="160" y="54" width="80" height="152" rx="11" fill="#fff"/>
    <rect x="170" y="66" width="60" height="40" rx="6" fill="#FDE68A"/><text x="200" y="93" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="15" fill="#B45309">PUB</text>
    <rect x="170" y="116" width="60" height="8" rx="4" fill="#E2E8F0"/><rect x="170" y="130" width="42" height="8" rx="4" fill="#E2E8F0"/>
    <rect x="170" y="176" width="60" height="18" rx="9" fill="#D97706"/><text x="200" y="189" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="700" font-size="10" fill="#fff">GRATUIT ?</text>
    ${[[90,170],[100,150],[94,130]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="30" ry="10" fill="#F59E0B"/><ellipse cy="-5" rx="30" ry="10" fill="#FCD34D"/></g>`).join("")}
    <text x="94" y="130" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="14" fill="#B45309">€</text>
    <g transform="translate(300 80)"><circle r="30" fill="#fff" stroke="#FCD34D" stroke-width="3"/><circle cy="-8" r="9" fill="#D97706"/><path d="M-15 16c0-10 7-15 15-15s15 5 15 15" fill="#D97706"/></g>
    <path d="M250 110q24 0 30 -12" stroke="#D97706" stroke-width="3" stroke-dasharray="4 6" fill="none"/><path d="M276 172l20 0" stroke="#D97706" stroke-width="3" stroke-dasharray="4 6"/>
    <g transform="translate(316 176)"><rect x="-22" y="-16" width="44" height="32" rx="6" fill="#0284C7"/><path d="M-14-4h28M-14 6h18" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`,"Un smartphone gratuit, des pièces et des données"),

  infox: sv(`${blob("#FDE9F3")}${dots("#DB2777")}
    <rect x="100" y="50" width="170" height="150" rx="12" fill="#fff" stroke="#FBCFE8" stroke-width="3"/>
    <rect x="116" y="68" width="138" height="14" rx="7" fill="#1E293B"/><rect x="116" y="92" width="64" height="48" rx="6" fill="#FBCFE8"/>
    <g fill="#E2E8F0"><rect x="190" y="94" width="64" height="7" rx="3.5"/><rect x="190" y="108" width="54" height="7" rx="3.5"/><rect x="190" y="122" width="60" height="7" rx="3.5"/><rect x="116" y="152" width="138" height="7" rx="3.5"/><rect x="116" y="166" width="110" height="7" rx="3.5"/></g>
    <g transform="translate(272 150)"><circle r="40" fill="none" stroke="#DB2777" stroke-width="10"/><circle r="30" fill="#FDF2F8" opacity=".8"/><rect x="26" y="26" width="16" height="48" rx="8" transform="rotate(-45 26 26)" fill="#DB2777"/><text y="9" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="28" fill="#DB2777">?</text></g>`,"Un article examiné à la loupe"),

  fil: sv(`${blob("#E0F5F2")}${dots("#0D9488")}
    ${person(150,130,"#F2C6A0","#0D9488","#3B2A1A")}
    <rect x="110" y="196" width="180" height="12" rx="6" fill="#99F6E4"/>
    <g transform="translate(150 70)"><circle r="26" fill="#fff" stroke="#5EEAD4" stroke-width="3"/><path d="M-8 10c0-6-8-8-8-18a16 16 0 0132 0c0 10-8 12-8 18z" fill="#F59E0B"/><rect x="-8" y="12" width="16" height="6" rx="3" fill="#94A3B8"/></g>
    <rect x="216" y="130" width="76" height="52" rx="8" fill="#1E293B"/><rect x="222" y="136" width="64" height="40" rx="4" fill="#CCFBF1"/><path d="M206 182h96l-8 10h-80z" fill="#334155"/>
    <path d="M176 70h40" stroke="#0D9488" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><text x="250" y="78" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="14" fill="#0D9488">d'abord</text>
    <text x="236" y="161" font-family="Plus Jakarta Sans,Arial" font-weight="700" font-size="11" fill="#0D9488">ensuite</text>`,"Réfléchir d'abord, l'outil ensuite")
  };
})();
ILL.iam=ILL.ia; ILL.iaa=ILL.ia; ILL.iad=ILL.ia; ILL.iat=ILL.seance||ILL.ia;
const ill = k => ILL[k] || "";
