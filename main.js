// EFAP · Espace Alternant — processus principal Electron
const { app, BrowserWindow, ipcMain, shell, dialog, Tray, Menu, nativeImage, safeStorage, Notification } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const { PublicClientApplication } = require('@azure/msal-node');
const { autoUpdater } = require('electron-updater');

/* ============================================================
   À FAIRE UNE SEULE FOIS PAR TOI (le développeur) :
   colle ici l'« ID d'application (client) » de ton inscription
   Microsoft Entra (voir GUIDE-DEVELOPPEUR.md, étape 1).
   Les étudiants n'ont rien à configurer.
   ============================================================ */
const CLIENT_ID = process.env.EFAP_CLIENT_ID || 'COLLE-ICI-TON-ID-APPLICATION';
// 'organizations' = tous les comptes pro/école Microsoft. Tu peux mettre l'ID du tenant EFAP pour limiter aux comptes EFAP.
const TENANT = process.env.EFAP_TENANT || 'organizations';
const MS_READY = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(CLIENT_ID);

const APP_NAME = 'EFAP Espace Alternant';
app.setName(APP_NAME);
if (process.platform === 'win32') app.setAppUserModelId('fr.efap.espace-alternant');

// Une seule instance de l'application
if (!app.requestSingleInstanceLock()) { app.quit(); process.exit(0); }

const USER = app.getPath('userData');
const DATA_FILE = path.join(USER, 'donnees.json');
const CONFIG_FILE = path.join(USER, 'config.json');
const TOKEN_FILE = path.join(USER, 'msal-cache.bin');
const DEFAULT_ROOT = path.join(app.getPath('documents'), APP_NAME);

let win = null, tray = null, quitting = false;

/* ---------------- Configuration ---------------- */
function readJSON(file, fallback) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
function writeJSONAtomic(file, obj) {
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, file);
}
let config = readJSON(CONFIG_FILE, {});
config = { dossier: DEFAULT_ROOT, fermerDansBarre: true, ...config };
const saveConfig = () => writeJSONAtomic(CONFIG_FILE, config);

const coursRoot = () => path.join(config.dossier, 'Cours');
const safeName = (s) => String(s || 'Sans nom').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').replace(/\.+$/, '').trim().slice(0, 80) || 'Sans nom';
function courseDir(dossier) {
  const dir = path.join(coursRoot(), safeName(dossier));
  if (!path.resolve(dir).startsWith(path.resolve(coursRoot()))) throw new Error('Chemin invalide');
  return dir;
}

/* ---------------- Fenêtre ---------------- */
function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 1024, minHeight: 680,
    backgroundColor: '#f6f5f3',
    title: 'EFAP · Espace Alternant',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: true,
    },
  });
  win.removeMenu();
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.once('ready-to-show', () => { if (!process.argv.includes('--hidden')) win.show(); });

  // Les liens externes s'ouvrent dans le navigateur par défaut
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); if (/^(https?|mailto):/.test(url)) shell.openExternal(url); }
  });

  // Fermer = réduire dans la barre des tâches
  win.on('close', (e) => {
    if (!quitting && config.fermerDansBarre) { e.preventDefault(); win.hide(); }
  });
}

function showWindow() { if (!win) createWindow(); win.show(); win.focus(); }

function createTray() {
  const img = nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png')).resize({ width: 18, height: 18 });
  tray = new Tray(img);
  tray.setToolTip('EFAP · Espace Alternant');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Ouvrir le tableau de bord', click: showWindow },
    { label: 'Ouvrir le dossier des cours', click: async () => { await fsp.mkdir(coursRoot(), { recursive: true }); shell.openPath(coursRoot()); } },
    { type: 'separator' },
    { label: 'Quitter', click: () => { quitting = true; app.quit(); } },
  ]));
  tray.on('click', showWindow);
}

app.on('second-instance', showWindow);
app.on('before-quit', () => { quitting = true; });
app.on('activate', showWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin' && !config.fermerDansBarre) app.quit(); });

app.whenReady().then(async () => {
  await fsp.mkdir(coursRoot(), { recursive: true });
  createWindow();
  createTray();
  setupUpdates();
});

/* ---------------- Mises à jour ----------------
   Windows : téléchargement automatique en arrière-plan, installée au prochain redémarrage de l'app.
   Mac : Apple exige une app signée pour la mise à jour automatique ; en attendant, l'app affiche
   un bandeau « Nouvelle version disponible » avec un bouton de téléchargement. */
const REPO = 'maximelecrubier-svg/efap-espace-alternant';
const DOWNLOAD_PAGE = 'https://maximelecrubier-svg.github.io/efap-espace-alternant/';
const sendUpdate = (info) => { if (win && !win.isDestroyed()) win.webContents.send('update', info); };
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i]||0) !== (y[i]||0)) return (x[i]||0) > (y[i]||0); } return false; };
async function checkLatestManually() {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { 'User-Agent': 'efap-espace-alternant' } });
    if (!r.ok) return;
    const v = (await r.json()).tag_name.replace(/^v/, '');
    if (newer(v, app.getVersion())) sendUpdate({ etat: 'manuel', version: v, url: DOWNLOAD_PAGE });
  } catch { /* hors ligne */ }
}
function setupUpdates() {
  if (!app.isPackaged) return;
  if (process.platform === 'darwin') {
    checkLatestManually();
    setInterval(checkLatestManually, 3 * 60 * 60 * 1000);
    return;
  }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', (i) => sendUpdate({ etat: 'telechargement', version: i.version }));
  autoUpdater.on('update-downloaded', (i) => {
    sendUpdate({ etat: 'pret', version: i.version });
    new Notification({ title: 'EFAP Espace Alternant', body: `La version ${i.version} est prête. Elle s'installera au prochain lancement.`, icon: path.join(__dirname, 'build', 'icon.png') }).show();
  });
  autoUpdater.on('error', () => checkLatestManually());
  const check = () => autoUpdater.checkForUpdates().catch(() => checkLatestManually());
  check();
  setInterval(check, 3 * 60 * 60 * 1000);
}
ipcMain.handle('app:installUpdate', () => { quitting = true; autoUpdater.quitAndInstall(false, true); });

/* ---------------- Données ---------------- */
ipcMain.handle('data:load', () => readJSON(DATA_FILE, null));
ipcMain.handle('data:save', (_e, data) => {
  writeJSONAtomic(DATA_FILE, data);
  return true;
});

ipcMain.handle('data:export', async (_e, data) => {
  const { filePath, canceled } = await dialog.showSaveDialog(win, {
    title: 'Exporter une sauvegarde',
    defaultPath: path.join(app.getPath('documents'), `efap-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`),
    filters: [{ name: 'Sauvegarde', extensions: ['json'] }],
  });
  if (canceled || !filePath) return false;
  await fsp.writeFile(filePath, JSON.stringify(data, null, 2));
  return true;
});

ipcMain.handle('data:import', async () => {
  const { filePaths, canceled } = await dialog.showOpenDialog(win, {
    title: 'Importer une sauvegarde', properties: ['openFile'], filters: [{ name: 'Sauvegarde', extensions: ['json'] }],
  });
  if (canceled || !filePaths[0]) return null;
  return JSON.parse(await fsp.readFile(filePaths[0], 'utf8'));
});

ipcMain.handle('note:export', async (_e, { nom, contenu }) => {
  const { filePath, canceled } = await dialog.showSaveDialog(win, {
    defaultPath: path.join(config.dossier, safeName(nom) + '.md'), filters: [{ name: 'Markdown', extensions: ['md'] }],
  });
  if (canceled || !filePath) return false;
  await fsp.writeFile(filePath, contenu);
  return true;
});

/* ---------------- Fichiers de cours (vrais fichiers sur le disque) ---------------- */
ipcMain.handle('files:list', async (_e, dossier) => {
  const dir = courseDir(dossier);
  await fsp.mkdir(dir, { recursive: true });
  const names = await fsp.readdir(dir);
  const out = [];
  for (const name of names) {
    if (name.startsWith('.') || name === 'desktop.ini' || name === 'Thumbs.db') continue;
    const st = await fsp.stat(path.join(dir, name));
    if (st.isFile()) out.push({ id: name, name, size: st.size, date: st.mtime.toISOString().slice(0, 10), local: true });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
});

async function uniquePath(dir, name) {
  const ext = path.extname(name), base = path.basename(name, ext);
  let p = path.join(dir, name), i = 2;
  while (fs.existsSync(p)) p = path.join(dir, `${base} (${i++})${ext}`);
  return p;
}

// Fichiers glissés dans la fenêtre (contenu envoyé par la page)
ipcMain.handle('files:save', async (_e, { dossier, name, bytes }) => {
  const dir = courseDir(dossier);
  await fsp.mkdir(dir, { recursive: true });
  const p = await uniquePath(dir, safeName(path.basename(name)));
  await fsp.writeFile(p, Buffer.from(bytes));
  return path.basename(p);
});

// Bouton « Importer » : boîte de dialogue système, copie des fichiers
ipcMain.handle('files:pick', async (_e, dossier) => {
  const { filePaths, canceled } = await dialog.showOpenDialog(win, { title: 'Importer des documents de cours', properties: ['openFile', 'multiSelections'] });
  if (canceled) return 0;
  const dir = courseDir(dossier);
  await fsp.mkdir(dir, { recursive: true });
  for (const f of filePaths) await fsp.copyFile(f, await uniquePath(dir, path.basename(f)));
  return filePaths.length;
});

ipcMain.handle('files:open', (_e, { dossier, name }) => shell.openPath(path.join(courseDir(dossier), path.basename(name))));
ipcMain.handle('files:reveal', (_e, { dossier, name }) => shell.showItemInFolder(path.join(courseDir(dossier), path.basename(name))));
ipcMain.handle('files:trash', (_e, { dossier, name }) => shell.trashItem(path.join(courseDir(dossier), path.basename(name))));
ipcMain.handle('files:openDir', async (_e, dossier) => {
  const dir = dossier ? courseDir(dossier) : coursRoot();
  await fsp.mkdir(dir, { recursive: true });
  return shell.openPath(dir);
});

/* ---------------- Réglages de l'application ---------------- */
ipcMain.handle('app:info', () => ({
  version: app.getVersion(),
  dossier: config.dossier,
  demarrage: app.getLoginItemSettings().openAtLogin,
  fermerDansBarre: config.fermerDansBarre,
  msPret: MS_READY,
}));
ipcMain.handle('app:setStartup', (_e, on) => { app.setLoginItemSettings({ openAtLogin: !!on, args: ['--hidden'] }); return true; });
ipcMain.handle('app:setTray', (_e, on) => { config.fermerDansBarre = !!on; saveConfig(); return true; });
ipcMain.handle('app:chooseFolder', async () => {
  const { filePaths, canceled } = await dialog.showOpenDialog(win, { title: 'Choisir le dossier de l’Espace Alternant', properties: ['openDirectory', 'createDirectory'] });
  if (canceled || !filePaths[0]) return null;
  config.dossier = filePaths[0]; saveConfig();
  await fsp.mkdir(coursRoot(), { recursive: true });
  return config.dossier;
});
ipcMain.handle('app:notify', (_e, { titre, corps }) => {
  if (!Notification.isSupported()) return false;
  const n = new Notification({ title: titre, body: corps, icon: path.join(__dirname, 'build', 'icon.png') });
  n.on('click', showWindow);
  n.show();
  return true;
});

/* ---------------- Microsoft 365 (Outlook, agenda) ---------------- */
const SCOPES = ['User.Read', 'Mail.Read', 'Calendars.Read'];
let pca = null;

// Cache des jetons chiffré avec le trousseau du système (DPAPI sous Windows, Keychain sous macOS)
const cachePlugin = {
  beforeCacheAccess: async (ctx) => {
    try {
      const raw = await fsp.readFile(TOKEN_FILE);
      const txt = safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(raw) : raw.toString('utf8');
      ctx.tokenCache.deserialize(txt);
    } catch { /* pas encore de cache */ }
  },
  afterCacheAccess: async (ctx) => {
    if (!ctx.cacheHasChanged) return;
    const txt = ctx.tokenCache.serialize();
    await fsp.writeFile(TOKEN_FILE, safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(txt) : txt);
  },
};

function getPca() {
  if (!MS_READY) throw new Error('La connexion Microsoft n’est pas encore activée dans cette version de l’application.');
  if (!pca) {
    pca = new PublicClientApplication({
      auth: { clientId: CLIENT_ID, authority: `https://login.microsoftonline.com/${TENANT}` },
      cache: { cachePlugin },
    });
  }
  return pca;
}

const PAGE_OK = `<!doctype html><meta charset="utf-8"><body style="font-family:Georgia,serif;background:#000;color:#fff;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><div style="font-size:42px;letter-spacing:.3em">EFAP</div><p style="font-family:sans-serif">Connexion réussie. Tu peux fermer cet onglet et revenir au tableau de bord.</p></div>`;
const PAGE_KO = `<!doctype html><meta charset="utf-8"><body style="font-family:sans-serif;padding:40px">La connexion a échoué : {{error}} — {{errorDescription}}`;

async function getToken(interactive) {
  const p = getPca();
  const [account] = await p.getTokenCache().getAllAccounts();
  if (account) {
    try { return (await p.acquireTokenSilent({ account, scopes: SCOPES })).accessToken; }
    catch (e) { if (!interactive) throw e; }
  } else if (!interactive) throw new Error('Non connecté');
  const r = await p.acquireTokenInteractive({
    scopes: SCOPES,
    prompt: 'select_account',
    openBrowser: async (url) => { await shell.openExternal(url); },
    successTemplate: PAGE_OK,
    errorTemplate: PAGE_KO,
  });
  showWindow();
  return r.accessToken;
}

async function graph(token, pathAndQuery) {
  const r = await fetch('https://graph.microsoft.com/v1.0' + pathAndQuery, {
    headers: { Authorization: 'Bearer ' + token, Prefer: 'outlook.body-content-type="text", outlook.timezone="Europe/Paris"' },
  });
  if (!r.ok) throw new Error(`Microsoft Graph ${r.status} : ${(await r.text()).slice(0, 200)}`);
  return r.json();
}
// Récupère toutes les pages d'une liste (limité pour rester rapide)
async function graphAll(token, pathAndQuery, maxPages = 5) {
  let res = await graph(token, pathAndQuery), all = res.value || [];
  for (let i = 1; i < maxPages && res['@odata.nextLink']; i++) {
    res = await graph(token, res['@odata.nextLink'].replace('https://graph.microsoft.com/v1.0', ''));
    all = all.concat(res.value || []);
  }
  return { value: all };
}

ipcMain.handle('ms:sync', async (_e, { interactive }) => {
  const token = await getToken(!!interactive);
  // Agenda : de la semaine dernière à dans 2 mois (cours EFAP, réunions entreprise…)
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 7);
  const end = new Date(start); end.setDate(end.getDate() + 70);
  const [me, mails, cal] = await Promise.all([
    graph(token, '/me?$select=givenName,surname,mail,userPrincipalName'),
    graph(token, '/me/mailFolders/inbox/messages?$top=40&$select=subject,from,receivedDateTime,isRead,body,webLink&$orderby=receivedDateTime%20desc'),
    graphAll(token, `/me/calendarView?startDateTime=${start.toISOString()}&endDateTime=${end.toISOString()}&$top=300&$select=subject,start,end,location,isAllDay&$orderby=start/dateTime`),
  ]);
  return {
    profil: { prenom: me.givenName || '', nom: me.surname || '', compte: me.mail || me.userPrincipalName || '' },
    mails: mails.value.map((x) => ({
      id: x.id,
      de: x.from?.emailAddress?.name || x.from?.emailAddress?.address || '—',
      objet: x.subject || '(sans objet)',
      date: x.receivedDateTime.slice(0, 10),
      lu: x.isRead,
      dossier: 'Outlook',
      corps: (x.body?.content || '').trim().slice(0, 8000),
      web: x.webLink,
    })),
    agenda: cal.value.map((x) => ({ titre: x.subject, debut: x.start.dateTime, fin: x.end.dateTime, lieu: x.location?.displayName || '', allDay: x.isAllDay })),
  };
});

/* ---------------- Work IQ (assistant IA Microsoft 365) ----------------
   Pose des questions en langage naturel sur les mails, l'agenda, les fichiers et Teams de l'étudiant.
   Prérequis côté école : Work IQ activé par un admin + consentement WorkIQAgent.Ask + licence Copilot
   ou facturation à l'usage (crédits Copilot). Voir GUIDE-DEVELOPPEUR.md. */
const WORKIQ = 'https://workiq.svc.cloud.microsoft/rest';
const WORKIQ_SCOPES = ['api://workiq.svc.cloud.microsoft/WorkIQAgent.Ask'];

async function getWorkIqToken() {
  const p = getPca();
  const [account] = await p.getTokenCache().getAllAccounts();
  if (account) {
    try { return (await p.acquireTokenSilent({ account, scopes: WORKIQ_SCOPES })).accessToken; } catch { /* consentement à demander */ }
  }
  const r = await p.acquireTokenInteractive({
    scopes: WORKIQ_SCOPES,
    openBrowser: async (url) => { await shell.openExternal(url); },
    successTemplate: PAGE_OK, errorTemplate: PAGE_KO,
  });
  showWindow();
  return r.accessToken;
}

async function workiq(token, pathname, body) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 90000);
  try {
    const r = await fetch(WORKIQ + pathname, {
      method: 'POST', signal: ctrl.signal,
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    });
    if (r.status === 401) throw new Error('Work IQ a refusé la connexion (jeton invalide). Déconnecte-toi puis reconnecte-toi.');
    if (r.status === 403) throw new Error('Work IQ n’est pas activé pour ton compte. Ton école doit activer Work IQ (licence Copilot ou crédits Copilot).');
    if (!r.ok) throw new Error(`Work IQ ${r.status} : ${(await r.text()).slice(0, 200)}`);
    return r.json();
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Work IQ met trop de temps à répondre. Réessaie avec une question plus simple.');
    throw e;
  } finally { clearTimeout(t); }
}

ipcMain.handle('workiq:ask', async (_e, { question, conversationId }) => {
  const token = await getWorkIqToken();
  let id = conversationId;
  if (!id) id = (await workiq(token, '/conversations', {})).id;
  const res = await workiq(token, `/conversations/${encodeURIComponent(id)}/chat`, {
    message: { text: String(question).slice(0, 4000) },
    locationHint: { timeZone: 'Europe/Paris' },
  });
  const msgs = res.messages || [];
  const reply = msgs[msgs.length - 1] || {};
  const sources = (reply.attributions || []).map((a) => ({ titre: a.providerDisplayName || a.seeMoreWebUrl || 'Source', url: a.seeMoreWebUrl || '' })).filter((a) => a.url).slice(0, 6);
  return { conversationId: id, reponse: reply.text || '(pas de réponse)', sources };
});

ipcMain.handle('ms:logout', async () => {
  try {
    const p = getPca();
    for (const a of await p.getTokenCache().getAllAccounts()) await p.getTokenCache().removeAccount(a);
  } catch { /* rien */ }
  try { await fsp.unlink(TOKEN_FILE); } catch { /* rien */ }
  return true;
});

ipcMain.handle('open:external', (_e, url) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); });

/* ---------------- Emploi du temps (Pronote Campus, Hyperplanning, ADE… via lien iCal) ---------------- */
function parseICS(txt) {
  const lines = txt.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
  const out = []; let ev = null;
  const unesc = (v) => v.replace(/\\n/gi, '\n').replace(/\\,/g, ',').replace(/\;/g, ';').replace(/\\\\/g, '\\');
  const toDate = (val, params) => {
    const m = val.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);
    if (!m) return null;
    const [, Y, M, D, h, mi, se, z] = m;
    if (!h) return { iso: new Date(+Y, +M - 1, +D).toISOString(), allDay: true };
    if (z) return { iso: new Date(Date.UTC(+Y, +M - 1, +D, +h, +mi, +(se || 0))).toISOString(), allDay: false };
    // Heure locale (TZID=Europe/Paris ou flottante) : interprétée dans le fuseau de l'ordinateur
    return { iso: new Date(+Y, +M - 1, +D, +h, +mi, +(se || 0)).toISOString(), allDay: false };
  };
  for (const line of lines) {
    if (line === 'BEGIN:VEVENT') { ev = {}; continue; }
    if (line === 'END:VEVENT') { if (ev && ev.debut) out.push(ev); ev = null; continue; }
    if (!ev) continue;
    const i = line.indexOf(':'); if (i < 0) continue;
    const [name, ...params] = line.slice(0, i).split(';');
    const val = line.slice(i + 1);
    switch (name.toUpperCase()) {
      case 'SUMMARY': ev.titre = unesc(val).trim(); break;
      case 'LOCATION': ev.lieu = unesc(val).trim(); break;
      case 'DESCRIPTION': ev.desc = unesc(val).trim().slice(0, 500); break;
      case 'UID': ev.uid = val; break;
      case 'STATUS': ev.statut = val; break;
      case 'DTSTART': { const d = toDate(val, params); if (d) { ev.debut = d.iso; ev.allDay = d.allDay; } break; }
      case 'DTEND': { const d = toDate(val, params); if (d) ev.fin = d.iso; break; }
    }
  }
  return out.filter((e) => e.statut !== 'CANCELLED').map((e) => ({ ...e, fin: e.fin || e.debut, titre: e.titre || 'Cours' }));
}

ipcMain.handle('edt:sync', async (_e, url) => {
  let u = String(url || '').trim().replace(/^webcal:\/\//i, 'https://');
  if (!/^https:\/\//i.test(u)) throw new Error('Le lien doit commencer par https:// ou webcal://');
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(u, { signal: ctrl.signal, headers: { 'User-Agent': 'efap-espace-alternant' } });
    if (!r.ok) throw new Error(`Le serveur a répondu ${r.status}`);
    const txt = await r.text();
    if (!txt.includes('BEGIN:VCALENDAR')) throw new Error('Ce lien ne renvoie pas un agenda iCal');
    const from = Date.now() - 14 * 86400000, to = Date.now() + 180 * 86400000;
    return parseICS(txt).filter((e) => { const d = Date.parse(e.debut); return d >= from && d <= to; })
      .sort((a, b) => a.debut.localeCompare(b.debut)).slice(0, 2000);
  } finally { clearTimeout(t); }
});
