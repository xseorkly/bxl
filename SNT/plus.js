/* ==========================================================================
   « Aller plus loin » : diaporamas de fond, ouverts dans un panneau latéral.
   Chaque diaporama finit sur le fil rouge de la formation :
   la SNT est un enseignement de culture générale et d'esprit critique ;
   l'élève doit être maître de l'outil, pas son esclave ; chacun y a sa place.
   ========================================================================== */
const FIL_ROUGE = "Maître de l'outil, pas son esclave : l'élève réfléchit d'abord, l'outil vient ensuite. La SNT est un enseignement de culture générale et d'esprit critique, et chaque discipline y a sa place.";

const DECKS = {
 impact:{titre:"Pourquoi sensibiliser les élèves aux impacts sociétaux ?", slides:[
  {t:"Ils s'en servent, ils ne le comprennent pas forcément", p:[
    "Le « digital native » est un mythe : avoir grandi avec le numérique ne rend pas compétent pour chercher, trier et évaluer l'information.",
    "Savoir faire défiler un fil n'est pas savoir pourquoi il est trié ainsi, ni qui en tire profit.",
    "Supposer que les élèves savent déjà, c'est renoncer à le leur apprendre."],
   s:["S. Bennett, K. Maton, L. Kervin, « The ‘digital natives’ debate: A critical review of the evidence », British Journal of Educational Technology, 39(5), 2008","P. A. Kirschner et P. De Bruyckere, « The myths of the digital native and the multitasker », Teaching and Teacher Education, 67, 2017"]},
  {t:"L'école est le seul lieu où tous reçoivent cette culture", p:[
    "La fracture numérique ne tient plus seulement à l'accès : elle se joue dans ce que chacun sait faire et comprendre en ligne (« fracture de second niveau »).",
    "Sans l'école, cette culture dépend du milieu familial, et les écarts se creusent.",
    "La SNT, suivie par tous les élèves de seconde, est un levier d'égalité."],
   s:["E. Hargittai, « Second-Level Digital Divide: Differences in People's Online Skills », First Monday, 7(4), 2002"]},
  {t:"Ils prennent déjà des décisions qui les engagent", p:[
    "Accepter des cookies, ouvrir un compte sur un réseau social, utiliser l'IA pour un devoir : ces choix se font entre 14 et 16 ans, souvent seuls.",
    "À 15 ans, la loi leur reconnaît la capacité de consentir seuls à certains traitements de leurs données : encore faut-il qu'ils sachent à quoi ils consentent.",
    "Comprendre le modèle économique, les algorithmes et les données, c'est passer du réflexe au choix."],
   s:["Loi n° 2023-566 du 7 juillet 2023 (majorité numérique)","CNIL, recommandations sur les droits numériques des mineurs"]},
  {t:"Former un citoyen, pas seulement un utilisateur", p:[
    "Régulation des plateformes, intelligence artificielle, souveraineté, coût environnemental : ce sont des débats démocratiques, et on n'y participe qu'en comprenant la technique.",
    "La lettre de saisine du 2 novembre 2026 le dit : les élèves doivent avoir « la maîtrise de ces outils, et non d'en devenir l'objet ».",
    "L'impact sociétal relie la SNT à l'EMC et à l'EMI."],
   s:["Lettre de saisine du Conseil supérieur des programmes, 2 novembre 2026","Programme de SNT, BO spécial n° 1 du 22 janvier 2019 : rubrique « impacts sur les pratiques humaines » dans chaque thème"]},
  {t:"Sensibiliser sans moraliser", p:[
    "Ce sont des « questions socialement vives » : débattues dans la société, sans réponse unique. L'école prépare l'élève à se faire son opinion, elle ne la lui donne pas.",
    "Trois gestes : partir de la technique, faire mesurer, débattre selon des règles.",
    "La peur et la culpabilisation ne rendent pas autonome : des faits, puis des choix."],
   s:["A. Legardez et L. Simonneaux (dir.), L'école à l'épreuve de l'actualité. Enseigner les questions vives, ESF, 2006"]},
  {fil:true}]},

 diff:{titre:"Difficultés : oser, se former, faire confiance aux élèves", slides:[
  {t:"Ne pas avoir peur de la technique", p:[
    "La SNT n'est pas un cours de programmation : le code est un outil parmi d'autres, au service de la compréhension.",
    "On n'a pas besoin d'être expert pour comprendre et faire comprendre un algorithme de recommandation, une donnée personnelle ou un réseau.",
    "Les activités débranchées marchent sans matériel, et l'on peut apprendre avec ses élèves : un professeur qui cherche est aussi un modèle."],
   s:["Programme de SNT, BO spécial n° 1 du 22 janvier 2019"]},
  {t:"S'autoformer, se faire accompagner", p:[
    "Le MOOC « S'initier à l'enseignement en Sciences Numériques et Technologie » (Inria, Class'Code, FUN) ne demande aucun prérequis en informatique et couvre les 7 thèmes.",
    "Pix et Pix+ Édu pour faire le point sur ses compétences, les ressources Éduscol et le vademecum SNT-NSI pour préparer ses séances.",
    "Solliciter l'EF2D de zone : formation en établissement, co-construction de séquences, co-intervention, retour sur une séance."],
   s:["Inria Learning Lab, MOOC SNT sur FUN-MOOC","Vademecum SNT-NSI, Éduscol, août 2023"]},
  {t:"Un enseignement, pas une discipline : une vraie liberté", p:[
    "La SNT n'a pas d'épreuve au baccalauréat, et les notes de seconde ne comptent pas dans le contrôle continu : aucun enjeu certificatif.",
    "C'est une chance : du temps pour les projets, les enquêtes, les débats, sans course au programme.",
    "L'essentiel n'est pas de tout couvrir, mais de construire des esprits critiques et des citoyens éclairés."]},
  {t:"L'IA pour augmenter, pas pour remplacer", p:[
    "Pour le professeur : se documenter sur un thème, préparer une activité, imaginer des exemples, puis tout vérifier.",
    "Pour l'élève : un usage encadré (code 1-2-3) qui aide à comprendre, questionner et s'entraîner, sans faire à sa place.",
    "Apprendre à se servir de l'IA pour progresser fait partie de ce que la SNT doit enseigner."],
   s:["Cadre d'usage de l'IA en éducation, ministère de l'Éducation nationale, juin 2025"]},
  {t:"Rendre l'élève acteur", p:[
    "S'appuyer sur les élèves : leurs recherches, leurs usages, ce qu'ils ont compris. Ils enquêtent, testent, puis expliquent aux autres.",
    "Le professeur n'a pas à tout savoir : il valide la démarche et l'explication, à l'oral ou à l'écrit.",
    "Expliquer à d'autres fait mieux retenir que réviser pour un contrôle : préparer puis enseigner donne les meilleurs résultats à long terme."],
   s:["L. Fiorella et R. E. Mayer, « Role of expectations and explanations in learning by teaching », Contemporary Educational Psychology, 39(2), 2014"]},
  {fil:true}]},

 fil:{titre:"La SNT, un enseignement d'esprit critique", slides:[
  {t:"Une mission de l'école, inscrite dans la loi", p:[
    "Le code de l'éducation fait du développement de l'esprit critique un objectif de l'instruction (article L131-1-1).",
    "Il se travaille dans tous les enseignements, en particulier en EMC et en éducation aux médias et à l'information.",
    "Évaluer une information suppose de comprendre comment les connaissances sont construites."],
   s:["Éduscol, « Former l'esprit critique des élèves »"]},
  {t:"Qu'est-ce que l'esprit critique ?", p:[
    "Ajuster sa confiance dans une information à la qualité de ses sources et de ses preuves : ni tout croire, ni douter de tout.",
    "Le CSEN en donne des bases théoriques, des critères et douze conseils concrets pour démarrer en classe.",
    "Une grille permet d'évaluer ces compétences en classe."],
   s:["E. Pasquinelli et G. Bronner, Éduquer à l'esprit critique. Bases théoriques et indications pratiques, CSEN, 2021","CSEN, Référentiel et grilles pour l'évaluation en classe des compétences de l'esprit critique"]},
  {t:"À bas bruit, à haut bruit", p:[
    "Chaque enseignement contribue « à bas bruit » à l'esprit critique, par sa manière de raisonner : critique des sources en histoire, preuve en mathématiques, mesure en sciences.",
    "L'éducation aux médias et à l'information en est l'exercice « à haut bruit ».",
    "La SNT fait les deux : elle explique les systèmes et elle fait débattre de leurs effets."],
   s:["IGÉSR, Développement de l'esprit critique chez les élèves, rapport, juillet 2021"]},
  {t:"Ce que la SNT ajoute : voir le système derrière l'outil", p:[
    "On ne peut critiquer que ce que l'on comprend : données, algorithmes, langages, machines.",
    "Chaque thème du programme a une rubrique « impacts sur les pratiques humaines ».",
    "Trois gestes : partir de la technique, faire mesurer, débattre sur des faits."],
   s:["Programme de SNT, BO spécial n° 1 du 22 janvier 2019"]},
  {fil:true}]},

 tel:{titre:"Le smartphone : attention, cognition, et science qui se corrige", slides:[
  {t:"Ce que recommandent les experts", p:[
    "Commission « Enfants et écrans » (2024) : pas de téléphone avec Internet avant 13 ans, pas de réseaux sociaux avant 15 ans.",
    "Le rapport mondial de l'UNESCO (2023) demande de n'introduire une technologie à l'école que si elle est appropriée, équitable, durable et capable d'être généralisée.",
    "Selon ce rapport, près d'un pays sur quatre interdisait déjà le smartphone à l'école."],
   s:["Rapport « Enfants et écrans. À la recherche du temps perdu », avril 2024","UNESCO, Global Education Monitoring Report 2023, Technology in education: a tool on whose terms?"]},
  {t:"Un cas d'école : l'effet « brain drain »", p:[
    "En 2017, une étude affirme que la simple présence de son smartphone, même éteint, réduit les capacités cognitives disponibles.",
    "Des réplications préenregistrées n'ont pas retrouvé cet effet.",
    "Leçon d'esprit critique : un résultat spectaculaire n'est pas une vérité établie tant qu'il n'a pas été reproduit."],
   s:["A. F. Ward et al., Journal of the Association for Consumer Research, 2(2), 2017","J. C. Ruiz Pardo et J. P. Minda, Acta Psychologica, 230, 2022"]},
  {t:"Les preuves sur la technologie à l'école sont minces", p:[
    "Le rapport de l'UNESCO souligne le manque de preuves solides et impartiales sur la valeur ajoutée du numérique éducatif.",
    "Certaines technologies améliorent certains apprentissages dans certains contextes, pas plus.",
    "Le bénéfice disparaît quand l'outil est utilisé à l'excès ou sans enseignant formé."],
   s:["UNESCO, Global Education Monitoring Report 2023"]},
  {t:"En classe", p:[
    "Faire relever son temps d'écran, puis le discuter, sans juger.",
    "Étudier les mécanismes qui retiennent l'attention : notifications, défilement infini, recommandations.",
    "Construire et expliquer la règle du lycée avec le CVL."]},
  {fil:true}]},

 sante:{titre:"Smartphones et réseaux sociaux : santé mentale, cerveau, corps", slides:[
  {t:"Ce que conclut l'Anses (janvier 2026)", p:[
    "Plus d'un millier d'études (2011-2021) sur les 11-17 ans : les effets négatifs des réseaux sociaux sur la santé des adolescents sont nombreux et documentés, sans en être la cause unique.",
    "Contenus idéalisés et dévalorisation de soi, symptômes dépressifs, cyberviolence amplifiée par l'anonymat, sommeil : les filles sont plus exposées.",
    "Le temps d'écran ne suffit pas : il faut regarder ce que les élèves font en ligne. L'Anses demande d'agir à la source : des réseaux conçus et paramétrés pour protéger les mineurs."],
   s:["Anses, avis « Effets de l'usage des réseaux sociaux numériques sur la santé des adolescents » (saisine 2019-SA-0152), 13 janvier 2026"]},
  {t:"Le cerveau adolescent et le « like »", p:[
    "Sous IRM, des adolescents voyant leurs photos très « likées » activent le noyau accumbens, cœur du circuit de la récompense, particulièrement sensible à cet âge. Ils « likent » aussi davantage les photos déjà populaires.",
    "Chez des collégiens suivis trois ans, ceux qui consultaient leurs réseaux plus de 15 fois par jour sont devenus plus sensibles aux retours de leurs pairs.",
    "Prudence : ce sont des associations sur de petits échantillons, pas la preuve d'un cerveau « abîmé ». Le « shoot de dopamine » est une image, pas un résultat."],
   s:["L. E. Sherman et al., « The Power of the Like in Adolescence », Psychological Science, 27(7), 2016","M. T. Maza et al., « Association of Habitual Checking Behaviors on Social Media With Longitudinal Functional Brain Development », JAMA Pediatrics, 177(2), 2023"]},
  {t:"Le sommeil, premier mécanisme", p:[
    "Sur 67 études, 90 % associent le temps d'écran à un sommeil plus court et un coucher plus tardif chez les enfants et adolescents.",
    "Trois mécanismes : le temps pris sur la nuit, la stimulation (messages, notifications), la lumière des écrans le soir.",
    "Or le sommeil conditionne la mémorisation, l'attention et l'humeur : c'est aussi un enjeu d'apprentissage."],
   s:["L. Hale et S. Guan, « Screen time and sleep among school-aged children and adolescents: a systematic literature review », Sleep Medicine Reviews, 21, 2015"]},
  {t:"Le corps : la vision", p:[
    "Une méta-analyse associe le temps passé sur smartphone ou tablette à un risque de myopie plus élevé (+26 %), davantage encore combiné à l'ordinateur (+77 %).",
    "Les études mesurent souvent mal le temps d'écran : c'est un signal, pas une certitude.",
    "Le temps passé dehors protège : un essai en Chine a réduit l'apparition de la myopie en ajoutant 40 minutes d'activité extérieure par jour à l'école."],
   s:["J. Foreman et al., « Association between digital smart device use and myopia », The Lancet Digital Health, 3(12), 2021","M. He et al., « Effect of Time Spent Outdoors at School on the Development of Myopia », JAMA, 314(11), 2015"]},
  {t:"Une controverse scientifique, une leçon d'esprit critique", p:[
    "J. Haidt (The Anxious Generation, 2024) attribue la dégradation de la santé mentale des adolescents au smartphone et aux réseaux sociaux.",
    "C. Odgers (Nature, 2024) lui répond que la recherche ne montre pas cet effet massif et que cette explication peut détourner des autres causes. En moyenne, l'usage du numérique explique très peu du bien-être des adolescents (Orben et Przybylski, 2019).",
    "À retenir : corrélation n'est pas causalité, et une moyenne faible peut cacher des élèves très vulnérables. C'est exactement ce que la SNT apprend à lire."],
   s:["J. Haidt, The Anxious Generation, Penguin, 2024","C. L. Odgers, « The great rewiring: is social media really behind an epidemic of teenage mental illness? », Nature, 628, 2024","A. Orben et A. K. Przybylski, « The association between adolescent well-being and digital technology use », Nature Human Behaviour, 3, 2019"]},
  {t:"En classe : comprendre plutôt que faire peur", p:[
    "Étudier le design de captation : notifications, défilement infini, compteurs de « likes », lecture automatique. Qui l'a conçu, et pourquoi ?",
    "Faire choisir des réglages : notifications coupées, mode nuit, téléphone hors de la chambre. L'élève décide, il ne subit pas.",
    "Repérer et orienter : infirmière, psychologue de l'Éducation nationale, CPE ; 3018 pour le cyberharcèlement."]},
  {fil:true}]},

 rs:{titre:"Réseaux sociaux : modèle économique, algorithmes, controverses", slides:[
  {t:"Quand c'est gratuit…", p:[
    "Le programme demande d'identifier les sources de revenus des réseaux sociaux : la publicité ciblée, nourrie par les données des utilisateurs.",
    "Il cite aussi les bulles de recommandation, l'appauvrissement de la pensée critique et la cyberviolence.",
    "Capacités attendues : paramétrer ses abonnements, connaître les formes de cyberviolence et le code pénal."],
   s:["Programme de SNT, thème « Réseaux sociaux », BO 2019"]},
  {t:"Les publics en réseau", p:[
    "Les adolescents cherchent en ligne ce que cherchaient les générations précédentes : se retrouver, gagner de l'autonomie.",
    "Ce qui change : ce qu'on publie persiste, se voit, se retrouve et se diffuse.",
    "Les peurs des adultes empêchent parfois les jeunes d'apprendre à s'y débrouiller."],
   s:["d. boyd, It's Complicated: The Social Lives of Networked Teens, Yale University Press, 2014"]},
  {t:"Comment les algorithmes classent", p:[
    "Quatre logiques : la popularité (on compte les clics), l'autorité (les liens), la réputation (les « j'aime »), la prédiction à partir de nos traces.",
    "Comprendre ces logiques, c'est comprendre pourquoi deux fils ne se ressemblent pas.",
    "Activité : simuler un algorithme de recommandation sur papier."],
   s:["D. Cardon, À quoi rêvent les algorithmes, Seuil, 2015"]},
  {t:"Apprendre à lire une controverse", p:[
    "J. Haidt (2024) voit dans le smartphone et les réseaux sociaux une cause majeure de la dégradation de la santé mentale des adolescents.",
    "C. Odgers (Nature, 2024) juge les preuves équivoques et met en garde contre une panique qui détournerait des vraies causes.",
    "Avec les élèves : chercher les preuves de chaque camp, distinguer corrélation et causalité."],
   s:["J. Haidt, The Anxious Generation, 2024","C. L. Odgers, « The great rewiring », Nature, 628, p. 29-30, 2024"]},
  {t:"Qui fait quoi", p:[
    "Mathématiques : statistiques d'usage, graphes et « petit monde » (programme de SNT).",
    "Documentaliste : désinformation, sources, éducation aux médias.",
    "CPE et vie scolaire : cyberharcèlement, programme pHARe. Lettres, philosophie, EMC : le débat argumenté."]},
  {fil:true}]},

 rgpd:{titre:"Données personnelles : ce que dit le droit, ce que dit la recherche", slides:[
  {t:"Le RGPD en bref", p:[
    "Règlement européen 2016/679, applicable depuis le 25 mai 2018 dans toute l'Union européenne.",
    "Principes : une finalité, le minimum de données, une durée limitée, la sécurité, la transparence.",
    "Droits : information, accès, rectification, effacement, opposition, portabilité."],
   s:["Règlement (UE) 2016/679, articles 5 et 12 à 22"]},
  {t:"15 ans : ce que la loi dit vraiment", p:[
    "Dès 15 ans, un mineur consent seul aux traitements de ses données fondés sur le consentement ; avant, un parent consent aussi.",
    "Ce n'est pas une « majorité numérique globale » : la CNIL le précise.",
    "La CNIL veut que les mineurs exercent eux-mêmes leurs droits."],
   s:["Loi Informatique et Libertés, article 45","CNIL, recommandations sur les droits numériques des mineurs"]},
  {t:"L'intégrité contextuelle", p:[
    "La vie privée n'oppose pas le public et le secret : une donnée circule bien ou mal selon le contexte.",
    "Une note confiée au professeur n'a pas vocation à finir chez un annonceur.",
    "Question pour les élèves : dans quel contexte ai-je donné cette information ?"],
   s:["H. Nissenbaum, Privacy in Context, Stanford University Press, 2010"]},
  {t:"« Je n'ai rien à cacher »", p:[
    "L'argument réduit la vie privée au secret.",
    "Il oublie l'agrégation de données anodines, l'exclusion, et le déséquilibre de pouvoir entre qui collecte et qui est observé.",
    "Activité : reconstituer un profil à partir de données banales et fictives."],
   s:["D. J. Solove, San Diego Law Review, 44, 2007"]},
  {t:"Qui fait quoi", p:[
    "Mathématiques : anonymisation, croisement de données, probabilités de réidentification.",
    "Documentaliste : identité numérique, traces. EMC et SES : le droit et les libertés.",
    "Référent numérique et DPO : les outils validés de l'établissement."]},
  {fil:true}]},

 env:{titre:"Numérique et environnement : mesurer, puis choisir", slides:[
  {t:"Les ordres de grandeur", p:[
    "Le numérique : 4,4 % de l'empreinte carbone de la France en 2022.",
    "Terminaux 50 %, centres de données 46 %, réseaux 4 %.",
    "La fabrication concentre la majorité des impacts : garder son matériel plus longtemps est le premier levier."],
   s:["ADEME-Arcep, évaluation de l'impact environnemental du numérique en France, 2025"]},
  {t:"L'effet rebond", p:[
    "Rendre une technologie plus efficace peut augmenter sa consommation totale, parce qu'on s'en sert davantage.",
    "Exemples à discuter : vidéo en haute définition, stockage illimité, IA générative.",
    "L'efficacité ne suffit pas sans réflexion sur les usages."],
   s:["W. S. Jevons, The Coal Question, 1865"]},
  {t:"Et l'IA ?", p:[
    "L'Arcep a consacré un rapport aux défis environnementaux de l'IA générative.",
    "Le cadre d'usage demande de renoncer à l'IA quand une simple recherche sur le Web suffit.",
    "Activité : comparer deux IA sur compar:IA et leur consommation estimée."],
   s:["Arcep, IA générative : quels défis environnementaux ?","Cadre d'usage de l'IA en éducation, juin 2025"]},
  {t:"Qui fait quoi", p:[
    "Physique-chimie : énergie, puissance, ordres de grandeur.",
    "SVT et géographie : métaux, extraction, déchets. Mathématiques : calcul d'empreinte.",
    "Éco-délégués : inventaire du matériel, collecte, réemploi."]},
  {fil:true}]},

 ia:{titre:"IA : délestage cognitif, charge cognitive, esprit critique", slides:[
  {t:"Le délestage cognitif", p:[
    "Confier une partie de son travail mental à un outil : agenda, GPS, calculatrice… et maintenant l'IA.",
    "On le fait quand on croit l'outil plus efficace que soi, mais cette croyance ne correspond pas toujours à la réalité.",
    "Bénéfice : on libère de l'énergie. Coût : on retient moins, et on croit savoir plus qu'on ne sait."],
   s:["E. F. Risko et S. J. Gilbert, « Cognitive offloading », Trends in Cognitive Sciences, 20(9), p. 676-688, 2016"]},
  {t:"La charge cognitive", p:[
    "La mémoire de travail est limitée : trop d'informations à traiter en même temps empêche d'apprendre.",
    "Il faut donc réduire la charge inutile (consignes confuses, distractions)…",
    "… mais préserver l'effort qui construit les connaissances. C'est cet effort qu'une IA peut supprimer."],
   s:["J. Sweller, « Cognitive load during problem solving: effects on learning », Cognitive Science, 12(2), p. 257-285, 1988"]},
  {t:"Les difficultés désirables", p:[
    "Ce qui rend l'apprentissage facile sur le moment n'est pas ce qui le rend durable.",
    "Se tester, espacer, produire soi-même ralentit, mais fait mieux retenir.",
    "Une IA qui donne la réponse rend la tâche facile… et l'apprentissage fragile."],
   s:["R. A. Bjork et E. L. Bjork, Journal of Applied Research in Memory and Cognition, 9(4), 2020"]},
  {t:"Ce que montrent des études récentes", p:[
    "Enquête sur 666 personnes : plus on utilise souvent l'IA, plus les scores de pensée critique sont bas, et le délestage cognitif explique ce lien. L'effet est plus marqué chez les plus jeunes.",
    "Étude du MIT sur 54 participants, avec électroencéphalogramme : ceux qui rédigeaient avec une IA montraient la connectivité cérébrale la plus faible. Les auteurs parlent de « dette cognitive ».",
    "Esprit critique sur ces études : une corrélation n'est pas une cause, l'échantillon du MIT est petit et l'étude est une prépublication."],
   s:["M. Gerlich, « AI tools in society: impacts on cognitive offloading and the future of critical thinking », Societies, 15(1), 2025","N. Kosmyna et al., « Your brain on ChatGPT », MIT Media Lab, arXiv:2506.08872, 2025"]},
  {t:"Ce que disent l'institution et le CSEN", p:[
    "L'impression d'intelligence d'une IA générative est une « illusion trompeuse ».",
    "Son usage doit soutenir l'effort d'apprentissage, pas l'économiser ; on évalue la façon dont l'élève pense, vérifie et justifie.",
    "Au lycée, l'usage autonome est possible dans un cadre défini explicitement par l'enseignant ; sinon, c'est une fraude."],
   s:["CSEN, conférence du 25 mars 2026","Cadre d'usage de l'IA en éducation, juin 2025"]},
  {t:"En classe : penser d'abord, l'IA ensuite", p:[
    "L'élève cherche seul, puis confronte sa réponse à celle de l'IA et explique les écarts.",
    "Consignes qui font penser : « ne me donne pas la réponse, pose-moi des questions ».",
    "L'IA comme contradicteur : l'élève défend sa position contre elle."]},
  {t:"Qui fait quoi", p:[
    "Toutes les disciplines : dire, pour chaque devoir, si l'IA est libre, déclarée ou interdite (code 1-2-3).",
    "Lettres et langues : l'écriture personnelle. Mathématiques : le raisonnement. Sciences : la vérification par l'expérience.",
    "Documentaliste : les sources et les « hallucinations ». SNT : comment une IA apprend et pourquoi elle se trompe."]},
  {fil:true}]},

 chapeaux:{titre:"Les six chapeaux de la réflexion (de Bono)", slides:[
  {t:"Penser dans la même direction, au même moment", p:[
    "Edward de Bono (1985) sépare la pensée en six modes, chacun associé à un chapeau de couleur.",
    "Pensée parallèle : tout le groupe porte le même chapeau en même temps, au lieu de s'affronter « pour contre contre ».",
    "La principale difficulté de la pensée, selon lui, est la confusion : vouloir tout faire en même temps."],
   s:["E. de Bono, Six Thinking Hats, Little, Brown, 1985 ; trad. fr. Les six chapeaux de la réflexion, Eyrolles"]},
  {t:"Les six chapeaux", p:[
    "Blanc : les faits et les chiffres. Rouge : les émotions, sans justification.",
    "Noir : la prudence, les risques. Jaune : les bénéfices, l'optimisme.",
    "Vert : la créativité, les alternatives. Bleu : l'organisation ; on commence et on termine par lui."]},
  {t:"Pourquoi c'est un outil d'esprit critique", p:[
    "Il oblige à distinguer les faits (blanc) des opinions et des émotions (rouge).",
    "Il fait examiner les risques (noir) autant que les bénéfices (jaune) avant de décider.",
    "Il s'utilise en classe, dans toutes les disciplines, y compris avec des lycéens pour une décision d'orientation."],
   s:["M.-H. Gros et M. Wach, « La méthode des six chapeaux d'Edward de Bono appliquée à la décision en orientation », L'orientation scolaire et professionnelle, 45(1), 2016"]},
  {t:"Avec esprit critique", p:[
    "C'est une méthode d'animation, pas une théorie scientifique du cerveau.",
    "Elle vaut par ce qu'elle produit : des faits mieux séparés des opinions, une décision mieux argumentée.",
    "Variante : attribuer un chapeau par table, puis faire tourner."]},
  {fil:true}]},

 infox:{titre:"Désinformation : comprendre pour résister", slides:[
  {t:"Le faux circule plus vite que le vrai", p:[
    "Une étude portant sur plus de dix ans de messages sur Twitter montre que les fausses informations se diffusent plus loin, plus vite et plus largement que les vraies.",
    "La nouveauté et l'émotion qu'elles suscitent expliquent en partie cet avantage.",
    "Ce sont les humains, plus que les robots, qui les partagent."],
   s:["S. Vosoughi, D. Roy et S. Aral, « The spread of true and false news online », Science, 359(6380), 2018"]},
  {t:"Ajuster sa confiance", p:[
    "L'esprit critique ne consiste pas à douter de tout, mais à proportionner sa confiance à la qualité des sources et des preuves.",
    "Évaluer une information suppose de comprendre comment les connaissances sont construites.",
    "Critique des sources en histoire, raisonnement scientifique en sciences : chaque discipline y contribue."],
   s:["E. Pasquinelli et G. Bronner, Éduquer à l'esprit critique, CSEN, 2021","Éduscol, « Former l'esprit critique des élèves »"]},
  {t:"Se vacciner contre la manipulation", p:[
    "Jouer le rôle d'un désinformateur (jeu Bad News) aide à reconnaître ensuite ses techniques : usurpation, polarisation, appel aux émotions, complot.",
    "C'est l'idée d'« inoculation » : une petite dose de manipulation, expliquée, protège mieux qu'un avertissement.",
    "Activité : 15 minutes de jeu, puis analyse collective des techniques repérées."],
   s:["J. Roozenbeek et S. van der Linden, « Fake news game confers psychological resistance against online misinformation », Palgrave Communications, 5, 2019"]},
  {t:"Qui fait quoi", p:[
    "Histoire : critique des sources. Documentaliste : vérification, éducation aux médias (CLEMI).",
    "SNT : image numérique, métadonnées, diffusion sur les réseaux. Arts plastiques : fabriquer et retoucher une image.",
    "Langues : comparer la presse de plusieurs pays sur un même événement."]},
  {fil:true}]},
 eco:{titre:"Qui paie ? Les modèles économiques des applis, des logiciels et de l'IA", slides:[
  {t:"La question à poser à chaque outil", p:[
    "Développer et faire tourner une appli, un logiciel ou une IA coûte cher : ingénieurs, serveurs, électricité, calcul.",
    "Si l'utilisateur ne paie pas, quelqu'un d'autre paie, ou l'utilisateur paie autrement.",
    "Comprendre le modèle économique, c'est comprendre ce que l'outil cherche à obtenir de nous."]},
  {t:"Modèle 1 : la gratuité financée par la publicité", p:[
    "Selon la CNIL, la gratuité n'est souvent qu'apparente : nos données personnelles financent le service par la publicité ciblée.",
    "Toute une industrie, l'« AdTech », achète et vend en temps réel l'affichage de publicités adaptées à chaque profil.",
    "Conséquence : le service a intérêt à capter notre attention le plus longtemps possible (fil infini, notifications, recommandations)."],
   s:["CNIL, « Cookie walls et monétisation des données personnelles : les enjeux juridiques et éthiques », 2021"]},
  {t:"Modèle 2 : freemium, abonnement, « consentir ou payer »", p:[
    "Freemium : une version gratuite limitée, des fonctions ou contenus en plus pour les abonnés (musique, vidéo, IA conversationnelles).",
    "Abonnement : l'utilisateur paie directement ; il devient client plutôt que produit.",
    "« Consentir ou payer » : accepter les traceurs publicitaires, ou payer pour un service sans ciblage. Une enquête Harris pour la CNIL (2025) montre que l'abonnement progresse, sans être le choix préféré des Français."],
   s:["CNIL, « Les Français sont-ils prêts à payer pour des services en ligne sans publicité ciblée ? », octobre 2025"]},
  {t:"Modèle 3 : vendre aux institutions, ou partager", p:[
    "Licences et contrats : l'établissement, la collectivité ou l'entreprise paie pour ses utilisateurs (ENT, logiciels de vie scolaire, suites bureautiques).",
    "Offres gratuites pour l'éducation : elles habituent élèves et enseignants à un écosystème. C'est l'une des raisons pour lesquelles le ministère les écarte (réponse du 15 novembre 2022).",
    "Logiciel libre et communs numériques : le code est partagé, financé par des contributeurs, des fondations ou des institutions publiques (apps.education.fr, la Forge)."],
   s:["Assemblée nationale, réponse à la question écrite n° 971, JO du 15 novembre 2022"]},
  {t:"Le cas de l'IA générative", p:[
    "Entraîner et faire fonctionner un grand modèle exige une puissance de calcul, des données et un cloud que peu d'acteurs possèdent.",
    "L'Autorité de la concurrence (avis du 28 juin 2024) alerte sur le risque que les géants du numérique consolident leur pouvoir de marché, notamment par leurs investissements dans les jeunes entreprises de l'IA.",
    "Revenus de l'IA : abonnements grand public, accès payant pour les développeurs, intégration dans des suites existantes, et parfois publicité."],
   s:["Autorité de la concurrence, avis n° 24-A-05 du 28 juin 2024 sur le secteur de l'IA générative"]},
  {t:"Les mécanismes qui renforcent les géants", p:[
    "Effets de réseau : plus un service a d'utilisateurs, plus il est utile, donc plus il en attire.",
    "Verrouillage : formats, comptes et données qu'il est difficile d'emporter ailleurs.",
    "Ces mécanismes expliquent le lien avec la souveraineté : dépendre d'un seul acteur, c'est lui laisser fixer les prix et les règles."]},
  {t:"En classe : enquêter sur un outil", p:[
    "Choisir une appli utilisée par les élèves. Qui la fabrique ? Combien coûte-t-elle ? Qui paie vraiment ?",
    "Lire ses conditions et sa politique de confidentialité : quelles données, pour quoi faire, envoyées où ?",
    "Comparer avec une alternative payante ou libre, puis débattre : « Si c'est gratuit, est-ce toi le produit ? »"]},
  {fil:true}]},
 souv:{titre:"La souveraineté numérique européenne", slides:[
  {t:"De quoi parle-t-on ?", p:[
    "La souveraineté numérique, c'est la capacité d'un pays, ou de l'Europe, à décider par lui-même de ses choix numériques.",
    "Trois niveaux : maîtriser ses données (où elles sont, qui peut y accéder), ses infrastructures (centres de données, câbles, cloud) et ses technologies (logiciels, IA, puces).",
    "La lettre du ministre du 2 novembre 2026 demande d'aborder « la question de la souveraineté numérique » dans le volet IA du nouveau programme de SNT."],
   s:["Lettre de saisine du Conseil supérieur des programmes, 2 novembre 2026"]},
  {t:"Pourquoi c'est un enjeu : le droit suit les serveurs", p:[
    "Une donnée hébergée par une entreprise non européenne peut relever aussi du droit de son pays d'origine, comme le CLOUD Act américain de 2018, qui permet aux autorités américaines de demander l'accès à des données stockées à l'étranger.",
    "En 2020, l'arrêt « Schrems II » de la Cour de justice de l'Union européenne a invalidé le cadre de transfert de données entre l'Union et les États-Unis (Privacy Shield), faute de protection suffisante.",
    "Un nouveau cadre a été adopté par la Commission en juillet 2023 : la question reste juridiquement fragile."],
   s:["CNIL, « Sur quoi porte l'arrêt Schrems II de la CJUE du 16 juillet 2020 ? »","CNIL, suites de l'arrêt et décision d'adéquation du 10 juillet 2023"]},
  {t:"La réponse européenne : des règles communes", p:[
    "RGPD (2018) : protéger les données personnelles, y compris quand elles sortent de l'Union.",
    "DSA et DMA (2022) : rendre les grandes plateformes responsables des contenus et limiter leur domination.",
    "Règlement européen sur l'IA (en vigueur depuis le 1er août 2024) : obligations de transparence depuis le 2 août 2026 ; règles pour les IA « à haut risque », dont l'éducation, reportées au 2 décembre 2027."],
   s:["Règlement (UE) 2016/679 ; règlements (UE) 2022/2065 et 2022/1925 ; règlement (UE) 2024/1689 modifié par le règlement (UE) 2026/1744"]},
  {t:"Et l'Europe veut aussi produire", p:[
    "Le 18 novembre 2025, la France et l'Allemagne ont réuni à Berlin un sommet sur la souveraineté numérique européenne.",
    "Objectif : réduire la dépendance à des acteurs extérieurs (calcul, IA, technologies quantiques) et soutenir des solutions européennes.",
    "Parmi les engagements : des communs numériques européens et une identité numérique européenne."],
   s:["Élysée et gouvernement fédéral allemand, communiqués du 18 novembre 2025"]},
  {t:"À l'école : la souveraineté, c'est concret", p:[
    "Le ministère exclut des écoles les offres gratuites de Microsoft 365 et Google Workspace : elles ne sont pas conformes à la doctrine « cloud au centre » de l'État (réponse ministérielle du 15 novembre 2022).",
    "Une circulaire de février 2025 réaffirme l'exclusion des solutions non souveraines dans l'éducation.",
    "Les alternatives existent : ENT, GAR, apps.education.fr, la Forge des communs numériques éducatifs."],
   s:["Réponse à la question écrite n° 971, JO du 15 novembre 2022","Ministère de l'Éducation nationale, circulaire du 28 février 2025 sur les suites collaboratives"]},
  {t:"En classe : des questions qui font réfléchir", p:[
    "Où sont stockées les données de ton ENT ? Et celles de ton réseau social préféré ?",
    "L'IA que tu utilises : qui l'a conçue, où sont ses serveurs, quelles lois s'y appliquent ?",
    "Faut-il préférer un outil européen moins pratique à un outil américain plus performant ? Débat à six chapeaux."]},
  {t:"Avec esprit critique", p:[
    "La souveraineté n'est pas le repli : l'Europe coopère et commerce avec le monde entier.",
    "Elle a un coût : des outils parfois moins pratiques, des investissements lourds, des choix politiques.",
    "L'enjeu pour l'élève : comprendre qui décide, où vont ses données et quelles règles le protègent."]},
  {fil:true}]},
 inter:{titre:"Un projet commun : chacun a sa place", slides:[
  {t:"Un projet transthématique", p:[
    "Le programme de SNT compte sept thèmes, souvent traités l'un après l'autre.",
    "Un projet transthématique les traverse autour d'une même question de société : par exemple, « Que sait-on de moi ? » mobilise les données, la photographie numérique, la localisation et le Web.",
    "Chaque thème garde ses notions, mais l'élève comprend qu'elles décrivent un même monde numérique, avec ses effets sur la société."],
   s:["Programme de SNT, BO spécial n° 1 du 22 janvier 2019 : sept thèmes, chacun avec ses « impacts sur les pratiques humaines »"]},
  {t:"La SNT n'appartient à personne", p:[
    "La SNT est souvent enseignée par des professeurs de mathématiques, mais plusieurs disciplines peuvent y intervenir.",
    "Le vademecum SNT-NSI consacre une partie aux liens entre la SNT et les autres disciplines.",
    "L'esprit critique se travaille dans chaque enseignement, à bas bruit."],
   s:["Vademecum SNT-NSI, Éduscol, août 2023","IGÉSR, rapport sur l'esprit critique, 2021"]},
  {t:"Nos objectifs communs", p:[
    "Travailler l'impact sociétal des réseaux sociaux, du smartphone et de l'intelligence artificielle.",
    "Former des élèves capables de réfléchir par eux-mêmes, maîtres des outils et non dépendants.",
    "Faire de l'esprit critique et de l'effort de réflexion le cœur du projet."]},
  {t:"Qui fait quoi", p:[
    "SNT : comprendre les systèmes. Mathématiques : données, statistiques, modélisation. Physique-chimie : énergie, mesure, capteurs.",
    "Documentaliste : information et sources. Référent numérique et DPO : outils et données.",
    "CPE et vie scolaire : climat scolaire, harcèlement. Autres disciplines : débat, écriture, éthique. Élèves : CVL, éco-délégués."]},
  {t:"S'organiser", p:[
    "Un trinôme pilote : professeur de SNT, documentaliste, référent numérique.",
    "Un projet annuel avec un canevas commun et trois jalons.",
    "Les décisions d'équipe votées aujourd'hui, présentées en conseil pédagogique."]},
  {fil:true}]}
};

/* diaporamas proposés pour chaque temps de la séance */
const PLUS_PAR_TEMPS = {accueil:["fil"], tour:["impact","diff","fil"], rs:["rs","tel","sante"], rgpd:["rgpd"], env:["env"], ia:["ia"], iam:["ia"], iaa:["ia"], iad:["ia"], iat:["ia"], pause:["fil"], debat:["chapeaux"], seance:["inter"], bilan:["fil","inter"]};
/* fil rouge affiché sous chaque question */
const FIL_PAR_TEMPS = {
  tour:"La SNT n'est pas un cours d'outils : c'est un enseignement de culture générale et d'esprit critique.",
  rs:"Comprendre le modèle économique et les algorithmes, pour que l'élève choisisse au lieu de subir.",
  rgpd:"Savoir ce qu'on livre de soi, et exercer ses droits : la maîtrise plutôt que la méfiance.",
  env:"Mesurer avant de culpabiliser : des faits, puis des choix.",
  ia:"Réfléchir d'abord, l'IA ensuite : l'effort de pensée ne se délègue pas.",
  iam:"Une IA prédit, elle ne vérifie pas : ses erreurs sont bien écrites.",
  iaa:"Réussir la tâche n'est pas apprendre : l'effort délégué n'est pas travaillé.",
  iad:"Un outil conçu pour être utilisé le plus longtemps possible n'est pas neutre.",
  iat:"Former des élèves Columbo : ils vérifient avant de croire.",
  debat:"Séparer les faits, les émotions, les risques et les idées : c'est déjà de l'esprit critique.",
  seance:"Une question de société qui traverse le programme : l'élève relie les thèmes et réfléchit au lieu d'empiler des notions.",
  bilan:"Maître de l'outil, pas son esclave."
};
