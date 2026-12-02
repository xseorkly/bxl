/**
 * Atelier « Sciences et technologie C2-C3 » — enregistrement des contributions
 * EF2D Technologie Fehmi KLABI – Groupe EducFi AEFE
 *
 * Installation : voir README.md (Extensions > Apps Script, coller ce code,
 * Déployer > Nouveau déploiement > Application Web, accès « Tout le monde »).
 *
 * Feuille utilisée : « contributions » (créée automatiquement).
 * Colonnes : id | date | type | groupe | donnees (JSON)
 */

const SHEET_NAME = 'contributions';
const TYPES_AUTORISES = ['pratique', 'representation', 'besoin', 'projet', 'equipe', 'note', 'retour', 'mot', 'competence', 'station', 'engagement'];
const TAILLE_MAX = 20000; // caractères par contribution

// Fonctionne dans les deux cas : script ouvert depuis la feuille (Extensions → Apps Script)
// ou script autonome créé sur script.google.com (une feuille est alors créée dans le Drive).
function classeur_() {
  const actif = SpreadsheetApp.getActiveSpreadsheet();
  if (actif) return actif;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (err) { /* feuille supprimée : on en recrée une */ }
  }
  const ss = SpreadsheetApp.create('Atelier sciences C2-C3 · contributions');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function feuille_() {
  const ss = classeur_();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['id', 'date', 'type', 'groupe', 'donnees']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Lecture : toutes les contributions (ou celles d'un type) */
function doGet(e) {
  const type = (e && e.parameter && e.parameter.type) || '';
  const sh = feuille_();
  const valeurs = sh.getDataRange().getValues();
  const lignes = [];
  for (let i = 1; i < valeurs.length; i++) {
    const [id, date, t, groupe, donnees] = valeurs[i];
    if (type && t !== type) continue;
    let d = {};
    try { d = JSON.parse(donnees); } catch (err) { d = {}; }
    lignes.push({ id: String(id), date: date instanceof Date ? date.toISOString() : String(date), type: t, groupe: String(groupe), donnees: d });
  }
  return json_({ ok: true, contributions: lignes });
}

/** Écriture : ajoute ou met à jour une contribution (même id = mise à jour) */
function doPost(e) {
  const verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    const corps = JSON.parse(e.postData.contents || '{}');
    if (corps.action === 'nouvel_atelier') return nouvelAtelier_(String(corps.code || ''));
    const type = String(corps.type || '');
    if (TYPES_AUTORISES.indexOf(type) === -1) return json_({ ok: false, erreur: 'type inconnu' });
    const donnees = JSON.stringify(corps.donnees || {});
    if (donnees.length > TAILLE_MAX) return json_({ ok: false, erreur: 'contribution trop longue' });
    const groupe = String(corps.groupe || 'Anonyme').slice(0, 80);
    const id = String(corps.id || Utilities.getUuid()).slice(0, 60);
    const sh = feuille_();
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]));
    const ligne = ids.indexOf(id);
    if (ligne > 0) {
      sh.getRange(ligne + 1, 2, 1, 4).setValues([[new Date(), type, groupe, donnees]]);
    } else {
      sh.appendRow([id, new Date(), type, groupe, donnees]);
    }
    return json_({ ok: true, id: id });
  } catch (err) {
    return json_({ ok: false, erreur: String(err) });
  } finally {
    verrou.releaseLock();
  }
}

/**
 * Nouvel atelier, déclenché depuis le diaporama du formateur.
 * Rien n'est effacé : l'onglet actuel est renommé « archive … » et un onglet vide le remplace.
 * Protégé par un code : Paramètres du projet (roue dentée) → Propriétés du script →
 * ajouter la propriété CODE_FORMATEUR avec le code de ton choix.
 */
function nouvelAtelier_(code) {
  const attendu = PropertiesService.getScriptProperties().getProperty('CODE_FORMATEUR');
  if (!attendu) return json_({ ok: false, erreur: 'Code formateur non défini dans les propriétés du script (CODE_FORMATEUR).' });
  if (code !== attendu) return json_({ ok: false, erreur: 'Code formateur incorrect.' });
  const sh = feuille_();
  if (sh.getLastRow() <= 1) return json_({ ok: true, archive: '' });
  const nom = 'archive ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH-mm-ss');
  sh.setName(nom);
  feuille_();
  return json_({ ok: true, archive: nom });
}

/** À lancer à la main après la séance pour repartir de zéro (garde l'en-tête). */
function viderLesContributions() {
  const sh = feuille_();
  if (sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1);
}
