/* ==========================================================================
   « Aller plus loin » : diaporamas de fond, ouverts dans un panneau latéral.
   Chaque diaporama finit sur le fil rouge de la formation :
   la SNT est un enseignement de culture générale et d'esprit critique ;
   l'élève doit être maître de l'outil, pas son esclave ; chacun y a sa place.
   ========================================================================== */
const FIL_ROUGE = "Maître de l'outil, pas son esclave : l'élève réfléchit d'abord, l'outil vient ensuite. La SNT est un enseignement de culture générale et d'esprit critique, et chaque discipline y a sa place.";

const DECKS = {
 impact:{titre:"Pourquoi parler des impacts sociétaux aux élèves ?", slides:[
  {t:"Utiliser n'est pas comprendre", p:[
    "Nos élèves savent se servir d'un téléphone. Ils ne savent pas pour autant comment il fonctionne.",
    "Exemple : ils font défiler leur fil, mais ignorent pourquoi il leur montre telle vidéo et pas une autre.",
    "Les chercheurs le confirment : le « natif du numérique » qui saurait tout d'instinct n'existe pas."],
   s:["S. Bennett, K. Maton, L. Kervin, British Journal of Educational Technology, 39(5), 2008","P. A. Kirschner et P. De Bruyckere, Teaching and Teacher Education, 67, 2017"]},
  {t:"Sans l'école, les écarts se creusent", p:[
    "Aujourd'hui, presque tous les élèves ont accès à Internet. La différence se fait sur ce qu'ils savent en faire.",
    "Certains l'apprennent en famille, d'autres jamais.",
    "La SNT est suivie par tous les élèves de seconde : c'est l'occasion de donner à chacun les mêmes bases."],
   s:["E. Hargittai, « Second-Level Digital Divide », First Monday, 7(4), 2002"]},
  {t:"Ils font déjà des choix importants", p:[
    "À 15 ans, ils acceptent des cookies, ouvrent des comptes, utilisent l'IA pour leurs devoirs.",
    "La loi leur permet de donner seuls leur accord pour certaines de leurs données dès 15 ans.",
    "Pour bien choisir, il faut comprendre. C'est notre rôle de le leur apprendre."],
   s:["Loi n° 2023-566 du 7 juillet 2023 (majorité numérique)","CNIL"]},
  {t:"Former des citoyens, pas seulement des utilisateurs", p:[
    "Les réseaux sociaux, l'IA, l'énergie du numérique : la société en débat, et nos élèves voteront demain.",
    "Pour donner un avis sérieux, il faut d'abord comprendre comment ça marche.",
    "La lettre de saisine du 2 novembre 2026 le dit clairement : l'élève doit « maîtriser ces outils, et non en devenir l'objet »."],
   s:["Lettre de saisine du Conseil supérieur des programmes, 2 novembre 2026"]},
  {t:"En parler sans faire la morale", p:[
    "Sur ces sujets, il n'y a pas une seule bonne réponse : le professeur n'impose pas son avis.",
    "La méthode : expliquer comment ça marche, faire mesurer, puis débattre avec des règles.",
    "Faire peur ou culpabiliser ne marche pas. Des faits, puis des choix."],
   s:["A. Legardez et L. Simonneaux (dir.), L'école à l'épreuve de l'actualité. Enseigner les questions vives, ESF, 2006"]},
  {fil:true}]},

 diff:{titre:"Les difficultés en SNT : comment s'en sortir", slides:[
  {t:"Pas besoin d'être informaticien", p:[
    "La SNT n'est pas un cours de programmation. Le code est un outil parmi d'autres.",
    "Pour expliquer une donnée personnelle ou un algorithme de recommandation, pas besoin d'être expert.",
    "Pas de matériel ? Les activités débranchées marchent très bien. Et on a le droit d'apprendre avec ses élèves."],
   s:["Programme de SNT, BO spécial n° 1 du 22 janvier 2019"]},
  {t:"Se former, demander de l'aide", p:[
    "Un MOOC gratuit, sans prérequis : « S'initier à l'enseignement en SNT » (Inria, sur FUN-MOOC). Il couvre les 7 thèmes.",
    "Des ressources prêtes à l'emploi : Éduscol, vademecum SNT-NSI, Pix.",
    "Faites appel à l'EF2D de votre zone : formation, aide pour construire une séquence, séance à deux, retour sur une séance."],
   s:["Inria Learning Lab, MOOC SNT sur FUN-MOOC","Vademecum SNT-NSI, Éduscol, août 2023"]},
  {t:"Pas d'examen : profitez de cette liberté", p:[
    "La SNT n'a pas d'épreuve au bac, et les notes de seconde ne comptent pas pour le bac.",
    "Vous n'êtes pas pressés par un examen : prenez le temps des projets, des enquêtes, des débats.",
    "Le but n'est pas de tout faire. Le but, c'est que les élèves réfléchissent et deviennent des citoyens éclairés."]},
  {t:"L'IA : un appui, pas un remplaçant", p:[
    "Pour vous : chercher des idées, préparer une activité, trouver des exemples. Puis toujours vérifier.",
    "Pour l'élève : l'IA peut l'aider à comprendre ou à s'entraîner, dans un cadre fixé (code 1-2-3). Elle ne fait pas le travail à sa place.",
    "Apprendre à bien utiliser l'IA fait partie de la SNT."],
   s:["Cadre d'usage de l'IA en éducation, ministère de l'Éducation nationale, juin 2025"]},
  {t:"Faire travailler les élèves", p:[
    "Partez de ce qu'ils savent et utilisent. Ils cherchent, testent, puis expliquent à la classe.",
    "Vous n'avez pas à tout savoir : vous vérifiez leur démarche et leur explication, à l'oral ou à l'écrit.",
    "Les études le montrent : on retient mieux ce qu'on a dû expliquer aux autres."],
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

 sante:{titre:"Smartphones et réseaux sociaux : quels effets sur la santé ?", slides:[
  {t:"Oui, les réseaux sociaux peuvent nuire à la santé des ados", p:[
    "C'est la conclusion de l'Anses en janvier 2026, après avoir étudié plus de 1 000 recherches sur les 11-17 ans.",
    "Les risques : se comparer à des images retouchées et se dévaloriser, déprime, harcèlement en ligne, manque de sommeil. Les filles sont plus touchées.",
    "Ce n'est pas la seule cause du mal-être des jeunes. Et ce qui compte, ce n'est pas seulement le temps passé, c'est ce qu'ils y font.",
    "L'Anses demande que les plateformes changent : des réseaux conçus pour protéger les mineurs."],
   s:["Anses, avis « Effets de l'usage des réseaux sociaux numériques sur la santé des adolescents », 13 janvier 2026"]},
  {t:"Le « like » agit sur le cerveau des ados", p:[
    "Quand un ado voit que sa photo a beaucoup de « likes », la zone du plaisir et de la récompense de son cerveau s'active.",
    "À l'adolescence, cette zone est très sensible : l'avis des autres compte énormément.",
    "Les ados qui regardent leurs réseaux plus de 15 fois par jour deviennent, au fil des années, plus sensibles au jugement des autres.",
    "Attention : cela ne veut pas dire que leur cerveau est « abîmé ». Parler de « shoot de dopamine » est une image, pas un fait prouvé."],
   s:["L. E. Sherman et al., « The Power of the Like in Adolescence », Psychological Science, 27(7), 2016","M. T. Maza et al., JAMA Pediatrics, 177(2), 2023"]},
  {t:"Les écrans volent du sommeil", p:[
    "9 études sur 10 le montrent : plus d'écrans, c'est un coucher plus tardif et des nuits plus courtes.",
    "Pourquoi ? Le temps pris sur la nuit, les notifications qui réveillent, la lumière de l'écran le soir.",
    "Or un élève qui dort mal retient moins bien, se concentre moins bien, et a plus de mal à gérer ses émotions."],
   s:["L. Hale et S. Guan, Sleep Medicine Reviews, 21, 2015 (revue de 67 études)"]},
  {t:"Les écrans fatiguent les yeux", p:[
    "Beaucoup de temps sur smartphone ou tablette est associé à plus de myopie : environ +26 %, et +77 % si l'on ajoute l'ordinateur.",
    "La bonne nouvelle : passer du temps dehors protège. En Chine, 40 minutes de plus en extérieur chaque jour à l'école ont réduit l'apparition de la myopie.",
    "Message simple pour les élèves : lever les yeux de l'écran et sortir."],
   s:["J. Foreman et al., The Lancet Digital Health, 3(12), 2021","M. He et al., JAMA, 314(11), 2015"]},
  {t:"Les chercheurs ne sont pas tous d'accord", p:[
    "Pour le psychologue J. Haidt, le smartphone et les réseaux sociaux sont la grande cause de l'anxiété des jeunes.",
    "Pour la chercheuse C. Odgers, les preuves ne vont pas aussi loin, et on risque d'oublier d'autres causes (difficultés sociales, scolaires, familiales).",
    "À retenir : quand deux choses vont ensemble, l'une n'est pas forcément la cause de l'autre. Et un effet faible en moyenne peut être grave pour certains élèves.",
    "Montrer ce débat aux élèves, c'est leur apprendre l'esprit critique."],
   s:["J. Haidt, The Anxious Generation, 2024","C. L. Odgers, Nature, 628, 2024","A. Orben et A. K. Przybylski, Nature Human Behaviour, 3, 2019"]},
  {t:"En classe : expliquer, pas faire peur", p:[
    "Montrer comment les applis retiennent l'attention : notifications, défilement sans fin, compteurs de « likes ». Qui a fait ces choix, et pourquoi ?",
    "Faire choisir des réglages aux élèves : couper les notifications, mode nuit, téléphone hors de la chambre.",
    "Savoir orienter un élève en difficulté : infirmière, psychologue de l'Éducation nationale, CPE, et le 3018 pour le harcèlement en ligne."]},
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

 dpo:{titre:"Le DPO : qui est-ce, à quoi sert-il ?", slides:[
  {t:"Le DPO, c'est le conseiller « données personnelles » de l'établissement", p:[
    "DPO veut dire Data Protection Officer. En français : délégué à la protection des données (DPD). C'est la même fonction.",
    "Le RGPD l'impose à tous les organismes publics : État, collectivités, établissements publics.",
    "Il peut être une personne de l'établissement ou extérieure, et un même DPO peut suivre plusieurs organismes."],
   s:["RGPD, articles 37 à 39","CNIL, « Désigner un délégué à la protection des données »"]},
  {t:"Ce qu'il fait", p:[
    "Il informe et conseille la direction et les personnels sur les règles à respecter.",
    "Il vérifie que l'établissement respecte bien le RGPD.",
    "Il donne son avis avant la mise en place d'un nouvel outil ou d'un nouveau fichier.",
    "Il est le contact de la CNIL, et celui des élèves, des familles et des personnels qui veulent exercer leurs droits (voir, corriger, effacer leurs données)."],
   s:["RGPD, article 39","Éduscol, « Délégués à la protection des données »"]},
  {t:"Ce qu'il n'est pas", p:[
    "Ce n'est pas lui le responsable : c'est le responsable du traitement, en général le chef d'établissement. Cette responsabilité ne peut pas lui être transférée.",
    "Il ne décide pas à votre place : il conseille, la direction décide.",
    "Il est indépendant : on ne lui donne pas d'ordres sur ses missions, il peut alerter la direction au plus haut niveau, et il ne doit pas être juge et partie."],
   s:["CNIL, « Devenir délégué à la protection des données »","RGPD, article 38"]},
  {t:"Qui est votre DPO ?", p:[
    "En France : chaque académie a un délégué académique à la protection des données, qui conseille les chefs d'établissement.",
    "Dans le réseau AEFE : l'Agence a une déléguée à la protection des données (dpo.aefe@diplomatie.gouv.fr), avec un guide RGPD pour les établissements en gestion directe.",
    "Dans un établissement conventionné ou partenaire, l'organisme gestionnaire a souvent ses propres obligations : demandez à votre direction qui est votre DPO. Son contact figure dans les mentions d'information de l'établissement."],
   s:["Éduscol, « Délégués à la protection des données »","AEFE, Guide RGPD des établissements en gestion directe, 2023"]},
  {t:"Quand le contacter ? Exemples pour un professeur de SNT", p:[
    "Avant d'utiliser une nouvelle application ou une IA avec les élèves, surtout si elle demande de créer des comptes élèves.",
    "Si vous voulez collecter des données d'élèves pour un projet (questionnaire, photos, localisation).",
    "En cas de problème : données envoyées par erreur, mot de passe divulgué, fuite. Prévenez tout de suite la direction et le DPO : l'établissement n'a que 72 heures pour avertir la CNIL.",
    "Quand un élève ou un parent demande à voir ou à effacer ses données."],
   s:["RGPD, article 33 (notification d'une violation de données en 72 heures)","CNIL, bonnes pratiques des outils collaboratifs dans l'enseignement"]},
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

 envplus:{titre:"Le numérique en chiffres : électricité, eau, métaux, déchets, conflits", slides:[
  {t:"Électricité : le numérique en consomme de plus en plus", p:[
    "En France, les services numériques représentent environ 10 % de la consommation d'électricité (étude ADEME-Arcep).",
    "Dans le monde, les centres de données ont consommé environ 415 TWh en 2024, soit 1,5 % de l'électricité mondiale.",
    "Avec l'IA, ce chiffre devrait plus que doubler d'ici 2030 (environ 945 TWh) : autant que la consommation actuelle de tout le Japon.",
    "Un centre de données dédié à l'IA consomme autant qu'environ 100 000 foyers."],
   s:["ADEME-Arcep, Évaluation de l'impact environnemental du numérique en France, 2022 (données 2020)","Agence internationale de l'énergie (AIE), Energy and AI, avril 2025"]},
  {t:"Eau : les serveurs ont soif", p:[
    "Les centres de données chauffent. Pour les refroidir, beaucoup utilisent de l'eau, dont une partie s'évapore et est perdue.",
    "Il faut aussi de l'eau pour produire leur électricité et pour fabriquer les puces électroniques.",
    "Exemple : un petit centre de données de 1 mégawatt peut utiliser jusqu'à 25 millions de litres d'eau par an rien que pour son refroidissement.",
    "Dans les régions sèches, cela crée des tensions avec les habitants et l'agriculture. L'Union européenne oblige désormais les centres de données à déclarer leur consommation d'eau."],
   s:["Forum économique mondial, « Why circular water solutions are key to sustainable data centres », 2024","OCDE.AI, « How much water does AI consume? »"]},
  {t:"Métaux : 150 grammes dans la poche, 70 kilos sous terre", p:[
    "Un smartphone pèse environ 150 g, mais il faut environ 70 kg de matières premières pour le fabriquer.",
    "Il contient environ 70 matériaux différents, dont une cinquantaine de métaux : or, argent, cuivre, cobalt, lithium, tantale, terres rares…",
    "97 % des émissions de gaz à effet de serre d'un smartphone viennent de sa fabrication, pas de son utilisation.",
    "Acheter un smartphone reconditionné plutôt que neuf : 82 kg de matières premières économisées et 87 % d'émissions en moins."],
   s:["Insee, « Équipements électroniques et conséquences environnementales », 2025","ADEME, guide « Longue vie à mon smartphone », 2023","ADEME, Évaluation de l'impact environnemental de produits reconditionnés, 2022"]},
  {t:"Pollution et déchets : où finissent nos appareils ?", p:[
    "En 2022, le monde a produit 62 millions de tonnes de déchets électroniques : 7,8 kg par habitant.",
    "Seulement 22 % ont été correctement collectés et recyclés. En Europe, c'est 43 % ; en Afrique, moins de 1 %.",
    "Une partie des déchets des pays riches part vers des pays plus pauvres, sans contrôle, où ils sont démontés à la main ou brûlés : métaux lourds dans l'air, l'eau et les sols.",
    "Les mines aussi polluent : rejets toxiques, déforestation, atteintes à la biodiversité. En France, moins d'un appareil électrique sur deux est collecté."],
   s:["ONU (UIT et UNITAR), Global E-waste Monitor 2024","Insee, 2025 (taux de collecte des DEEE de 47 % en 2023)","ADEME, guide « Longue vie à mon smartphone », 2023"]},
  {t:"Conflits : des minerais qui financent la guerre", p:[
    "Le coltan donne le tantale, utilisé dans les composants de nos téléphones. Les mines de Rubaya, dans l'est de la RD Congo, produisent environ 15 % du tantale mondial.",
    "Selon les experts de l'ONU, le groupe armé M23, qui contrôle ces mines, fait passer environ 120 tonnes de coltan par mois au Rwanda et en tire au moins 800 000 dollars par mois.",
    "Ces minerais se mélangent ensuite aux circuits mondiaux et peuvent finir dans nos appareils. Amnesty International dénonce le travail forcé de mineurs.",
    "L'Union européenne impose depuis 2021 aux importateurs de vérifier l'origine de l'étain, du tantale, du tungstène et de l'or. Mais des ONG montrent que la traçabilité reste très imparfaite."],
   s:["Groupe d'experts de l'ONU sur la RD Congo, rapports de décembre 2024 et juillet 2025","Amnesty International, rapport sur les mines de Rubaya et Lomera, 2025","Global Witness, enquêtes sur le coltan de Rubaya, 2025","Règlement (UE) 2017/821 sur les minerais de conflit"]},
  {t:"Métaux critiques : un enjeu de puissance entre États", p:[
    "Certains métaux sont jugés « critiques » : indispensables au numérique et produits par peu de pays.",
    "La Chine domine le raffinage de beaucoup d'entre eux. En 2023, elle a limité ses exportations de gallium et de germanium, utilisés dans les puces.",
    "Pour l'Europe, dépendre de quelques pays pour ces métaux est une fragilité : c'est un enjeu de souveraineté.",
    "Les métaux ne sont donc pas qu'une question d'environnement : ils sont au cœur des rivalités internationales."],
   s:["Commission européenne, liste des matières premières critiques","Ministère chinois du Commerce, contrôle des exportations de gallium et de germanium, juillet 2023"]},
  {t:"Que faire ? En classe et au quotidien", p:[
    "Le geste le plus efficace : garder son téléphone plus longtemps, le réparer, acheter reconditionné.",
    "Rapporter ses vieux appareils qui dorment dans les tiroirs pour qu'ils soient recyclés.",
    "Préférer le Wi-Fi à la 4G ou la 5G, et ne pas utiliser l'IA quand une simple recherche suffit.",
    "En classe : calculer son empreinte avec le site Impact CO2 de l'ADEME, cartographier d'où viennent les métaux d'un téléphone, débattre à partir de faits."],
   s:["Arcep, « Comment limiter mon impact environnemental au quotidien ? », 2025","ADEME, impactco2.fr"]},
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
const PLUS_PAR_TEMPS = {accueil:["fil"], tour:["impact","diff","fil"], rs:["rs","tel","sante"], rgpd:["rgpd","dpo"], env:["env","envplus"], ia:["ia"], iam:["ia"], iaa:["ia"], iad:["ia"], iat:["ia"], pause:["fil"], debat:["chapeaux"], seance:["inter"], bilan:["fil","inter"]};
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
