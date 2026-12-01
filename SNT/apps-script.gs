/**
 * Collecte des réponses — Formation SNT (tour de table, quiz, atelier, vote, questions en direct)
 *
 * Installation (5 minutes) :
 * 1. Créer une Google Sheet vide (ex. « Formation SNT – réponses »).
 * 2. Extensions > Apps Script, coller ce code, enregistrer.
 * 3. Déployer > Nouveau déploiement > type « Application Web »
 *      Exécuter en tant que : moi
 *      Qui a accès : Tout le monde
 * 4. Copier l'URL de déploiement (…/exec) dans APPS_SCRIPT_URL de index.html.
 *
 * Données : identifiant aléatoire, profil, réponses, prénom seulement si le participant le donne.
 * Pensez à vider la feuille après la formation (RGPD : durée de conservation).
 */

const SHEET_NAME = 'Réponses';
// Code demandé par le bouton « Effacer la session » de la page Animer : changez-le.
const CODE_EFFACEMENT = 'SNT-effacer';
const HEADERS = ['Reçu le', 'Session', 'Participant', 'Profil', 'Question', 'Réponse', 'Prénom (facultatif)'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/^[=+\-@]/, "'").slice(0, max);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    const session = clean_(body.session, 40);
    if (body.action === 'clear') {
      if (String(body.code) !== CODE_EFFACEMENT) return json_({ ok: false, error: 'code' });
      const sh = getSheet_(); const values = sh.getDataRange().getValues();
      const keep = values.slice(1).filter(function (v) { return String(v[1]) !== session; });
      if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, values[0].length).clearContent();
      if (keep.length) sh.getRange(2, 1, keep.length, values[0].length).setValues(keep);
      CacheService.getScriptCache().remove('cur_' + session);
      return json_({ ok: true });
    }
    const rows = (body.rows || []).slice(0, 30).map(function (r) {
      return [new Date(), session, clean_(r.participant, 20), clean_(r.profil, 60),
              clean_(r.question, 10), clean_(r.reponse, 400), clean_(r.prenom, 40)];
    });
    rows.forEach(function (r) {
      if (r[4] === 'CURRENT') CacheService.getScriptCache().put('cur_' + session, r[5], 21600);
    });
    if (rows.length) {
      const sh = getSheet_();
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = e.parameter || {};
  const session = clean_(p.session, 40);
  if (p.action === 'sessions') {
    const counts = {};
    getSheet_().getDataRange().getValues().slice(1).forEach(function (v) { const k = String(v[1]); counts[k] = (counts[k] || 0) + 1; });
    return json_({ sessions: Object.keys(counts).map(function (k) { return { session: k, n: counts[k] }; }) });
  }
  if (p.action === 'current') {
    // Question de discussion affichée par le formateur (lecture rapide, sans parcourir la feuille)
    let cur = CacheService.getScriptCache().get('cur_' + session);
    if (cur === null) {
      const all = getSheet_().getDataRange().getValues().slice(1)
        .filter(function (v) { return String(v[1]) === session && String(v[4]) === 'CURRENT'; });
      cur = all.length ? String(all[all.length - 1][5]) : '';
    }
    return ContentService.createTextOutput(JSON.stringify({ current: cur }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const values = getSheet_().getDataRange().getValues().slice(1);
  const rows = values
    .filter(function (v) { return String(v[1]) === session; })
    .map(function (v) {
      return { recu: v[0], participant: String(v[2]), profil: String(v[3]),
               question: String(v[4]), reponse: String(v[5]), prenom: String(v[6] || '') };
    });
  return ContentService.createTextOutput(JSON.stringify({ rows: rows }))
    .setMimeType(ContentService.MimeType.JSON);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
