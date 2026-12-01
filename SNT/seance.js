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

const SEANCE = [
 {id:"accueil", titre:"Accueil", duree:5, items:[
   {t:"accueil", id:"A0", court:"Bienvenue et QR code",
    notes:"Chacun flashe le QR code une seule fois et garde la page ouverte : les questions arriveront sur son téléphone. Prénom facultatif. Annoncer le principe : une question, vos réponses à l'écran, on discute, puis une synthèse."}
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

 {id:"rs", titre:"Réseaux sociaux et smartphones", duree:17, items:[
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

 {id:"rgpd", titre:"Données et RGPD", duree:17, items:[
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

 {id:"env", titre:"Environnement", duree:17, items:[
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

 {id:"ia", titre:"Intelligence artificielle", duree:17, items:[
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

 {id:"projet", titre:"Construire le projet", duree:22, items:[
   {t:"q", id:"P1", kind:"texte", court:"Le projet commun", texte:"Si l'établissement menait un seul projet commun sur le numérique et la société, sur quoi porterait-il ?", aide:"Une idée, même vague.",
    notes:"Lire les idées à voix haute. Les regrouper oralement en 3 à 8 priorités, dans le cadre : programme de SNT, IA encadrée, RGPD, pas de cours de programmation. Les écrire à l'étape suivante."},
   {t:"q", id:"P2", kind:"multi", dyn:true, max:3, court:"Le vote des priorités", texte:"Quelles priorités retenez-vous pour le projet ?", aide:"Trois choix au maximum.",
    notes:"Écrire les priorités dans le cadre « Propositions », une par ligne, puis « Publier » : elles arrivent sur les téléphones."},
   {t:"q", id:"P3", kind:"texte", court:"Ce que je peux porter", texte:"Qu'est-ce que vous pourriez porter concrètement, dans votre discipline ou votre fonction ?", aide:"Une action réaliste d'ici la fin de l'année."},
   {t:"info", id:"P4", court:"Le canevas du projet", titre:"Le canevas du projet",
    lignes:[["Constat","Ce que nous avons observé"],["Question de société","Ce que le projet demande aux élèves"],["Notions","2 ou 3 notions du programme"],["Publics","Classes, CVL, éco-délégués"],["Qui fait quoi","SNT, disciplines, CDI, référent, vie scolaire"],["Production","Ce qui sera montré, et à qui"],["Calendrier","Trois jalons dans l'année"],["Cadre","Outils validés avec le DPO, IA déclarée"],["Réussite","Comment saurons-nous que ça a marché ?"]]}
 ]},

 {id:"bilan", titre:"Bilan", duree:10, items:[
   {t:"q", id:"B1", kind:"mot", court:"La SNT en un mot, maintenant", texte:"Et maintenant, la SNT pour vous, en un mot ?", compare:"T1"},
   {t:"synthese", id:"SF", court:"Synthèse finale", titre:"Comprendre des systèmes pour décider",
    miroir:["T1","B1","R3","G3","E2","I3","P2"],
    theorie:[
      {txt:"Les quatre thèmes ont la même structure : un système technique (algorithme de recommandation, traitement de données, chaîne de fabrication, modèle d'IA), des effets sur la société, et des choix possibles. La SNT apprend à voir le système derrière l'usage.", src:"Programme de SNT, BO 2019 : notions transversales (données, algorithmes, langages, machines) et rubriques « impacts »"},
      {txt:"Trois gestes professionnels reviennent partout : partir de la technique, faire mesurer par les élèves, débattre sur des faits. Le professeur reste neutre sur les choix de société, pas sur les faits.", src:"Synthèse des cadres de la séance : programme, CNIL, ADEME-Arcep, cadre d'usage de l'IA, CSEN"},
      {txt:"L'éducation au numérique n'est pas l'affaire d'un seul professeur : l'éducation aux médias et à l'information, la culture et la citoyenneté numériques concernent toutes les disciplines.", src:"Éduscol, éducation à la culture et à la citoyenneté numériques ; CLEMI, Les essentiels de l'EMI, 2025"}],
    idees:["Un trinôme SNT, documentaliste, référent numérique dans chaque établissement","Les décisions d'équipe votées aujourd'hui, à présenter en conseil pédagogique","Un point d'étape dans trois mois, avec ce que chacun a testé"],
    question:"Quelle est la première chose que vous ferez différemment lundi ?"},
   {t:"info", id:"FIN", court:"Merci", titre:"Merci !", texte:"Les ressources, les éléments de réponse et les synthèses restent en ligne sur la page Ressources."}
 ]}
];
