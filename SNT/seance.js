/* ==========================================================================
   Séance « Enseigner la SNT » – Bruxelles
   Une seule source pour la page Animer et la page Participer.
   Types d'étapes :
     accueil   : QR code unique
     q         : question (kind = mot | texte | choix | multi | echelle)
     quiz      : question à bonne réponse, révélée par le formateur
     synthese  : synthèse du formateur (miroir automatique + théorie + idées)
     expo      : exposé théorique sourcé (points, chiffres) avec, si kind est donné, une question en direct en bas de la diapo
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
  {q:"Faut-il autoriser l'IA pour les devoirs ?", pistes:["d3","ia1"], deck:"ia"},
  {q:"Faut-il interdire le smartphone au lycée ?", pistes:["d1"], deck:"tel"},
  {q:"Réseaux sociaux avant 15 ans : interdire ou éduquer ?", pistes:["rs1"], deck:"rs"}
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
   {t:"q", id:"T4", kind:"echelle", court:"Place de l'impact sociétal", texte:"Quelle place a l'impact sociétal dans vos séances ?", min:"Quasi absent", max:"Au cœur de chaque séance", plus:"impact"},
   {t:"q", id:"T6", kind:"texte", court:"Votre plus grande difficulté", texte:"Votre plus grande difficulté en SNT ?", aide:"Horaire, matériel, légitimité, élèves, programmation…", pistes:["snt"], plus:"diff"},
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
   {t:"q", id:"R1", kind:"texte", court:"Et vous ?", texte:"Que faites-vous déjà avec vos élèves sur les réseaux sociaux et le smartphone ?", aide:"Une séance, un débat, une règle de classe… ou rien encore.", pistes:["rs1"], deck:"rs"},
   {t:"q", id:"R2", kind:"choix", court:"La question pour vos élèves", texte:"Quelle question poseriez-vous en premier à vos élèves ?",
    options:["Pourquoi l'application est-elle gratuite ?","Pourquoi ton fil est-il différent de celui de ton voisin ?","As-tu du mal à arrêter de faire défiler ?","Qui peut voir tes publications ?"], pistes:["rs2"], plus:"sante"},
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
   {t:"q", id:"G2", kind:"choix", court:"Votre DPO", texte:"Savez-vous qui est le délégué à la protection des données (DPO) de votre établissement ?", options:["Oui, et je l'ai déjà sollicité","Oui, de nom","Non"], plus:"dpo"},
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
   {t:"q", id:"E1", kind:"texte", court:"Et vous ?", texte:"Que faites-vous, ou que pourriez-vous faire, sur l'impact environnemental du numérique ?", aide:"Une mesure, un débat, une action dans l'établissement…", pistes:["env1","env2"], plus:"envplus"},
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

 /* ===== Approfondissement IA (≈ 45 min) : exposé théorique et critique, une question en direct par diapo.
    Sources principales : protocole A.U.D.I.T. de P. Dupeyrat (CC BY-NC-SA 4.0) et études citées sur chaque diapo. ===== */
 {id:"iam", titre:"IA · Ce qu'est un modèle de langage", duree:12, items:[
   {t:"expo", id:"X01", court:"Prédire n'est pas comprendre", titre:"Prédire n'est pas comprendre",
    points:[
      {txt:"Un modèle de langage calcule, mot après mot, la suite la plus probable d'un texte, à partir des régularités apprises sur d'immenses corpus. Il n'a accès ni au sens, ni à la vérité : c'est un « perroquet stochastique ».", src:"E. M. Bender, T. Gebru, A. McMillan-Major, S. Shmitchell, « On the Dangers of Stochastic Parrots », FAccT 2021"},
      {txt:"Il est ensuite réglé à partir de préférences humaines : la réponse jugée la plus satisfaisante est récompensée. Le modèle apprend à plaire, pas à vérifier.", src:"L. Ouyang et al., « Training language models to follow instructions with human feedback », NeurIPS 2022"},
      {txt:"Résultat : un style propre et assuré, identique que la réponse soit juste ou fausse. Le protocole A.U.D.I.T. en fait la première alerte : le « masque stylistique ».", src:"P. Dupeyrat, protocole A.U.D.I.T., séquence 1 « Détecter le style IA »"}],
    kind:"texte", texte:"Quelle erreur d'IA avez-vous déjà repérée dans un travail d'élève ?", aide:"Un exemple concret, même petit.",
    notes:"3 minutes d'exposé, puis lire 3 ou 4 réponses. Montrer que les erreurs repérées sont presque toujours bien écrites : c'est l'alerte style."},
   {t:"expo", id:"X02", court:"Pourquoi l'IA invente", titre:"Pourquoi l'IA invente : elle est notée comme à un QCM",
    points:[
      {txt:"Les modèles « hallucinent » parce que leur entraînement et leur évaluation récompensent la réponse tentée plutôt que l'aveu d'incertitude. Comme au QCM : laisser blanc rapporte zéro, deviner peut rapporter un point.", src:"A. T. Kalai, O. Nachum, S. Vempala, E. Zhang, « Why Language Models Hallucinate », OpenAI, septembre 2025"},
      {txt:"Exemple des auteurs : interrogé sur le titre de la thèse de l'un d'eux, un chatbot courant a donné trois réponses différentes, toutes fausses, avec la même assurance.", src:"Ibid."},
      {txt:"Trois formes de « mensonge » à faire repérer aux élèves : l'impossible, l'imposture, l'invention (fausse étude, faux DOI). Un refus peut être un signe de fiabilité.", src:"P. Dupeyrat, protocole A.U.D.I.T., séquence 2 « Piéger l'IA »"}],
    kind:"choix", texte:"Face à une question de contrôle qu'ils ne savent pas, vos élèves…", options:["Laissent blanc","Tentent une réponse","Ça dépend de la notation"],
    notes:"Faire le parallèle : nos barèmes aussi récompensent parfois la réponse tentée. Que faudrait-il valoriser pour que « je ne sais pas, voici comment je vérifierais » devienne une bonne réponse ?"},
   {t:"expo", id:"X03", court:"Une IA qui vous donne raison", titre:"Une IA qui vous donne raison : la complaisance",
    points:[
      {txt:"Les assistants entraînés sur des préférences humaines ont tendance à aligner leurs réponses sur l'opinion de l'utilisateur, même quand elle est fausse : c'est la complaisance (sycophancy). Humains et modèles de préférence préfèrent parfois une réponse flatteuse à une réponse juste.", src:"M. Sharma et al., « Towards Understanding Sycophancy in Language Models », ICLR 2024"},
      {txt:"Geste de vigilance n° 2 : ne pas prendre l'accord de l'IA pour une validation. Lui demander explicitement ce qui est faux, ce qui manque, ce qui pourrait être contesté.", src:"P. Dupeyrat, protocole A.U.D.I.T., « Les gestes essentiels »"}],
    kind:"choix", texte:"Un élève demande : « Ma réponse est juste, non ? » Le plus souvent, l'IA…", options:["Corrige l'erreur","Confirme","Ça dépend de la formulation","Je ne sais pas"],
    notes:"Si possible, faire la démonstration en direct avec une réponse fausse présentée avec assurance."},
   {t:"expo", id:"X04", court:"Tous pareils ?", titre:"Tous pareils ? L'uniformisation",
    points:[
      {txt:"Dans une expérience menée auprès de près de 300 auteurs amateurs, les récits écrits à partir d'idées d'IA ont été jugés plus créatifs, surtout chez les moins créatifs, mais ils se ressemblaient davantage entre eux : un gain individuel, une perte collective.", src:"A. R. Doshi et O. P. Hauser, Science Advances, 10(28), 2024"},
      {txt:"Côté machines, des modèles entraînés sur des textes déjà générés par IA se dégradent au fil des générations et perdent les cas rares.", src:"I. Shumailov et al., « AI models collapse when trained on recursively generated data », Nature, 631, 2024"},
      {txt:"La « boucle de rétroaction » : l'IA imite les humains, les humains imitent l'IA, et tout le monde finit par écrire pareil.", src:"P. Dupeyrat, protocole A.U.D.I.T., séquence 1"}],
    kind:"choix", texte:"Avez-vous déjà reçu des copies qui se ressemblaient trop ?", options:["Oui, souvent","Parfois","Jamais","Je ne l'ai pas remarqué"]}
 ]},

 {id:"iaa", titre:"IA · Ce que dit la recherche sur l'apprentissage", duree:15, items:[
   {t:"expo", id:"X05", court:"Réussir n'est pas apprendre", titre:"Réussir n'est pas apprendre",
    chiffres:[["+48 %","aux exercices, avec GPT-4"],["−17 %","à l'examen, une fois l'IA retirée"],["≈ 1 000","lycéens, en mathématiques"]],
    points:[
      {txt:"Expérience de terrain dans un lycée turc : le groupe qui avait un accès libre à GPT-4 a mieux réussi les exercices, puis moins bien réussi l'examen sans IA que le groupe témoin. L'IA a servi de béquille.", src:"H. Bastani et al., « Generative AI without guardrails can harm learning », PNAS, 122(26), 2025"},
      {txt:"Une version « tuteur », qui donne des indices sans donner la réponse, a largement évité cet effet. Et les élèves aidés par l'IA surestimaient ce qu'ils avaient appris.", src:"Ibid."}],
    kind:"texte", texte:"Dans votre discipline, quel devoir ressemble au groupe « accès libre » ?", aide:"Un devoir que l'IA fait réussir sans faire apprendre.",
    notes:"Insister sur la conception de l'outil : ce n'est pas l'IA en soi, c'est l'IA sans garde-fous. Lien avec les difficultés désirables (synthèse précédente)."},
   {t:"expo", id:"X06", court:"Confiance et esprit critique", titre:"Plus on fait confiance à l'IA, moins on vérifie",
    chiffres:[["666","participants (Gerlich)"],["319","professionnels, 936 situations (Lee et al.)"]],
    points:[
      {txt:"Plus l'usage de l'IA est fréquent, plus le score d'esprit critique est bas, et ce lien passe par le délestage cognitif. Les plus jeunes en dépendent davantage. Attention : c'est une corrélation, pas une preuve de cause.", src:"M. Gerlich, « AI Tools in Society: Impacts on Cognitive Offloading and the Future of Critical Thinking », Societies, 15(1), 2025"},
      {txt:"Plus on a confiance dans l'IA, moins on exerce son esprit critique ; plus on a confiance en soi, plus on l'exerce. L'esprit critique change d'objet : vérifier, intégrer, piloter la tâche.", src:"H.-P. Lee et al., « The Impact of Generative AI on Critical Thinking », CHI 2025 (Microsoft Research, Carnegie Mellon)"}],
    kind:"choix", texte:"Qui vérifie le moins ce que dit l'IA ?", options:["Les élèves en difficulté","Les bons élèves","Autant les uns que les autres","Je ne sais pas"],
    notes:"D'après Lee et al., c'est la confiance en soi sur la tâche qui fait vérifier : les élèves fragiles sont les plus exposés. L'IA peut creuser les écarts."},
   {t:"expo", id:"X07", court:"Le cerveau en veille ?", titre:"Le cerveau en veille ? Une étude à lire avec prudence",
    chiffres:[["54","participants, essais sous EEG"]],
    points:[
      {txt:"Trois groupes ont rédigé des essais : sans outil, avec un moteur de recherche, avec ChatGPT. La connectivité cérébrale était la plus forte sans outil, intermédiaire avec le moteur, la plus faible avec ChatGPT. Les auteurs parlent de « dette cognitive ».", src:"N. Kosmyna et al., « Your Brain on ChatGPT », MIT Media Lab, arXiv:2506.08872, 2025"},
      {txt:"Limites : un petit échantillon, une courte durée, une prépublication. L'autrice elle-même refuse d'en conclure que l'IA « abîme le cerveau ». Un bon exemple pour apprendre aux élèves à lire une étude.", src:"Scientific American, « Does Using ChatGPT Change Your Brain Activity? Study Sparks Debate », 2025"}],
    notes:"Pas de question ici : faire le lien avec Bastani. Ce qui est délégué n'est pas travaillé. Montrer aussi comment un titre de presse (« l'IA rend bête ») déforme une étude."},
   {t:"expo", id:"X08", court:"La frontière irrégulière", titre:"La frontière irrégulière",
    chiffres:[["758","consultants du BCG"],["−19 points","de réponses justes, sur une tâche hors de portée de l'IA"]],
    points:[
      {txt:"Sur les tâches à sa portée, l'IA fait travailler plus vite et mieux. Sur une tâche choisie hors de sa portée, les consultants équipés ont donné moins de réponses justes, alors que leurs réponses paraissaient plus convaincantes. Deux tâches de difficulté semblable peuvent tomber de part et d'autre de la frontière.", src:"F. Dell'Acqua et al., « Navigating the Jagged Technological Frontier », Organization Science, 2025 (Harvard Business School Working Paper 24-013)"},
      {txt:"C'est le biais d'automatisation : face à une machine qui a l'air fiable, on relâche sa vigilance et on suit sa recommandation.", src:"R. Parasuraman et D. H. Manzey, « Complacency and Bias in Human Use of Automation », Human Factors, 52(3), 2010"}],
    kind:"texte", texte:"Citez une tâche que l'IA réussit bien et une qu'elle rate dans votre matière.", aide:"Deux exemples courts."}
 ]},

 {id:"iad", titre:"IA · De l'outil au compagnon", duree:6, items:[
   {t:"expo", id:"X09", court:"Un outil qui veut être utilisé", titre:"Un outil qui veut être utilisé",
    chiffres:[["981","participants, 4 semaines (MIT et OpenAI)"]],
    points:[
      {txt:"Le modèle économique des IA repose sur le temps d'usage et sur les données qu'il produit : capter l'usage devient l'objectif. Hypothèse de l'auteur : on peut glisser de la dépendance cognitive à la dépendance affective.", src:"P. Dupeyrat, « Évolution économique de l'IA » et « De l'outil au compagnon », A.U.D.I.T., août 2026 (hypothèses de travail)"},
      {txt:"Nous traitons spontanément une machine qui parle comme une personne : c'est l'effet ELIZA.", src:"J. Weizenbaum, Communications of the ACM, 9(1), 1966 ; B. Reeves et C. Nass, The Media Equation, 1996"},
      {txt:"Dans un essai contrôlé, les participants qui utilisaient le plus le chatbot de leur propre initiative se sentaient plus seuls, plus dépendants, et voyaient moins de monde.", src:"C. M. Fang et al., « How AI and Human Behaviors Shape Psychosocial Effects of Extended Chatbot Use », MIT Media Lab et OpenAI, arXiv:2503.17473, 2025"}],
    kind:"choix", texte:"Vos élèves parlent de l'IA plutôt comme…", options:["D'un outil","D'une personne","Les deux","Je ne sais pas"],
    notes:"Sujet sensible : rester sur les mécanismes, pas sur des cas individuels. Pour aller plus loin, le CPE et l'infirmière sont des partenaires."}
 ]},

 {id:"iat", titre:"IA · Enseigner en seconde", duree:12, items:[
   {t:"expo", id:"X10", court:"L'élève Columbo", titre:"De l'élève Sherlock à l'élève Columbo",
    points:[
      {txt:"Un outil ne devient un instrument que lorsque l'utilisateur construit ses propres façons de s'en servir : c'est la genèse instrumentale. Apprendre l'IA, c'est construire ces gestes, pas seulement découvrir l'outil.", src:"P. Rabardel, Les hommes et les technologies, Armand Colin, 1995"},
      {txt:"Trois rôles possibles de l'IA : faire à la place (externalisation), faire travailler comme un tuteur (internalisation), augmenter nos capacités (extension). On nous promet la troisième, on obtient surtout la première.", src:"M. Cukurova, « The interplay of learning, analytics and artificial intelligence in education: A vision for hybrid intelligence », British Journal of Educational Technology, 2025"},
      {txt:"L'élève « Sherlock » cherche la solution ; avec l'IA, il doit devenir « Columbo » : celui qui vérifie, traque les incohérences et construit la preuve. Le professeur devient l'orchestrateur du doute.", src:"P. Dupeyrat, « L'enseignant Columbo », A.U.D.I.T."}],
    kind:"texte", texte:"Quelle consigne obligerait l'élève à vérifier plutôt qu'à copier ?", aide:"Une consigne réelle, pour une séance de seconde."},
   {t:"expo", id:"X11", court:"Le protocole A.U.D.I.T.", titre:"Le protocole A.U.D.I.T. : quatre faiblesses à faire découvrir",
    points:[
      {txt:"Une progression en quatre séquences, du collège au lycée : le style (un ton qui inspire confiance), la vérité (des inventions énoncées avec aplomb), la logique (l'IA prédit sans raisonner), les biais (genre, culture, beauté, pouvoir, réussite). Les élèves découvrent les défauts en produisant et en testant eux-mêmes.", src:"P. Dupeyrat, IA-IPR de mathématiques, académie de Poitiers, protocole A.U.D.I.T., séquences 2025 (CC BY-NC-SA 4.0)"},
      {txt:"Regard critique : l'auteur reconnaît que les scénarios ont vieilli ; le fonctionnement technique est peu abordé ; repérer le style IA devient fragile à mesure que les modèles changent ; la séquence sur le red teaming pose question, l'auteur lui-même en doute. Risque principal : une pédagogie de la seule méfiance.", src:"Analyse du formateur, d'après le site A.U.D.I.T."}],
    kind:"choix", texte:"Par quelle faiblesse commenceriez-vous en seconde ?", options:["Le style","La vérité (hallucinations)","La logique","Les biais"]},
   {t:"expo", id:"X12", court:"Une charte en trois zones", titre:"Cadrer : une charte en trois zones et trois gestes",
    points:[
      {txt:"Une charte construite avec la classe : zone libre (l'IA aide sans risque), zone auditée (l'IA est permise mais vérifiée et déclarée), zone interdite (l'effort qu'on ne délègue pas).", src:"P. Dupeyrat, protocole A.U.D.I.T., séquence 3 « Devenir pilote de l'IA »"},
      {txt:"Trois gestes à faire acquérir : ne pas confondre assurance et savoir ; exiger une preuve qu'on peut retrouver (extrait, page, lien vérifié) ; ne pas prendre l'accord de l'IA pour une validation.", src:"P. Dupeyrat, A.U.D.I.T., « Les gestes essentiels » (huit gestes)"},
      {txt:"Le référentiel de l'UNESCO organise les compétences des élèves en quatre dimensions : un état d'esprit centré sur l'humain, l'éthique de l'IA, les techniques et applications, la conception de systèmes d'IA.", src:"UNESCO, AI competency framework for students, 2024"}],
    kind:"choix", texte:"Le devoir maison en seconde : quelle zone ?", options:["Libre","Auditée (IA déclarée)","Interdite","Ça dépend du devoir"],
    notes:"Faire le lien avec la décision d'équipe I3 (code commun 1, 2, 3)."},
   {t:"synthese", id:"S6", court:"Synthèse : IA approfondie", titre:"IA : comprendre la machine pour garder la main",
    miroir:["X02","X05","X06","X09","X11","X12"],
    theorie:[
      {txt:"L'IA prédit, elle ne vérifie pas ; elle est réglée pour plaire et récompensée quand elle devine. Ses erreurs sont donc bien écrites, et ses accords ne valent pas validation.", src:"Bender et al., 2021 ; Kalai et al., 2025 ; Sharma et al., 2024"},
      {txt:"Une IA sans garde-fous fait réussir la tâche sans faire apprendre, surtout chez ceux qui ont le moins confiance en eux. Ce qui protège : des consignes qui font penser et une IA « tuteur » plutôt qu'« oracle ».", src:"Bastani et al., 2025 ; Lee et al., 2025 ; Dell'Acqua et al., 2025"},
      {txt:"Les outils A.U.D.I.T. sont des révélateurs, pas des solutions : ils rendent visible ce que l'on délègue sans s'en rendre compte.", src:"P. Dupeyrat, protocole A.U.D.I.T."}],
    idees:["Commencer l'année par une séance « piéger l'IA » (alertes style et vérité)","Une charte en trois zones construite avec la classe, affichée et révisée","Valoriser la réponse « je ne sais pas, voici comment je vérifierais »"],
    question:"Que reste-t-il à enseigner si l'IA sait tout faire ?"}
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
    miroir:["T1","B1","R3","G3","E2","I3","X12","H6","C1"],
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
