/* ==========================================================================
   Séance « Enseigner la SNT » – Bruxelles
   Une seule source pour la page Animer et la page Participer.
   Types d'étapes :
     accueil   : QR code unique
     q         : question (kind = mot | texte | choix | multi | echelle)
     quiz      : question à bonne réponse, révélée par le formateur
     synthese  : synthèse du formateur (miroir automatique + théorie + idées)
     info      : écran d'information (canevas, fin)
   Les identifiants (id) font 10 caractères au plus.
   ========================================================================== */
const OUI_NON = ["Oui","Non","À discuter"];

/* Où en est le programme de SNT (sources : lettres de saisine des 20 juillet et 2 novembre 2026, page du CSP) */
const PROGRAMME = {
  dates:[
    ["2019","Programme actuel : 7 thèmes, 1 h 30 par semaine, pas de thème IA."],
    ["20 juillet 2026","Première saisine du Conseil supérieur des programmes : réviser toute la SNT pour y intégrer l'IA."],
    ["15 septembre 2026","Le groupe de rédaction du CSP est constitué."],
    ["2 novembre 2026","Seconde saisine : elle précise les attentes et demande aussi un avis pour la voie professionnelle."],
    ["Décembre 2026","Publication attendue du projet de programme, puis consultation."],
    ["Rentrée 2027","Programme rénové en seconde. Horaire à confirmer."]],
  cols:[
    {h:"Un ancrage scientifique", items:["Le rôle central des données","La pensée informatique et algorithmique","La réalité matérielle et les infrastructures du numérique","Les enjeux environnementaux, géopolitiques, économiques, informationnels et démocratiques, notamment des réseaux sociaux"]},
    {h:"Le volet IA", items:["Comprendre l'IA sans technicité excessive : données, biais, protection, souveraineté numérique","Développer l'esprit critique : dimensions sociétales, éthiques, juridiques, environnementales, en lien avec l'EMI et l'EMC","Donner à chaque élève les clés d'un usage éclairé, dans le cadre des compétences numériques (Pix)"]},
    {h:"Les autres attentes", items:["Un programme « synthétique et concret », mis à jour régulièrement","Éveiller les vocations scientifiques et technologiques","Une représentation équilibrée des femmes et des hommes","Un intitulé qui pourra changer, une déclinaison pour la voie professionnelle"]}],
  cle:"« L'École doit permettre aux élèves d'avoir la maîtrise de ces outils, et non d'en devenir l'objet. »",
  horaire:"Horaire : la saisine de juillet prévoyait 2 h par semaine, dont 1 h d'IA. Celle du 2 novembre ne précise plus l'horaire : il reste à confirmer par l'arrêté.",
  sources:[["Lettre de saisine du 2 novembre 2026","lettre-saisine-snt-2-novembre-2026.pdf"],["Lettre de saisine du 20 juillet 2026","https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-relative-la-revision-du-programme-de-snt-20-juillet-2026pdf-519177.pdf"],["Page du CSP : révision du programme de SNT","https://www.education.gouv.fr/le-conseil-superieur-des-programmes/revision-du-programme-de-sciences-numeriques-et-technologie-snt-de-seconde-505738"]]
};

/* Questions proposées pour le débat à six chapeaux */
const DEBATS = [
  {q:"Faut-il autoriser l'IA pour les devoirs ?", pistes:["d3","ia1"]},
  {q:"Faut-il interdire le smartphone au lycée ?", pistes:["d1"]},
  {q:"Réseaux sociaux avant 15 ans : interdire ou éduquer ?", pistes:["rs1"]}
];
const CHAPEAUX = {
  bleu:{nom:"Chapeau bleu", role:"Organiser : cadrer, synthétiser, décider", c:"#2F5DA8"},
  blanc:{nom:"Chapeau blanc", role:"Les faits et les chiffres, sans interprétation", c:"#E9E6DD", ink:"#14213D"},
  rouge:{nom:"Chapeau rouge", role:"Les émotions et l'intuition, sans justification", c:"#C62828"},
  noir:{nom:"Chapeau noir", role:"La prudence : risques et limites", c:"#1B1B1B"},
  jaune:{nom:"Chapeau jaune", role:"L'optimisme : bénéfices et opportunités", c:"#F2C230", ink:"#14213D"},
  vert:{nom:"Chapeau vert", role:"La créativité : idées nouvelles et alternatives", c:"#2E7D4F"}
};

/* Projets transthématiques : une question de société qui traverse plusieurs thèmes du programme de SNT */
const THEMES_SNT = ["Internet","Le Web","Les réseaux sociaux","Les données structurées et leur traitement","Localisation, cartographie et mobilité","Informatique embarquée et objets connectés","La photographie numérique"];
const FILS = [
  {q:"Qui décide de ce que je vois ?", theme:"Algorithmes, information et réseaux sociaux",
   themes:["Les réseaux sociaux","Le Web","Les données structurées et leur traitement"],
   sp:"Deux élèves tapent la même recherche et ouvrent le même réseau social : ils ne voient pas les mêmes contenus. Pourquoi ?",
   objectif:"Comprendre comment les moteurs de recherche et les réseaux sociaux classent et recommandent l'information, et ce que cela produit : bulles, polarisation, économie de l'attention.",
   pourquoi:"Pour que l'élève sache que son fil est construit pour lui, par un calcul et pour un intérêt économique, et qu'il puisse choisir plutôt que subir.",
   comment:["Comparer les résultats de deux comptes ou de deux moteurs sur une même recherche (Web)","Simuler un algorithme de recommandation sur papier, avec un graphe d'abonnés (réseaux sociaux)","Repérer les données qui nourrissent le calcul : clics, likes, temps de visionnage (données)","Débattre : un algorithme peut-il être neutre ?"],
   production:"Un guide « Reprendre la main sur son fil », présenté aux autres classes de seconde.",
   moment:"Chaque élève prédit ce que l'algorithme lui proposera, puis vérifie.",
   disc:"Mathématiques (graphes, statistiques), documentaliste (information), EMC ou philosophie (liberté de choix)", deck:"rs"},
  {q:"Que sait-on de moi ?", theme:"Données personnelles et traces",
   themes:["Les données structurées et leur traitement","La photographie numérique","Localisation, cartographie et mobilité","Le Web"],
   sp:"Une application de retouche photo gratuite demande l'accès à ta position, tes contacts et ta galerie. Qu'apprend-on de toi en une seule journée ?",
   objectif:"Identifier les traces numériques d'une journée (métadonnées des photos, géolocalisation, cookies, données d'usage) et comprendre comment leur croisement dessine un profil.",
   pourquoi:"Pour que l'élève mesure ce qu'il livre sans le savoir, connaisse ses droits (RGPD) et décide en connaissance de cause, sans paranoïa ni naïveté.",
   comment:["Lire les métadonnées d'une photo : lieu, date, appareil (photographie numérique)","Retracer sur une carte les déplacements d'une journée fictive (localisation)","Observer les cookies d'un site avec les outils du navigateur (Web)","Croiser des données anodines dans un tableau pour reconstituer un profil (données structurées)"],
   production:"La carte des traces d'une journée fictive et une demande d'accès à ses données (article 15 du RGPD).",
   moment:"Mettre à l'épreuve l'argument « je n'ai rien à cacher ».",
   disc:"Mathématiques (croisement, réidentification), SES ou EMC (droit), documentaliste (identité numérique), référent et DPO", deck:"rgpd"},
  {q:"Mon téléphone : outil ou maître ?", theme:"Smartphone, capteurs et attention",
   themes:["Informatique embarquée et objets connectés","Localisation, cartographie et mobilité","Les réseaux sociaux","Internet"],
   sp:"Ton téléphone sait combien de pas tu fais, où tu dors et combien de temps tu passes sur chaque application. Qui profite de ces mesures, et qui décide de ton temps ?",
   objectif:"Comprendre ce que mesurent les capteurs d'un smartphone, où partent ces données, et quels mécanismes retiennent l'attention (notifications, défilement infini).",
   pourquoi:"Pour que l'élève passe de l'usage subi à l'usage choisi : comprendre le système qui capte son attention, c'est pouvoir s'en libérer.",
   comment:["Explorer les capteurs du téléphone et ce qu'ils mesurent (informatique embarquée)","Relever son temps d'écran pendant une semaine, de façon anonyme, et l'analyser (données)","Identifier les données de localisation partagées par les applications (localisation)","Analyser les mécanismes de captation de l'attention (réseaux sociaux)"],
   production:"Un carnet de bord anonyme de la classe et une règle d'usage co-construite, présentée au CVL.",
   moment:"Distinguer corrélation et causalité dans un article sur les écrans.",
   disc:"SVT (sommeil, attention), mathématiques (statistiques), CPE (règle du lycée), philosophie ou lettres (liberté, dépendance)", deck:"tel"},
  {q:"L'IA pense-t-elle à ma place ?", theme:"Intelligence artificielle et délestage cognitif",
   themes:["Les données structurées et leur traitement","La photographie numérique","Le Web"],
   sp:"Une IA rédige en dix secondes un exposé parfait. Un élève le rend. A-t-il appris quelque chose ? Et si l'IA s'était trompée ?",
   objectif:"Comprendre qu'une IA apprend à partir de données et prédit sans comprendre, qu'elle peut se tromper et reproduire des biais, et ce qu'on perd quand on lui délègue l'effort de penser.",
   pourquoi:"Pour que l'élève utilise l'IA comme un outil qu'il contrôle, et non comme une béquille qui pense à sa place : réfléchir d'abord, l'IA ensuite.",
   comment:["Entraîner un modèle de reconnaissance d'images, puis déséquilibrer les données pour créer un biais (données, photographie)","Comparer sa propre réponse à celle d'une IA et chercher ses erreurs","Vérifier les sources citées par une IA sur le Web (« hallucinations »)","Débattre : quel effort ne doit jamais être délégué ?"],
   production:"Un protocole « humain contre IA » et une charte d'usage de l'IA rédigée par la classe.",
   moment:"Faire seul d'abord, puis corriger les erreurs d'une réponse d'IA.",
   disc:"Lettres (écriture), mathématiques (raisonnement), langues (traduction automatique), documentaliste (sources)", deck:"ia"},
  {q:"Combien pèse un clic ?", theme:"Numérique et environnement",
   themes:["Internet","Le Web","La photographie numérique","Informatique embarquée et objets connectés"],
   sp:"Une vidéo en haute définition regardée sur ton téléphone : quel chemin parcourt-elle, et que consomme-t-elle, de la mine au data center ?",
   objectif:"Rendre visible la matérialité du numérique (terminaux, réseaux, centres de données) et savoir où se concentrent les impacts : surtout dans la fabrication.",
   pourquoi:"Pour que l'élève fonde ses choix sur des faits mesurés plutôt que sur la culpabilité ou les idées reçues, et sache quels gestes comptent vraiment.",
   comment:["Retracer le trajet d'une donnée : câbles sous-marins, routeurs, centres de données (Internet)","Mesurer le poids d'une page web et de ses images (Web, photographie numérique)","Retracer le cycle de vie d'un smartphone ou d'un objet connecté (informatique embarquée)","Débattre de l'effet rebond"],
   production:"Un inventaire du matériel du lycée et une campagne de sobriété menée avec les éco-délégués.",
   moment:"Vérifier un chiffre qui circule sur les réseaux.",
   disc:"Physique-chimie (énergie), SVT ou géographie (ressources), mathématiques (calcul d'empreinte), éco-délégués", deck:"env"},
  {q:"Vrai ou faux ? Comment je le sais ?", theme:"Désinformation et images",
   themes:["La photographie numérique","Le Web","Les réseaux sociaux","Localisation, cartographie et mobilité"],
   sp:"Une photo choc circule sur les réseaux sociaux. Est-elle vraie, retouchée, sortie de son contexte, ou générée par une IA ?",
   objectif:"Savoir vérifier une image et une information : métadonnées, recherche d'image inversée, géolocalisation, source, contexte, mécanismes de viralité.",
   pourquoi:"Pour que l'élève ajuste sa confiance à la qualité des preuves, et ne devienne ni crédule, ni complotiste.",
   comment:["Analyser une image : pixels, retouche, métadonnées (photographie numérique)","Remonter à la source avec une recherche d'image inversée (Web)","Géolocaliser une photo à partir d'indices visuels (localisation)","Comprendre pourquoi le faux circule plus vite que le vrai (réseaux sociaux)"],
   production:"Une enquête de vérification publiée au CDI ou sur le site du lycée.",
   moment:"Ajuster sa confiance selon la source et les preuves.",
   disc:"Histoire (critique des sources), documentaliste (vérification), arts plastiques (image), langues (presse étrangère)", deck:"infox"}
];
const GRILLE = [
  ["La situation-problème","Quelle situation concrète, tirée de la vie des élèves, déclenche le questionnement ?"],
  ["L'objectif","Qu'est-ce que les élèves doivent avoir compris à la fin du projet ?"],
  ["Le pourquoi","Qu'est-ce que ça change pour eux, comme utilisateurs et comme citoyens ?"],
  ["Les thèmes traversés","Quels thèmes du programme de SNT le projet traverse-t-il, et quelle notion dans chacun ?"],
  ["Le temps sans outil","À quel moment l'élève réfléchit-il seul, avant tout écran ou toute IA ?"],
  ["Les preuves","Qu'est-ce que les élèves mesurent, observent, vérifient eux-mêmes ?"],
  ["Le débat","Sur quels faits débattent-ils, avec quelles règles (six chapeaux, débat mouvant) ?"],
  ["La production","Quoi, pour quel public, avec qui (CDI, vie scolaire, autres disciplines) ?"],
  ["La preuve de progrès","Comment saurons-nous que leur esprit critique a progressé ?"]
];

const SEANCE = [
 {id:"accueil", titre:"Accueil", duree:8, items:[
   {t:"accueil", id:"A0", court:"Bienvenue et QR code",
    notes:"Chacun flashe le QR code une seule fois et garde la page ouverte : les questions arriveront sur son téléphone. Prénom facultatif. Annoncer le principe : une question, vos réponses à l'écran, on discute, puis une synthèse."}
,
   {t:"prog", id:"A1", court:"Où en est le programme ?", titre:"Où en est le programme de SNT ?",
    notes:"3 minutes. Message : le programme change, mais le cap est connu et c'est celui de cette formation. La lettre du 2 novembre demande que les élèves aient « la maîtrise de ces outils, et non d'en devenir l'objet », un esprit critique travaillé avec l'EMI et l'EMC, des données, leurs biais et leur protection, la réalité matérielle du numérique, la souveraineté numérique et l'égalité filles-garçons. Sur l'horaire, rester prudent : la saisine de juillet prévoyait 2 h dont 1 h d'IA, celle du 2 novembre ne le précise plus ; attendre l'arrêté."}
 ]},

 {id:"tour", titre:"Tour de table", duree:15, items:[
   {t:"q", id:"T1", kind:"mot", court:"La SNT en un mot", texte:"La SNT, pour vous, en un mot ?", aide:"Un mot ou une courte expression.",
    notes:"Lire le nuage à voix haute. On le comparera au nuage de fin de séance."},
   {t:"q", id:"T2", kind:"multi", court:"Ce que vous faites", texte:"Qu'est-ce que vous faites le plus en SNT ?", aide:"Plusieurs réponses possibles.",
    options:["Programmation (Python ou blocs)","Activités débranchées","Documents, vidéos","Débats, exposés","Projets en groupe","Outils en ligne (cartes, simulateurs)","Actualité du numérique"]},
   {t:"q", id:"T4", kind:"echelle", court:"Place de l'impact sociétal", texte:"Quelle place a l'impact sociétal dans vos séances ?", min:"Quasi absent", max:"Au cœur de chaque séance"},
   {t:"q", id:"T6", kind:"texte", court:"Votre plus grande difficulté", texte:"Votre plus grande difficulté en SNT ?", aide:"Horaire, matériel, légitimité, élèves, programmation…", pistes:["snt"]},
   {t:"synthese", id:"S1", court:"Synthèse : enseigner la SNT", titre:"Enseigner la SNT : une culture, pas une technique",
    miroir:["T1","T2","T4","T6"],
    theorie:[
      {txt:"La SNT vise deux finalités : comprendre les enjeux scientifiques et sociétaux de l'informatique, et adopter un usage réfléchi du numérique. Chaque thème a une rubrique « impacts sur les pratiques humaines ».", src:"Programme de SNT, BO spécial n° 1 du 22 janvier 2019"},
      {txt:"La pensée informatique (abstraire, décomposer, modéliser, automatiser) est une compétence de base pour tous, pas seulement pour les futurs informaticiens : elle se travaille autant à la main qu'à l'écran.", src:"J. M. Wing, « Computational thinking », Communications of the ACM, 49(3), 2006"},
      {txt:"Les représentations des élèves (« Internet, c'est le nuage », « l'IA comprend ») sont le point de départ de l'apprentissage : on enseigne en les faisant émerger puis en les confrontant aux faits.", src:"J.-P. Astolfi, L'erreur, un outil pour enseigner, ESF, 1997"}],
    idees:["Une question de société par thème, comme fil rouge de la séquence","Des activités débranchées quand le matériel manque (IREM de Lille, CS Unplugged)","Une banque d'activités commune à l'équipe, sur la Forge des communs numériques"],
    question:"Si un élève ne retenait qu'une idée de la SNT en fin de seconde, laquelle voudriez-vous que ce soit ?"}
 ]},

 {id:"rs", titre:"Réseaux sociaux et smartphones", duree:14, items:[
   {t:"quiz", id:"Z7", court:"Quiz : qui paie le gratuit ?", texte:"Comment la plupart des réseaux sociaux gratuits gagnent-ils leur argent ?",
    options:["Grâce aux dons des utilisateurs","Par la publicité ciblée, grâce aux données des utilisateurs","Grâce à des subventions publiques"], bonne:1,
    expli:"Publicité ciblée : plus on reste longtemps, plus on produit de données et plus on voit de publicités. Identifier les sources de revenus des réseaux sociaux est une capacité attendue du programme."},
   {t:"q", id:"R1", kind:"texte", court:"Et vous ?", texte:"Que faites-vous déjà avec vos élèves sur les réseaux sociaux et le smartphone ?", aide:"Une séance, un débat, une règle de classe… ou rien encore.", pistes:["rs1"]},
   {t:"q", id:"R2", kind:"choix", court:"La question pour vos élèves", texte:"Quelle question poseriez-vous en premier à vos élèves ?",
    options:["Pourquoi l'application est-elle gratuite ?","Pourquoi ton fil est-il différent de celui de ton voisin ?","As-tu du mal à arrêter de faire défiler ?","Qui peut voir tes publications ?"], pistes:["rs2"]},
   {t:"q", id:"R3", kind:"choix", court:"Décision d'équipe", texte:"Une séance commune sur le modèle économique des réseaux sociaux, dans toutes les classes de seconde ?", options:OUI_NON},
   {t:"synthese", id:"S2", court:"Synthèse : réseaux sociaux", titre:"Réseaux sociaux : comprendre avant de juger",
    miroir:["Z7","R2","R3"],
    theorie:[
      {txt:"Les adolescents cherchent en ligne ce que cherchaient les générations précédentes : se retrouver entre pairs, gagner de l'autonomie. Ce qui change, ce sont les propriétés des « publics en réseau » : ce qu'on publie persiste, se voit, se retrouve et se diffuse.", src:"d. boyd, It's Complicated: The Social Lives of Networked Teens, Yale University Press, 2014 (trad. fr. C'est compliqué, C&F éditions)"},
      {txt:"Les algorithmes classent l'information selon des logiques différentes : la popularité, l'autorité, la réputation, et la prédiction à partir de nos traces. Comprendre ces logiques, c'est comprendre pourquoi deux fils diffèrent.", src:"D. Cardon, À quoi rêvent les algorithmes, Seuil, 2015"},
      {txt:"Le lien entre réseaux sociaux et santé mentale des adolescents est débattu : J. Haidt y voit une cause majeure, C. Odgers juge les preuves équivoques et met en garde contre une panique qui détournerait des vraies causes. Un bon sujet pour apprendre aux élèves à lire une controverse.", src:"J. Haidt, The Anxious Generation, 2024 ; C. L. Odgers, Nature, 628, p. 29-30, 2024"}],
    idees:["Étudier les propriétés d'une publication (persistance, visibilité, diffusion) sur un exemple fictif","Lire avec les élèves deux positions opposées et chercher les preuves de chacune","Faire jouer Bad News pour comprendre les techniques de désinformation"],
    question:"Comment parler des risques des réseaux sociaux sans alimenter la panique, ni fermer les yeux ?"}
 ]},

 {id:"rgpd", titre:"Données et RGPD", duree:14, items:[
   {t:"quiz", id:"Z6", court:"Quiz : 15 ans", texte:"En France, à partir de quel âge un mineur peut-il consentir seul aux traitements de ses données fondés sur le consentement ?",
    options:["13 ans","15 ans","18 ans"], bonne:1,
    expli:"15 ans (article 45 de la loi Informatique et Libertés). En dessous, l'accord d'un parent s'ajoute à celui du mineur. La CNIL précise que ce n'est pas une « majorité numérique globale »."},
   {t:"q", id:"G1", kind:"multi", court:"Les données de vos élèves", texte:"Quelles données de vos élèves passent par vos outils ?", aide:"Plusieurs réponses possibles.",
    options:["ENT et vie scolaire","Quiz et exercices en ligne","Formulaires","Photos ou vidéos de classe","IA grand public","Applications sur téléphone","Je ne sais pas vraiment"], pistes:["rg1"]},
   {t:"q", id:"G2", kind:"choix", court:"Votre DPO", texte:"Savez-vous qui est le délégué à la protection des données (DPO) de votre établissement ?", options:["Oui, et je l'ai déjà sollicité","Oui, de nom","Non"]},
   {t:"q", id:"G3", kind:"choix", court:"Décision d'équipe", texte:"Une liste d'outils validés avec le DPO, partagée par toute l'équipe ?", options:OUI_NON, pistes:["rg2"]},
   {t:"synthese", id:"S3", court:"Synthèse : données", titre:"Données : maîtriser ce qu'on sait de nous",
    miroir:["Z6","G1","G2","G3"],
    theorie:[
      {txt:"La vie privée n'oppose pas « public » et « secret » : une donnée circule bien ou mal selon le contexte. Une note donnée au professeur n'a pas vocation à finir chez un annonceur. C'est l'« intégrité contextuelle ».", src:"H. Nissenbaum, Privacy in Context, Stanford University Press, 2010"},
      {txt:"L'argument « je n'ai rien à cacher » réduit la vie privée au secret. Il oublie l'agrégation de données anodines, l'exclusion, et le déséquilibre de pouvoir entre celui qui collecte et celui qui est observé.", src:"D. J. Solove, « I've Got Nothing to Hide » and Other Misunderstandings of Privacy, San Diego Law Review, 44, 2007"},
      {txt:"Le droit français garantit à chacun l'autodétermination informationnelle : pouvoir maîtriser les données qui le concernent. La CNIL veut que les mineurs exercent eux-mêmes leurs droits d'accès, d'effacement et d'opposition.", src:"CNIL, recommandations sur les droits numériques des mineurs"}],
    idees:["Mettre à l'épreuve « je n'ai rien à cacher » avec les élèves, à partir de données anodines","Cartographier avec eux les données que le lycée détient sur eux","Rédiger une vraie demande d'accès à ses données (article 15 du RGPD)"],
    question:"Quelles données de nos élèves collectons-nous sans en avoir vraiment besoin ?"}
 ]},

 {id:"env", titre:"Environnement", duree:14, items:[
   {t:"quiz", id:"Z1", court:"Quiz : l'impact d'un smartphone", texte:"Pour un smartphone, quelle étape pèse le plus dans son impact environnemental ?",
    options:["Son utilisation quotidienne (recharge)","Sa fabrication","Son transport jusqu'au magasin","Les données échangées sur les réseaux"], bonne:1,
    expli:"La fabrication : extraction des métaux, composants, assemblage. Pour tout le numérique en France, les terminaux représentent 50 % de l'empreinte carbone (ADEME-Arcep, 2025)."},
   {t:"q", id:"E1", kind:"texte", court:"Et vous ?", texte:"Que faites-vous, ou que pourriez-vous faire, sur l'impact environnemental du numérique ?", aide:"Une mesure, un débat, une action dans l'établissement…", pistes:["env1","env2"]},
   {t:"q", id:"E2", kind:"choix", court:"Décision d'équipe", texte:"Un inventaire du matériel de l'établissement, mené avec les éco-délégués ?", options:OUI_NON},
   {t:"synthese", id:"S4", court:"Synthèse : environnement", titre:"Environnement : mesurer avant de culpabiliser",
    miroir:["Z1","E1","E2"],
    theorie:[
      {txt:"Le numérique représentait 4,4 % de l'empreinte carbone de la France en 2022. Les terminaux en font 50 %, les centres de données 46 %, les réseaux 4 %, et la fabrication concentre la majorité des impacts.", src:"ADEME-Arcep, évaluation de l'impact environnemental du numérique en France, 2025"},
      {txt:"Rendre une technologie plus efficace peut augmenter sa consommation totale, parce qu'on s'en sert davantage : c'est l'effet rebond. Les gains d'efficacité ne suffisent donc pas sans réflexion sur les usages.", src:"W. S. Jevons, The Coal Question, 1865 (paradoxe de Jevons)"},
      {txt:"Le cadre d'usage de l'IA demande de renoncer à l'IA quand une solution moins coûteuse, comme une simple recherche sur le Web, suffit.", src:"Ministère de l'Éducation nationale, cadre d'usage de l'IA en éducation, juin 2025"}],
    idees:["Faire calculer aux élèves l'effet de garder son téléphone deux ans de plus","Comparer la consommation estimée de deux IA sur compar:IA","Débattre de l'effet rebond à partir d'un exemple du quotidien (streaming, stockage)"],
    question:"Quel usage numérique de notre établissement pourrions-nous supprimer sans rien perdre ?"}
 ]},

 {id:"ia", titre:"Intelligence artificielle", duree:14, items:[
   {t:"quiz", id:"Z8", court:"Quiz : l'hallucination", texte:"Une IA générative peut-elle citer un livre ou un article scientifique qui n'existe pas ?",
    options:["Non, elle cherche toujours dans des bases vérifiées","Oui, c'est une « hallucination »"], bonne:1,
    expli:"Oui. Le modèle produit le texte le plus probable, pas le plus vrai. D'où l'importance de faire vérifier les sources, avec le professeur documentaliste."},
   {t:"q", id:"I1", kind:"choix", court:"Vos élèves et l'IA", texte:"D'après ce que vous observez, vos élèves utilisent l'IA pour leurs devoirs…", options:["Presque tous","Une partie","Rarement","Je ne sais pas"], pistes:["ia1"]},
   {t:"q", id:"I2", kind:"choix", court:"Le dilemme", texte:"Pour les devoirs : interdire l'IA, ou l'autoriser avec un cadre ?", options:["Interdire","Autoriser avec un cadre","Ça dépend du devoir"], pistes:["d3","d4"]},
   {t:"q", id:"I3", kind:"choix", court:"Décision d'équipe", texte:"Un code commun pour chaque devoir : 1 IA libre, 2 IA déclarée, 3 sans IA ?", options:OUI_NON, pistes:["ia2"]},
   {t:"synthese", id:"S5", court:"Synthèse : IA", titre:"IA : ne pas confondre produire et apprendre",
    miroir:["Z8","I1","I2","I3"],
    theorie:[
      {txt:"Nous confions sans cesse une partie de notre travail mental à des outils (agenda, GPS, calculatrice) : c'est la délégation cognitive. Elle libère de l'énergie, mais elle a aussi un coût sur ce que l'on retient et sur ce que l'on croit savoir.", src:"E. F. Risko et S. J. Gilbert, « Cognitive offloading », Trends in Cognitive Sciences, 20(9), 2016"},
      {txt:"Ce qui rend l'apprentissage plus facile sur le moment n'est pas ce qui le rend durable. Les difficultés désirables (se tester, espacer, produire soi-même) ralentissent, mais font mieux retenir. Une IA qui donne la réponse supprime précisément cet effort.", src:"R. A. Bjork et E. L. Bjork, « Desirable difficulties in theory and practice », Journal of Applied Research in Memory and Cognition, 9(4), 2020"},
      {txt:"L'impression d'intelligence d'une IA générative est une « illusion trompeuse ». Son usage doit soutenir l'effort d'apprentissage, et l'on évalue la façon dont l'élève pense, vérifie et justifie.", src:"Conseil scientifique de l'éducation nationale, conférence du 25 mars 2026"}],
    idees:["Des consignes qui font penser : « ne me donne pas la réponse, pose-moi des questions »","L'IA comme contradicteur : l'élève argumente contre sa réponse","Évaluer la trace de la démarche plutôt que le seul produit fini"],
    question:"Dans votre discipline, quel effort ne doit jamais être délégué à une IA ?"}
 ]},

 {id:"pause", titre:"Pause", duree:10, items:[
   {t:"info", id:"PAU", court:"Pause", titre:"Pause · 10 minutes", texte:"Gardez votre page ouverte : la suite arrive sur votre téléphone."}
 ]},

 {id:"debat", titre:"Débat à six chapeaux", duree:25, items:[
   {t:"q", id:"H0", kind:"choix", hat:"bleu", court:"Bleu · choisir la question", texte:"Quelle question voulez-vous débattre ?", options:DEBATS.map(d=>d.q),
    notes:"Chapeau bleu : poser le cadre. Un seul chapeau à la fois, tout le groupe pense dans la même direction (pensée parallèle). Objectif : une décision d'équipe. La question la plus votée s'affiche ensuite sur chaque écran."},
   {t:"q", id:"H1", kind:"texte", hat:"blanc", court:"Blanc · les faits", texte:"Chapeau blanc : que sait-on vraiment ? Un fait, un chiffre, une observation en classe.", aide:"Des faits, pas des opinions. Ce qui nous manque compte aussi."},
   {t:"q", id:"H2", kind:"mot", hat:"rouge", court:"Rouge · le ressenti", texte:"Chapeau rouge : votre ressenti, en un mot, sans vous justifier.", aide:"Une émotion, une intuition."},
   {t:"q", id:"H3", kind:"texte", hat:"noir", court:"Noir · les risques", texte:"Chapeau noir : qu'est-ce qui peut mal tourner ?", aide:"Risques, limites, effets pervers."},
   {t:"q", id:"H4", kind:"texte", hat:"jaune", court:"Jaune · les bénéfices", texte:"Chapeau jaune : qu'est-ce que ça peut apporter ?", aide:"Bénéfices, opportunités, pour qui."},
   {t:"q", id:"H5", kind:"texte", hat:"vert", court:"Vert · les idées", texte:"Chapeau vert : et si on faisait autrement ?", aide:"Une idée nouvelle, une alternative, une règle inventée."},
   {t:"q", id:"H6", kind:"choix", hat:"bleu", court:"Bleu · décider", texte:"Chapeau bleu : que décidons-nous pour notre lycée ?", options:["Une règle commune pour tout le lycée","Un cadre commun, adapté par discipline","Chacun décide dans sa classe","Il faut d'abord en reparler"],
    notes:"Synthèse du chapeau bleu : relire les réponses des chapeaux blanc, noir, jaune et vert, puis faire voter. Le résultat rejoint les décisions d'équipe du bilan."}
 ]},

 {id:"seance", titre:"Construire un projet transthématique", duree:50, items:[
   {t:"vie", id:"V0", court:"Partir de la vie des élèves", titre:"Partir de la vie quotidienne des élèves",
    notes:"2 minutes. Poser l'objectif : les projets partent de ce que les élèves vivent avec leur téléphone, les réseaux sociaux, l'appareil photo et l'IA. Une bonne situation-problème dérange un peu."},
   {t:"banque", id:"V1", court:"Banque de situations-problèmes", titre:"Banque de situations-problèmes",
    notes:"5 minutes. Filtrer par catégorie, cliquer sur une carte pour l'agrandir. Les participants voient la banque sur leur téléphone et peuvent s'en inspirer pour leur projet."},
   {t:"fils", id:"C0", court:"Six projets transthématiques", titre:"Six projets transthématiques",
    notes:"Présenter le principe en 2 minutes : un projet transthématique traverse plusieurs thèmes du programme de SNT autour d'une même question de société, au lieu de les traiter l'un après l'autre. Cliquer sur « Voir le projet » pour détailler la situation-problème, l'objectif, le pourquoi et le comment."},
   {t:"q", id:"C1", kind:"choix", court:"Choisir son projet", texte:"Quel projet transthématique voulez-vous construire ?", options:FILS.map(f=>f.q),
    notes:"Former des groupes de 3 ou 4 autour des projets les plus choisis, en mêlant les profils (SNT, autres disciplines, documentaliste, référent)."},
   {t:"grille", id:"C2", court:"La grille en 9 questions", titre:"Construire le projet : 9 questions", duree:35,
    notes:"35 minutes. Passer dans les groupes. Insister sur la situation-problème (question 1), les thèmes traversés (question 4), le temps sans outil (question 5) et la preuve de progrès (question 9)."},
   {t:"q", id:"C3", kind:"texte", court:"Votre projet en une phrase", texte:"Votre projet en une phrase : titre, situation-problème, thèmes traversés.", aide:"Une réponse par groupe."},
   {t:"info", id:"C4", court:"Le regard croisé", titre:"Le regard croisé · 15 minutes",
    lignes:[["5 min","Le groupe A présente sa situation-problème au groupe B, qui réagit comme des élèves de seconde"],["5 min","On inverse les rôles"],["5 min","Chaque groupe note une force, une question, une idée pour l'autre groupe"]]},
   {t:"q", id:"C5", kind:"texte", court:"Ce que nous modifions", texte:"Après le regard croisé : qu'est-ce que votre groupe va modifier dans son projet ?", aide:"Une réponse par groupe."}
 ]},

 {id:"bilan", titre:"Bilan", duree:15, items:[
   {t:"q", id:"B1", kind:"mot", court:"La SNT en un mot, maintenant", texte:"Et maintenant, la SNT pour vous, en un mot ?", compare:"T1"},
   {t:"synthese", id:"SF", court:"Synthèse finale", titre:"Comprendre des systèmes pour décider",
    miroir:["T1","B1","R3","G3","E2","I3","H6","C1"],
    theorie:[
      {txt:"Les quatre thèmes ont la même structure : un système technique (algorithme de recommandation, traitement de données, chaîne de fabrication, modèle d'IA), des effets sur la société, et des choix possibles. La SNT apprend à voir le système derrière l'usage.", src:"Programme de SNT, BO 2019 : notions transversales (données, algorithmes, langages, machines) et rubriques « impacts »"},
      {txt:"Trois gestes professionnels reviennent partout : partir de la technique, faire mesurer par les élèves, débattre sur des faits. Le professeur reste neutre sur les choix de société, pas sur les faits.", src:"Synthèse des cadres de la séance : programme, CNIL, ADEME-Arcep, cadre d'usage de l'IA, CSEN"},
      {txt:"L'éducation au numérique n'est pas l'affaire d'un seul professeur : l'éducation aux médias et à l'information, la culture et la citoyenneté numériques concernent toutes les disciplines.", src:"Éduscol, éducation à la culture et à la citoyenneté numériques ; CLEMI, Les essentiels de l'EMI, 2025"}],
    idees:["Un trinôme SNT, documentaliste, référent numérique dans chaque établissement","Les décisions d'équipe et les projets transthématiques construits aujourd'hui, à présenter en conseil pédagogique","Un point d'étape dans trois mois, avec ce que chacun a testé"],
    question:"Quelle est la première chose que vous ferez différemment lundi ?"},
   {t:"q", id:"B2", kind:"texte", court:"Mon engagement", texte:"Qu'est-ce que vous ferez différemment, dès la semaine prochaine ?", aide:"Une action réaliste, dans votre discipline ou votre fonction."},
   {t:"info", id:"FIN", court:"Merci", titre:"Merci !", texte:"Les ressources, les éléments de réponse et les synthèses restent en ligne sur la page Ressources."}
 ]}
];
