/* =========================================================
   Données & stockage local
   ========================================================= */
const KEY = 'efap-dashboard-v1';
const uid = () => Math.random().toString(36).slice(2, 10);
const today = new Date(); today.setHours(0,0,0,0);
const isoLocal = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays = (n) => { const d = new Date(today); d.setDate(d.getDate()+n); return isoLocal(d); };
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function demoData(){
  const C = [
    {id:'c1', nom:'Stratégie de marque', prof:'Mme Laurent', code:'SM'},
    {id:'c2', nom:'Relations presse & influence', prof:'M. Dubois', code:'RP'},
    {id:'c3', nom:'Social media management', prof:'Mme Nguyen', code:'SO'},
    {id:'c4', nom:'Communication de crise', prof:'M. Bernard', code:'CC'},
    {id:'c5', nom:'Événementiel', prof:'Mme Rossi', code:'EV'},
    {id:'c6', nom:'Anglais professionnel', prof:'Mr. Collins', code:'EN'},
  ].map(c => ({...c, dossier:c.nom, docs:[]}));
  return {
    profil:{prenom:'Marie', nom:'Alternante', promo:'Bachelor 3 · Communication'},
    rythme:{debut:'2026-09-07', ecole:1, entreprise:2},
    courses:C,
    planning:[
      {id:uid(), jour:0, debut:'09:00', fin:'12:30', coursId:'c1', salle:'Salle 204'},
      {id:uid(), jour:0, debut:'14:00', fin:'17:00', coursId:'c3', salle:'Lab digital'},
      {id:uid(), jour:1, debut:'09:30', fin:'12:30', coursId:'c2', salle:'Amphi B'},
      {id:uid(), jour:1, debut:'14:00', fin:'16:00', coursId:'c6', salle:'Salle 110'},
      {id:uid(), jour:2, debut:'09:00', fin:'13:00', coursId:'c4', salle:'Salle 301'},
      {id:uid(), jour:3, debut:'10:00', fin:'13:00', coursId:'c5', salle:'Salle 204'},
      {id:uid(), jour:3, debut:'14:30', fin:'17:30', coursId:'c1', salle:'Salle 204'},
      {id:uid(), jour:4, debut:'09:00', fin:'12:00', coursId:'c3', salle:'Lab digital'},
    ],
    devoirs:[
      {id:uid(), titre:'Audit social media d\u2019une marque de luxe', coursId:'c3', date:addDays(2), type:'Rendu', fait:false},
      {id:uid(), titre:'Dossier de presse — lancement produit', coursId:'c2', date:addDays(6), type:'Rendu', fait:false},
      {id:uid(), titre:'Partiel communication de crise', coursId:'c4', date:addDays(11), type:'Partiel', fait:false},
      {id:uid(), titre:'Oral — pitch événement', coursId:'c5', date:addDays(17), type:'Oral', fait:false},
      {id:uid(), titre:'Lecture : chapitre 3 plateforme de marque', coursId:'c1', date:addDays(-1), type:'Lecture', fait:true},
    ],
    grades:[
      {id:uid(), coursId:'c1', intitule:'Cas pratique', note:15, sur:20, coef:2},
      {id:uid(), coursId:'c1', intitule:'QCM', note:13, sur:20, coef:1},
      {id:uid(), coursId:'c2', intitule:'Communiqué', note:16.5, sur:20, coef:1},
      {id:uid(), coursId:'c3', intitule:'Stratégie TikTok', note:17, sur:20, coef:2},
      {id:uid(), coursId:'c4', intitule:'Simulation', note:12, sur:20, coef:1},
      {id:uid(), coursId:'c6', intitule:'Oral', note:14, sur:20, coef:1},
    ],
    notes:[
      {id:uid(), titre:'Les 5 piliers de la plateforme de marque', coursId:'c1', maj:Date.now()-86400000*2,
       contenu:'# Plateforme de marque\n\n- Mission : pourquoi la marque existe\n- Vision : où elle veut aller\n- Valeurs : ce en quoi elle croit\n- Personnalité / ton\n- Promesse\n\nExemple vu en cours : comparaison de deux maisons de luxe.\n\n> À revoir avant le partiel'},
      {id:uid(), titre:'Gestion de crise — étapes clés', coursId:'c4', maj:Date.now()-86400000*5,
       contenu:'1. Détecter (veille)\n2. Qualifier la crise\n3. Cellule de crise\n4. Message clé + porte-parole\n5. Post-crise : retour d\u2019expérience'},
    ],
    mails:[
      {id:uid(), de:'Scolarité EFAP', objet:'Planning des partiels — semestre 1', date:addDays(0), lu:false, dossier:'École',
       corps:'Bonjour,\n\nVous trouverez ci-joint le planning des partiels du semestre 1. Merci de vérifier vos convocations sur la plateforme.\n\nBonne journée,\nLa scolarité'},
      {id:uid(), de:'Mme Nguyen', objet:'Audit social media : consignes', date:addDays(-1), lu:false, dossier:'Cours',
       corps:'Bonjour à tous,\n\nPetit rappel : l\u2019audit est à rendre en PDF, 10 pages max, avec recommandations chiffrées.\n\nBon courage !'},
      {id:uid(), de:'Thomas (tuteur)', objet:'Point hebdo de lundi', date:addDays(-2), lu:true, dossier:'Entreprise',
       corps:'Salut,\n\nOn se cale le point de lundi 10h pour faire le bilan de la campagne et préparer ta semaine école.\n\nThomas'},
      {id:uid(), de:'BDE EFAP', objet:'Afterwork de fin d\u2019année 🎄', date:addDays(-3), lu:true, dossier:'Vie étudiante',
       corps:'Le BDE organise un afterwork le 18 décembre. Inscriptions ouvertes !'},
      {id:uid(), de:'Service Relations Entreprises', objet:'Livret d\u2019apprentissage à compléter', date:addDays(-6), lu:true, dossier:'École',
       corps:'Bonjour,\n\nMerci de compléter votre livret d\u2019apprentissage avec votre tuteur avant la fin du mois.'},
    ],
    entreprise:{nom:'Agence Lumière', poste:'Chargée de communication digitale', tuteur:'Thomas Martin', email:'thomas.martin@exemple.fr',
      memoire:{titre:'L\u2019influence marketing dans le secteur du luxe', progression:35}},
    missions:[
      {id:uid(), titre:'Calendrier éditorial janvier', statut:'en cours', echeance:addDays(5)},
      {id:uid(), titre:'Reporting campagne Noël', statut:'a faire', echeance:addDays(9)},
      {id:uid(), titre:'Shooting produit — brief', statut:'a faire', echeance:addDays(14)},
      {id:uid(), titre:'Veille concurrentielle', statut:'fait', echeance:addDays(-3)},
    ],
    liens:[
      {id:uid(), nom:'Outlook', url:'https://outlook.office.com'},
      {id:uid(), nom:'Teams', url:'https://teams.microsoft.com'},
      {id:uid(), nom:'Site EFAP', url:'https://www.efap.com'},
      {id:uid(), nom:'Canva', url:'https://www.canva.com'},
      {id:uid(), nom:'Adobe Express', url:'https://new.express.adobe.com'},
      {id:uid(), nom:'Google Drive', url:'https://drive.google.com'},
      {id:uid(), nom:'LinkedIn', url:'https://www.linkedin.com'},
      {id:uid(), nom:'Notion', url:'https://www.notion.so'},
    ],
    news:[
      {src:'EFAP', titre:'Journée portes ouvertes : les étudiants ambassadeurs recherchés', date:addDays(-1), cat:'École'},
      {src:'EFAP', titre:'Conférence métiers : l\u2019IA dans les agences de communication', date:addDays(-4), cat:'Événement'},
      {src:'Secteur', titre:'Tendances 2027 : le retour du long format sur les réseaux sociaux', date:addDays(-2), cat:'Social media'},
      {src:'Secteur', titre:'Relations presse : comment les rédactions utilisent les newsletters', date:addDays(-3), cat:'RP'},
      {src:'Secteur', titre:'Luxe et influence : les marques misent sur les micro-créateurs', date:addDays(-6), cat:'Marketing'},
    ],
  };
}

let S;
// Données de départ d'un vrai étudiant (vide, prêt à remplir)
function freshData(){
  const d = demoData();
  return {...d, profil:{prenom:'', nom:'', promo:''}, courses:[], planning:[], devoirs:[], grades:[], notes:[], mails:[], missions:[],
    entreprise:{nom:'', poste:'', tuteur:'', email:'', memoire:{titre:'', progression:0}}, absences:[], onboarded:false};
}

/* ---------- Écran de bienvenue (premier lancement) ---------- */
function onboarding(step=1){
  let el = document.getElementById('onb');
  if (!el){ el = document.createElement('div'); el.id = 'onb'; document.body.appendChild(el); }
  const left = `<div class="onb-l"><img src="assets/logo.png" alt="EFAP"><div class="onb-tag">Espace alternant</div></div>`;
  if (step === 1){
    el.innerHTML = `${left}
    <div class="onb-r"><div class="onb-box">
      <h1>Bienvenue.</h1>
      <p class="lead">Ton tableau de bord d'alternant : cours, planning, devoirs, notes, mails et entreprise, au même endroit.</p>
      <button class="btn onb-ms" onclick="onbConnect()">
        <svg width="18" height="18" viewBox="0 0 21 21"><rect width="10" height="10" fill="#f25022"/><rect x="11" width="10" height="10" fill="#7fba00"/><rect y="11" width="10" height="10" fill="#00a4ef"/><rect x="11" y="11" width="10" height="10" fill="#ffb900"/></svg>
        Se connecter avec mon compte EFAP</button>
      <p class="muted" style="font-size:12px;margin-top:12px">Ton compte Microsoft de l'école. La connexion s'ouvre dans ton navigateur.</p>
      <div class="onb-alt"><button class="link" onclick="onboarding(2)">Continuer sans compte</button><button class="link" onclick="onbDemo()">Voir une démo</button></div>
    </div></div>`;
  } else {
    const r = S.rythme, E = S.entreprise;
    el.innerHTML = `${left}
    <div class="onb-r"><div class="onb-box">
      <h1>${S.profil.prenom ? 'Enchanté, ' + esc(S.profil.prenom) + '.' : 'Faisons connaissance.'}</h1>
      <p class="lead">Quelques infos pour personnaliser ton tableau de bord. Tout reste modifiable dans les Réglages.</p>
      ${S.profil.prenom ? '' : `<div class="form"><label>Prénom<input class="field" id="oPre"></label><label>Nom<input class="field" id="oNom"></label></div>`}
      <div class="form"><label>Formation<input class="field" id="oPromo" placeholder="ex. Bachelor 3 Communication"></label></div>
      <div class="form"><label>Début de l'alternance<input class="field" type="date" id="oDeb" value="${r.debut}"></label>
        <label>Semaines école<input class="field" type="number" min="1" id="oEc" value="${r.ecole}"></label>
        <label>Semaines entreprise<input class="field" type="number" min="1" id="oEn" value="${r.entreprise}"></label></div>
      <div class="form"><label>Lien iCal de ton emploi du temps (facultatif)<input class="field" id="oEdt" placeholder="Pronote Campus → Emploi du temps → iCal → Copier l'adresse"></label></div>
      <div class="form"><label>Entreprise<input class="field" id="oEnt" value="${esc(E.nom)}"></label><label>Poste<input class="field" id="oPoste" value="${esc(E.poste)}"></label></div>
      <div class="form"><label>Tuteur<input class="field" id="oTut" value="${esc(E.tuteur)}"></label><label>Email du tuteur<input class="field" id="oMail" value="${esc(E.email)}"></label></div>
      <button class="btn" style="margin-top:8px;padding:12px 22px" onclick="onbFinish()">C'est parti →</button>
    </div></div>`;
  }
}
async function onbConnect(){ if (await msConnect()) onboarding(2); }
async function onbDemo(){ S = demoData(); S.onboarded = true; ensureMs(); await refreshAllDocs(); save(); document.getElementById('onb')?.remove(); render(); }
function onbFinish(){
  const v = id => document.getElementById(id)?.value.trim() || '';
  if (!S.profil.prenom){ S.profil.prenom = v('oPre') || 'Moi'; S.profil.nom = v('oNom'); }
  S.profil.promo = v('oPromo');
  S.rythme = {debut:v('oDeb') || S.rythme.debut, ecole:Math.max(1,+v('oEc')||1), entreprise:Math.max(1,+v('oEn')||1)};
  Object.assign(S.entreprise, {nom:v('oEnt'), poste:v('oPoste'), tuteur:v('oTut'), email:v('oMail')});
  S.onboarded = true; save();
  document.getElementById('onb')?.remove(); go('accueil');
  if (v('oEdt')) edtSave(v('oEdt'));
  toast('Ton espace est prêt. Ajoute tes matières dans « Mes cours »');
}
// Sauvegarde sur le disque (fichier donnees.json de l'application), regroupée toutes les 300 ms
let _saveT;
function save(){ clearTimeout(_saveT); _saveT = setTimeout(() => window.efap.data.save(S).catch(e => console.error(e)), 300); }

// Fichiers de cours : de vrais fichiers dans Documents/EFAP Espace Alternant/Cours/<matière>
async function refreshDocs(c){
  try { c.docs = await window.efap.files.list(c.dossier || c.nom); } catch(e){ c.docs = []; }
}
async function refreshAllDocs(){ await Promise.all(S.courses.map(refreshDocs)); }

/* =========================================================
   Utilitaires
   ========================================================= */
const course = id => S.courses.find(c => c.id === id) || {nom:'—', code:'?'};
const fmtDate = (iso, opt={day:'numeric', month:'short'}) => new Date(iso+'T00:00').toLocaleDateString('fr-FR', opt);
const daysLeft = iso => Math.round((new Date(iso+'T00:00') - today) / 86400000);
const fmtSize = b => b > 1e6 ? (b/1e6).toFixed(1)+' Mo' : Math.max(1, Math.round(b/1e3))+' Ko';
function countdown(iso){
  const d = daysLeft(iso);
  if (d < 0) return `<span class="tag">Passé</span>`;
  if (d === 0) return `<span class="tag urgent">Aujourd'hui</span>`;
  if (d <= 3) return `<span class="tag urgent">J-${d}</span>`;
  if (d <= 7) return `<span class="tag soon">J-${d}</span>`;
  return `<span class="tag">J-${d}</span>`;
}
function weekType(date){
  const r = S.rythme, start = new Date(r.debut+'T00:00');
  const w = Math.floor((date - start) / (7*86400000));
  if (w < 0) return 'ent';
  return (w % (r.ecole + r.entreprise)) < r.ecole ? 'ecole' : 'ent';
}
function mondayOf(d){ const m = new Date(d); const k = (m.getDay()+6)%7; m.setDate(m.getDate()-k); m.setHours(0,0,0,0); return m; }
function moyenne(coursId){
  const g = S.grades.filter(x => !coursId || x.coursId === coursId);
  const tc = g.reduce((a,x) => a + x.coef, 0);
  return tc ? g.reduce((a,x) => a + (x.note/x.sur*20)*x.coef, 0) / tc : null;
}
function moyenneGenerale(){
  const m = S.courses.map(c => moyenne(c.id)).filter(v => v !== null);
  return m.length ? m.reduce((a,b) => a+b, 0)/m.length : null;
}
function toast(msg){ const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }

/* =========================================================
   Navigation
   ========================================================= */
const I = {
  home:'<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  task:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  note:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  news:'<path d="M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5M8 17h3"/>',
  link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  spark:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.6 14H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
};
const VIEWS = [
  ['accueil','Accueil','home'], ['planning','Planning','cal'], ['cours','Mes cours','book'],
  ['devoirs','Devoirs & notes','task'], ['mails','Mails','mail'], ['assistant','Assistant IA','spark'], ['notes','Prise de notes','note'],
  ['entreprise','Espace entreprise','work'], ['actu','Actualités','news'], ['liens','Liens rapides','link'],
  ['reglages','Réglages','gear'],
];
let current = 'accueil';
let ctx = {}; // état d'interface (cours ouvert, mail sélectionné, note sélectionnée…)

function renderNav(){
  const unread = S.mails.filter(m => !m.lu).length;
  const due = S.devoirs.filter(d => !d.fait && daysLeft(d.date) >= 0 && daysLeft(d.date) <= 7).length;
  document.getElementById('nav').innerHTML = VIEWS.map(([k, l, i]) => {
    const b = k==='mails' && unread ? `<span class="badge">${unread}</span>` : k==='devoirs' && due ? `<span class="badge">${due}</span>` : '';
    return `<button class="${k===current?'active':''}" onclick="go('${k}')"><svg fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${I[i]}</svg>${l}${b}</button>`;
  }).join('');
  const p = S.profil;
  document.getElementById('uname').textContent = `${p.prenom} ${p.nom}`;
  document.getElementById('av').textContent = (p.prenom[0]||'') + (p.nom[0]||'');
  document.getElementById('upromo').textContent = p.promo ? 'Alternant · ' + p.promo : 'Alternant';
  const wt = weekType(today);
  const pill = document.getElementById('weekPill');
  pill.textContent = wt === 'ecole' ? 'Semaine école' : 'Semaine entreprise';
  pill.className = 'pill' + (wt === 'ecole' ? ' dark' : '');
}
function go(v, extra={}){ current = v; ctx = {...ctx, ...extra}; render(); window.scrollTo(0,0); }
function render(){ renderNav(); document.getElementById('view').innerHTML = updateBanner() + R[current](); after[current]?.(); }

document.getElementById('today').textContent = today.toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long', year:'numeric'});

/* =========================================================
   Vues
   ========================================================= */
const R = {}, after = {};

/* ---------- Accueil ---------- */
R.accueil = () => {
  const jour = (today.getDay()+6)%7;
  const hmT = iso => new Date(iso).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  const edtToday = (S.edt?.events||[]).filter(e => !e.allDay && isoLocal(new Date(e.debut)) === isoLocal(today));
  const cours = edtToday.length
    ? edtToday.map(e => ({debut:hmT(e.debut), fin:hmT(e.fin), titre:e.titre, salle:e.lieu||''}))
    : (jour < 5 && weekType(today)==='ecole' ? S.planning.filter(p => p.jour===jour).sort((a,b)=>a.debut.localeCompare(b.debut)) : []);
  const dev = S.devoirs.filter(d => !d.fait && daysLeft(d.date) >= 0).sort((a,b) => a.date.localeCompare(b.date));
  const unread = S.mails.filter(m => !m.lu);
  const moy = moyenneGenerale();
  const h = new Date().getHours();
  const salut = h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  const nextEnt = (() => { for(let i=0;i<120;i+=7){ const d=new Date(today); d.setDate(d.getDate()+i); if(weekType(d)!==weekType(today)) return mondayOf(d); } })();
  return `
  <h1>${salut}${S.profil.prenom ? ', ' + esc(S.profil.prenom) : ''}.</h1>
  <p class="lead">${weekType(today)==='ecole' ? 'Tu es en semaine école' : 'Tu es en semaine entreprise'}. Prochaine bascule le ${nextEnt ? nextEnt.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}) : '—'}.</p>
  <div class="grid g4">
    <div class="card stat dark"><div class="l">Cours aujourd'hui</div><div class="v">${cours.length}</div></div>
    <div class="card stat"><div class="l">Échéances cette semaine</div><div class="v">${dev.filter(d=>daysLeft(d.date)<=7).length}</div></div>
    <div class="card stat"><div class="l">Mails non lus</div><div class="v">${unread.length}</div></div>
    <div class="card stat"><div class="l">Moyenne générale</div><div class="v">${moy!==null ? moy.toFixed(2).replace('.',',') : '—'}<span style="font-size:16px" class="muted"> /20</span></div></div>
  </div>
  <div class="grid g3" style="margin-top:20px">
    <div class="card">
      <div class="card-h"><h2>Aujourd'hui</h2><button class="link" onclick="go('planning')">Planning</button></div>
      ${cours.length ? cours.map(c => `<div class="row"><div class="time">${c.debut} – ${c.fin}</div><div class="grow"><div class="t">${esc(c.titre || course(c.coursId).nom)}</div><div class="s">${esc(c.salle)}${c.coursId ? ' · ' + esc(course(c.coursId).prof||'') : ''}</div></div></div>`).join('')
        : `<div class="empty">${weekType(today)==='ent' ? 'Semaine entreprise : pas de cours. Bonne journée chez ' + esc(S.entreprise.nom) + ' !' : 'Aucun cours aujourd\u2019hui.'}</div>`}
    </div>
    <div class="card">
      <div class="card-h"><h2>Prochaines échéances</h2><button class="link" onclick="go('devoirs')">Tout voir</button></div>
      ${dev.slice(0,4).map(d => `<div class="row"><div class="grow"><div class="t">${esc(d.titre)}</div><div class="s">${d.type} · ${esc(course(d.coursId).nom)} · ${fmtDate(d.date)}</div></div>${countdown(d.date)}</div>`).join('') || '<div class="empty">Rien à rendre. 🎉</div>'}
    </div>
    <div class="card">
      <div class="card-h"><h2>Mails récents</h2><button class="link" onclick="go('mails')">Boîte de réception</button></div>
      ${S.mails.slice(0,4).map(m => `<div class="row" style="cursor:pointer" onclick="go('mails',{mail:'${m.id}'})"><div class="grow"><div class="t">${m.lu?'':'● '}${esc(m.objet)}</div><div class="s">${esc(m.de)} · ${fmtDate(m.date)}</div></div></div>`).join('') || `<div class="empty">Connecte ton compte EFAP pour voir tes mails ici.<br><button class="btn sm" style="margin-top:10px" onclick="msConnect()">Se connecter</button></div>`}
    </div>
    <div class="card span2">
      <div class="card-h"><h2>Actualités</h2><button class="link" onclick="go('actu')">Plus d'actus</button></div>
      ${S.news.slice(0,3).map(newsRow).join('')}
    </div>
    <div class="card">
      <div class="card-h"><h2>Côté entreprise</h2><button class="link" onclick="go('entreprise')">Ouvrir</button></div>
      ${S.entreprise.nom ? `<div class="t" style="font-weight:600">${esc(S.entreprise.poste)}</div>
      <div class="s muted" style="margin-bottom:14px">${esc(S.entreprise.nom)}${S.entreprise.tuteur ? ' · Tuteur : ' + esc(S.entreprise.tuteur) : ''}</div>` : `<div class="empty">Renseigne ton entreprise dans les <button class="link" onclick="go('reglages')">Réglages</button>.</div>`}
      ${S.missions.filter(m=>m.statut!=='fait').slice(0,3).map(m => `<div class="row"><div class="grow"><div class="t">${esc(m.titre)}</div><div class="s">${m.statut==='en cours'?'En cours':'À faire'}</div></div>${countdown(m.echeance)}</div>`).join('')}
      <div style="margin-top:14px"><div class="s muted" style="font-size:12px;margin-bottom:6px">Mémoire : ${S.entreprise.memoire.progression}%</div><div class="bar"><i style="width:${S.entreprise.memoire.progression}%"></i></div></div>
    </div>
    ${agendaCard()}
  </div>`;
};

/* ---------- Planning ---------- */
R.planning = () => {
  const off = ctx.weekOff || 0;
  const mon = mondayOf(today); mon.setDate(mon.getDate() + off*7);
  const wt = weekType(mon);
  const days = ['Lun','Mar','Mer','Jeu','Ven'];
  const H0 = 8, H1 = 19, PX = 52;
  const hours = Array.from({length:H1-H0}, (_,i) => `<div class="h">${H0+i}h</div>`).join('');
  const toMin = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };
  const hm = d => `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  const olWeek = (S.agenda||[]).filter(a => !a.allDay).map(a => ({...a, d:new Date(a.debut), f:new Date(a.fin)}))
    .filter(a => mondayOf(a.d).getTime() === mon.getTime() && a.d.getDay()>=1 && a.d.getDay()<=5);
  const edtWeek = (S.edt?.events||[]).filter(a => !a.allDay).map(a => ({...a, d:new Date(a.debut), f:new Date(a.fin)}))
    .filter(a => mondayOf(a.d).getTime() === mon.getTime() && a.d.getDay()>=1 && a.d.getDay()<=5);
  const showGrid = wt==='ecole' || olWeek.length || edtWeek.length;
  const clampMin = m => Math.max(0, Math.min((H1-H0)*60, m - H0*60));
  const cols = days.map((d,i) => {
    const evs = wt==='ecole' && !edtWeek.length ? S.planning.filter(p => p.jour===i) : [];
    const ol = olWeek.filter(a => a.d.getDay()-1 === i);
    const ed = edtWeek.filter(a => a.d.getDay()-1 === i);
    return `<div class="col">${hours.replace(/>\d+h</g,'><')}${evs.map((e,k) => {
      const top = (toMin(e.debut) - H0*60)/60*PX, h = (toMin(e.fin)-toMin(e.debut))/60*PX;
      return `<div class="ev ${k%2?'alt':''}" style="top:${top}px;height:${h-4}px" title="Supprimer ?" onclick="delPlan('${e.id}')"><b>${esc(course(e.coursId).nom)}</b>${e.debut}–${e.fin} · ${esc(e.salle)}</div>`;
    }).join('')}${ed.map((a,k) => {
      const t0 = clampMin(a.d.getHours()*60+a.d.getMinutes()), t1 = clampMin(a.f.getHours()*60+a.f.getMinutes());
      return `<div class="ev ${k%2?'alt':''}" style="top:${t0/60*PX}px;height:${Math.max(22,(t1-t0)/60*PX-4)}px;cursor:default" title="${esc(a.titre)}${a.lieu?' · '+esc(a.lieu):''}"><b>${esc(a.titre)}</b>${hm(a.d)}–${hm(a.f)}${a.lieu?' · '+esc(a.lieu):''}</div>`;
    }).join('')}${ol.map(a => {
      const t0 = clampMin(a.d.getHours()*60+a.d.getMinutes()), t1 = clampMin(a.f.getDate()!==a.d.getDate() ? 24*60 : a.f.getHours()*60+a.f.getMinutes());
      return `<div class="ev ol" style="top:${t0/60*PX}px;height:${Math.max(22,(t1-t0)/60*PX-4)}px" title="${esc(a.titre)}"><b>${esc(a.titre)}</b>${hm(a.d)}–${hm(a.f)}${a.lieu?' · '+esc(a.lieu):''}</div>`;
    }).join('')}</div>`;
  }).join('');
  const heads = days.map((d,i) => { const dd = new Date(mon); dd.setDate(dd.getDate()+i); return `<div class="hd ${dd.getTime()===today.getTime()?'today':''}">${d} ${dd.getDate()}</div>`; }).join('');

  // calendrier mensuel d'alternance
  const mOff = ctx.monthOff || 0;
  const first = new Date(today.getFullYear(), today.getMonth()+mOff, 1);
  const start = mondayOf(first);
  let cells = '';
  for (let i=0;i<42;i++){
    const d = new Date(start); d.setDate(d.getDate()+i);
    const we = d.getDay()===0 || d.getDay()===6;
    const cls = we ? 'we' : weekType(d);
    cells += `<div class="d ${cls} ${d.getMonth()!==first.getMonth()?'out':''} ${d.getTime()===today.getTime()?'today':''}">${d.getDate()}</div>`;
  }
  return `
  <h1>Planning</h1>
  <p class="lead">Ton emploi du temps et ton rythme d'alternance école / entreprise.</p>
  <div class="grid" style="grid-template-columns:1fr 340px">
    <div>
      <div class="card-h">
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn ghost sm" onclick="go('planning',{weekOff:${off-1}})">‹</button>
          <button class="btn ghost sm" onclick="go('planning',{weekOff:0})">Cette semaine</button>
          <button class="btn ghost sm" onclick="go('planning',{weekOff:${off+1}})">›</button>
          <span class="muted" style="margin-left:8px">Semaine du ${mon.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}</span>
        </div>
        <span class="pill ${wt==='ecole'?'dark':''}">${wt==='ecole'?'École':'Entreprise'}</span>
      </div>
      ${edtWeek.length || olWeek.length ? `<p class="muted" style="font-size:12px;margin-bottom:8px">${edtWeek.length ? '<span class="ms-dot on"></span>Cours synchronisés depuis ton emploi du temps EFAP. ' : ''}${olWeek.length ? 'Les cases hachurées viennent de ton agenda Outlook.' : ''}</p>` : ''}
      ${showGrid ? `<div class="week"><div class="hd"></div>${heads}<div class="hours">${hours}</div>${cols}</div>`
        : `<div class="card" style="text-align:center;padding:60px 20px"><div style="font-family:var(--serif);font-size:26px">Semaine entreprise</div><p class="muted" style="margin-top:6px">Tu es chez ${esc(S.entreprise.nom)} cette semaine. Retrouve tes missions dans l'Espace entreprise.</p><button class="btn" style="margin-top:18px" onclick="go('entreprise')">Voir mes missions</button></div>`}
      <div class="card" style="margin-top:20px">
        <h2 style="margin-bottom:12px">Ajouter un créneau</h2>
        <div class="form">
          <select class="field" id="pCours">${S.courses.map(c=>`<option value="${c.id}">${esc(c.nom)}</option>`).join('')}</select>
          <select class="field" id="pJour">${days.map((d,i)=>`<option value="${i}">${d}</option>`).join('')}</select>
          <input class="field" type="time" id="pDeb" value="09:00"><input class="field" type="time" id="pFin" value="12:00">
          <input class="field" id="pSalle" placeholder="Salle">
          <button class="btn" onclick="addPlan()">Ajouter</button>
        </div>
        <p class="muted" style="font-size:12px">Astuce : clique sur un cours dans la grille pour le supprimer. Plus tard : import automatique depuis l'emploi du temps de l'école (fichier .ics).</p>
      </div>
    </div>
    <div class="card">
      <div class="card-h">
        <button class="btn ghost sm" onclick="go('planning',{monthOff:${mOff-1}})">‹</button>
        <h2>${first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</h2>
        <button class="btn ghost sm" onclick="go('planning',{monthOff:${mOff+1}})">›</button>
      </div>
      <div class="month">${['L','M','M','J','V','S','D'].map(x=>`<div class="dn">${x}</div>`).join('')}${cells}</div>
      <div class="legend"><span><i style="background:var(--noir)"></i>École</span><span><i></i>Entreprise</span></div>
      <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--ligne)">
        <h2 style="margin-bottom:10px">Rythme</h2>
        <p class="muted" style="font-size:13px">${S.rythme.ecole} sem. école / ${S.rythme.entreprise} sem. entreprise, depuis le ${fmtDate(S.rythme.debut,{day:'numeric',month:'long',year:'numeric'})}.</p>
        <button class="link" style="margin-top:8px" onclick="go('reglages')">Modifier le rythme</button>
      </div>
    </div>
  </div>`;
};
function addPlan(){
  const v = id => document.getElementById(id).value;
  if (v('pDeb') >= v('pFin')) return toast('L\u2019heure de fin doit être après le début');
  S.planning.push({id:uid(), coursId:v('pCours'), jour:+v('pJour'), debut:v('pDeb'), fin:v('pFin'), salle:v('pSalle')||'—'});
  save(); render(); toast('Créneau ajouté');
}
function delPlan(id){ if(confirm('Supprimer ce créneau ?')){ S.planning = S.planning.filter(p=>p.id!==id); save(); render(); } }

/* ---------- Cours ---------- */
R.cours = () => {
  if (ctx.cours){
    const c = course(ctx.cours);
    const notes = S.notes.filter(n => n.coursId === c.id);
    const dev = S.devoirs.filter(d => d.coursId === c.id && !d.fait);
    const m = moyenne(c.id);
    return `
    <button class="link" onclick="go('cours',{cours:null})">‹ Tous les cours</button>
    <h1 style="margin-top:10px">${esc(c.nom)}</h1>
    <p class="lead">${esc(c.prof)} · ${c.docs.length} document(s) · Moyenne : ${m!==null ? m.toFixed(2).replace('.',',')+'/20' : '—'}</p>
    <div class="grid" style="grid-template-columns:2fr 1fr">
      <div class="card">
        <div class="card-h"><h2>Documents de cours</h2><div style="display:flex;gap:8px"><button class="btn ghost sm" onclick="refreshDocs(course(ctx.cours)).then(render)">Actualiser</button><button class="btn ghost sm" onclick="efap.files.openDir(course(ctx.cours).dossier)">Ouvrir le dossier</button></div></div>
        <div class="drop" id="drop">Glisse tes fichiers ici ou <u>clique pour importer</u><br><span style="font-size:12px">PDF, PowerPoint, Word, images… Copiés dans Documents › EFAP Espace Alternant › Cours › ${esc(c.dossier||c.nom)}</span></div>
        <div style="margin-top:14px">
        ${c.docs.map((d,i) => {
          const ext = (d.name.includes('.') ? d.name.split('.').pop() : '').toUpperCase().slice(0,4) || 'FIC';
          return `<div class="row"><div class="file-ic">${esc(ext)}</div><div class="grow"><div class="t">${esc(d.name)}</div><div class="s">${fmtSize(d.size)} · modifié le ${fmtDate(d.date)}</div></div>
            <button class="btn ghost sm" onclick="openDoc(${i})">Ouvrir</button><button class="btn ghost sm" onclick="revealDoc(${i})">Afficher</button><button class="x" title="Mettre à la corbeille" onclick="delDoc(${i})">×</button></div>`;
        }).join('') || '<div class="empty">Aucun document pour l\u2019instant.</div>'}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:20px">
        <div class="card">
          <div class="card-h"><h2>Mes notes</h2><button class="link" onclick="newNote('${c.id}')">+ Nouvelle</button></div>
          ${notes.map(n => `<div class="row" style="cursor:pointer" onclick="go('notes',{note:'${n.id}'})"><div class="grow"><div class="t">${esc(n.titre)}</div><div class="s">Modifiée ${new Date(n.maj).toLocaleDateString('fr-FR')}</div></div></div>`).join('') || '<div class="empty">Pas encore de notes.</div>'}
        </div>
        <div class="card">
          <div class="card-h"><h2>À rendre</h2></div>
          ${dev.map(d => `<div class="row"><div class="grow"><div class="t">${esc(d.titre)}</div><div class="s">${d.type} · ${fmtDate(d.date)}</div></div>${countdown(d.date)}</div>`).join('') || '<div class="empty">Rien à rendre.</div>'}
        </div>
      </div>
    </div>`;
  }
  return `
  <h1>Mes cours</h1>
  <p class="lead">Tous tes supports de cours enregistrés en local, classés par matière.</p>
  <div class="grid g3">
    ${S.courses.map(c => {
      const m = moyenne(c.id);
      return `<div class="card course-card" onclick="go('cours',{cours:'${c.id}'})">
        <div class="ic">${esc(c.code)}</div>
        <div style="font-weight:700;font-size:15px">${esc(c.nom)}</div>
        <div class="muted" style="font-size:12.5px;margin-top:2px">${esc(c.prof)}</div>
        <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
          <span class="tag">${c.docs.length} doc(s)</span>
          <span class="tag">${S.notes.filter(n=>n.coursId===c.id).length} note(s)</span>
          ${m!==null?`<span class="tag ok">${m.toFixed(1).replace('.',',')}/20</span>`:''}
        </div></div>`;
    }).join('')}
    <div class="card" style="display:flex;flex-direction:column;gap:10px;justify-content:center">
      <h2>Ajouter une matière</h2>
      <input class="field" id="cNom" placeholder="Nom de la matière">
      <input class="field" id="cProf" placeholder="Intervenant">
      <button class="btn" onclick="addCourse()">Ajouter</button>
    </div>
  </div>`;
};
after.cours = () => {
  const drop = document.getElementById('drop'); if (!drop) return;
  drop.onclick = async () => { const n = await efap.files.pick(course(ctx.cours).dossier); if (n){ await refreshDocs(course(ctx.cours)); render(); toast(n + ' fichier(s) importé(s)'); } };
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); };
};
async function addFiles(files){
  const c = course(ctx.cours); let n = 0;
  for (const f of files){
    try { await efap.files.save(c.dossier, f.name, new Uint8Array(await f.arrayBuffer())); n++; }
    catch(e){ toast('Impossible d\u2019enregistrer ' + f.name); }
  }
  await refreshDocs(c); render(); toast(n + ' fichier(s) enregistré(s) dans le dossier du cours');
}
const docAt = i => { const c = course(ctx.cours); return [c, c.docs[i]]; };
function openDoc(i){ const [c,d] = docAt(i); efap.files.open(c.dossier, d.name); }
function revealDoc(i){ const [c,d] = docAt(i); efap.files.reveal(c.dossier, d.name); }
async function delDoc(i){
  const [c,d] = docAt(i);
  if (!confirm(`Mettre « ${d.name} » à la corbeille ?`)) return;
  await efap.files.trash(c.dossier, d.name); await refreshDocs(c); render(); toast('Fichier mis à la corbeille');
}
async function addCourse(){
  const nom = document.getElementById('cNom').value.trim(); if (!nom) return toast('Donne un nom à la matière');
  const code = nom.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const c = {id:uid(), nom, dossier:nom, prof:document.getElementById('cProf').value.trim()||'—', code, docs:[]};
  S.courses.push(c); await refreshDocs(c);
  save(); render(); toast('Matière ajoutée (dossier créé)');
}

/* ---------- Devoirs & notes ---------- */
R.devoirs = () => {
  const list = [...S.devoirs].sort((a,b) => a.fait - b.fait || a.date.localeCompare(b.date));
  const opts = S.courses.map(c=>`<option value="${c.id}">${esc(c.nom)}</option>`).join('');
  const moy = moyenneGenerale();
  return `
  <h1>Devoirs & notes</h1>
  <p class="lead">Tes rendus, partiels et oraux, et le suivi de tes moyennes.</p>
  <div class="grid" style="grid-template-columns:3fr 2fr">
    <div class="card">
      <div class="card-h"><h2>Échéances</h2><span class="muted" style="font-size:12px">${S.devoirs.filter(d=>!d.fait).length} en cours</span></div>
      <div class="form">
        <input class="field" id="dTitre" placeholder="Intitulé du devoir" style="flex:2">
        <select class="field" id="dCours">${opts}</select>
        <select class="field" id="dType"><option>Rendu</option><option>Partiel</option><option>Oral</option><option>Lecture</option><option>Projet de groupe</option></select>
        <input class="field" type="date" id="dDate" value="${addDays(7)}">
        <button class="btn" onclick="addDevoir()">Ajouter</button>
      </div>
      ${list.map(d => `<div class="row ${d.fait?'done':''}">
        <button class="check ${d.fait?'on':''}" onclick="toggleDev('${d.id}')">${d.fait?'✓':''}</button>
        <div class="grow"><div class="t">${esc(d.titre)}</div><div class="s">${d.type} · ${esc(course(d.coursId).nom)} · ${fmtDate(d.date,{weekday:'short',day:'numeric',month:'short'})}</div></div>
        ${d.fait ? '<span class="tag ok">Fait</span>' : countdown(d.date)}
        <button class="x" onclick="delDev('${d.id}')">×</button></div>`).join('')}
    </div>
    <div style="display:flex;flex-direction:column;gap:20px">
      <div class="card stat dark"><div class="l">Moyenne générale</div><div class="v">${moy!==null?moy.toFixed(2).replace('.',','):'—'} <span style="font-size:16px;color:var(--gris2)">/20</span></div></div>
      <div class="card">
        <div class="card-h"><h2>Moyennes par matière</h2></div>
        ${S.courses.map(c => { const m = moyenne(c.id); return `<div style="margin:10px 0">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px"><span>${esc(c.nom)}</span><b>${m!==null?m.toFixed(2).replace('.',','):'—'}</b></div>
          <div class="bar"><i style="width:${m!==null?m/20*100:0}%"></i></div></div>`; }).join('')}
      </div>
      <div class="card">
        <div class="card-h"><h2>Mes notes</h2></div>
        <div class="form">
          <select class="field" id="gCours">${opts}</select>
          <input class="field" id="gInt" placeholder="Évaluation">
          <input class="field" id="gNote" type="number" step="0.5" placeholder="Note" style="max-width:80px">
          <input class="field" id="gCoef" type="number" step="0.5" value="1" title="Coefficient" style="max-width:70px">
          <button class="btn" onclick="addGrade()">+</button>
        </div>
        ${S.grades.map(g => `<div class="row"><div class="grow"><div class="t">${esc(g.intitule)}</div><div class="s">${esc(course(g.coursId).nom)} · coef ${g.coef}</div></div><b>${String(g.note).replace('.',',')}/${g.sur}</b><button class="x" onclick="delGrade('${g.id}')">×</button></div>`).join('')}
      </div>
    </div>
  </div>`;
};
function addDevoir(){
  const t = document.getElementById('dTitre').value.trim(); if (!t) return toast('Ajoute un intitulé');
  S.devoirs.push({id:uid(), titre:t, coursId:document.getElementById('dCours').value, type:document.getElementById('dType').value, date:document.getElementById('dDate').value, fait:false});
  save(); render(); toast('Devoir ajouté');
}
function toggleDev(id){ const d = S.devoirs.find(x=>x.id===id); d.fait = !d.fait; save(); render(); }
function delDev(id){ S.devoirs = S.devoirs.filter(x=>x.id!==id); save(); render(); }
function addGrade(){
  const n = parseFloat(document.getElementById('gNote').value);
  if (isNaN(n) || n < 0 || n > 20) return toast('Note entre 0 et 20');
  S.grades.push({id:uid(), coursId:document.getElementById('gCours').value, intitule:document.getElementById('gInt').value.trim()||'Évaluation', note:n, sur:20, coef:parseFloat(document.getElementById('gCoef').value)||1});
  save(); render(); toast('Note ajoutée');
}
function delGrade(id){ S.grades = S.grades.filter(x=>x.id!==id); save(); render(); }

/* ---------- Mails ---------- */
R.mails = () => {
  const filtre = ctx.dossier || 'Tous';
  const dossiers = ['Tous', ...new Set(S.mails.map(m=>m.dossier))];
  const list = S.mails.filter(m => filtre==='Tous' || m.dossier===filtre);
  const sel = S.mails.find(m => m.id === ctx.mail) || list[0];
  if (sel && !sel.lu){ sel.lu = true; save(); setTimeout(renderNav); }
  return `
  <h1>Mails</h1>
  <p class="lead">Ta messagerie école réunie dans le tableau de bord.</p>
  <div class="banner">
    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${I.mail}</svg>
    ${S.ms.connected
      ? `<div><span class="ms-dot on"></span><b>Outlook connecté</b> ${esc(S.ms.compte||'')} · synchronisé ${S.ms.lastSync ? new Date(S.ms.lastSync).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}) : ''}</div>
         <button class="btn sm" onclick="msSync().catch(e=>toast(e.message))">Synchroniser</button>`
      : `<div><b>Mails d'exemple.</b> Connecte ta boîte Outlook EFAP (Microsoft 365) pour afficher tes vrais mails.</div>
         <button class="btn sm" onclick="msConnect()">Se connecter avec Microsoft</button>`}
  </div>
  <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">${dossiers.map(d => `<button class="btn sm ${d===filtre?'':'ghost'}" onclick="go('mails',{dossier:'${esc(d)}',mail:null})">${esc(d)}</button>`).join('')}</div>
  <div class="mail-wrap">
    <div class="mail-list">${list.map(m => `<div class="mail-item ${m.lu?'':'unread'} ${sel&&m.id===sel.id?'sel':''}" onclick="go('mails',{mail:'${m.id}'})">
      <div style="display:flex;justify-content:space-between;gap:8px"><span class="t" style="font-weight:700">${esc(m.de)}</span><span class="s" style="font-size:11.5px">${fmtDate(m.date)}</span></div>
      <div style="margin-top:3px;font-size:13px">${esc(m.objet)}</div>
      <div class="s" style="font-size:12px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.corps.replace(/\n/g,' '))}</div></div>`).join('')}</div>
    <div class="mail-read">${sel ? `
      <span class="tag">${esc(sel.dossier)}</span>
      <h3 style="margin-top:12px">${esc(sel.objet)}</h3>
      <div class="muted">De <b style="color:var(--noir)">${esc(sel.de)}</b> · ${fmtDate(sel.date,{weekday:'long',day:'numeric',month:'long'})}</div>
      <div class="body">${esc(sel.corps)}</div>
      <div style="display:flex;gap:8px;margin-top:30px">
        <button class="btn" onclick="openWeb('${sel.id}')">Répondre dans Outlook</button>
        <button class="btn ghost" onclick="mailToTask('${sel.id}')">Créer un devoir</button>
        <button class="btn ghost" onclick="mailToNote('${sel.id}')">Enregistrer en note</button>
      </div>` : '<div class="empty">Aucun mail.</div>'}</div>
  </div>`;
};
function openWeb(id){ const m = S.mails.find(x=>x.id===id); if (m?.web) window.open(m.web, '_blank'); else toast('Connecte Outlook pour répondre'); }
function mailToTask(id){ const m = S.mails.find(x=>x.id===id); S.devoirs.push({id:uid(), titre:m.objet, coursId:S.courses[0]?.id||'', type:'Rendu', date:addDays(7), fait:false}); save(); renderNav(); toast('Ajouté aux devoirs (à J+7, modifiable)'); }
function mailToNote(id){ const m = S.mails.find(x=>x.id===id); const n = {id:uid(), titre:m.objet, coursId:'', contenu:`De : ${m.de}\n\n${m.corps}`, maj:Date.now()}; S.notes.unshift(n); save(); go('notes',{note:n.id}); toast('Mail enregistré en note'); }

/* ---------- Assistant IA (Work IQ) ---------- */
const SUGGESTIONS = [
  'Qu’est-ce que je dois rendre ou préparer cette semaine ?',
  'Résume mes mails importants des 3 derniers jours',
  'Quelles réunions ai-je demain, et que dois-je préparer ?',
  'Prépare les points à aborder avec mon tuteur cette semaine',
  'Retrouve les derniers documents partagés par mes professeurs',
];
function md(t){
  return esc(t).replace(/\[\^?\d+\^?\]/g,'')
    .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
    .replace(/^#{1,4}\s*(.+)$/gm,'<b>$1</b>')
    .replace(/^\s*[-*]\s+(.+)$/gm,'• $1')
    .replace(/\n/g,'<br>');
}
R.assistant = () => {
  S.assistant = S.assistant || {id:null, messages:[]};
  const A = S.assistant;
  return `
  <h1>Assistant IA</h1>
  <p class="lead">Pose une question sur tes mails, ton agenda, tes fichiers et Teams. Réponses par Microsoft Work IQ.</p>
  ${!S.ms.connected ? `<div class="banner"><div>Connecte d'abord ton compte EFAP (Microsoft) pour utiliser l'assistant.</div><button class="btn sm" onclick="msConnect()">Se connecter</button></div>` : ''}
  <div class="card chat">
    <div class="chat-log" id="chatLog">
      ${A.messages.length ? A.messages.map(m => `<div class="msg ${m.role}">${m.role==='ia' ? md(m.text) : esc(m.text)}
        ${m.sources?.length ? `<div class="srcs">${m.sources.map(x => `<button class="tag" onclick="efap.app.openExternal('${esc(x.url)}')">${esc(x.titre)}</button>`).join('')}</div>` : ''}</div>`).join('')
        : `<div class="chat-empty"><div class="serif" style="font-family:var(--serif);font-size:24px;margin-bottom:12px">Que veux-tu savoir ?</div>
           <div class="sugg">${SUGGESTIONS.map((q,i) => `<button onclick="askIA(SUGGESTIONS[${i}])">${esc(q)}</button>`).join('')}</div></div>`}
      ${ctx.iaLoading ? `<div class="msg ia"><span class="dots"><i></i><i></i><i></i></span></div>` : ''}
    </div>
    <div class="chat-in">
      <textarea id="iaQ" rows="1" placeholder="Écris ta question…" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();askIA(this.value)}"></textarea>
      <button class="btn" onclick="askIA(document.getElementById('iaQ').value)" ${ctx.iaLoading?'disabled':''}>Envoyer</button>
      ${A.messages.length ? `<button class="btn ghost" onclick="S.assistant={id:null,messages:[]};save();render()">Nouvelle conversation</button>` : ''}
    </div>
  </div>
  <p class="muted" style="font-size:12px;margin-top:10px">Les réponses sont générées par l'IA et peuvent contenir des erreurs. L'assistant ne voit que ce à quoi ton compte a déjà accès.</p>`;
};
after.assistant = () => { const l = document.getElementById('chatLog'); if (l) l.scrollTop = l.scrollHeight; document.getElementById('iaQ')?.focus(); };
async function askIA(q){
  q = (q||'').trim(); if (!q || ctx.iaLoading) return;
  if (!S.ms.connected){ if (!(await msConnect())) return; }
  S.assistant = S.assistant || {id:null, messages:[]};
  S.assistant.messages.push({role:'moi', text:q}); ctx.iaLoading = true; render();
  try {
    const r = await efap.workiq.ask(q, S.assistant.id);
    S.assistant.id = r.conversationId;
    S.assistant.messages.push({role:'ia', text:r.reponse, sources:r.sources});
  } catch(e){
    S.assistant.messages.push({role:'ia', text:'⚠️ ' + cleanErr(e)});
  }
  S.assistant.messages = S.assistant.messages.slice(-40);
  ctx.iaLoading = false; save(); if (current === 'assistant') render();
}

/* ---------- Prise de notes ---------- */
R.notes = () => {
  const f = ctx.noteFiltre || '';
  const list = [...S.notes].filter(n => !f || n.coursId===f).sort((a,b) => b.maj - a.maj);
  const sel = S.notes.find(n => n.id === ctx.note) || list[0];
  return `
  <h1>Prise de notes</h1>
  <p class="lead">Tes notes de cours, enregistrées automatiquement sur ton ordinateur.</p>
  <div class="notes-wrap">
    <div class="card" style="padding:14px">
      <button class="btn" style="width:100%;justify-content:center;margin-bottom:12px" onclick="newNote('${f}')">+ Nouvelle note</button>
      <select class="field" style="margin-bottom:10px" onchange="go('notes',{noteFiltre:this.value,note:null})">
        <option value="">Toutes les matières</option>${S.courses.map(c=>`<option value="${c.id}" ${c.id===f?'selected':''}>${esc(c.nom)}</option>`).join('')}
      </select>
      ${list.map(n => `<div class="note-item ${sel&&n.id===sel.id?'sel':''}" onclick="go('notes',{note:'${n.id}'})">
        <div style="font-weight:600">${esc(n.titre||'Sans titre')}</div>
        <div class="muted" style="font-size:12px">${n.coursId?esc(course(n.coursId).nom)+' · ':''}${new Date(n.maj).toLocaleDateString('fr-FR')}</div></div>`).join('') || '<div class="empty">Aucune note.</div>'}
    </div>
    <div class="card editor">${sel ? `
      <div class="toolbar">
        <select class="field" style="width:auto" onchange="updNote('coursId',this.value)"><option value="">Sans matière</option>${S.courses.map(c=>`<option value="${c.id}" ${c.id===sel.coursId?'selected':''}>${esc(c.nom)}</option>`).join('')}</select>
        <button onclick="insert('# ')">Titre</button><button onclick="insert('- ')">Liste</button><button onclick="insert('[ ] ')">Case</button><button onclick="insert('> ')">Citation</button>
        <button onclick="insert('\\n📅 ' + new Date().toLocaleDateString('fr-FR') + '\\n')">Date</button>
        <span class="muted" style="margin-left:auto;font-size:12px" id="saved">Enregistré</span>
        <button onclick="exportNote()">Exporter .md</button>
        <button onclick="delNote('${sel.id}')" style="color:var(--alerte)">Supprimer</button>
      </div>
      <input class="ttl" id="nTitre" value="${esc(sel.titre)}" placeholder="Titre de la note">
      <textarea id="nCorps" placeholder="Commence à écrire…">${esc(sel.contenu)}</textarea>` : '<div class="empty">Crée ta première note.</div>'}
    </div>
  </div>`;
};
after.notes = () => {
  const sel = S.notes.find(n => n.id === ctx.note) || [...S.notes].filter(n=>!ctx.noteFiltre||n.coursId===ctx.noteFiltre).sort((a,b)=>b.maj-a.maj)[0];
  if (!sel) return; ctx.note = sel.id;
  let t;
  const onIn = () => { document.getElementById('saved').textContent = 'Enregistrement…'; clearTimeout(t); t = setTimeout(() => {
    sel.titre = document.getElementById('nTitre').value; sel.contenu = document.getElementById('nCorps').value; sel.maj = Date.now(); save();
    document.getElementById('saved').textContent = 'Enregistré'; }, 400); };
  document.getElementById('nTitre').oninput = onIn;
  document.getElementById('nCorps').oninput = onIn;
};
function newNote(coursId=''){ const n = {id:uid(), titre:'', coursId, contenu:'', maj:Date.now()}; S.notes.unshift(n); save(); go('notes',{note:n.id}); setTimeout(()=>document.getElementById('nTitre')?.focus(), 30); }
function updNote(k, v){ const n = S.notes.find(x=>x.id===ctx.note); n[k] = v; n.maj = Date.now(); save(); }
function delNote(id){ if(!confirm('Supprimer cette note ?')) return; S.notes = S.notes.filter(n=>n.id!==id); ctx.note = null; save(); render(); }
function insert(txt){ const ta = document.getElementById('nCorps'); const p = ta.selectionStart; ta.value = ta.value.slice(0,p) + txt + ta.value.slice(p); ta.focus(); ta.selectionStart = ta.selectionEnd = p + txt.length; ta.dispatchEvent(new Event('input')); }
async function exportNote(){ const n = S.notes.find(x=>x.id===ctx.note); if (await efap.data.exportNote(n.titre||'note', `# ${n.titre}\n\n${n.contenu}`)) toast('Note exportée'); }

/* ---------- Entreprise ---------- */
R.entreprise = () => {
  const E = S.entreprise;
  const col = (k, l) => { const items = S.missions.filter(m => m.statut===k); return `<div class="kcol" data-st="${k}"><h2>${l}<span class="muted">${items.length}</span></h2>
    ${items.map(m => `<div class="kcard" draggable="true" data-id="${m.id}"><div style="display:flex;gap:6px"><div class="grow" style="font-weight:600">${esc(m.titre)}</div><button class="x" onclick="delMission('${m.id}')">×</button></div><div style="margin-top:8px">${k==='fait'?'<span class="tag ok">Terminé</span>':countdown(m.echeance)}</div></div>`).join('')}</div>`; };
  const absences = S.absences || [];
  return `
  <h1>Espace entreprise</h1>
  <p class="lead">${esc(E.poste)} chez ${esc(E.nom)}</p>
  <div class="grid g3">
    <div class="card">
      <h2 style="margin-bottom:14px">Mon contrat</h2>
      <div class="row"><div class="grow"><div class="s">Entreprise</div><div class="t">${esc(E.nom)}</div></div></div>
      <div class="row"><div class="grow"><div class="s">Poste</div><div class="t">${esc(E.poste)}</div></div></div>
      <div class="row"><div class="grow"><div class="s">Tuteur</div><div class="t">${esc(E.tuteur)}</div><div class="s">${esc(E.email)}</div></div><a class="btn ghost sm" href="mailto:${esc(E.email)}">Écrire</a></div>
      <button class="link" style="margin-top:8px" onclick="go('reglages')">Modifier</button>
    </div>
    <div class="card">
      <h2 style="margin-bottom:14px">Mémoire / rapport d'alternance</h2>
      <div style="font-family:var(--serif);font-size:20px;line-height:1.3">${esc(E.memoire.titre)}</div>
      <div style="display:flex;justify-content:space-between;margin:18px 0 6px;font-size:13px"><span class="muted">Avancement</span><b id="mPct">${E.memoire.progression}%</b></div>
      <input type="range" min="0" max="100" step="5" value="${E.memoire.progression}" style="width:100%;accent-color:#000" oninput="document.getElementById('mPct').textContent=this.value+'%'" onchange="S.entreprise.memoire.progression=+this.value;save()">
      <button class="btn ghost sm" style="margin-top:14px" onclick="newNote('');updNoteTitle('Mémoire — ')">Ouvrir une note mémoire</button>
    </div>
    <div class="card">
      <h2 style="margin-bottom:14px">Absences & retards</h2>
      <div class="form"><input class="field" type="date" id="aDate" value="${addDays(0)}"><select class="field" id="aType"><option>Absence</option><option>Retard</option></select></div>
      <div class="form"><input class="field" id="aMotif" placeholder="Motif / justificatif"><button class="btn" onclick="addAbs()">+</button></div>
      ${absences.map(a => `<div class="row"><div class="grow"><div class="t">${a.type} · ${fmtDate(a.date)}</div><div class="s">${esc(a.motif)}</div></div><button class="x" onclick="delAbs('${a.id}')">×</button></div>`).join('') || '<div class="empty">Aucune absence enregistrée.</div>'}
    </div>
  </div>
  <div class="card-h" style="margin-top:30px"><h2>Missions en entreprise</h2>
    <div class="form" style="margin:0"><input class="field" id="mTitre" placeholder="Nouvelle mission"><input class="field" type="date" id="mDate" value="${addDays(7)}" style="max-width:160px"><button class="btn" onclick="addMission()">Ajouter</button></div>
  </div>
  <div class="kanban">${col('a faire','À faire')}${col('en cours','En cours')}${col('fait','Terminé')}</div>
  <p class="muted" style="font-size:12px;margin-top:10px">Glisse les cartes d'une colonne à l'autre.</p>`;
};
after.entreprise = () => {
  document.querySelectorAll('.kcard').forEach(c => c.ondragstart = e => e.dataTransfer.setData('id', c.dataset.id));
  document.querySelectorAll('.kcol').forEach(col => {
    col.ondragover = e => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = () => col.classList.remove('over');
    col.ondrop = e => { e.preventDefault(); const m = S.missions.find(x => x.id === e.dataTransfer.getData('id')); if (m){ m.statut = col.dataset.st; save(); render(); } };
  });
};
function updNoteTitle(t){ updNote('titre', t); setTimeout(() => { const i = document.getElementById('nTitre'); if (i){ i.value = t; i.focus(); } }, 40); }
function addMission(){ const t = document.getElementById('mTitre').value.trim(); if (!t) return; S.missions.push({id:uid(), titre:t, statut:'a faire', echeance:document.getElementById('mDate').value}); save(); render(); }
function delMission(id){ S.missions = S.missions.filter(m=>m.id!==id); save(); render(); }
function addAbs(){ S.absences = S.absences || []; S.absences.unshift({id:uid(), date:document.getElementById('aDate').value, type:document.getElementById('aType').value, motif:document.getElementById('aMotif').value||'—'}); save(); render(); }
function delAbs(id){ S.absences = S.absences.filter(a=>a.id!==id); save(); render(); }

/* ---------- Actualités ---------- */
function newsRow(n){ return `<div class="news"><div class="thumb ${n.src==='EFAP'?'':'l'}">${n.src==='EFAP'?'E':'¶'}</div><div class="grow"><span class="tag">${esc(n.cat)}</span><div style="font-weight:600;margin-top:6px;font-size:14.5px">${esc(n.titre)}</div><div class="muted" style="font-size:12px;margin-top:3px">${n.src==='EFAP'?'Actualité école':'Veille secteur'} · ${fmtDate(n.date)}</div></div></div>`; }
R.actu = () => {
  const f = ctx.newsF || 'Tout';
  const list = S.news.filter(n => f==='Tout' || (f==='École' ? n.src==='EFAP' : n.src!=='EFAP'));
  return `
  <h1>Actualités</h1>
  <p class="lead">Les nouvelles de l'école et la veille du secteur de la communication.</p>
  <div style="display:flex;gap:8px;margin-bottom:16px">${['Tout','École','Veille secteur'].map(x=>`<button class="btn sm ${x===f?'':'ghost'}" onclick="go('actu',{newsF:'${x}'})">${x}</button>`).join('')}</div>
  <div class="grid" style="grid-template-columns:2fr 1fr">
    <div class="card">${list.map(newsRow).join('')}</div>
    <div class="card">
      <h2 style="margin-bottom:10px">Sources (version complète)</h2>
      <p class="muted" style="font-size:13px">Les actualités pourront être récupérées automatiquement via des flux RSS : site de l'école, médias spécialisés en communication, marketing et RP.</p>
      <div class="row" style="margin-top:10px"><div class="grow"><div class="t">Site EFAP</div><div class="s">Actualités de l'école</div></div><span class="tag ok">Prévu</span></div>
      <div class="row"><div class="grow"><div class="t">Médias communication & marketing</div><div class="s">Flux RSS au choix</div></div><span class="tag ok">Prévu</span></div>
      <div class="row"><div class="grow"><div class="t">LinkedIn EFAP</div><div class="s">Publications de l'école</div></div><span class="tag">À étudier</span></div>
    </div>
  </div>`;
};

/* ---------- Liens ---------- */
R.liens = () => `
  <h1>Liens rapides</h1>
  <p class="lead">Tous tes outils en un clic.</p>
  <div class="grid g4">
    ${S.liens.map(l => `<a class="tile" href="${esc(l.url)}" target="_blank" rel="noopener"><button class="x" onclick="event.preventDefault();event.stopPropagation();delLien('${l.id}')">×</button><div class="ic">${esc(l.nom[0])}</div><div><div style="font-weight:700">${esc(l.nom)}</div><div style="font-size:11.5px;opacity:.6">${esc(l.url.replace(/^https?:\/\//,''))}</div></div></a>`).join('')}
    <div class="tile" style="gap:8px"><input class="field" id="lNom" placeholder="Nom"><input class="field" id="lUrl" placeholder="https://…"><button class="btn sm" onclick="addLien()">Ajouter</button></div>
  </div>`;
function addLien(){ const n = document.getElementById('lNom').value.trim(); let u = document.getElementById('lUrl').value.trim(); if (!n||!u) return toast('Nom et adresse requis'); if (!/^https?:\/\//.test(u)) u = 'https://' + u; S.liens.push({id:uid(), nom:n, url:u}); save(); render(); }
function delLien(id){ S.liens = S.liens.filter(l=>l.id!==id); save(); render(); }

/* ---------- Réglages ---------- */
R.reglages = () => {
  const p = S.profil, r = S.rythme, E = S.entreprise;
  return `
  <h1>Réglages</h1>
  <p class="lead">Ton profil, ton rythme d'alternance, l'application et la connexion Microsoft 365.</p>
  <div class="grid g2">
    <div class="card">
      <h2 style="margin-bottom:14px">Profil</h2>
      <div class="form"><input class="field" id="sPre" value="${esc(p.prenom)}" placeholder="Prénom"><input class="field" id="sNom" value="${esc(p.nom)}" placeholder="Nom"></div>
      <div class="form"><input class="field" id="sPromo" value="${esc(p.promo||'')}" placeholder="Promotion (ex. Bachelor 3)"></div>
      <h2 style="margin:20px 0 14px">Rythme d'alternance</h2>
      <div class="form">
        <label>Début<input class="field" type="date" id="sDeb" value="${r.debut}"></label>
        <label>Sem. école<input class="field" type="number" min="1" id="sEc" value="${r.ecole}"></label>
        <label>Sem. entreprise<input class="field" type="number" min="1" id="sEn" value="${r.entreprise}"></label>
      </div>
      <h2 style="margin:20px 0 14px">Entreprise</h2>
      <div class="form"><input class="field" id="sEnt" value="${esc(E.nom)}" placeholder="Entreprise"><input class="field" id="sPoste" value="${esc(E.poste)}" placeholder="Poste"></div>
      <div class="form"><input class="field" id="sTut" value="${esc(E.tuteur)}" placeholder="Tuteur"><input class="field" id="sMail" value="${esc(E.email)}" placeholder="Email tuteur"></div>
      <div class="form"><input class="field" id="sMem" value="${esc(E.memoire.titre)}" placeholder="Sujet du mémoire"></div>
      <button class="btn" onclick="saveSettings()">Enregistrer</button>
    </div>
    <div class="card">
      <h2 style="margin-bottom:14px">Application</h2>
      <div class="row"><div class="grow"><div class="t">Dossier de l'Espace Alternant</div><div class="s" style="word-break:break-all">${esc(APP.dossier||'')}</div></div>
        <button class="btn ghost sm" onclick="efap.files.openDir()">Ouvrir</button><button class="btn ghost sm" onclick="chooseFolder()">Changer</button></div>
      <div class="row"><div class="grow"><div class="t">Lancer au démarrage de l'ordinateur</div><div class="s">S'ouvre discrètement dans la barre des tâches</div></div>
        <button class="check ${APP.demarrage?'on':''}" onclick="toggleApp('demarrage')">${APP.demarrage?'✓':''}</button></div>
      <div class="row"><div class="grow"><div class="t">Garder dans la barre des tâches à la fermeture</div><div class="s">Pour continuer à recevoir les rappels</div></div>
        <button class="check ${APP.fermerDansBarre?'on':''}" onclick="toggleApp('fermerDansBarre')">${APP.fermerDansBarre?'✓':''}</button></div>
      <div class="row"><div class="grow"><div class="t">Rappels d'échéances</div><div class="s">Notification à J-3 et J-1 pour chaque devoir</div></div>
        <button class="check ${S.rappels!==false?'on':''}" onclick="S.rappels = S.rappels===false; save(); render()">${S.rappels!==false?'✓':''}</button></div>
      <div class="row"><div class="grow"><button class="link" onclick="efap.app.notify('EFAP · Espace Alternant','Les notifications fonctionnent ✓')">Tester une notification</button></div></div>
      <h2 style="margin:24px 0 12px">Sauvegarde</h2>
      <p class="muted" style="font-size:13px;margin-bottom:12px">Tes données restent sur cet ordinateur. Exporte une sauvegarde de temps en temps (sur OneDrive par exemple). Tes fichiers de cours sont déjà de vrais fichiers dans ton dossier.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn" onclick="exportAll()">Exporter (.json)</button>
        <button class="btn ghost" onclick="importAll()">Importer</button>
        <button class="btn ghost" style="border-color:var(--alerte);color:var(--alerte)" onclick="resetAll()">Données d'exemple</button>
      </div>
    </div>
    <div class="card span2">
      <div class="card-h"><h2><span class="ms-dot ${S.edt?.url?'on':''}"></span>Emploi du temps EFAP · Pronote Campus</h2>
        ${S.edt?.url ? `<span class="muted" style="font-size:12px">${(S.edt.events||[]).length} cours · mis à jour ${S.edt.lastSync ? new Date(S.edt.lastSync).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}) : '—'}</span>` : ''}</div>
      <div class="grid g2">
        <div>
          <div class="form" style="flex-direction:column"><label>Lien iCal de ton emploi du temps<input class="field" id="edtUrl" value="${esc(S.edt?.url||'')}" placeholder="https://… ou webcal://…"></label></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn" onclick="edtSave(document.getElementById('edtUrl').value)">Synchroniser</button>
            ${S.edt?.url ? `<button class="btn ghost" onclick="edtRemove()">Retirer</button>` : ''}
          </div>
        </div>
        <div style="font-size:13px;line-height:1.6">${EDT_AIDE}</div>
      </div>
    </div>
    <div class="card span2">
      <div class="card-h"><h2><span class="ms-dot ${S.ms.connected?'on':''}"></span>Compte Microsoft · Outlook & agenda</h2></div>
      ${S.ms.connected
        ? `<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div class="grow">Connecté en tant que <b>${esc(S.ms.compte||'')}</b><div class="muted" style="font-size:12px">Dernière mise à jour : ${S.ms.lastSync ? new Date(S.ms.lastSync).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}) : '—'} · synchronisation automatique toutes les 15 min</div></div>
           <button class="btn" onclick="msSync(true).catch(e=>toast('Synchronisation impossible'))">Synchroniser</button><button class="btn ghost" onclick="msLogout()">Se déconnecter</button></div>`
        : `<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div class="grow muted">Connecte ton compte EFAP pour afficher tes mails, ton agenda et tes cours Outlook. Accès en lecture seule.</div>
           <button class="btn" onclick="msConnect()">Se connecter avec Microsoft</button></div>`}
    </div>
  </div>`;
};
function saveSettings(){
  const v = id => document.getElementById(id).value.trim();
  S.profil.prenom = v('sPre')||'Moi'; S.profil.nom = v('sNom'); S.profil.promo = v('sPromo');
  S.rythme = {debut:v('sDeb'), ecole:Math.max(1,+v('sEc')||1), entreprise:Math.max(1,+v('sEn')||1)};
  Object.assign(S.entreprise, {nom:v('sEnt'), poste:v('sPoste'), tuteur:v('sTut'), email:v('sMail')});
  S.entreprise.memoire.titre = v('sMem');
  save(); render(); toast('Réglages enregistrés');
}
async function toggleApp(k){
  APP[k] = !APP[k];
  if (k === 'demarrage') await efap.app.setStartup(APP[k]); else await efap.app.setTray(APP[k]);
  render();
}
async function chooseFolder(){ const d = await efap.app.chooseFolder(); if (d){ APP.dossier = d; await refreshAllDocs(); render(); toast('Dossier changé'); } }
async function exportAll(){ if (await efap.data.exporter(S)) toast('Sauvegarde exportée'); }
async function importAll(){
  try { const d = await efap.data.importer(); if (!d) return; if (!d.courses || !d.profil) throw 0;
    S = d; ensureMs(); await refreshAllDocs(); save(); render(); toast('Sauvegarde importée'); }
  catch(e){ toast('Fichier de sauvegarde invalide'); }
}
async function resetAll(){ if (confirm('Remplacer toutes tes données par les données d’exemple ?')){ S = demoData(); S.onboarded = true; ensureMs(); await refreshAllDocs(); save(); ctx = {}; render(); } }

/* =========================================================
   Connexion Microsoft 365 (Outlook, agenda) — via le processus principal
   ========================================================= */
let APP = {};
const ensureMs = () => { S.ms = S.ms || {connected:false}; S.agenda = S.agenda || []; };
async function msConnect(){
  if (!APP.msPret){ toast('La connexion Microsoft n\u2019est pas encore activée dans cette version'); return false; }
  try { toast('Connexion dans ton navigateur…'); await msSync(true); return true; }
  catch(e){ console.error(e); toast('Connexion impossible : ' + cleanErr(e)); return false; }
}
const cleanErr = e => (e.message||String(e)).replace(/^Error invoking remote method '[^']+': (Error: )?/,'').slice(0,160);
async function msSync(interactive=false){
  const r = await efap.ms.sync(interactive);
  if (r.profil.prenom){ S.profil.prenom = r.profil.prenom; S.profil.nom = r.profil.nom; }
  S.mails = r.mails; S.agenda = r.agenda;
  S.ms = {connected:true, lastSync:Date.now(), compte:r.profil.compte};
  save(); render(); if (interactive) toast('Outlook synchronisé ✓');
}
async function msLogout(){ await efap.ms.logout(); S.ms = {connected:false}; S.agenda = []; save(); render(); toast('Déconnecté de Microsoft 365'); }
function agendaCard(){
  if (!S.ms.connected) return `<div class="card span3" style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
    <div class="grow"><h2>Agenda & mails Outlook</h2><p class="muted" style="margin-top:6px">Connecte ton compte Microsoft EFAP pour voir tes vrais mails et ton agenda ici.</p></div>
    <button class="btn" onclick="msConnect()">Se connecter avec Microsoft</button></div>`;
  const ev = S.agenda.filter(a => new Date(a.fin) >= new Date()).slice(0,6);
  return `<div class="card span3"><div class="card-h"><h2><span class="ms-dot on"></span>Agenda Outlook · 14 prochains jours</h2><button class="link" onclick="msSync(true).catch(e=>toast('Synchronisation impossible'))">Synchroniser</button></div>
    ${ev.map(a => { const d = new Date(a.debut); return `<div class="row"><div class="time" style="width:150px">${d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})} · ${a.allDay?'Journée':d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</div><div class="grow"><div class="t">${esc(a.titre)}</div><div class="s">${esc(a.lieu)}</div></div></div>`; }).join('') || '<div class="empty">Rien dans ton agenda pour les 14 prochains jours.</div>'}</div>`;
}

/* ---------- Emploi du temps EFAP (lien iCal Pronote Campus) ---------- */
const EDT_AIDE = `<b>Où trouver ton lien ?</b>
  <ol style="padding-left:18px;margin-top:6px" class="muted">
    <li>Connecte-toi à <b>Pronote Campus</b> (espace web de l'EFAP).</li>
    <li>Va dans <b>Emploi du temps</b>, puis clique sur l'icône <b>iCal</b> en haut à droite.</li>
    <li>Choisis <b>Copier l'adresse</b> (synchronisation), puis colle-la ici.</li>
  </ol>
  <p class="muted" style="font-size:12px">Ton planning se met ensuite à jour tout seul toutes les 30 minutes (cours ajoutés, déplacés, annulés).</p>`;
async function edtSync(silent=false){
  if (!S.edt?.url) return;
  try {
    const ev = await efap.edt.sync(S.edt.url);
    S.edt.events = ev; S.edt.lastSync = Date.now(); S.edt.erreur = null; save(); render();
    if (!silent) toast(`Emploi du temps synchronisé ✓ (${ev.length} cours)`);
  } catch(e){ S.edt.erreur = cleanErr(e); save(); if (!silent) toast('Synchronisation impossible : ' + cleanErr(e)); }
}
async function edtSave(url){
  url = (url||'').trim(); if (!url) return toast('Colle d\u2019abord ton lien iCal');
  S.edt = {url, events:[], lastSync:null}; save(); toast('Synchronisation de ton emploi du temps…');
  await edtSync(false);
}
function edtRemove(){ S.edt = {url:'', events:[]}; save(); render(); toast('Emploi du temps retiré'); }

/* ---------- Mises à jour de l'application ---------- */
let UPD = null;
efap.app.onUpdate(info => { UPD = info; render(); });
function updateBanner(){
  if (!UPD) return '';
  if (UPD.etat === 'telechargement') return `<div class="banner"><div>⬇️ Téléchargement de la version ${esc(UPD.version)} en arrière-plan…</div></div>`;
  if (UPD.etat === 'pret') return `<div class="banner"><div>✨ <b>Version ${esc(UPD.version)} prête.</b> Elle s'installera au prochain lancement, ou maintenant :</div><button class="btn sm" onclick="efap.app.installUpdate()">Redémarrer et mettre à jour</button></div>`;
  if (UPD.etat === 'manuel') return `<div class="banner"><div>✨ <b>Nouvelle version ${esc(UPD.version)} disponible.</b></div><button class="btn sm" onclick="efap.app.openExternal('${esc(UPD.url)}')">Télécharger</button></div>`;
  return '';
}

/* ---------- Rappels d'échéances (notifications système) ---------- */
function checkReminders(){
  if (S.rappels === false) return;
  S.notifies = S.notifies || {};
  const key = addDays(0);
  S.devoirs.filter(d => !d.fait).forEach(d => {
    const j = daysLeft(d.date);
    if ((j === 3 || j === 1 || j === 0) && S.notifies[d.id] !== key + j){
      S.notifies[d.id] = key + j;
      efap.app.notify(j === 0 ? 'À rendre aujourd’hui' : `À rendre dans ${j} jour${j>1?'s':''}`, `${d.titre} · ${course(d.coursId).nom}`);
    }
  });
  save();
}

/* =========================================================
   Recherche globale (Ctrl/Cmd + K)
   ========================================================= */
const ov = document.getElementById('overlay'), si = document.getElementById('sinput'), sr = document.getElementById('sres');
let sIdx = 0, sItems = [];
function openSearch(){ ov.classList.add('on'); si.value = ''; runSearch(); setTimeout(()=>si.focus(), 10); }
function closeSearch(){ ov.classList.remove('on'); }
function runSearch(){
  const q = si.value.toLowerCase().trim();
  const m = s => (s||'').toLowerCase().includes(q);
  sItems = [];
  S.courses.forEach(c => { if (!q || m(c.nom) || m(c.prof)) sItems.push({k:'Cours', t:c.nom, s:c.prof, go:()=>go('cours',{cours:c.id})});
    c.docs.forEach(d => { if (q && m(d.name)) sItems.push({k:'Fichier', t:d.name, s:c.nom, go:()=>go('cours',{cours:c.id})}); }); });
  S.notes.forEach(n => { if (q && (m(n.titre) || m(n.contenu))) sItems.push({k:'Note', t:n.titre||'Sans titre', s:course(n.coursId).nom, go:()=>go('notes',{note:n.id, noteFiltre:''})}); });
  S.devoirs.forEach(d => { if (q && m(d.titre)) sItems.push({k:'Devoir', t:d.titre, s:fmtDate(d.date), go:()=>go('devoirs')}); });
  S.mails.forEach(x => { if (q && (m(x.objet) || m(x.de) || m(x.corps))) sItems.push({k:'Mail', t:x.objet, s:x.de, go:()=>go('mails',{mail:x.id, dossier:'Tous'})}); });
  S.missions.forEach(x => { if (q && m(x.titre)) sItems.push({k:'Mission', t:x.titre, s:'Entreprise', go:()=>go('entreprise')}); });
  sItems = sItems.slice(0, 30); sIdx = 0; drawSearch();
}
function drawSearch(){
  sr.innerHTML = sItems.map((it,i) => `<div class="it ${i===sIdx?'sel':''}" data-i="${i}"><span class="k">${it.k}</span><div class="grow"><div style="font-weight:600">${esc(it.t)}</div><div style="font-size:12px;opacity:.6">${esc(it.s||'')}</div></div></div>`).join('') || '<div class="empty" style="padding:16px">Aucun résultat</div>';
  sr.querySelectorAll('.it').forEach(el => el.onclick = () => { closeSearch(); sItems[+el.dataset.i].go(); });
}
document.getElementById('openSearch').onclick = openSearch;
ov.onclick = e => { if (e.target === ov) closeSearch(); };
si.oninput = runSearch;
si.onkeydown = e => {
  if (e.key === 'ArrowDown'){ sIdx = Math.min(sIdx+1, sItems.length-1); drawSearch(); e.preventDefault(); }
  if (e.key === 'ArrowUp'){ sIdx = Math.max(sIdx-1, 0); drawSearch(); e.preventDefault(); }
  if (e.key === 'Enter' && sItems[sIdx]){ closeSearch(); sItems[sIdx].go(); }
};
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') closeSearch();
});

/* =========================================================
   Démarrage
   ========================================================= */
(async function init(){
  try { S = await efap.data.load(); } catch(e){ S = null; }
  if (!S || !S.courses) S = freshData();
  S.courses.forEach(c => { c.dossier = c.dossier || c.nom; c.docs = c.docs || []; });
  ensureMs(); S.edt = S.edt || {url:'', events:[]};
  APP = await efap.app.info();
  await refreshAllDocs();
  render(); save();
  if (S.onboarded === false) onboarding(1);
  checkReminders(); setInterval(checkReminders, 60*60*1000);
  // Synchronisation silencieuse d'Outlook au démarrage puis toutes les 15 minutes
  const silent = () => { if (S.ms.connected) msSync(false).catch(e => console.warn('Sync Outlook :', e.message)); };
  silent(); setInterval(silent, 15*60*1000);
  edtSync(true); setInterval(() => edtSync(true), 30*60*1000);
  // Revenir sur l'appli → rafraîchir les fichiers (ajoutés depuis l'explorateur)
  window.addEventListener('focus', async () => { if (current === 'cours'){ await refreshAllDocs(); render(); } });
})();
