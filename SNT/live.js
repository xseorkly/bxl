/* Échanges avec la feuille Google (Apps Script) – communs à Animer et Participer */
const CFG = window.SNT_CONFIG || {};
const API = CFG.url || "";
const QS = new URLSearchParams(location.search);
const SESSION = (QS.get("session") || CFG.session || "SNT-Bruxelles-2026").slice(0, 40);
const DEMO = !API;
const DKEY = "snt_demo_" + SESSION;
const PROFILS = ["Professeur de mathématiques","Professeur de physique-chimie","Professeur documentaliste","Référent numérique","Autre"];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function send(rows){
  if(DEMO){ const all = JSON.parse(localStorage.getItem(DKEY) || "[]");
    rows.forEach(r => all.push({...r, recu:new Date().toISOString()})); localStorage.setItem(DKEY, JSON.stringify(all)); return true; }
  try{ await fetch(API, {method:"POST", mode:"no-cors", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify({session:SESSION, rows})}); return true; }
  catch(e){ return false; }
}
async function fetchRows(){
  if(DEMO) return JSON.parse(localStorage.getItem(DKEY) || "[]");
  const r = await fetch(API + "?action=results&session=" + encodeURIComponent(SESSION) + "&t=" + Date.now());
  const j = await r.json(); return j.rows || [];
}
async function getCurrent(){
  if(DEMO){ const c = JSON.parse(localStorage.getItem(DKEY) || "[]").filter(r => r.question === "CURRENT"); return c.length ? c[c.length-1].reponse : ""; }
  const r = await fetch(API + "?action=current&session=" + encodeURIComponent(SESSION) + "&t=" + Date.now());
  const j = await r.json();
  if(j.current !== undefined) return j.current || "";
  const c = (j.rows || []).filter(x => x.question === "CURRENT"); return c.length ? c[c.length-1].reponse : "";
}
/* dernière réponse de chaque participant à chaque question */
function latest(rows){ const m = new Map(); rows.forEach(r => m.set(r.participant + "|" + r.question, r)); return [...m.values()]; }
/* toutes les étapes à plat */
const STEPS = SEANCE.flatMap((T, ti) => T.items.map(it => ({...it, temps:T, ti})));
const stepById = id => STEPS.find(s => s.id === id);
