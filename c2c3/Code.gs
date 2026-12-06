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
  if (e && e.parameter && e.parameter.action === 'sessions') return json_(sessions_());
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
    if (corps.action === 'nouvel_atelier') return nouvelAtelier_(String(corps.code || ''), String(corps.nom || ''));
    if (corps.action === 'reprendre') return reprendre_(String(corps.code || ''), String(corps.feuille || ''));
    if (corps.action === 'effacer') return effacer_(String(corps.code || ''));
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

/* ---------- Sessions (panneau « Session » de la page Animer) ----------
 * La session en cours = l'onglet « contributions ». Son nom est gardé dans la propriété SESSION_NOM.
 * Une session terminée = un onglet « archive · nom · date ».
 * Toutes les actions qui modifient la feuille demandent le code formateur :
 * Paramètres du projet (roue dentée) → Propriétés du script → CODE_FORMATEUR. */
const PREFIXE_ARCHIVE = 'archive';
const NOM_DEFAUT = 'Session en cours';

function nomSession_() { return PropertiesService.getScriptProperties().getProperty('SESSION_NOM') || NOM_DEFAUT; }
function verifierCode_(code) {
  const attendu = PropertiesService.getScriptProperties().getProperty('CODE_FORMATEUR');
  if (!attendu) return 'Code formateur non défini dans les propriétés du script (CODE_FORMATEUR).';
  if (code !== attendu) return 'Code formateur incorrect.';
  return '';
}
function nomPropre_(nom) { return String(nom || '').replace(/[\[\]*?:\/\\'·]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50); }
function nomDepuisOnglet_(nomOnglet) {
  const m = nomOnglet.match(/^archive · (.*) · \d{4}-\d{2}-\d{2} \d{2}-\d{2}(-\d{2})?$/);
  return m ? m[1] : nomOnglet.replace(/^archive\s*/, '');
}
function lignes_(sh) { return Math.max(0, sh.getLastRow() - 1); }

/** Liste : session en cours + sessions archivées (la plus récente d'abord). */
function sessions_() {
  const ss = classeur_(), sh = feuille_();
  const archives = ss.getSheets().filter(f => f.getName().indexOf(PREFIXE_ARCHIVE) === 0)
    .map(f => ({ feuille: f.getName(), nom: nomDepuisOnglet_(f.getName()), n: lignes_(f) })).reverse();
  return { ok: true, courante: { nom: nomSession_(), n: lignes_(sh) }, archives: archives };
}

/** Archive la session en cours (rien n'est effacé) et en démarre une nouvelle, vide, avec le nom donné. */
function nouvelAtelier_(code, nom) {
  const err = verifierCode_(code); if (err) return json_({ ok: false, erreur: err });
  const props = PropertiesService.getScriptProperties();
  const sh = feuille_();
  let archive = '';
  if (lignes_(sh) > 0) {
    archive = PREFIXE_ARCHIVE + ' · ' + (nomPropre_(nomSession_()) || NOM_DEFAUT) + ' · ' +
      Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH-mm-ss');
    sh.setName(archive);
    feuille_();
  }
  props.setProperty('SESSION_NOM', nomPropre_(nom) || NOM_DEFAUT);
  return json_({ ok: true, archive: archive, nom: nomSession_() });
}

/** Reprend une session archivée : la session en cours est archivée (ou supprimée si elle est vide). */
function reprendre_(code, nomOnglet) {
  const err = verifierCode_(code); if (err) return json_({ ok: false, erreur: err });
  const ss = classeur_();
  const cible = ss.getSheetByName(nomOnglet);
  if (!cible || nomOnglet.indexOf(PREFIXE_ARCHIVE) !== 0) return json_({ ok: false, erreur: 'Session introuvable.' });
  const sh = feuille_();
  if (lignes_(sh) > 0) {
    sh.setName(PREFIXE_ARCHIVE + ' · ' + (nomPropre_(nomSession_()) || NOM_DEFAUT) + ' · ' +
      Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH-mm-ss'));
  } else {
    ss.deleteSheet(sh);
  }
  cible.setName(SHEET_NAME);
  PropertiesService.getScriptProperties().setProperty('SESSION_NOM', nomDepuisOnglet_(nomOnglet) || NOM_DEFAUT);
  return json_({ ok: true, nom: nomSession_() });
}

/** Efface définitivement les réponses de la session en cours (garde l'en-tête et le nom). */
function effacer_(code) {
  const err = verifierCode_(code); if (err) return json_({ ok: false, erreur: err });
  const sh = feuille_();
  const n = lignes_(sh);
  if (n > 0) sh.deleteRows(2, n);
  return json_({ ok: true, efface: n });
}

/** À lancer à la main après la séance pour repartir de zéro (garde l'en-tête). */
function viderLesContributions() {
  const sh = feuille_();
  if (sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1);
}
