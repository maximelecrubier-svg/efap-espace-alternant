// Pont sécurisé entre la page et le système (aucun accès Node direct dans la page)
const { contextBridge, ipcRenderer } = require('electron');
const call = (ch, arg) => ipcRenderer.invoke(ch, arg);

contextBridge.exposeInMainWorld('efap', {
  data: {
    load: () => call('data:load'),
    save: (d) => call('data:save', d),
    exporter: (d) => call('data:export', d),
    importer: () => call('data:import'),
    exportNote: (nom, contenu) => call('note:export', { nom, contenu }),
  },
  files: {
    list: (dossier) => call('files:list', dossier),
    save: (dossier, name, bytes) => call('files:save', { dossier, name, bytes }),
    pick: (dossier) => call('files:pick', dossier),
    open: (dossier, name) => call('files:open', { dossier, name }),
    reveal: (dossier, name) => call('files:reveal', { dossier, name }),
    trash: (dossier, name) => call('files:trash', { dossier, name }),
    openDir: (dossier) => call('files:openDir', dossier),
  },
  app: {
    info: () => call('app:info'),
    setStartup: (on) => call('app:setStartup', on),
    setTray: (on) => call('app:setTray', on),
    chooseFolder: () => call('app:chooseFolder'),
    notify: (titre, corps) => call('app:notify', { titre, corps }),
    openExternal: (url) => call('open:external', url),
    installUpdate: () => call('app:installUpdate'),
    onUpdate: (cb) => ipcRenderer.on('update', (_e, info) => cb(info)),
  },
  workiq: {
    ask: (question, conversationId) => call('workiq:ask', { question, conversationId }),
  },
  edt: {
    sync: (url) => call('edt:sync', url),
  },
  ms: {
    sync: (interactive) => call('ms:sync', { interactive }),
    logout: () => call('ms:logout'),
  },
});
