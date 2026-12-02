/* ===== Éléments de réponse : après chaque question, de quoi décider et changer les pratiques ===== */
const R = {
 bo:{n:"Programme de SNT, BO 2019",u:"https://www.education.gouv.fr/bo/19/Special1/MENE1901641A.htm"},
 eduscol:{n:"Éduscol SNT : programme et ressources",u:"https://eduscol.education.gouv.fr/5841/programmes-et-ressources-en-sciences-numeriques-et-technologie-voie-gt"},
 vade:{n:"Vademecum SNT-NSI (2023)",u:"https://eduscol.education.fr/document/52689/download"},
 capytale:{n:"Capytale",u:"https://capytale2.ac-paris.fr/"},
 roche:{n:"SNT, activités de D. Roche (Pixees)",u:"https://pixees.fr/informatiquelycee/n_site/snt.html"},
 unplugged:{n:"SNT sans ordinateur (IREM de Lille)",u:"https://irem.univ-lille.fr/wp-content/uploads/2023/06/snt-iso.pdf"},
 mooc:{n:"MOOC « S'initier à l'enseignement en SNT »",u:"https://www.fun-mooc.fr/fr/cours/sinitier-a-lenseignement-en-sciences-numeriques-et-technologie/"},
 liste:{n:"Liste de diffusion SNT (Renater)",u:"https://groupes.renater.fr/sympa/subscribe/sciences-numeriques-technologie"},
 eccn:{n:"Culture et citoyenneté numériques (Éduscol)",u:"https://eduscol.education.gouv.fr/6765/education-la-culture-et-la-citoyennete-numeriques"},
 emi:{n:"Les essentiels de l'EMI (CLEMI, 2025)",u:"https://www.clemi.fr/sites/default/files/2025-09/CLEMI_LesEssentiels_2025.pdf"},
 clemi:{n:"CLEMI",u:"https://www.clemi.fr/"},
 badnews:{n:"Bad News (Univ. de Cambridge)",u:"https://www.getbadnews.com/"},
 isc:{n:"Internet sans crainte",u:"https://www.internetsanscrainte.fr/"},
 e3018:{n:"e-Enfance / 3018",u:"https://e-enfance.org/"},
 ecrans:{n:"Rapport « Enfants et écrans » (2024)",u:"https://www.vie-publique.fr/rapport/293978-exposition-des-enfants-aux-ecrans-rapport-au-president-de-la-republique"},
 kit:{n:"Kit du citoyen numérique (CNIL)",u:"https://www.cnil.fr/fr/education-pro/enseignants-et-formateurs"},
 cnilmin:{n:"Droits numériques des mineurs (CNIL)",u:"https://www.cnil.fr/fr/enjeux-numeriques/les-droits-numeriques-des-mineurs"},
 educnum:{n:"Educnum (CNIL)",u:"https://www.cnil.fr/fr/education-numerique-decouvrez-les-conseils-et-ressources-de-la-cnil"},
 datak:{n:"Datak (jeu sérieux, RTS)",u:"https://www.datak.ch/"},
 usages:{n:"Usages responsables d'Internet (Éduscol)",u:"https://eduscol.education.gouv.fr/5988/ressources-pour-des-usages-responsables-sur-internet"},
 cnilia:{n:"FAQ CNIL : l'enseignant et l'IA",u:"https://www.cnil.fr/fr/enseignant-usage-systeme-ia"},
 cadre:{n:"Cadre d'usage de l'IA (juin 2025)",u:"https://www.education.gouv.fr/cadre-d-usage-de-l-ia-en-education-450647"},
 ademe:{n:"Impact environnemental du numérique (ADEME-Arcep, 2025)",u:"https://ecoresponsable.numerique.gouv.fr/docs/2024/etude-ademe-impacts-environnementaux-numerique.pdf"},
 obs:{n:"Observatoire Arcep-ADEME",u:"https://www.arcep.fr/la-regulation/grands-dossiers-thematiques-transverses/observatoire-impacts-environnementaux-numerique-arcep-ademe.html"},
 arcepia:{n:"IA générative et environnement (Arcep)",u:"https://www.arcep.fr/la-regulation/grands-dossiers-thematiques-transverses/lempreinte-environnementale-du-numerique/le-rapport-intelligence-artificielle-generative-quels-defis-environnementaux.html"},
 fresque:{n:"La Fresque du numérique (ADEME)",u:"https://agirpourlatransition.ademe.fr/acteurs-education/se-former/catalogue/la-fresque-du-numerique"},
 comparia:{n:"compar:IA (ministère de la Culture)",u:"https://comparia.beta.gouv.fr/"},
 cables:{n:"Submarine Cable Map",u:"https://www.submarinecablemap.com/"},
 pixia:{n:"Pix IA (académie de Paris)",u:"https://www.ac-paris.fr/pix-ia-133911"},
 unesco:{n:"Référentiel IA de l'UNESCO (FR)",u:"https://pedagogie.ac-rennes.fr/sites/pedagogie.ac-rennes.fr/IMG/pdf/unesco_re_fe_rentiel_de_compe_tences_en_ia_pour_les_e_le_ves_fr.pdf"},
 vitta:{n:"Vittascience IA",u:"https://fr.vittascience.com/ia/"},
 bdx:{n:"Activité « Jeux de données et biais » (Bordeaux)",u:"https://ent2d.ac-bordeaux.fr/disciplines/nsi/wp-content/uploads/sites/72/2026/05/activite-vittascience.pdf"},
 tm:{n:"Teachable Machine",u:"https://teachablemachine.withgoogle.com/"},
 qd:{n:"Quick, Draw!",u:"https://quickdraw.withgoogle.com/"},
 moral:{n:"Moral Machine (MIT)",u:"https://www.moralmachine.net/hl/fr"},
 iai:{n:"MOOC Class'Code IAI",u:"https://www.fun-mooc.fr/fr/cours/lintelligence-artificielle-avec-intelligence/"},
 cafeia:{n:"Café IA (CNNum)",u:"https://cafeia.org"},
 csen:{n:"CSEN : quels usages de l'IA ? (Canopé)",u:"https://www.reseau-canope.fr/quels-usages-de-lia-en-education.html"},
 kitia:{n:"Kit IA de la DRANE PACA",u:"https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/actualites/18534/18534-kit-ia-drane-paca-sept-2025.pdf"},
 pixedu:{n:"Pix+ Édu (enseignants)",u:"https://eduscol.education.gouv.fr/6255/developpez-vos-competences-numeriques-avec-pix-edu"},
 cyber:{n:"Éducation et cybersécurité (Éduscol)",u:"https://eduscol.education.gouv.fr/6738/education-et-cybersecurite"},
 chiche:{n:"« 1 scientifique – 1 classe : Chiche ! »",u:"https://www.education.gouv.fr/1-scientifique-1-classe-chiche-un-programme-ambitieux-de-mediation-scientifique-dedie-l-informatique-456210"}
};
const PISTES = {
 snt:{sur:"Éléments de réponse", titre:"La SNT : ce que dit le programme, ce qu'on peut changer", cols:[
   {h:"Ce que disent les textes", items:[
     "Deux finalités : comprendre les enjeux scientifiques et sociétaux de l'informatique, et adopter un usage réfléchi et raisonné du numérique",
     "7 thèmes, chacun avec une rubrique « Impacts sur les pratiques humaines »",
     "La programmation est un moyen, pratiquée à travers les thèmes, pas une fin"]},
   {h:"Ce qu'on peut changer", items:[
     "Une question de société par thème, comme fil rouge de la séquence",
     "Partir de la technique, puis débattre sur des faits",
     "Associer le documentaliste (sources, EMI) et le référent (outils validés)",
     "Des activités sans ordinateur quand le matériel manque"]},
   {h:"À décider ensemble", items:[
     "Quels thèmes portent le plus l'impact sociétal chez nous ?",
     "Qui fait quoi : SNT, CDI, référent, vie scolaire ?",
     "Une banque d'activités commune à l'équipe ?"]}],
  res:["bo","eduscol","vade","roche","unplugged","mooc","liste"],
  notes:"Repère : la SNT, c'est 1 h 30 par semaine en seconde. Réponse aux difficultés citées : le vademecum (2023) donne des points de vigilance et une organisation type ; les activités débranchées (IREM de Lille, CS Unplugged) évitent la dépendance au matériel ; Capytale évite toute installation."},

 rs1:{sur:"Réseaux sociaux · Et vous ?", titre:"Changer nos pratiques", cols:[
   {h:"Ce que disent les textes", items:[
     "Capacités attendues : identifier les revenus des réseaux sociaux, connaître les formes de cyberviolence et le code pénal, paramétrer ses abonnements",
     "Commission « Enfants et écrans » (2024) : pas de réseaux sociaux avant 15 ans",
     "Loi du 7 juillet 2023 : majorité numérique à 15 ans pour l'inscription"]},
   {h:"Ce qu'on peut changer", items:[
     "Partir des usages réels des élèves, sans juger ni faire la morale",
     "Expliquer et discuter la règle sur le smartphone avec les élèves et le CVL",
     "Traiter le cyberharcèlement avec le CPE, dans le cadre de pHARe",
     "Ne jamais demander à un élève de montrer son compte"]},
   {h:"À décider ensemble", items:[
     "Une séance commune sur le modèle économique, dans toutes les secondes ?",
     "Un partenariat SNT-CDI sur l'information et les algorithmes ?"]}],
  res:["ecrans","kit","isc","e3018","emi"],
  notes:"Sources : programme de SNT (thème Réseaux sociaux) ; rapport « Enfants et écrans », 30 avril 2024 ; loi n° 2023-566 du 7 juillet 2023. Le 3018 est le numéro national contre le cyberharcèlement."},
 rs2:{sur:"Réseaux sociaux · Et vos élèves ?", titre:"Des idées de séances", cols:[
   {h:"« Qui paie le gratuit ? »", items:[
     "Relever les publicités vues en 10 minutes de défilement et deviner ce que le réseau sait de nous",
     "Lire et résumer les conditions d'utilisation : quelles données, pour qui ?"]},
   {h:"« Pourquoi ton fil est différent ? »", items:[
     "Simuler un algorithme de recommandation sur papier : likes, abonnements, temps de visionnage",
     "Comparer deux comptes de test créés pour l'exercice, sans données personnelles"]},
   {h:"« Qui voit tes publications ? »", items:[
     "Atelier de paramétrage de la confidentialité, chacun sur son téléphone",
     "Jeu Bad News : se mettre dans la peau d'un désinformateur pour repérer ses techniques"]}],
  res:["badnews","clemi","kit","roche"],
  notes:"Ces séances couvrent les capacités attendues du thème : sources de revenus, paramétrage, cyberviolence. Le jeu Bad News prend 15 minutes environ."},

 rg1:{sur:"Données et RGPD · Et vous ?", titre:"Changer nos pratiques", cols:[
   {h:"Ce que disent les textes", items:[
     "Dès 15 ans, l'élève consent seul aux traitements fondés sur le consentement ; avant, un parent aussi (art. 45 loi Informatique et Libertés)",
     "Ce n'est pas une majorité numérique globale (CNIL)",
     "IA grand public : aucune donnée personnelle d'élève, jamais de compte élève (cadre d'usage, 2025)"]},
   {h:"Ce qu'on peut changer", items:[
     "Minimiser : pseudonymes, ENT et GAR plutôt que des outils grand public",
     "Demander l'avis du DPO avant d'adopter un nouvel outil",
     "Informer élèves et familles de chaque outil utilisé",
     "Supprimer les données quand l'activité est finie"]},
   {h:"À décider ensemble", items:[
     "Une liste d'outils validés, partagée par l'équipe ?",
     "Un rendez-vous annuel avec le DPO ?"]}],
  res:["cnilmin","cnilia","cadre","kit"],
  notes:"Montrer l'exemple de cette formation : le tour de table ne collecte ni nom ni adresse. Phrase clé : avant de demander aux élèves d'être prudents, appliquons-le aux outils que nous leur imposons."},
 rg2:{sur:"Données et RGPD · Et vos élèves ?", titre:"Des idées de séances", cols:[
   {h:"Comprendre", items:[
     "Trier des informations : donnée personnelle ou non ? (prénom, voix, pseudo, position, photo de sa main)",
     "Lire les métadonnées d'une photo : lieu, date, appareil"]},
   {h:"Agir", items:[
     "Rédiger une demande d'accès à ses données (article 15 du RGPD), à envoyer chez soi avec les parents",
     "Vérifier les autorisations des applications de son téléphone"]},
   {h:"Débattre et jouer", items:[
     "Atelier de cas : conforme, à risque, non conforme",
     "Datak : gérer les données d'une ville, entre services et vie privée"]}],
  res:["datak","educnum","usages","roche","kit"],
  notes:"La CNIL estime que les mineurs doivent pouvoir exercer eux-mêmes leurs droits d'accès, de rectification, d'effacement et d'opposition (recommandations sur les droits numériques des mineurs)."},

 env1:{sur:"Environnement · Et vous ?", titre:"Changer nos pratiques", cols:[
   {h:"Ce que disent les données", items:[
     "Le numérique : 4,4 % de l'empreinte carbone de la France en 2022",
     "Terminaux 50 %, centres de données 46 %, réseaux 4 %",
     "La fabrication concentre la majorité des impacts (ADEME-Arcep, 2025)"]},
   {h:"Ce qu'on peut changer", items:[
     "Garder le matériel plus longtemps, réparer, faire du réemploi",
     "Renoncer à l'IA quand une recherche sur le Web suffit (cadre d'usage)",
     "Travailler avec les éco-délégués",
     "Choisir des activités sobres en équipement"]},
   {h:"À décider ensemble", items:[
     "Un inventaire du parc de l'établissement avec les élèves ?",
     "Une Fresque du numérique pour l'équipe ou les éco-délégués ?"]}],
  res:["ademe","obs","fresque","cadre"],
  notes:"Le programme demande d'estimer la consommation énergétique des centres de données (thème Données). L'Observatoire Arcep-ADEME a publié en 2026 une analyse du cycle de vie des processeurs graphiques utilisés pour l'IA."},
 env2:{sur:"Environnement · Et vos élèves ?", titre:"Des idées de séances", cols:[
   {h:"La vie d'un smartphone", items:[
     "Retracer le cycle de vie d'un téléphone : extraction, fabrication, usage, fin de vie",
     "Calculer l'impact de le garder 2 ans de plus"]},
   {h:"La matérialité d'Internet", items:[
     "Explorer la carte des câbles sous-marins",
     "Estimer la consommation d'une journée numérique de la classe"]},
   {h:"L'IA a un coût", items:[
     "Comparer deux IA sur compar:IA et relever leur consommation estimée",
     "Débattre : renoncer, ou mieux utiliser ?"]}],
  res:["cables","comparia","arcepia","fresque","ademe"],
  notes:"Mesurer plutôt que dénoncer : les chiffres produits par les élèves convainquent mieux qu'un discours."},

 ia1:{sur:"IA · Et vous ?", titre:"Changer nos pratiques", cols:[
   {h:"Ce que disent les textes et la recherche", items:[
     "Au lycée, usage autonome possible dans un cadre défini par l'enseignant ; sinon, c'est une fraude",
     "Éviter les détecteurs d'IA, peu fiables (cadre d'usage, 2025)",
     "Environ 80 % des élèves l'utilisent seuls pour leurs devoirs (inspecteurs de Paris)",
     "« Illusion d'apprentissage » et délégation cognitive (CSEN, 2026)"]},
   {h:"Ce qu'on peut changer", items:[
     "Dire pour chaque devoir le niveau d'usage : 1 autonome, 2 explicite, 3 sans IA",
     "Donner des consignes qui font penser : « ne me donne pas la réponse »",
     "Évaluer la démarche : expliquer, vérifier, justifier",
     "Dire nos propres usages, sans données d'élèves"]},
   {h:"À décider ensemble", items:[
     "Un code 1-2-3 commun à toute l'équipe ?",
     "Pix IA pour toutes les secondes ?",
     "Une charte IA avec le CVL ?"]}],
  res:["cadre","csen","pixia","kitia","pixedu","cafeia"],
  notes:"Le programme rénové de SNT intégrant l'IA doit s'appliquer à la rentrée 2027 (saisines du CSP des 20 juillet et 2 novembre 2026). Horaire à confirmer : la saisine de juillet prévoyait 2 h dont 1 h d'IA, celle du 2 novembre ne le précise plus. Phrase clé : si nous ne le faisons pas, les élèves apprendront l'IA seuls, auprès des entreprises qui la vendent."},
 ia2:{sur:"IA · Et vos élèves ?", titre:"Des idées de séances, sans programmer", cols:[
   {h:"Comprendre", items:[
     "Parcours Pix « L'essentiel sur l'IA », puis mise en commun des idées reçues",
     "Quick, Draw! : comment le réseau a-t-il appris ?"]},
   {h:"Expérimenter", items:[
     "Entraîner un modèle d'images (Vittascience, Teachable Machine), puis déséquilibrer les données",
     "Comparer sa réponse à celle d'une IA et chercher les erreurs"]},
   {h:"Débattre", items:[
     "Moral Machine : quels choix codés dans une voiture autonome ?",
     "Qui est responsable quand une IA se trompe ?"]}],
  res:["pixia","vitta","bdx","tm","qd","moral","unesco","iai"],
  notes:"Ce qu'un élève de seconde peut retenir : une IA apprend de données et prédit, elle ne comprend pas ; les données font les biais ; une IA générative produit le plus probable, pas le plus vrai ; elle a un coût et un cadre (référentiel UNESCO, 2024)."},

 d1:{sur:"Débat · Éléments de réponse", titre:"Interdire le smartphone, ou apprendre à s'en servir ?", cols:[
   {h:"Plutôt interdire", items:["Attention, sommeil, conflits en ligne","Commission « Enfants et écrans » : prudence avant 15 ans"]},
   {h:"Plutôt apprendre", items:["Le programme demande de paramétrer, protéger, comprendre","L'usage continue hors du lycée"]},
   {h:"Une piste", items:["Une règle claire, expliquée et discutée avec le CVL","Des séances où le téléphone est un objet d'étude"]}],
  res:["ecrans","bo","isc"], notes:"Pas de bonne réponse : faire argumenter avec des faits. Au lycée, c'est le règlement intérieur qui encadre l'usage."},
 d2:{sur:"Débat · Éléments de réponse", titre:"Parler de nos propres usages aux élèves ?", cols:[
   {h:"Plutôt oui", items:["Crédibilité et exemple","Le cadre d'usage demande d'être transparent sur ses usages de l'IA"]},
   {h:"Plutôt non", items:["Vie privée de l'enseignant","Neutralité sur les choix de société"]},
   {h:"Une piste", items:["Parler de pratiques professionnelles, pas de sa vie privée","Montrer comment on vérifie un contenu généré"]}],
  res:["cadre","eccn"], notes:""},
 d3:{sur:"Débat · Éléments de réponse", titre:"Interdire l'IA pour les devoirs, ou l'autoriser ?", cols:[
   {h:"Plutôt interdire", items:["Protéger l'effort d'apprentissage (CSEN)","Éviter la fraude"]},
   {h:"Plutôt autoriser", items:["80 % l'utilisent déjà","Apprendre un usage raisonné","Les détecteurs ne sont pas fiables"]},
   {h:"Une piste", items:["Le code 1-2-3, devoir par devoir","Exiger la trace : outil, prompts, ce qui a été gardé ou corrigé"]}],
  res:["cadre","csen","cnilia"], notes:"Le cadre d'usage autorise l'usage autonome au lycée dans un cadre défini explicitement par l'enseignant."},
 d4:{sur:"Débat · Éléments de réponse", titre:"Comment évaluer quand on ne sait pas qui a fait quoi ?", cols:[
   {h:"Ce que dit la recherche", items:["Évaluer la manière dont l'élève pense, contrôle, explique et remet en cause ce qu'il produit (CSEN)"]},
   {h:"Des pistes", items:["Plus de travail en classe, à l'oral, en binôme","Évaluer la démarche et les traces, pas seulement le produit","Demander de commenter et corriger une réponse d'IA"]},
   {h:"À éviter", items:["Les détecteurs d'IA","Les devoirs que l'IA fait entièrement à la place de l'élève"]}],
  res:["csen","cadre"], notes:""},
 d5:{sur:"Débat · Éléments de réponse", titre:"Le professeur de SNT, seul responsable du numérique ?", cols:[
   {h:"Ce que disent les textes", items:["L'EMI concerne toutes les disciplines (CLEMI)","pHARe engage toute la communauté éducative","Pix et le CRCN concernent tous les élèves"]},
   {h:"Des pistes", items:["Un trinôme SNT, documentaliste, référent numérique","Partager ce que les élèves ont appris en SNT pour que les autres disciplines le réinvestissent"]},
   {h:"À décider ensemble", items:["Qui porte quoi dans l'établissement ?","Quel temps commun pour se coordonner ?"]}],
  res:["emi","eccn","chiche"], notes:"Faire intervenir un chercheur en classe avec « 1 scientifique – 1 classe : Chiche ! »."}
};
