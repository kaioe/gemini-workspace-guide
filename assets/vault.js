import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  query,
  where,
  onSnapshot,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const CLOUD_I18N = {
  en: {
    signIn: 'Sign In',
    signOut: 'Sign Out',
    account: 'Account',
    personalVault: 'Personal Vault',
    authTitleOut: 'Sign In to Your Playbook',
    authTitleIn: 'Your Account',
    authDescOut: 'Sign in with your Google Account to persistently edit prompts in your personal stack, sync setup progress across devices, and share curated stacks.',
    perk1: 'Edit any saved prompt persistently with {{variable}} fields',
    perk2: 'Automatically keep prompts created in Prompt Builder',
    perk3: 'Sync setup progress & share curated stacks via link',
    continueGoogle: 'Continue with Google',
    myStack: 'My Stack',
    cloudSynced: 'Cloud Synced',
    signInToSync: 'Sign in to sync',
    syncedCount: (n) => `${n} saved prompt${n === 1 ? '' : 's'} synced`,
    newPrompt: 'New Prompt',
    shareLink: 'Share Link',
    edit: 'Edit',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    resetOriginal: 'Reset to Original',
    titlePlaceholder: 'Prompt title...',
    promptPlaceholder: 'Write or refine your Gemini prompt... Tip: use {{client}} for live fill-in variables.',
    tagsPlaceholder: 'Tags (comma-separated, e.g. morning, client)',
    searchStackPlaceholder: 'Search saved prompts or tags...',
    filterAll: 'All',
    savedBuilderTitle: 'Saved Builder Prompts',
    savedBuilderSub: 'Prompts generated and kept in your personal account vault.',
    savedBuilderEmptySignedIn: 'No builder prompts saved yet. Click "Save to My Stack" or "Copy & Open Gemini" above to keep them here permanently.',
    savedBuilderEmptySignedOut: 'Sign in with Google to permanently keep and edit prompts generated in the Prompt Builder.',
    stackGuestBanner: 'Sign in with Google to persistently edit prompts, use {{variables}}, sync across devices, or share your stack.',
    toastSignedIn: 'Signed in — cloud vault & profile synced',
    toastSignedOut: 'Signed out',
    toastSavedCloud: 'Saved to your cloud vault',
    toastUpdatedCloud: 'Prompt updated persistently',
    toastDeletedCloud: 'Removed from your vault',
    toastTitlePromptReq: 'Please enter both a title and prompt text.',
    toastShareCreated: 'Shareable stack link copied to clipboard!',
    toastShareRevoked: 'Shared link revoked',
    toastClonedStack: (n) => `Cloned ${n} prompt${n === 1 ? '' : 's'} to your vault!`,
    toastNoPromptsToShare: 'Save at least one prompt before sharing your stack.',
    badgePreset: 'Preset',
    badgeBuilder: 'Builder',
    badgeCustom: 'Custom',
    runGemini: 'Gemini',
    copy: 'Copy',
    newPromptHeader: 'Create New Personal Prompt',
    saveToVault: 'Save to Vault',
    noStackMatches: 'No saved prompts match your filter.',
    sharedStackEyebrow: 'Curated Stack',
    sharedBy: (name) => `Curated by ${name}`,
    cloneToVault: 'Clone Stack to My Vault',
    sharedNotFound: 'This shared stack link is unavailable or was revoked.',
    activeShareBanner: 'Public read-only link active',
    copyLink: 'Copy Link',
    revoke: 'Revoke',
  },
  pt: {
    signIn: 'Entrar',
    signOut: 'Sair',
    account: 'Conta',
    personalVault: 'Cofre Pessoal',
    authTitleOut: 'Entre no Seu Playbook',
    authTitleIn: 'Sua Conta',
    authDescOut: 'Entre com sua Conta Google para editar persistentemente os prompts da sua stack pessoal, sincronizar seu progresso entre dispositivos e compartilhar stacks.',
    perk1: 'Edite prompts persistentemente com campos {{variavel}}',
    perk2: 'Guarde automaticamente os prompts gerados no Criador',
    perk3: 'Sincronize progresso e compartilhe stacks via link',
    continueGoogle: 'Continuar com Google',
    myStack: 'Minha Stack',
    cloudSynced: 'Sincronizado',
    signInToSync: 'Entre para sincronizar',
    syncedCount: (n) => `${n} prompt${n === 1 ? '' : 's'} salvo${n === 1 ? '' : 's'} na nuvem`,
    newPrompt: 'Novo Prompt',
    shareLink: 'Compartilhar Link',
    edit: 'Editar',
    saveChanges: 'Salvar Alterações',
    cancel: 'Cancelar',
    resetOriginal: 'Restaurar Original',
    titlePlaceholder: 'Título do prompt...',
    promptPlaceholder: 'Escreva ou refine seu prompt... Dica: use {{cliente}} para campos preenchíveis.',
    tagsPlaceholder: 'Tags (separadas por vírgula, ex: manhã, cliente)',
    searchStackPlaceholder: 'Buscar prompts salvos ou tags...',
    filterAll: 'Todos',
    savedBuilderTitle: 'Prompts Salvos do Criador',
    savedBuilderSub: 'Prompts gerados e mantidos no seu cofre pessoal.',
    savedBuilderEmptySignedIn: 'Nenhum prompt do criador salvo ainda. Clique em "Salvar na Minha Stack" ou "Copiar e Abrir no Gemini" acima para guardá-los permanentemente.',
    savedBuilderEmptySignedOut: 'Entre com o Google para manter e editar permanentemente os prompts gerados no Criador de Prompts.',
    stackGuestBanner: 'Entre com o Google para editar prompts persistentemente, usar {{variaveis}}, sincronizar ou compartilhar sua stack.',
    toastSignedIn: 'Conectado — cofre e perfil sincronizados',
    toastSignedOut: 'Desconectado',
    toastSavedCloud: 'Salvo no seu cofre na nuvem',
    toastUpdatedCloud: 'Prompt atualizado permanentemente',
    toastDeletedCloud: 'Removido do seu cofre',
    toastTitlePromptReq: 'Informe um título e o texto do prompt.',
    toastShareCreated: 'Link compartilhável da stack copiado!',
    toastShareRevoked: 'Link compartilhado revogado',
    toastClonedStack: (n) => `${n} prompt${n === 1 ? '' : 's'} clonado${n === 1 ? '' : 's'} para o seu cofre!`,
    toastNoPromptsToShare: 'Salve pelo menos um prompt antes de compartilhar sua stack.',
    badgePreset: 'Modelo',
    badgeBuilder: 'Criador',
    badgeCustom: 'Pessoal',
    runGemini: 'Gemini',
    copy: 'Copiar',
    newPromptHeader: 'Criar Novo Prompt Pessoal',
    saveToVault: 'Salvar no Cofre',
    noStackMatches: 'Nenhum prompt salvo corresponde ao filtro.',
    sharedStackEyebrow: 'Stack Compartilhada',
    sharedBy: (name) => `Curadoria de ${name}`,
    cloneToVault: 'Clonar Stack para Meu Cofre',
    sharedNotFound: 'Este link compartilhado não está disponível ou foi revogado.',
    activeShareBanner: 'Link público somente leitura ativo',
    copyLink: 'Copiar Link',
    revoke: 'Revogar',
  },
};

let auth = null;
let db = null;
let currentUser = null;
let cloudPrompts = [];
let unsubPrompts = null;
let editingStackDocId = null;
let editingBuilderDocId = null;
let creatingNewInStack = false;
let stackSearchQuery = '';
let stackSourceFilter = 'all';
let stackTagFilter = '';
let activeShareId = null;
let syncedGuestStackForUid = null;
let prefsSyncTimer = null;
let applyingRemotePrefs = false;
const liveVarValues = {};

function ct(key) {
  const lang = window.__appBridge?.state?.lang === 'pt' ? 'pt' : 'en';
  return CLOUD_I18N[lang][key];
}

function esc(s) {
  return window.__appBridge ? window.__appBridge.escapeHtml(s) : String(s || '');
}

function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo: u?.providerData?.map((p) => ({
        providerId: p.providerId,
        email: p.email,
      })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// =========================================================================
// {{variable}} TEMPLATE ENGINE
// =========================================================================
function extractTemplateVars(text) {
  const found = [];
  const seen = new Set();
  const re = /\{\{\s*([a-zA-Z0-9_\-\s]{1,40})\s*\}\}/g;
  let m;
  while ((m = re.exec(String(text || ''))) !== null) {
    const key = m[1].trim();
    if (key && !seen.has(key)) {
      seen.add(key);
      found.push(key);
    }
  }
  return found;
}

function resolveTemplateVars(docId, text) {
  const vals = liveVarValues[docId] || {};
  return String(text || '').replace(/\{\{\s*([a-zA-Z0-9_\-\s]{1,40})\s*\}\}/g, (full, rawKey) => {
    const key = rawKey.trim();
    return vals[key] && vals[key].trim() ? vals[key].trim() : full;
  });
}

function renderVarInputsHtml(docId, text, prefix) {
  const vars = extractTemplateVars(text);
  if (!vars.length) return '';
  const vals = liveVarValues[docId] || {};
  return `
    <div class="grid grid-cols-1 sm:grid-cols-${Math.min(vars.length, 2)} gap-2 pl-6 pt-1">
      ${vars.map((k) => `
        <label class="block">
          <span class="block text-[9.5px] font-semibold uppercase tracking-wider text-indigo-300/90 mb-0.5">${esc(k)}</span>
          <input type="text" data-${prefix}-var-doc="${esc(docId)}" data-${prefix}-var-key="${esc(k)}" value="${esc(vals[k] || '')}" placeholder="{{${esc(k)}}}" class="w-full px-2.5 py-1.5 rounded-lg bg-[#131b2c] border border-white/10 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400/70 transition" />
        </label>
      `).join('')}
    </div>`;
}

// =========================================================================
// AUTH HELPERS
// =========================================================================
function getStandaloneUrl() {
  const u = new URL(window.location.href);
  if (u.hostname === '127.0.0.1') u.hostname = 'localhost';
  return u;
}

function openAuthModal() {
  syncAuthCopy();
  renderAuthModalState();
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeAuthModal() {
  document.getElementById('auth-modal')?.classList.add('hidden');
}

function showAuthError(msg, showFallbackLink = false) {
  const box = document.getElementById('auth-error-box');
  const msgEl = document.getElementById('auth-error-msg');
  const linkEl = document.getElementById('auth-fallback-link');
  if (!box || !msgEl) return;
  msgEl.textContent = msg;
  box.classList.remove('hidden');
  if (linkEl) {
    if (showFallbackLink) {
      linkEl.href = getStandaloneUrl().toString();
      linkEl.classList.remove('hidden');
    } else {
      linkEl.classList.add('hidden');
    }
  }
  if (window.lucide) window.lucide.createIcons();
}

function clearAuthError() {
  document.getElementById('auth-error-box')?.classList.add('hidden');
}

async function doGoogleSignIn() {
  if (!auth) {
    showAuthError('Firebase Auth is still initializing. Please try again in a moment.');
    return null;
  }
  clearAuthError();

  const standaloneUrl = getStandaloneUrl();
  if (window.location.hostname === '127.0.0.1') {
    window.location.replace(standaloneUrl.toString());
    return null;
  }

  if (window.self !== window.top) {
    showAuthError('Sign-in popups are restricted inside embedded previews. Open the app in a browser tab to sign in.', true);
    return null;
  }

  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    closeAuthModal();
    window.__appBridge?.showToast(ct('toastSignedIn'));
    return result.user;
  } catch (err) {
    const code = err?.code || '';
    const popupCodes = [
      'auth/popup-blocked',
      'auth/popup-closed-by-user',
      'auth/cancelled-popup-request',
      'auth/unauthorized-domain',
    ];
    if (popupCodes.includes(code)) {
      showAuthError(`Sign-in could not complete (${code}). Open in a standalone browser window or allow popups and try again.`, true);
    } else {
      showAuthError(err?.message || 'Sign-in failed. Please try again.');
    }
    openAuthModal();
    return null;
  }
}

async function ensureSignedIn() {
  if (currentUser) return currentUser;
  return await doGoogleSignIn();
}

// =========================================================================
// FIRESTORE CRUD — SAVED PROMPTS
// =========================================================================
function sanitizeApps(apps) {
  if (!Array.isArray(apps)) return [];
  const allowed = new Set(['gmail', 'calendar', 'drive']);
  return Array.from(new Set(apps.filter((a) => allowed.has(a)))).slice(0, 5);
}

function sanitizeTags(rawTags) {
  const arr = Array.isArray(rawTags)
    ? rawTags
    : String(rawTags || '').split(',');
  const out = [];
  const seen = new Set();
  for (const raw of arr) {
    const clean = String(raw || '').trim().toLowerCase().slice(0, 40);
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
      if (out.length >= 8) break;
    }
  }
  return out;
}

async function createCloudPrompt({
  title,
  prompt,
  originalPrompt = '',
  source = 'custom',
  sourceWorkflowId = '',
  professionId = '',
  apps = [],
  tags = [],
}) {
  const user = await ensureSignedIn();
  if (!user || !db) return null;

  const cleanTitle = String(title || '').trim().slice(0, 200);
  const cleanPrompt = String(prompt || '').trim().slice(0, 5000);
  if (!cleanTitle || !cleanPrompt) {
    window.__appBridge?.showToast(ct('toastTitlePromptReq'));
    return null;
  }

  const payload = {
    ownerId: user.uid,
    title: cleanTitle,
    prompt: cleanPrompt,
    source: ['preset', 'builder', 'custom'].includes(source) ? source : 'custom',
    activated: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (originalPrompt) payload.originalPrompt = String(originalPrompt).trim().slice(0, 5000);
  if (sourceWorkflowId) payload.sourceWorkflowId = String(sourceWorkflowId).slice(0, 120);
  if (professionId) payload.professionId = String(professionId).slice(0, 100);
  const cleanApps = sanitizeApps(apps);
  if (cleanApps.length) payload.apps = cleanApps;
  const cleanTags = sanitizeTags(tags);
  if (cleanTags.length) payload.tags = cleanTags;

  try {
    const ref = await addDoc(collection(db, 'savedPrompts'), payload);
    return ref.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'savedPrompts');
    return null;
  }
}

async function updateCloudPrompt(docId, updates) {
  if (!currentUser || !db || !docId) return false;
  const payload = { updatedAt: serverTimestamp() };
  if (updates.title !== undefined) {
    const tVal = String(updates.title).trim().slice(0, 200);
    if (!tVal) { window.__appBridge?.showToast(ct('toastTitlePromptReq')); return false; }
    payload.title = tVal;
  }
  if (updates.prompt !== undefined) {
    const pVal = String(updates.prompt).trim().slice(0, 5000);
    if (!pVal) { window.__appBridge?.showToast(ct('toastTitlePromptReq')); return false; }
    payload.prompt = pVal;
  }
  if (updates.tags !== undefined) {
    payload.tags = sanitizeTags(updates.tags);
  }
  if (updates.activated !== undefined) {
    payload.activated = Boolean(updates.activated);
  }

  try {
    await updateDoc(doc(db, 'savedPrompts', docId), payload);
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `savedPrompts/${docId}`);
    return false;
  }
}

async function deleteCloudPrompt(docId) {
  if (!currentUser || !db || !docId) return false;
  try {
    await deleteDoc(doc(db, 'savedPrompts', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `savedPrompts/${docId}`);
    return false;
  }
}

// =========================================================================
// CROSS-DEVICE PROFILE & SETUP SYNC (/userPreferences/{uid})
// =========================================================================
const ALLOWED_STEP_KEYS = new Set([
  'personal_s1', 'personal_s2', 'personal_s3', 'personal_s4',
  'work_s1', 'work_s2', 'work_s3', 'work_s4',
]);

function sanitizeCompletedSteps(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj)) {
    if (ALLOWED_STEP_KEYS.has(k)) out[k] = Boolean(v);
  }
  return out;
}

function serializeCustomVars(obj) {
  if (!obj || typeof obj !== 'object') return '{}';
  try {
    const raw = JSON.stringify(obj);
    return raw.length <= 8000 ? raw : '{}';
  } catch {
    return '{}';
  }
}

function schedulePreferencesSync() {
  if (!currentUser || !db || applyingRemotePrefs) return;
  clearTimeout(prefsSyncTimer);
  prefsSyncTimer = setTimeout(async () => {
    const bridge = window.__appBridge;
    if (!bridge || !currentUser || !db) return;
    const s = bridge.state;
    const payload = {
      uid: currentUser.uid,
      professionId: String(s.professionId || '').slice(0, 100),
      customProfessionName: String(s.customProfessionName || '').slice(0, 120),
      isCustom: Boolean(s.isCustom),
      accountType: s.accountType === 'work' ? 'work' : 'personal',
      googlePlan: ['free', 'ai_pro', 'workspace'].includes(s.googlePlan) ? s.googlePlan : 'free',
      lang: s.lang === 'pt' ? 'pt' : 'en',
      theme: s.theme === 'light' ? 'light' : 'dark',
      completedSteps: sanitizeCompletedSteps(s.completedSteps),
      customVarsJson: serializeCustomVars(s.customVars),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'userPreferences', currentUser.uid), payload, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `userPreferences/${currentUser.uid}`);
    }
  }, 850);
}

async function loadCloudPreferences(user) {
  const bridge = window.__appBridge;
  if (!bridge || !user || !db) return;
  try {
    const snap = await getDoc(doc(db, 'userPreferences', user.uid));
    if (!snap.exists()) {
      const email = String(user.email || '').toLowerCase();
      const domain = email.includes('@') ? email.split('@')[1] : '';
      if (domain && domain !== 'gmail.com' && domain !== 'googlemail.com') {
        bridge.state.accountType = 'work';
        bridge.saveState?.();
        bridge.renderSetup?.();
      }
      schedulePreferencesSync();
      return;
    }
    const data = snap.data();
    applyingRemotePrefs = true;
    try {
      const s = bridge.state;
      if (data.completedSteps && typeof data.completedSteps === 'object') {
        s.completedSteps = { ...s.completedSteps, ...sanitizeCompletedSteps(data.completedSteps) };
      }
      if (typeof data.customVarsJson === 'string') {
        try {
          const parsed = JSON.parse(data.customVarsJson);
          if (parsed && typeof parsed === 'object') {
            s.customVars = { ...s.customVars, ...parsed };
          }
        } catch {}
      }
      if (data.accountType === 'personal' || data.accountType === 'work') {
        s.accountType = data.accountType;
      }
      if (['free', 'ai_pro', 'workspace'].includes(data.googlePlan)) {
        s.googlePlan = data.googlePlan;
        bridge.saveState?.();
        applyGooglePlanUi();
      }
      if (data.theme === 'dark' || data.theme === 'light') {
        s.theme = data.theme;
        bridge.applyTheme?.();
      }
      const urlParams = new URLSearchParams(window.location.search);
      const myColId = bridge.MY_COLLECTION_ID || 'my-collection';
      if (!urlParams.get('profession') && !s.professionId && data.professionId) {
        if (data.professionId !== myColId || cloudPrompts.length > 0) {
          bridge.selectProfession?.(data.professionId, data.customProfessionName || '', Boolean(data.isCustom));
        }
      } else {
        bridge.renderSetup?.();
        bridge.renderUseCases?.();
      }
    } finally {
      applyingRemotePrefs = false;
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `userPreferences/${user.uid}`);
  }
}

// =========================================================================
// SHAREABLE CURATED STACKS (/sharedStacks/{shareId})
// =========================================================================
async function publishSharedStack() {
  const user = await ensureSignedIn();
  if (!user || !db) return;
  if (!cloudPrompts.length) {
    window.__appBridge?.showToast(ct('toastNoPromptsToShare'));
    return;
  }
  const bridge = window.__appBridge;
  const roleName = bridge?.getProfessionDisplayName() || 'Executive Playbook';
  const promptsSnapshot = cloudPrompts.slice(0, 20).map((p) => {
    const entry = {
      title: String(p.title || '').trim().slice(0, 200) || 'Prompt',
      prompt: String(p.prompt || '').trim().slice(0, 5000) || 'Prompt',
      source: ['preset', 'builder', 'custom'].includes(p.source) ? p.source : 'custom',
    };
    const cleanApps = sanitizeApps(p.apps);
    if (cleanApps.length) entry.apps = cleanApps;
    return entry;
  });

  const ownerName = (user.displayName || 'Playbook Member').trim().slice(0, 100);
  const title = `${roleName} — Curated Stack`.slice(0, 150);

  try {
    let shareId = activeShareId;
    if (shareId) {
      await updateDoc(doc(db, 'sharedStacks', shareId), {
        ownerName,
        title,
        professionName: roleName.slice(0, 120),
        prompts: promptsSnapshot,
        updatedAt: serverTimestamp(),
      });
    } else {
      const ref = await addDoc(collection(db, 'sharedStacks'), {
        ownerId: user.uid,
        ownerName,
        title,
        professionName: roleName.slice(0, 120),
        prompts: promptsSnapshot,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      shareId = ref.id;
      activeShareId = shareId;
    }
    const shareUrl = `${window.location.origin}${window.location.pathname}?stack=${encodeURIComponent(shareId)}`;
    bridge?.copyText(shareUrl, ct('toastShareCreated'));
    renderCloudStackModal();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'sharedStacks');
  }
}

async function revokeSharedStack() {
  if (!currentUser || !db || !activeShareId) return;
  const id = activeShareId;
  try {
    await deleteDoc(doc(db, 'sharedStacks', id));
    activeShareId = null;
    window.__appBridge?.showToast(ct('toastShareRevoked'));
    renderCloudStackModal();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `sharedStacks/${id}`);
  }
}

async function checkIncomingSharedStack() {
  const params = new URLSearchParams(window.location.search);
  const shareId = params.get('stack');
  if (!shareId || !db) return;

  const modal = document.getElementById('shared-stack-modal');
  const titleEl = document.getElementById('shared-stack-title');
  const curatorEl = document.getElementById('shared-stack-curator');
  const eyebrowEl = document.getElementById('shared-stack-eyebrow');
  const bodyEl = document.getElementById('shared-stack-body');
  const cloneBtn = document.getElementById('shared-stack-clone-btn');
  const cloneLabel = document.getElementById('shared-stack-clone-label');
  if (!modal || !bodyEl) return;

  if (eyebrowEl) eyebrowEl.textContent = ct('sharedStackEyebrow');
  if (cloneLabel) cloneLabel.textContent = ct('cloneToVault');

  try {
    const snap = await getDoc(doc(db, 'sharedStacks', shareId));
    if (!snap.exists()) {
      if (titleEl) titleEl.textContent = ct('sharedStackEyebrow');
      if (curatorEl) curatorEl.textContent = '';
      bodyEl.innerHTML = `<div class="rounded-xl bg-[#090d16] border border-white/10 p-5 text-center text-xs text-slate-400">${esc(ct('sharedNotFound'))}</div>`;
      if (cloneBtn) cloneBtn.classList.add('hidden');
      modal.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    const data = snap.data();
    const prompts = Array.isArray(data.prompts) ? data.prompts : [];
    if (titleEl) titleEl.textContent = data.title || ct('sharedStackEyebrow');
    if (curatorEl) curatorEl.textContent = ct('sharedBy')(data.ownerName || 'Playbook Member');
    if (cloneBtn) cloneBtn.classList.remove('hidden');

    bodyEl.innerHTML = prompts.map((p, idx) => `
      <div class="rounded-xl bg-[#090d16] border border-white/10 p-3.5 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div class="text-xs font-semibold text-white">${esc(p.title)}</div>
          <button type="button" data-shared-copy="${idx}" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition shrink-0" title="${esc(ct('copy'))}">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <p class="text-[11.5px] text-slate-300 leading-relaxed whitespace-pre-wrap">${esc(p.prompt)}</p>
      </div>
    `).join('');

    bodyEl.querySelectorAll('[data-shared-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = prompts[parseInt(btn.dataset.sharedCopy, 10)];
        if (item) window.__appBridge?.copyText(item.prompt, window.__appBridge.t('toastPromptCopied'));
      });
    });

    if (cloneBtn) {
      const freshBtn = cloneBtn.cloneNode(true);
      cloneBtn.parentNode.replaceChild(freshBtn, cloneBtn);
      freshBtn.addEventListener('click', async () => {
        const user = await ensureSignedIn();
        if (!user) return;
        let count = 0;
        for (const p of prompts) {
          const id = await createCloudPrompt({
            title: p.title,
            prompt: p.prompt,
            source: p.source === 'builder' ? 'builder' : 'custom',
            apps: p.apps || [],
          });
          if (id) count += 1;
        }
        modal.classList.add('hidden');
        window.__appBridge?.showToast(ct('toastClonedStack')(count));
      });
    }

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  } catch (err) {
    console.error('Failed to load shared stack:', err);
  }
}

// =========================================================================
// BESPOKE ADVISORY CONFIG (Kaio Andrade)
// =========================================================================
// Set whatsapp digits (with country code, no + or spaces, e.g. '61412345678')
// to automatically enable the pre-filled WhatsApp consultation CTA.
const ADVISORY_CONFIG = {
  name: 'Kaio Andrade',
  website: 'https://kaioandrade.com',
  whatsapp: '61426652622',
  workspaceReferralUrl: 'https://sharegoogleworkspace.advocate.impact.com/mzbaX0PT',
};

function syncAdvisorySection() {
  const isPt = window.__appBridge?.state?.lang === 'pt';
  const role = window.__appBridge?.getProfessionDisplayName() || '';
  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

  const refLink = document.getElementById('paid-modal-referral-link');
  if (refLink && ADVISORY_CONFIG.workspaceReferralUrl) {
    refLink.href = ADVISORY_CONFIG.workspaceReferralUrl;
  }
  set('paid-modal-referral-label', isPt ? 'Conhecer Planos Google Workspace' : 'Explore Google Workspace Plans');

  const discWa = document.getElementById('paid-modal-discount-wa');
  if (discWa && ADVISORY_CONFIG.whatsapp) {
    const discMsg = encodeURIComponent(
      isPt
        ? 'Olá Kaio! Quero assinar o Google Workspace pelo Gemini Playbook e gostaria de um cupom de desconto para o 1º ano (Starter / Standard / Plus).'
        : "Hi Kaio! I'm signing up for Google Workspace via the Gemini Playbook and would love a 1st-year discount code (Starter / Standard / Plus)."
    );
    discWa.href = `https://wa.me/${ADVISORY_CONFIG.whatsapp}?text=${discMsg}`;
  }
  set('paid-modal-discount-label', isPt ? 'Pedir Cupom de Desconto 1º Ano (WhatsApp)' : 'Request 1st-Year Discount Code (WhatsApp)');

  const byline = document.getElementById('advisory-footer-byline');
  if (byline) {
    byline.innerHTML = isPt
      ? `Curadoria de <strong class="text-slate-200 font-medium">${esc(ADVISORY_CONFIG.name)}</strong> · Consultoria em IA &amp; Automação`
      : `Curated by <strong class="text-slate-200 font-medium">${esc(ADVISORY_CONFIG.name)}</strong> · AI &amp; Automation Advisory`;
  }
  set('advisory-eyebrow', isPt ? `Consultoria Privada · ${ADVISORY_CONFIG.name}` : `Private Advisory · ${ADVISORY_CONFIG.name}`);
  set('advisory-title', isPt ? 'Precisa de IA & Automação sob medida para o seu negócio?' : 'Need tailored AI & Automation for your business?');
  set(
    'advisory-desc',
    isPt
      ? 'De agentes personalizados no Google Workspace a fluxos operacionais completos — desenhados e implementados 1-a-1 para líderes e equipes.'
      : 'From custom Google Workspace agents to end-to-end operational workflows — designed and implemented 1-on-1 for leaders and teams.'
  );
  set('advisory-wa-label', isPt ? 'Falar no WhatsApp' : 'WhatsApp');

  const digits = String(ADVISORY_CONFIG.whatsapp || '').replace(/\D/g, '');
  const waMsg = isPt
    ? `Olá ${ADVISORY_CONFIG.name}, vi o Playbook Gemini Workspace${role ? ` (${role})` : ''} e gostaria de conversar sobre consultoria em IA & Automação.`
    : `Hi ${ADVISORY_CONFIG.name}, I explored the Gemini Workspace Playbook${role ? ` (${role})` : ''} and would love to discuss AI & Automation consulting.`;
  const waHref = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(waMsg)}` : '';

  ['advisory-footer-wa', 'advisory-card-wa'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (waHref) {
      el.href = waHref;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

const FONT_SIZE_KEY = 'gemini_playbook_font_size';

const FONT_SIZE_MAP = { sm: '14px', md: '16px', lg: '19px' };

function applyFontSize(size) {
  const valid = ['sm', 'md', 'lg'].includes(size) ? size : 'md';
  const root = document.documentElement;
  root.classList.remove('font-size-sm', 'font-size-md', 'font-size-lg');
  root.classList.add(`font-size-${valid}`);
  root.style.fontSize = FONT_SIZE_MAP[valid];
  try { localStorage.setItem(FONT_SIZE_KEY, valid); } catch {}
  document.querySelectorAll('.font-size-btn').forEach((btn) => {
    const active = btn.dataset.fontSize === valid;
    const sizeCls = btn.dataset.fontSize === 'sm' ? 'text-[10px]' : btn.dataset.fontSize === 'lg' ? 'text-[12.5px]' : 'text-[11px]';
    btn.className = `font-size-btn px-2 py-0.5 rounded-full ${sizeCls} font-semibold leading-tight transition ${
      active ? 'gemini-gradient' : 'text-slate-400 hover:text-white'
    }`;
    btn.setAttribute('aria-pressed', String(active));
  });
}

function initFontSizeController() {
  let saved = 'md';
  try { saved = localStorage.getItem(FONT_SIZE_KEY) || 'md'; } catch {}
  applyFontSize(saved);
  document.querySelectorAll('.font-size-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyFontSize(btn.dataset.fontSize);
    });
  });
}

// =========================================================================
// GOOGLE PLAN SELECTOR (Free / AI Pro / Workspace)
// =========================================================================
let activePaidModalWfId = null;

function applyGooglePlanUi() {
  const bridge = window.__appBridge;
  const isPt = bridge?.state?.lang === 'pt';
  const plan = ['free', 'ai_pro', 'workspace'].includes(bridge?.state?.googlePlan)
    ? bridge.state.googlePlan
    : 'free';

  const menuLabel = document.getElementById('menu-plan-label');
  if (menuLabel) menuLabel.textContent = isPt ? 'Meu plano Google' : 'My Google Plan';
  const modalLabel = document.getElementById('paid-modal-plan-label');
  if (modalLabel) modalLabel.textContent = isPt ? 'Qual é o seu plano Google?' : "What's your Google plan?";

  document.querySelectorAll('.google-plan-btn').forEach((btn) => {
    const val = btn.dataset.googlePlan;
    if (val === 'free') btn.textContent = isPt ? 'Gratuito' : 'Free';
    if (val === 'ai_pro') btn.textContent = 'AI Pro';
    if (val === 'workspace') btn.textContent = 'Workspace';

    const active = val === plan;
    const isModalBtn = Boolean(btn.closest('#paid-plan-modal'));
    const padCls = isModalBtn ? 'px-2 py-1.5 text-[11px]' : 'px-1.5 py-1 text-[10px]';
    btn.className = `google-plan-btn ${padCls} rounded-lg font-semibold transition text-center whitespace-nowrap ${
      active
        ? 'gemini-gradient text-white shadow-sm'
        : 'text-slate-400 hover:text-slate-200'
    }`;
    btn.setAttribute('aria-pressed', String(active));
  });

  // Sync "Hide unavailable workflows" switch in settings menu & quick pill in filter bar
  const isPaid = plan === 'ai_pro' || plan === 'workspace';
  const onbPromo = document.getElementById('onboarding-workspace-promo-card');
  if (onbPromo) {
    onbPromo.classList.toggle('hidden', isPaid);
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt('onb-ws-eyebrow', isPt ? 'Google Workspace · Piloto Automático' : 'Google Workspace · Auto-Pilot');
    setTxt('onb-ws-title', isPt ? 'Desbloqueie o Piloto Automático e Ações Agendadas' : 'Unlock Gemini Auto-Pilot & Scheduled Actions');
    setTxt('onb-ws-desc', isPt
      ? 'Este guia é 100% gratuito e os prompts Sob Demanda funcionam em contas gratuitas do Google. Faça upgrade para o Google Workspace para rodar automações diárias e semanais no Gmail, Agenda e Drive.'
      : 'This playbook is 100% free and On-Demand prompts work on any free Google account. Upgrade to Google Workspace to run daily & weekly automations across Gmail, Calendar, and Drive.');
    setTxt('onb-ws-cta-label', isPt ? 'Conhecer Planos Google Workspace' : 'Explore Google Workspace Plans');
    setTxt('onb-ws-discount-label', isPt ? 'Pedir cupom de desconto 1º ano (WhatsApp)' : 'Request 1st-year discount code (WhatsApp)');
    const onbCta = document.getElementById('onb-ws-cta');
    if (onbCta && ADVISORY_CONFIG.workspaceReferralUrl) onbCta.href = ADVISORY_CONFIG.workspaceReferralUrl;
    const onbDisc = document.getElementById('onb-ws-discount');
    if (onbDisc && ADVISORY_CONFIG.whatsapp) {
      const msg = encodeURIComponent(
        isPt
          ? 'Olá Kaio! Quero assinar o Google Workspace pelo Gemini Playbook e gostaria de um cupom de desconto para o 1º ano (Starter / Standard / Plus).'
          : "Hi Kaio! I'm signing up for Google Workspace via the Gemini Playbook and would love a 1st-year discount code (Starter / Standard / Plus)."
      );
      onbDisc.href = `https://wa.me/${ADVISORY_CONFIG.whatsapp}?text=${msg}`;
    }
  }
  const onbAdv = document.getElementById('onboarding-advisory-promo-card');
  if (onbAdv) {
    onbAdv.classList.toggle('hidden', !isPaid);
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt('onb-adv-eyebrow', isPt ? `Consultoria Privada · ${ADVISORY_CONFIG.name}` : `Private Advisory · ${ADVISORY_CONFIG.name}`);
    setTxt('onb-adv-title', isPt ? 'Pronto para automatizar além dos prompts?' : 'Ready to automate beyond prompts?');
    setTxt('onb-adv-desc', isPt
      ? 'Você já conta com um plano pago do Google—vamos desenhar automações no Workspace, agentes de IA e fluxos sob medida para o seu negócio.'
      : 'You already have a paid Google AI plan—let’s design custom Workspace automations, AI agents, and team workflows tailored to your business.');
    setTxt('onb-adv-wa-label', isPt ? 'Falar no WhatsApp' : 'Chat on WhatsApp');
    setTxt('onb-adv-site-label', isPt ? 'Visitar kaioandrade.com' : 'Visit kaioandrade.com');
    const advWa = document.getElementById('onb-adv-wa');
    if (advWa && ADVISORY_CONFIG.whatsapp) {
      const msg = encodeURIComponent(
        isPt
          ? 'Olá Kaio! Já uso um plano pago do Google com o seu Gemini Playbook e gostaria de conversar sobre consultoria em IA & Automação para o meu negócio.'
          : "Hi Kaio! I'm using a paid Google plan with your Gemini Playbook and would love to discuss AI & Automation consulting for my business."
      );
      advWa.href = `https://wa.me/${ADVISORY_CONFIG.whatsapp}?text=${msg}`;
    }
    const advSite = document.getElementById('onb-adv-site');
    if (advSite && ADVISORY_CONFIG.website) advSite.href = ADVISORY_CONFIG.website;
  }
  const hideOn = Boolean(bridge?.state?.hideUnavailable);
  const menuSwitch = document.getElementById('menu-hide-unavailable-btn');
  const menuSwitchLabel = document.getElementById('menu-hide-unavailable-label');
  const menuTrack = document.getElementById('menu-hide-unavailable-track');
  const menuThumb = document.getElementById('menu-hide-unavailable-thumb');

  if (menuSwitchLabel) {
    menuSwitchLabel.textContent = isPt ? 'Ocultar fora do plano' : 'Hide unavailable';
  }
  if (menuSwitch) {
    menuSwitch.setAttribute('aria-checked', String(hideOn));
    menuSwitch.classList.toggle('opacity-50', isPaid);
    menuSwitch.title = isPaid
      ? (isPt ? 'Todos os workflows já estão incluídos no seu plano' : 'All workflows are already included in your plan')
      : (isPt ? 'Ocultar workflows exclusivos de planos pagos' : 'Hide workflows exclusive to paid plans');
  }
  if (menuTrack && menuThumb) {
    const activeVisual = hideOn && !isPaid;
    menuTrack.className = `relative inline-flex h-4 w-7 shrink-0 items-center rounded-full border transition-colors ${
      activeVisual ? 'bg-emerald-500/70 border-emerald-400/60' : 'bg-slate-700/80 border-white/10'
    }`;
    menuThumb.className = `inline-block h-3 w-3 rounded-full transition-transform ${
      activeVisual ? 'bg-white translate-x-3.5' : 'bg-slate-300 translate-x-0.5'
    }`;
  }

  const chip = document.getElementById('plan-filter-chip');
  const chipLabel = document.getElementById('plan-filter-chip-label');
  if (chip) {
    chip.classList.toggle('hidden', isPaid);
    chip.setAttribute('aria-pressed', String(hideOn));
    chip.className = `${isPaid ? 'hidden ' : ''}px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition inline-flex items-center gap-1.5 ${
      hideOn
        ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/45 shadow-sm'
        : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:text-white hover:border-amber-400/35'
    }`;
  }
  if (chipLabel) {
    chipLabel.textContent = isPt
      ? (hideOn ? 'Só do meu plano ✓' : 'Só do meu plano')
      : (hideOn ? 'My plan only ✓' : 'My plan only');
  }
}

function toggleHideUnavailable() {
  const bridge = window.__appBridge;
  if (!bridge) return;
  const plan = bridge.state.googlePlan || 'free';
  const isPaid = plan === 'ai_pro' || plan === 'workspace';
  const isPt = bridge.state.lang === 'pt';
  if (isPaid) {
    bridge.showToast?.(
      isPt
        ? 'Todos os workflows já estão incluídos no seu plano!'
        : 'All workflows are already included in your plan!'
    );
    return;
  }
  bridge.state.hideUnavailable = !bridge.state.hideUnavailable;
  bridge.saveState?.();
  applyGooglePlanUi();
  bridge.renderUseCases?.();
  bridge.showToast?.(
    bridge.state.hideUnavailable
      ? (isPt ? 'Exibindo apenas workflows do seu plano' : 'Showing only workflows included in your plan')
      : (isPt ? 'Exibindo todos os workflows' : 'Showing all workflows')
  );
}

function setGooglePlan(plan) {
  const bridge = window.__appBridge;
  if (!bridge) return;
  const valid = ['free', 'ai_pro', 'workspace'].includes(plan) ? plan : 'free';
  bridge.state.googlePlan = valid;
  bridge.state.accountType = valid === 'workspace' ? 'work' : 'personal';
  bridge.saveState?.();
  applyGooglePlanUi();
  bridge.renderUseCases?.();
  bridge.renderSetup?.();
  schedulePreferencesSync();

  const isPt = bridge.state.lang === 'pt';
  const planNames = isPt
    ? { free: 'Conta Gratuita', ai_pro: 'Google AI Pro', workspace: 'Google Workspace' }
    : { free: 'Free Account', ai_pro: 'Google AI Pro', workspace: 'Google Workspace' };
  bridge.showToast?.(
    isPt ? `Plano atualizado: ${planNames[valid]}` : `Plan updated: ${planNames[valid]}`
  );
}

// =========================================================================
// UI SYNC & RENDERING
// =========================================================================
function syncAuthCopy() {
  const isPt = window.__appBridge?.state?.lang === 'pt';
  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  set('auth-modal-eyebrow', ct('personalVault'));
  set('auth-modal-title', currentUser ? ct('authTitleIn') : ct('authTitleOut'));
  set('auth-signed-out-desc', ct('authDescOut'));
  set('auth-perk-1', ct('perk1'));
  set('auth-perk-2', ct('perk2'));
  set('auth-perk-3', ct('perk3'));
  set('auth-google-label', ct('continueGoogle'));
  set('auth-open-stack-label', ct('myStack'));
  set('auth-signout-label', ct('signOut'));
  set('stack-new-prompt-label', ct('newPrompt'));
  set('stack-share-link-label', ct('shareLink'));
  set('builder-saved-title', ct('savedBuilderTitle'));
  set('builder-saved-sub', ct('savedBuilderSub'));
  set('menu-font-size-label', isPt ? 'Tamanho' : 'Text Size');
  applyGooglePlanUi();
  syncAdvisorySection();
  window.__aiResearchApi?.syncUi?.();
}

function updateAuthButtons() {
  const pairs = [
    { avatar: 'header-auth-avatar', icon: 'header-auth-icon', label: 'header-auth-label' },
    { avatar: 'onboarding-auth-avatar', icon: 'onboarding-auth-icon', label: 'onboarding-auth-label' },
  ];
  const firstName = currentUser?.displayName
    ? currentUser.displayName.split(' ')[0]
    : (currentUser?.email ? currentUser.email.split('@')[0] : ct('account'));

  pairs.forEach(({ avatar, icon, label }) => {
    const avEl = document.getElementById(avatar);
    const icEl = document.getElementById(icon);
    const lbEl = document.getElementById(label);
    if (!lbEl) return;
    if (currentUser) {
      lbEl.textContent = firstName;
      if (avEl && currentUser.photoURL) {
        avEl.innerHTML = `<img src="${esc(currentUser.photoURL)}" alt="" class="w-full h-full object-cover" referrerpolicy="no-referrer" />`;
        avEl.classList.remove('hidden');
        if (icEl) icEl.classList.add('hidden');
      } else {
        if (avEl) avEl.classList.add('hidden');
        if (icEl) icEl.classList.remove('hidden');
      }
    } else {
      lbEl.textContent = ct('signIn');
      if (avEl) avEl.classList.add('hidden');
      if (icEl) icEl.classList.remove('hidden');
    }
  });

  const pill = document.getElementById('stack-cloud-pill');
  if (pill) {
    pill.classList.toggle('hidden', !currentUser);
    const span = pill.querySelector('span:last-child');
    if (span) span.textContent = ct('cloudSynced');
  }
  renderAuthModalState();
}

function renderAuthModalState() {
  const outPanel = document.getElementById('auth-signed-out-panel');
  const inPanel = document.getElementById('auth-signed-in-panel');
  if (!outPanel || !inPanel) return;

  if (currentUser) {
    outPanel.classList.add('hidden');
    inPanel.classList.remove('hidden');
    const av = document.getElementById('auth-profile-avatar');
    const nm = document.getElementById('auth-profile-name');
    const em = document.getElementById('auth-profile-email');
    const cnt = document.getElementById('auth-profile-count');
    if (av) {
      if (currentUser.photoURL) {
        av.innerHTML = `<img src="${esc(currentUser.photoURL)}" alt="" class="w-full h-full object-cover" referrerpolicy="no-referrer" />`;
      } else {
        av.textContent = (currentUser.displayName || currentUser.email || 'U').slice(0, 2).toUpperCase();
      }
    }
    if (nm) nm.textContent = currentUser.displayName || ct('account');
    if (em) em.textContent = currentUser.email || '';
    if (cnt) cnt.textContent = ct('syncedCount')(cloudPrompts.length);
  } else {
    inPanel.classList.add('hidden');
    outPanel.classList.remove('hidden');
  }
  syncAuthCopy();
}

function updateStackCountBadge() {
  const bridge = window.__appBridge;
  if (!bridge) return;
  const stackBtnLabel = document.getElementById('stack-btn-label');
  if (!stackBtnLabel) return;
  if (currentUser) {
    stackBtnLabel.textContent = `${bridge.t('myStack')} (${cloudPrompts.length})`;
  }
}

function syncPresetBookmarksFromCloud() {
  const bridge = window.__appBridge;
  if (!bridge || !currentUser) return;
  const presetMap = {};
  cloudPrompts.forEach((p) => {
    if (p.sourceWorkflowId) presetMap[p.sourceWorkflowId] = true;
  });
  bridge.state.savedStack = presetMap;
}

function renderBuilderSavedList() {
  const listEl = document.getElementById('builder-saved-list');
  const badgeEl = document.getElementById('builder-saved-badge');
  if (!listEl) return;
  syncAuthCopy();

  if (badgeEl) {
    if (currentUser) {
      badgeEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-medium bg-emerald-500/15 border border-emerald-400/25 text-emerald-300';
      badgeEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>${esc(ct('cloudSynced'))}</span>`;
    } else {
      badgeEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-medium bg-[#131b2c] border border-white/10 text-slate-300';
      badgeEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span><span>${esc(ct('signInToSync'))}</span>`;
    }
  }

  if (!currentUser) {
    listEl.innerHTML = `
      <div class="rounded-xl bg-[#090d16] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="text-xs text-slate-300 leading-relaxed">${esc(ct('savedBuilderEmptySignedOut'))}</p>
        <button type="button" data-cloud-signin-cta class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold gemini-gradient shrink-0 transition">
          <i data-lucide="user-round" class="w-3.5 h-3.5"></i>
          <span>${esc(ct('signIn'))}</span>
        </button>
      </div>`;
    listEl.querySelector('[data-cloud-signin-cta]')?.addEventListener('click', openAuthModal);
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const builderItems = cloudPrompts.filter((p) => p.source === 'builder');
  if (!builderItems.length) {
    listEl.innerHTML = `<div class="rounded-xl bg-[#090d16] border border-white/10 p-4 text-center text-xs text-slate-400">${esc(ct('savedBuilderEmptySignedIn'))}</div>`;
    return;
  }

  listEl.innerHTML = builderItems.map((item) => {
    const isEditing = editingBuilderDocId === item.id;
    if (isEditing) {
      return `
        <div class="rounded-xl bg-[#090d16] border border-indigo-400/45 p-3.5 space-y-2.5 fade-in">
          <input type="text" maxlength="200" data-b-edit-title="${esc(item.id)}" value="${esc(item.title)}" placeholder="${esc(ct('titlePlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs font-semibold text-white focus:outline-none focus:border-indigo-400/70" />
          <textarea rows="4" maxlength="5000" data-b-edit-prompt="${esc(item.id)}" placeholder="${esc(ct('promptPlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-indigo-400/70 resize-y">${esc(item.prompt)}</textarea>
          <input type="text" maxlength="240" data-b-edit-tags="${esc(item.id)}" value="${esc((item.tags || []).join(', '))}" placeholder="${esc(ct('tagsPlaceholder'))}" class="w-full px-3 py-1.5 rounded-lg bg-[#131b2c] border border-white/10 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-400/70" />
          <div class="flex items-center justify-end gap-2">
            <button type="button" data-b-cancel-edit="${esc(item.id)}" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#131b2c] border border-white/10 text-slate-300 hover:text-white transition">${esc(ct('cancel'))}</button>
            <button type="button" data-b-save-edit="${esc(item.id)}" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold gemini-gradient transition">${esc(ct('saveChanges'))}</button>
          </div>
        </div>`;
    }
    const resolved = resolveTemplateVars(item.id, item.prompt);
    const varInputs = renderVarInputsHtml(item.id, item.prompt, 'b');
    return `
      <div class="rounded-xl bg-[#090d16] border border-white/10 hover:border-indigo-400/30 p-3.5 space-y-2 transition">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-semibold text-white truncate">${esc(item.title)}</div>
            ${(item.tags && item.tags.length) ? `<div class="flex flex-wrap gap-1 mt-1">${item.tags.map((tg) => `<span class="px-1.5 py-0.5 rounded text-[9.5px] bg-indigo-500/10 text-indigo-300 border border-indigo-400/20">#${esc(tg)}</span>`).join('')}</div>` : ''}
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-b-edit="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-200 hover:bg-white/5 transition" title="${esc(ct('edit'))}"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
            <button type="button" data-b-copy="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition" title="${esc(ct('copy'))}"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
            <button type="button" data-b-launch="${esc(item.id)}" class="p-1.5 rounded-lg text-indigo-300 hover:text-indigo-200 hover:bg-white/5 transition" title="${esc(ct('runGemini'))}"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></button>
            <button type="button" data-b-del="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-white/5 transition" title="Delete"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </div>
        </div>
        ${varInputs}
        <p data-b-preview="${esc(item.id)}" class="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">${esc(resolved)}</p>
      </div>`;
  }).join('');

  listEl.querySelectorAll('[data-b-var-doc]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const id = inp.dataset.bVarDoc;
      const key = inp.dataset.bVarKey;
      if (!liveVarValues[id]) liveVarValues[id] = {};
      liveVarValues[id][key] = inp.value;
      const item = cloudPrompts.find((x) => x.id === id);
      const preview = listEl.querySelector(`[data-b-preview="${CSS.escape(id)}"]`);
      if (item && preview) preview.textContent = resolveTemplateVars(id, item.prompt);
    });
  });
  listEl.querySelectorAll('[data-b-edit]').forEach((btn) => {
    btn.addEventListener('click', () => { editingBuilderDocId = btn.dataset.bEdit; renderBuilderSavedList(); });
  });
  listEl.querySelectorAll('[data-b-cancel-edit]').forEach((btn) => {
    btn.addEventListener('click', () => { editingBuilderDocId = null; renderBuilderSavedList(); });
  });
  listEl.querySelectorAll('[data-b-save-edit]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.bSaveEdit;
      const tInput = listEl.querySelector(`[data-b-edit-title="${CSS.escape(id)}"]`);
      const pInput = listEl.querySelector(`[data-b-edit-prompt="${CSS.escape(id)}"]`);
      const tgInput = listEl.querySelector(`[data-b-edit-tags="${CSS.escape(id)}"]`);
      const ok = await updateCloudPrompt(id, { title: tInput?.value, prompt: pInput?.value, tags: tgInput?.value });
      if (ok) {
        editingBuilderDocId = null;
        window.__appBridge?.showToast(ct('toastUpdatedCloud'));
        renderBuilderSavedList();
      }
    });
  });
  listEl.querySelectorAll('[data-b-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.bCopy);
      if (item) window.__appBridge?.copyText(resolveTemplateVars(item.id, item.prompt), window.__appBridge.t('toastPromptCopied'));
    });
  });
  listEl.querySelectorAll('[data-b-launch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.bLaunch);
      if (item) {
        window.__appBridge?.copyText(resolveTemplateVars(item.id, item.prompt), window.__appBridge.t('toastOpenGemini'));
        window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
      }
    });
  });
  listEl.querySelectorAll('[data-b-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await deleteCloudPrompt(btn.dataset.bDel);
      if (ok) window.__appBridge?.showToast(ct('toastDeletedCloud'));
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

function renderCloudStackModal() {
  const bridge = window.__appBridge;
  const body = document.getElementById('stack-modal-body');
  if (!bridge || !body) return;
  syncAuthCopy();

  if (!currentUser) {
    bridge.openStackModal();
    const banner = document.createElement('div');
    banner.className = 'rounded-xl bg-indigo-500/10 border border-indigo-400/25 px-3.5 py-2.5 flex items-center justify-between gap-3';
    banner.innerHTML = `
      <span class="text-xs text-indigo-100 leading-snug">${esc(ct('stackGuestBanner'))}</span>
      <button type="button" data-stack-signin class="px-3 py-1.5 rounded-lg text-[11px] font-semibold gemini-gradient shrink-0 transition">${esc(ct('signIn'))}</button>
    `;
    banner.querySelector('[data-stack-signin]')?.addEventListener('click', () => {
      document.getElementById('stack-modal').classList.add('hidden');
      openAuthModal();
    });
    body.prepend(banner);
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const shareBannerHtml = activeShareId ? `
    <div class="rounded-xl bg-indigo-500/10 border border-indigo-400/30 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
      <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-200">
        <i data-lucide="link-2" class="w-3.5 h-3.5"></i>
        <span>${esc(ct('activeShareBanner'))}</span>
      </span>
      <div class="flex items-center gap-1.5">
        <button type="button" id="stack-copy-share-url" class="px-2.5 py-1 rounded-lg text-[10.5px] font-semibold gemini-gradient transition">${esc(ct('copyLink'))}</button>
        <button type="button" id="stack-revoke-share" class="px-2.5 py-1 rounded-lg text-[10.5px] font-medium bg-[#131b2c] border border-white/10 text-slate-300 hover:text-rose-300 transition">${esc(ct('revoke'))}</button>
      </div>
    </div>` : '';

  const newFormHtml = creatingNewInStack ? `
    <div class="rounded-xl bg-[#090d16] border border-indigo-400/45 p-3.5 space-y-2.5 fade-in">
      <div class="text-[10.5px] font-semibold uppercase tracking-wider text-indigo-300">${esc(ct('newPromptHeader'))}</div>
      <input id="stack-new-title" type="text" maxlength="200" placeholder="${esc(ct('titlePlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs font-semibold text-white focus:outline-none focus:border-indigo-400/70" />
      <textarea id="stack-new-prompt" rows="4" maxlength="5000" placeholder="${esc(ct('promptPlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-indigo-400/70 resize-y"></textarea>
      <input id="stack-new-tags" type="text" maxlength="240" placeholder="${esc(ct('tagsPlaceholder'))}" class="w-full px-3 py-1.5 rounded-lg bg-[#131b2c] border border-white/10 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-400/70" />
      <div class="flex items-center justify-end gap-2">
        <button type="button" id="stack-new-cancel" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#131b2c] border border-white/10 text-slate-300 hover:text-white transition">${esc(ct('cancel'))}</button>
        <button type="button" id="stack-new-save" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold gemini-gradient transition">${esc(ct('saveToVault'))}</button>
      </div>
    </div>` : '';

  if (!cloudPrompts.length) {
    body.innerHTML = shareBannerHtml + newFormHtml + `<div class="rounded-xl bg-[#090d16] border border-white/10 p-6 text-center text-xs text-slate-400">${bridge.t('stackEmpty')}</div>`;
  } else {
    const activeCount = cloudPrompts.filter((p) => Boolean(p.activated)).length;
    const pct = Math.round((activeCount / cloudPrompts.length) * 100);
    const allTags = Array.from(new Set(cloudPrompts.flatMap((p) => Array.isArray(p.tags) ? p.tags : []))).slice(0, 12);

    const qLower = stackSearchQuery.trim().toLowerCase();
    const visibleItems = cloudPrompts.filter((p) => {
      if (stackSourceFilter !== 'all' && p.source !== stackSourceFilter) return false;
      if (stackTagFilter && !(Array.isArray(p.tags) && p.tags.includes(stackTagFilter))) return false;
      if (!qLower) return true;
      const hay = `${p.title} ${p.prompt} ${(p.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(qLower);
    });

    const summaryBar = `
      <div class="rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-3 py-2.5 space-y-1.5">
        <div class="flex items-center justify-between text-xs font-semibold text-emerald-200">
          <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>${bridge.t('turnedOnCount')(activeCount, cloudPrompts.length)}</span>
          <span class="text-[10.5px] font-medium text-emerald-300/90">${esc(ct('cloudSynced'))}</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full bg-emerald-400 rounded-full transition-all duration-300" style="width:${pct}%"></div>
        </div>
      </div>`;

    const controlsBar = `
      <div class="space-y-2">
        <div class="relative">
          <i data-lucide="search" class="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input id="stack-search-input" type="search" value="${esc(stackSearchQuery)}" placeholder="${esc(ct('searchStackPlaceholder'))}" class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#090d16] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400/70 transition" />
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${['all', 'preset', 'builder', 'custom'].map((src) => {
            const lbl = src === 'all' ? ct('filterAll') : src === 'preset' ? ct('badgePreset') : src === 'builder' ? ct('badgeBuilder') : ct('badgeCustom');
            const isAct = stackSourceFilter === src;
            return `<button type="button" data-stack-src="${src}" class="px-2.5 py-1 rounded-full text-[10.5px] font-semibold transition ${isAct ? 'gemini-gradient' : 'bg-[#131b2c] border border-white/10 text-slate-300 hover:text-white'}">${esc(lbl)}</button>`;
          }).join('')}
          ${allTags.map((tg) => {
            const isAct = stackTagFilter === tg;
            return `<button type="button" data-stack-tag="${esc(tg)}" class="px-2 py-0.5 rounded-full text-[10px] font-medium transition ${isAct ? 'bg-indigo-500/25 border border-indigo-400/60 text-indigo-200' : 'bg-[#090d16] border border-white/10 text-slate-400 hover:text-indigo-200'}">#${esc(tg)}</button>`;
          }).join('')}
        </div>
      </div>`;

    const cardsHtml = visibleItems.length ? visibleItems.map((item) => {
      const isOn = Boolean(item.activated);
      const isEditing = editingStackDocId === item.id;
      const badgeLabel = item.source === 'builder' ? ct('badgeBuilder') : item.source === 'preset' ? ct('badgePreset') : ct('badgeCustom');
      const canReset = Boolean(item.originalPrompt && item.originalPrompt !== item.prompt);

      if (isEditing) {
        return `
          <div class="rounded-xl bg-[#090d16] border border-indigo-400/45 p-3.5 space-y-2.5 fade-in">
            <input type="text" maxlength="200" data-s-edit-title="${esc(item.id)}" value="${esc(item.title)}" placeholder="${esc(ct('titlePlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs font-semibold text-white focus:outline-none focus:border-indigo-400/70" />
            <textarea rows="4" maxlength="5000" data-s-edit-prompt="${esc(item.id)}" placeholder="${esc(ct('promptPlaceholder'))}" class="w-full px-3 py-2 rounded-lg bg-[#131b2c] border border-white/10 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-indigo-400/70 resize-y">${esc(item.prompt)}</textarea>
            <input type="text" maxlength="240" data-s-edit-tags="${esc(item.id)}" value="${esc((item.tags || []).join(', '))}" placeholder="${esc(ct('tagsPlaceholder'))}" class="w-full px-3 py-1.5 rounded-lg bg-[#131b2c] border border-white/10 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-400/70" />
            <div class="flex flex-wrap items-center justify-between gap-2">
              ${item.originalPrompt ? `<button type="button" data-s-reset-orig="${esc(item.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-amber-300 hover:bg-amber-500/10 transition">${esc(ct('resetOriginal'))}</button>` : '<span></span>'}
              <div class="flex items-center gap-2">
                <button type="button" data-s-cancel-edit="${esc(item.id)}" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#131b2c] border border-white/10 text-slate-300 hover:text-white transition">${esc(ct('cancel'))}</button>
                <button type="button" data-s-save-edit="${esc(item.id)}" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold gemini-gradient transition">${esc(ct('saveChanges'))}</button>
              </div>
            </div>
          </div>`;
      }

      const resolved = resolveTemplateVars(item.id, item.prompt);
      const varInputs = renderVarInputsHtml(item.id, item.prompt, 's');

      return `
        <div class="rounded-xl bg-[#090d16] border ${isOn ? 'border-emerald-400/35' : 'border-white/10'} p-3.5 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <button type="button" data-s-toggle-act="${esc(item.id)}" class="flex items-start gap-2 text-left min-w-0">
              <span class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isOn ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-600 text-transparent'}"><i data-lucide="check" class="w-3 h-3"></i></span>
              <span class="text-xs font-semibold ${isOn ? 'text-emerald-200 line-through decoration-emerald-400/50' : 'text-white'}">
                <span class="text-[10px] font-medium text-indigo-300 mr-1.5">[${esc(badgeLabel)}]</span>${esc(item.title)}
              </span>
            </button>
            <div class="flex items-center gap-0.5 shrink-0">
              ${canReset ? `<button type="button" data-s-reset-orig="${esc(item.id)}" class="p-1.5 rounded-lg text-amber-300/80 hover:text-amber-200 hover:bg-white/5 transition" title="${esc(ct('resetOriginal'))}"><i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i></button>` : ''}
              <button type="button" data-s-edit="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-200 hover:bg-white/5 transition" title="${esc(ct('edit'))}"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
              <button type="button" data-s-copy="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition" title="${esc(ct('copy'))}"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
              <button type="button" data-s-launch="${esc(item.id)}" class="p-1.5 rounded-lg text-indigo-300 hover:text-indigo-200 hover:bg-white/5 transition" title="${esc(ct('runGemini'))}"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></button>
              <button type="button" data-s-del="${esc(item.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-white/5 transition" title="Remove"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
            </div>
          </div>
          ${(item.tags && item.tags.length) ? `<div class="flex flex-wrap gap-1 pl-6">${item.tags.map((tg) => `<span class="px-1.5 py-0.5 rounded text-[9.5px] bg-indigo-500/10 text-indigo-300 border border-indigo-400/20">#${esc(tg)}</span>`).join('')}</div>` : ''}
          ${varInputs}
          <p data-s-preview="${esc(item.id)}" class="text-[11.5px] text-slate-300 leading-relaxed pl-6 whitespace-pre-wrap">${esc(resolved)}</p>
        </div>`;
    }).join('') : `<div class="rounded-xl bg-[#090d16] border border-white/10 p-5 text-center text-xs text-slate-400">${esc(ct('noStackMatches'))}</div>`;

    body.innerHTML = shareBannerHtml + newFormHtml + summaryBar + controlsBar + cardsHtml;
  }

  body.querySelector('#stack-copy-share-url')?.addEventListener('click', () => {
    if (!activeShareId) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?stack=${encodeURIComponent(activeShareId)}`;
    bridge.copyText(shareUrl, ct('toastShareCreated'));
  });
  body.querySelector('#stack-revoke-share')?.addEventListener('click', revokeSharedStack);

  const searchInp = body.querySelector('#stack-search-input');
  if (searchInp) {
    searchInp.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      stackSearchQuery = e.target.value;
      renderCloudStackModal();
      const refreshed = document.getElementById('stack-search-input');
      if (refreshed) { refreshed.focus(); refreshed.setSelectionRange(pos, pos); }
    });
  }
  body.querySelectorAll('[data-stack-src]').forEach((btn) => {
    btn.addEventListener('click', () => { stackSourceFilter = btn.dataset.stackSrc; renderCloudStackModal(); });
  });
  body.querySelectorAll('[data-stack-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stackTagFilter = stackTagFilter === btn.dataset.stackTag ? '' : btn.dataset.stackTag;
      renderCloudStackModal();
    });
  });

  body.querySelector('#stack-new-cancel')?.addEventListener('click', () => {
    creatingNewInStack = false;
    renderCloudStackModal();
  });
  body.querySelector('#stack-new-save')?.addEventListener('click', async () => {
    const title = body.querySelector('#stack-new-title')?.value;
    const prompt = body.querySelector('#stack-new-prompt')?.value;
    const tags = body.querySelector('#stack-new-tags')?.value;
    const id = await createCloudPrompt({
      title,
      prompt,
      tags,
      source: 'custom',
      professionId: bridge.state.professionId || '',
    });
    if (id) {
      creatingNewInStack = false;
      bridge.showToast(ct('toastSavedCloud'));
    }
  });

  body.querySelectorAll('[data-s-var-doc]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const id = inp.dataset.sVarDoc;
      const key = inp.dataset.sVarKey;
      if (!liveVarValues[id]) liveVarValues[id] = {};
      liveVarValues[id][key] = inp.value;
      const item = cloudPrompts.find((x) => x.id === id);
      const preview = body.querySelector(`[data-s-preview="${CSS.escape(id)}"]`);
      if (item && preview) preview.textContent = resolveTemplateVars(id, item.prompt);
    });
  });
  body.querySelectorAll('[data-s-toggle-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.sToggleAct);
      if (item) await updateCloudPrompt(item.id, { activated: !item.activated });
    });
  });
  body.querySelectorAll('[data-s-edit]').forEach((btn) => {
    btn.addEventListener('click', () => { editingStackDocId = btn.dataset.sEdit; renderCloudStackModal(); });
  });
  body.querySelectorAll('[data-s-cancel-edit]').forEach((btn) => {
    btn.addEventListener('click', () => { editingStackDocId = null; renderCloudStackModal(); });
  });
  body.querySelectorAll('[data-s-reset-orig]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.sResetOrig);
      if (item && item.originalPrompt) {
        const ok = await updateCloudPrompt(item.id, { prompt: item.originalPrompt });
        if (ok) {
          editingStackDocId = null;
          bridge.showToast(ct('toastUpdatedCloud'));
        }
      }
    });
  });
  body.querySelectorAll('[data-s-save-edit]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.sSaveEdit;
      const tInput = body.querySelector(`[data-s-edit-title="${CSS.escape(id)}"]`);
      const pInput = body.querySelector(`[data-s-edit-prompt="${CSS.escape(id)}"]`);
      const tgInput = body.querySelector(`[data-s-edit-tags="${CSS.escape(id)}"]`);
      const ok = await updateCloudPrompt(id, { title: tInput?.value, prompt: pInput?.value, tags: tgInput?.value });
      if (ok) {
        editingStackDocId = null;
        bridge.showToast(ct('toastUpdatedCloud'));
      }
    });
  });
  body.querySelectorAll('[data-s-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.sCopy);
      if (item) bridge.copyText(resolveTemplateVars(item.id, item.prompt), bridge.t('toastPromptCopied'));
    });
  });
  body.querySelectorAll('[data-s-launch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = cloudPrompts.find((x) => x.id === btn.dataset.sLaunch);
      if (item) {
        bridge.copyText(resolveTemplateVars(item.id, item.prompt), bridge.t('toastOpenGemini'));
        window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
      }
    });
  });
  body.querySelectorAll('[data-s-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await deleteCloudPrompt(btn.dataset.sDel);
      if (ok) bridge.showToast(ct('toastDeletedCloud'));
    });
  });

  document.getElementById('stack-modal')?.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function buildCloudBundleText() {
  const bridge = window.__appBridge;
  if (!bridge) return '';
  if (!currentUser) return bridge.buildStackBundleText();
  const role = bridge.getProfessionDisplayName() || 'Personal Vault';
  const steps = bridge.SETUP_STEPS[bridge.state.lang][bridge.state.accountType];
  const checklist = steps.map((s, i) => `${bridge.state.completedSteps[`${bridge.state.accountType}_${s.id}`] ? '[x]' : '[ ]'} ${bridge.t('stepLabel')(i + 1)}: ${s.title}`).join('\n');
  const itemsText = cloudPrompts.map((p) => `• [${p.source.toUpperCase()}] ${p.title}\n  ${resolveTemplateVars(p.id, p.prompt)}`).join('\n\n');
  return `Gemini × Google Workspace — ${role}\n\nSETUP CHECKLIST:\n${checklist}\n\nSAVED PROMPTS (${cloudPrompts.length}):\n${itemsText || '(None saved yet)'}`;
}

async function migrateLocalStackIfAny(user, existingCloudItems) {
  const bridge = window.__appBridge;
  if (!bridge || !user || syncedGuestStackForUid === user.uid) return;
  syncedGuestStackForUid = user.uid;
  const localIds = Object.keys(bridge.state.savedStack || {}).filter((k) => Boolean(bridge.state.savedStack[k]));
  if (!localIds.length) return;
  const allWfs = bridge.getCurrentWorkflows();
  for (const wfId of localIds) {
    if (existingCloudItems.some((p) => p.sourceWorkflowId === wfId)) continue;
    const wf = allWfs.find((w) => w.id === wfId);
    if (!wf) continue;
    const resolved = bridge.resolvePrompt(wf);
    await createCloudPrompt({
      title: wf.title,
      prompt: resolved,
      originalPrompt: resolved,
      source: 'preset',
      sourceWorkflowId: wf.id,
      professionId: bridge.state.professionId || '',
      apps: wf.apps || [],
    });
  }
}

function wireUiInteractions() {
  const bridge = window.__appBridge;
  if (!bridge) return;

  // Auth modal triggers
  ['header-auth-btn', 'onboarding-auth-btn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', openAuthModal);
  });
  document.getElementById('close-auth-btn')?.addEventListener('click', closeAuthModal);
  document.getElementById('auth-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'auth-modal') closeAuthModal();
  });
  document.getElementById('auth-google-btn')?.addEventListener('click', doGoogleSignIn);
  document.getElementById('auth-signout-btn')?.addEventListener('click', async () => {
    if (!auth) return;
    await signOut(auth);
    closeAuthModal();
    bridge.showToast(ct('toastSignedOut'));
  });
  document.getElementById('auth-open-stack-btn')?.addEventListener('click', () => {
    closeAuthModal();
    renderCloudStackModal();
  });

  // Shared stack modal close handlers
  document.getElementById('close-shared-stack-btn')?.addEventListener('click', () => {
    document.getElementById('shared-stack-modal')?.classList.add('hidden');
  });
  document.getElementById('shared-stack-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'shared-stack-modal') document.getElementById('shared-stack-modal').classList.add('hidden');
  });

  // Paid Plan info modal
  const openPaidPlanModal = (wfId) => {
    activePaidModalWfId = wfId;
    const wf = bridge.getCurrentWorkflows().find((w) => w.id === wfId);
    const cloudDoc = !wf ? cloudPrompts.find((p) => p.id === wfId || p.sourceWorkflowId === wfId) : null;
    const isPt = bridge.state.lang === 'pt';
    const isAtt = Boolean(wfId && String(wfId).includes('auto-att'));
    const plan = bridge.state.googlePlan || 'free';
    const isPaid = plan === 'ai_pro' || plan === 'workspace';
    const planLabel = plan === 'workspace' ? 'Google Workspace' : 'Google AI Pro';
    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    const badgeEl = document.getElementById('paid-modal-badge');
    if (badgeEl) {
      const googleG = `<svg viewBox="0 0 24 24" class="w-3 h-3 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.1z"/><path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.97 6.72-4.97z"/></svg>`;
      badgeEl.className = `${isPaid ? 'badge-plan-included' : 'badge-paid-plan'} inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider mb-2`;
      badgeEl.innerHTML = `${isPaid ? '<i data-lucide="check-circle-2" class="w-3 h-3"></i>' : googleG}<span id="paid-modal-eyebrow">${
        isPaid
          ? (isPt ? `Incluído · ${planLabel}` : `Included · ${planLabel}`)
          : (isPt ? 'Plano Pago do Google' : 'Google Paid Plan')
      }</span>`;
    }

    const wfLabel = wf
      ? `${wf.title}${wf.trigger ? ` · ${wf.trigger}` : ''}`
      : (cloudDoc ? cloudDoc.title : '');
    const wfNameEl = document.getElementById('paid-modal-wf-name');
    if (wfNameEl) {
      wfNameEl.textContent = wfLabel;
      wfNameEl.classList.toggle('hidden', !wfLabel);
    }

    if (isPaid) {
      set(
        'paid-modal-title',
        isPt ? 'Disponível no seu plano!' : 'Available on your plan!'
      );
      set(
        'paid-modal-body',
        isPt
          ? `Com o seu plano ${planLabel}, você pode configurar este fluxo como uma Ação Agendada (Scheduled Action) no Gemini para rodar automaticamente no seu Gmail, Agenda e Drive.`
          : `With your ${planLabel} plan, you can set up this workflow as a Gemini Scheduled Action to run automatically across your Gmail, Calendar, and Drive.`
      );
      set(
        'paid-modal-tip',
        isPt
          ? (plan === 'workspace'
            ? 'Dica: em contas Google Workspace, confirme que o administrador liberou o app Gemini e as extensões do Workspace na sua organização.'
            : 'Dica: abra o Gemini, cole o prompt e peça para executá-lo na frequência desejada (ex: "todo dia útil às 8h").')
          : (plan === 'workspace'
            ? 'Tip: on Google Workspace accounts, make sure your admin has enabled Gemini and Workspace extensions for your organization.'
            : 'Tip: open Gemini, paste the prompt, and ask it to run on your preferred schedule (e.g. "every weekday at 8am").')
      );
      set('paid-modal-ok-btn', isPt ? 'Fechar' : 'Close');
    } else if (isPt) {
      set('paid-modal-title', 'Por que isso exige um plano pago do Google?');
      set(
        'paid-modal-body',
        isAtt
          ? 'Este workflow usa Ações Agendadas (Scheduled Actions) do Gemini para rodar automaticamente em horários recorrentes e verificar e-mails com anexos — um recurso exclusivo de planos pagos do Google (Google AI Pro / Ultra ou Google Workspace qualificado).'
          : 'Este workflow usa Ações Agendadas (Scheduled Actions) do Gemini para executar automaticamente em dias e horários recorrentes no seu Gmail, Agenda e Drive — um recurso exclusivo de planos pagos do Google (Google AI Pro / Ultra ou Google Workspace qualificado).'
      );
      set('paid-modal-tip', 'Este guia é 100% gratuito: mesmo em uma conta gratuita do Google, você ainda pode copiar este prompt e colar manualmente no Gemini sempre que precisar.');
      set('paid-modal-ok-btn', 'Entendi');
    } else {
      set('paid-modal-title', 'Why does this require a paid Google plan?');
      set(
        'paid-modal-body',
        isAtt
          ? 'This workflow relies on Gemini Scheduled Actions to run automatically on a recurring schedule and scan emails with attachments — a capability exclusive to paid Google plans (Google AI Pro / Ultra or qualifying Google Workspace).'
          : 'This workflow relies on Gemini Scheduled Actions to run automatically on recurring days and times across your Gmail, Calendar, and Drive — a capability exclusive to paid Google plans (Google AI Pro / Ultra or qualifying Google Workspace).'
      );
      set('paid-modal-tip', 'This playbook is 100% free: even on a free Google account, you can still copy this prompt and run it manually in Gemini whenever you need it.');
      set('paid-modal-ok-btn', 'Got it');
    }

    applyGooglePlanUi();
    document.getElementById('paid-plan-modal')?.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  };

  const closePaidPlanModal = () => {
    activePaidModalWfId = null;
    document.getElementById('paid-plan-modal')?.classList.add('hidden');
  };
  document.getElementById('close-paid-modal-btn')?.addEventListener('click', closePaidPlanModal);
  document.getElementById('paid-modal-ok-btn')?.addEventListener('click', closePaidPlanModal);
  document.getElementById('paid-plan-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'paid-plan-modal') closePaidPlanModal();
  });

  // Wire Google Plan selector buttons (both in settings menu and inside Paid Plan modal)
  document.querySelectorAll('.google-plan-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setGooglePlan(btn.dataset.googlePlan);
      const modal = document.getElementById('paid-plan-modal');
      if (modal && !modal.classList.contains('hidden') && activePaidModalWfId) {
        openPaidPlanModal(activePaidModalWfId);
      }
    });
  });
  document.getElementById('menu-hide-unavailable-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleHideUnavailable();
  });
  document.getElementById('plan-filter-chip')?.addEventListener('click', () => {
    toggleHideUnavailable();
  });
  applyGooglePlanUi();

  document.getElementById('use-cases-container')?.addEventListener('click', (e) => {
    const badge = e.target.closest('[data-paid-info-wf]');
    if (!badge) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    openPaidPlanModal(badge.dataset.paidInfoWf);
  }, true);
  document.getElementById('use-cases-container')?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const badge = e.target.closest('[data-paid-info-wf]');
    if (!badge) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    openPaidPlanModal(badge.dataset.paidInfoWf);
  }, true);

  // Capture-phase intercept for My Stack button
  document.getElementById('open-stack-btn')?.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    creatingNewInStack = false;
    editingStackDocId = null;
    renderCloudStackModal();
  }, true);

  // New Prompt & Share Link buttons inside Stack modal
  document.getElementById('stack-new-prompt-btn')?.addEventListener('click', async () => {
    if (!currentUser) {
      const user = await doGoogleSignIn();
      if (!user) return;
    }
    creatingNewInStack = true;
    editingStackDocId = null;
    renderCloudStackModal();
  });
  document.getElementById('stack-share-link-btn')?.addEventListener('click', publishSharedStack);

  // Copy Bundle & Download .txt use cloud prompts when signed in
  document.getElementById('stack-copy-bundle-btn')?.addEventListener('click', (e) => {
    if (!currentUser) return;
    e.stopImmediatePropagation();
    bridge.copyText(buildCloudBundleText(), bridge.t('toastBundleCopied'));
  }, true);
  document.getElementById('stack-download-txt-btn')?.addEventListener('click', (e) => {
    if (!currentUser) return;
    e.stopImmediatePropagation();
    bridge.triggerDownload('gemini-automation-stack.txt', buildCloudBundleText(), 'text/plain;charset=utf-8');
  }, true);

  // Prompt Builder "Save to My Stack"
  document.getElementById('builder-save-stack-btn')?.addEventListener('click', async (e) => {
    e.stopImmediatePropagation();
    const prompt = bridge.buildDynamicPrompt();
    const topic = document.getElementById('builder-topic')?.value.trim() || bridge.getProfessionDisplayName() || 'Builder Prompt';
    const apps = Object.keys(bridge.state.builderApps || {}).filter((k) => bridge.state.builderApps[k]);
    const id = await createCloudPrompt({
      title: topic,
      prompt,
      source: 'builder',
      professionId: bridge.state.professionId || '',
      apps,
    });
    if (id) bridge.showToast(ct('toastSavedCloud'));
  }, true);

  // Auto-keep generated prompt when signed-in user clicks "Copy & Open Gemini" in Prompt Builder
  document.getElementById('builder-launch-btn')?.addEventListener('click', async () => {
    if (!currentUser) return;
    const prompt = bridge.buildDynamicPrompt();
    const alreadySaved = cloudPrompts.some((p) => p.source === 'builder' && p.prompt.trim() === prompt.trim());
    if (!alreadySaved) {
      const topic = document.getElementById('builder-topic')?.value.trim() || bridge.getProfessionDisplayName() || 'Builder Prompt';
      const apps = Object.keys(bridge.state.builderApps || {}).filter((k) => bridge.state.builderApps[k]);
      await createCloudPrompt({
        title: topic,
        prompt,
        source: 'builder',
        professionId: bridge.state.professionId || '',
        apps,
      });
    }
  });

  // Bookmark toggle on cards (only when signed in; guests build local stacks without login)
  document.getElementById('use-cases-container')?.addEventListener('click', async (e) => {
    if (!currentUser) return;
    const btn = e.target.closest('[data-bookmark-wf]');
    if (!btn) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    const wfId = btn.dataset.bookmarkWf;
    const wf = bridge.getCurrentWorkflows().find((w) => w.id === wfId);
    if (!wf) return;

    const existing = cloudPrompts.find((p) => p.sourceWorkflowId === wfId);
    if (existing) {
      const ok = await deleteCloudPrompt(existing.id);
      if (ok) bridge.showToast(bridge.t('toastRemovedStack'));
    } else {
      const resolved = bridge.resolvePrompt(wf);
      const id = await createCloudPrompt({
        title: wf.title,
        prompt: resolved,
        originalPrompt: resolved,
        source: 'preset',
        sourceWorkflowId: wf.id,
        professionId: bridge.state.professionId || '',
        apps: wf.apps || [],
      });
      if (id) bridge.showToast(ct('toastSavedCloud'));
    }
  }, true);

  // "+ Auto-Pilot Pack" (only when signed in; guests add locally without login)
  document.getElementById('add-autopack-btn')?.addEventListener('click', async (e) => {
    const myColId = bridge.MY_COLLECTION_ID || 'my-collection';
    if (!currentUser || bridge.state.professionId === myColId) return;
    e.stopImmediatePropagation();
    const autos = bridge.getCurrentWorkflows().filter((w) => w.mode === 'auto');
    let added = 0;
    for (const wf of autos) {
      if (!cloudPrompts.some((p) => p.sourceWorkflowId === wf.id)) {
        const resolved = bridge.resolvePrompt(wf);
        await createCloudPrompt({
          title: wf.title,
          prompt: resolved,
          originalPrompt: resolved,
          source: 'preset',
          sourceWorkflowId: wf.id,
          professionId: bridge.state.professionId || '',
          apps: wf.apps || [],
        });
        added += 1;
      }
    }
    bridge.showToast(bridge.t('toastAutoPackAdded')(added || autos.length));
  }, true);

  // Sync profile/setup/var changes to Firestore whenever user interacts with those controls
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle-step], .acct-btn, .prof-card, #header-theme-btn, #onboarding-theme-btn, .lang-btn, #reset-setup-btn')) {
      schedulePreferencesSync();
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target.classList?.contains('wf-var-input')) {
      schedulePreferencesSync();
    }
  });

  // Sync language copy when EN/PT buttons are clicked
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        syncAuthCopy();
        updateAuthButtons();
        renderBuilderSavedList();
      }, 0);
    });
  });

  syncAuthCopy();
  updateAuthButtons();
  renderBuilderSavedList();
}

async function initFirebase() {
  try {
    const res = await fetch('/firebase-applet-config.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const cfg = await res.json();
    const app = initializeApp(cfg);
    auth = getAuth(app);
    db = getFirestore(app, cfg.firestoreDatabaseId);

    // Check if opened via ?stack=<shareId> (works for both guests and signed-in users)
    checkIncomingSharedStack();

    let autoOpenedPinnedCollection = false;

    onAuthStateChanged(auth, (user) => {
      if (unsubPrompts) {
        unsubPrompts();
        unsubPrompts = null;
      }
      currentUser = user;
      cloudPrompts = [];
      activeShareId = null;
      editingStackDocId = null;
      editingBuilderDocId = null;
      creatingNewInStack = false;
      autoOpenedPinnedCollection = false;
      updateAuthButtons();
      syncOwnerConsoleUi();
      sendTelemetryPing('auth_change');
      renderBuilderSavedList();

      const bridge = window.__appBridge;
      const myColId = bridge?.MY_COLLECTION_ID || 'my-collection';

      if (!user) {
        syncedGuestStackForUid = null;
        closeOwnerStatsModal();
        if (bridge?.state?.professionId === myColId) {
          bridge.state.professionId = null;
          bridge.saveState?.();
          bridge.showOnboardingView?.();
        } else {
          bridge?.renderOnboardingGrid?.();
          bridge?.renderUseCases?.();
        }
        return;
      }

      loadCloudPreferences(user);
      setTimeout(() => syncUserDirectory(user), 1400);

      const pendingLocalStack = { ...(window.__appBridge?.state?.savedStack || {}) };
      const q = query(
        collection(db, 'savedPrompts'),
        where('ownerId', '==', user.uid)
      );
      unsubPrompts = onSnapshot(
        q,
        (snap) => {
          const items = [];
          snap.forEach((docSnap) => {
            items.push({ id: docSnap.id, ...docSnap.data() });
          });
          items.sort((a, b) => {
            const ta = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : 0;
            const tb = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : 0;
            return tb - ta;
          });
          cloudPrompts = items;
          if (syncedGuestStackForUid !== user.uid && Object.keys(pendingLocalStack).length) {
            window.__appBridge.state.savedStack = pendingLocalStack;
            migrateLocalStackIfAny(user, items);
          }
          syncPresetBookmarksFromCloud();
          updateAuthButtons();

          const liveBridge = window.__appBridge;
          const liveMyColId = liveBridge?.MY_COLLECTION_ID || 'my-collection';
          liveBridge?.renderOnboardingGrid?.();

          if (items.length === 0 && liveBridge?.state?.professionId === liveMyColId) {
            liveBridge.state.professionId = null;
            liveBridge.saveState?.();
            liveBridge.showOnboardingView?.();
          } else if (
            items.length > 0 &&
            !autoOpenedPinnedCollection &&
            !liveBridge?.state?.professionId &&
            liveBridge?.state?.pinnedProfession === liveMyColId &&
            !new URLSearchParams(window.location.search).get('profession')
          ) {
            autoOpenedPinnedCollection = true;
            liveBridge.selectProfession?.(liveMyColId, '', false);
          } else {
            liveBridge?.renderUseCases?.();
          }

          updateStackCountBadge();
          renderBuilderSavedList();
          const stackModal = document.getElementById('stack-modal');
          if (stackModal && !stackModal.classList.contains('hidden')) {
            renderCloudStackModal();
          }
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, 'savedPrompts');
        }
      );
    });
  } catch (err) {
    console.error('Firebase initialization failed:', err);
  }
}

// =========================================================================
// BYOK REAL AI WEB RESEARCH FOR CUSTOM PROFESSIONS (Gemini + Google Search)
// =========================================================================
const AI_KEY_STORAGE = 'gemini_ws_byok_api_key';
const AI_PROF_CACHE_KEY = 'gemini_ws_ai_prof_cache_v1';
const AI_MODEL = 'gemini-2.5-flash';

let aiResearchStatus = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
let aiResearchError = '';
let aiResearchActiveKey = '';
let aiResearchAbort = null;

function getByokApiKey() {
  try { return (localStorage.getItem(AI_KEY_STORAGE) || '').trim(); } catch { return ''; }
}

function setByokApiKey(key) {
  try {
    const clean = String(key || '').trim();
    if (clean) localStorage.setItem(AI_KEY_STORAGE, clean);
    else localStorage.removeItem(AI_KEY_STORAGE);
  } catch {}
}

function normalizeProfCacheKey(roleName, lang) {
  const clean = String(roleName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return clean ? `${lang === 'pt' ? 'pt' : 'en'}::${clean}` : '';
}

function loadAiProfCache() {
  try {
    const raw = localStorage.getItem(AI_PROF_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveAiProfCache(cache) {
  try {
    const entries = Object.entries(cache || {});
    entries.sort((a, b) => (b[1]?.generatedAt || 0) - (a[1]?.generatedAt || 0));
    const trimmed = Object.fromEntries(entries.slice(0, 15));
    localStorage.setItem(AI_PROF_CACHE_KEY, JSON.stringify(trimmed));
  } catch {}
}

function getCachedAiEntry(roleName, lang) {
  const key = normalizeProfCacheKey(roleName, lang);
  if (!key) return null;
  const cache = loadAiProfCache();
  return cache[key] || null;
}

function sanitizeAiWorkflows(rawList, roleName, lang) {
  if (!Array.isArray(rawList)) return [];
  const isPt = lang === 'pt';
  const slug = String(roleName || 'custom').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'custom';
  const out = [];

  for (let i = 0; i < rawList.length && out.length < 10; i += 1) {
    const item = rawList[i];
    if (!item || typeof item !== 'object') continue;
    const title = String(item.title || '').trim().slice(0, 140);
    const template = String(item.template || '').trim().slice(0, 1800);
    if (!title || !template) continue;

    const mode = item.mode === 'auto' ? 'auto' : 'manual';
    const rawApps = Array.isArray(item.apps) ? item.apps : [];
    const apps = [...new Set(rawApps.map((a) => String(a || '').toLowerCase().trim()).filter((a) => ['gmail', 'calendar', 'drive'].includes(a)))];
    if (!apps.length) apps.push('gmail', 'drive');

    const vars = {};
    if (item.vars && typeof item.vars === 'object' && !Array.isArray(item.vars)) {
      for (const [k, v] of Object.entries(item.vars).slice(0, 4)) {
        const ck = String(k || '').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 32);
        if (ck && template.includes(`{${ck}}`)) {
          vars[ck] = String(v || '').trim().slice(0, 100) || ck;
        }
      }
    }

    const simSteps = Array.isArray(item.simSteps)
      ? item.simSteps.map((s) => String(s || '').trim().slice(0, 120)).filter(Boolean).slice(0, 4)
      : [isPt ? 'Consulta Gmail, Agenda e Drive' : 'Scans Gmail, Calendar & Drive'];

    const wf = {
      id: `ai-${slug}-${mode}-${i + 1}`,
      mode,
      title,
      timeSaved: String(item.timeSaved || (mode === 'auto' ? (isPt ? '15 min/dia' : '15 min/day') : '20 min')).trim().slice(0, 30),
      apps,
      summary: String(item.summary || '').trim().slice(0, 280),
      template,
      vars,
      simSteps,
      simOutput: String(item.simOutput || '').trim().slice(0, 500) || title,
    };

    if (mode === 'auto') {
      wf.trigger = String(item.trigger || (isPt ? 'Dias úteis · 08h00' : 'Weekdays · 8:00 AM')).trim().slice(0, 40);
      wf.autoKind = isPt ? 'Ação Agendada' : 'Scheduled Action';
    }

    out.push(wf);
  }
  return out;
}

function extractJsonArrayFromText(text) {
  const raw = String(text || '').trim();
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : raw;
  const start = candidate.indexOf('[');
  const end = candidate.lastIndexOf(']');
  if (start === -1 || end === -1 || end <= start) return null;
  return JSON.parse(candidate.slice(start, end + 1));
}

function extractGroundingSources(apiResponse) {
  const chunks = apiResponse?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const seen = new Set();
  const sources = [];
  for (const ch of chunks) {
    const uri = ch?.web?.uri;
    const title = ch?.web?.title;
    if (typeof uri === 'string' && /^https?:\/\//i.test(uri) && !seen.has(uri)) {
      seen.add(uri);
      sources.push({
        uri,
        title: String(title || new URL(uri).hostname).trim().slice(0, 60),
      });
      if (sources.length >= 6) break;
    }
  }
  return sources;
}

async function runAiProfessionResearch(roleName, lang, forceRefresh = false) {
  const bridge = window.__appBridge;
  if (!bridge) return;
  const cleanRole = String(roleName || '').trim();
  if (!cleanRole) return;

  const cacheKey = normalizeProfCacheKey(cleanRole, lang);
  if (!forceRefresh && getCachedAiEntry(cleanRole, lang)) {
    aiResearchStatus = 'ready';
    aiResearchError = '';
    aiResearchActiveKey = cacheKey;
    renderAiResearchBanner();
    bridge.renderUseCases?.();
    return;
  }

  const apiKey = getByokApiKey();
  if (!apiKey) {
    aiResearchStatus = 'idle';
    aiResearchError = '';
    aiResearchActiveKey = cacheKey;
    renderAiResearchBanner();
    return;
  }

  if (aiResearchAbort) {
    try { aiResearchAbort.abort(); } catch {}
  }
  aiResearchAbort = new AbortController();
  aiResearchStatus = 'loading';
  aiResearchError = '';
  aiResearchActiveKey = cacheKey;
  renderAiResearchBanner();

  const isPt = lang === 'pt';
  const promptText = isPt
    ? `Use o Google Search para pesquisar a rotina administrativa real, obrigações, e-mails de clientes/fornecedores, prazos, documentos e desafios práticos da profissão "${cleanRole}".

Com base na pesquisa real, crie EXATAMENTE 8 workflows práticos e altamente específicos para "${cleanRole}" usando Google Gemini conectado ao @Gmail, @Google Calendar e @Google Drive:
- 5 workflows com "mode": "auto" (Ações Agendadas recorrentes, com "trigger" curto como "Dias úteis · 08h00" ou "Semanal · Sex 14h00")
- 3 workflows com "mode": "manual" (Sob Demanda, úteis em conta gratuita)

Responda APENAS com um array JSON válido (sem texto extra fora do bloco JSON), onde cada item tem exatamente este formato:
{
  "mode": "auto" | "manual",
  "trigger": "Dias úteis · 08h00",
  "title": "Título específico da profissão",
  "timeSaved": "20 min/dia",
  "apps": ["gmail", "calendar", "drive"],
  "summary": "Descrição clara em 1 frase",
  "template": "Prompt completo mencionando @Gmail, @Google Calendar e/ou @Google Drive e usando 1 ou 2 variáveis entre chaves simples como {termo} ou {cliente}",
  "vars": { "termo": "exemplo realista da profissão" },
  "simSteps": ["Passo 1", "Passo 2", "Passo 3"],
  "simOutput": "Exemplo curto e realista de saída em 2-3 linhas"
}`
    : `Use Google Search to research the real-world daily office routine, compliance/admin tasks, client/vendor emails, deadlines, and document workflows for the profession "${cleanRole}".

Based on your live research, create EXACTLY 8 practical, deeply specific workflows for "${cleanRole}" using Google Gemini connected to @Gmail, @Google Calendar, and @Google Drive:
- 5 workflows with "mode": "auto" (recurring Scheduled Actions, with a concise "trigger" like "Weekdays · 8:00 AM" or "Weekly · Fri 2:00 PM")
- 3 workflows with "mode": "manual" (On-Demand, usable on a free Google account)

Respond ONLY with a valid JSON array (no extra prose outside the JSON block), where each object has this exact shape:
{
  "mode": "auto" | "manual",
  "trigger": "Weekdays · 8:00 AM",
  "title": "Specific workflow title for this profession",
  "timeSaved": "20 min/day",
  "apps": ["gmail", "calendar", "drive"],
  "summary": "Clear 1-sentence summary",
  "template": "Complete Gemini prompt mentioning @Gmail, @Google Calendar and/or @Google Drive with 1 or 2 single-brace variables like {keyword} or {client}",
  "vars": { "keyword": "realistic profession-specific default" },
  "simSteps": ["Step 1", "Step 2", "Step 3"],
  "simOutput": "Short realistic 2-3 line preview output"
}`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          tools: [{ google_search: {} }],
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.4 },
        }),
        signal: aiResearchAbort.signal,
      }
    );

    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const errBody = await res.json();
        if (errBody?.error?.message) msg = errBody.error.message;
      } catch {}
      throw new Error(msg);
    }

    const data = await res.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const textOut = parts.map((p) => p?.text || '').join('\n');
    const parsed = extractJsonArrayFromText(textOut);
    const workflows = sanitizeAiWorkflows(parsed, cleanRole, lang);
    if (!workflows.length) {
      throw new Error(isPt ? 'Não foi possível estruturar os workflows retornados.' : 'Could not parse structured workflows from Gemini response.');
    }

    const sources = extractGroundingSources(data);
    const cache = loadAiProfCache();
    cache[cacheKey] = { workflows, sources, generatedAt: Date.now() };
    saveAiProfCache(cache);

    aiResearchStatus = 'ready';
    aiResearchError = '';
    renderAiResearchBanner();
    bridge.renderUseCases?.();
    bridge.showToast?.(
      isPt
        ? `${workflows.length} workflows pesquisados para ${cleanRole}!`
        : `${workflows.length} tailored workflows researched for ${cleanRole}!`
    );
  } catch (err) {
    if (err?.name === 'AbortError') return;
    aiResearchStatus = 'error';
    aiResearchError = String(err?.message || 'Unknown error');
    renderAiResearchBanner();
  }
}

function syncAiKeyUi() {
  const bridge = window.__appBridge;
  const isPt = bridge?.state?.lang === 'pt';
  const hasKey = Boolean(getByokApiKey());

  const menuLabel = document.getElementById('menu-ai-key-label');
  if (menuLabel) {
    menuLabel.innerHTML = `<i data-lucide="key-round" class="w-3.5 h-3.5 text-amber-300/80"></i><span>${isPt ? 'Chave API Gemini' : 'Gemini API Key'}</span>`;
  }
  const menuStatus = document.getElementById('menu-ai-key-status');
  if (menuStatus) {
    menuStatus.textContent = hasKey ? (isPt ? 'Ativa' : 'Active') : (isPt ? 'Configurar' : 'Setup');
    menuStatus.className = hasKey
      ? 'px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
      : 'px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-slate-800 text-slate-400 border border-white/10';
  }

  const onbText = document.getElementById('onboarding-ai-key-text');
  if (onbText) {
    onbText.textContent = hasKey
      ? (isPt ? 'Pesquisa real com IA + Google Search ativa ✓ (gerenciar chave)' : 'Live AI + Google Search research active ✓ (manage key)')
      : (isPt ? 'Ativar pesquisa real com IA para profissões personalizadas (chave gratuita)' : 'Enable live AI web research for custom professions (free Gemini API key)');
  }

  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  set('ai-key-modal-eyebrow', isPt ? 'Pesquisa Real com IA' : 'Live AI Web Research');
  set('ai-key-modal-title', isPt ? 'Chave gratuita do Google AI Studio' : 'Free Google AI Studio Key');
  set(
    'ai-key-modal-desc',
    isPt
      ? 'Ao conectar sua própria chave gratuita da Gemini API, o app pesquisa na web com Google Search Grounding e cria workflows reais e específicos para qualquer profissão personalizada que você digitar.'
      : 'Connect your own free Gemini API key so the app researches the web with Google Search Grounding and generates tailored, real-world workflows for any custom profession you enter.'
  );
  set('ai-key-input-label', isPt ? 'Sua Gemini API Key' : 'Your Gemini API Key');
  set('ai-key-get-label', isPt ? 'Gerar chave gratuita no Google AI Studio' : 'Get a free key in Google AI Studio');
  set(
    'ai-key-privacy-note',
    isPt
      ? 'Privacidade: sua chave fica salva apenas neste navegador (localStorage) e é enviada diretamente do seu navegador para a API oficial do Google — nunca para o nosso servidor.'
      : 'Privacy: your key is stored only in this browser (localStorage) and sent directly from your browser to Google’s official API — never to our server.'
  );
  set('ai-key-remove-btn', isPt ? 'Remover chave' : 'Remove key');
  set('ai-key-cancel-btn', isPt ? 'Cancelar' : 'Cancel');
  set('ai-key-save-label', isPt ? 'Salvar chave' : 'Save key');

  const removeBtn = document.getElementById('ai-key-remove-btn');
  if (removeBtn) removeBtn.classList.toggle('hidden', !hasKey);

  renderAiResearchBanner();
  if (window.lucide) window.lucide.createIcons();
}

function renderAiResearchBanner() {
  const banner = document.getElementById('ai-research-banner');
  const bridge = window.__appBridge;
  if (!banner || !bridge) return;

  const s = bridge.state;
  if (!s.isCustom || !s.customProfessionName) {
    banner.classList.add('hidden');
    banner.innerHTML = '';
    return;
  }

  const isPt = s.lang === 'pt';
  const role = bridge.escapeHtml(s.customProfessionName);
  const hasKey = Boolean(getByokApiKey());
  const cached = getCachedAiEntry(s.customProfessionName, s.lang);
  const currentKey = normalizeProfCacheKey(s.customProfessionName, s.lang);

  banner.classList.remove('hidden');

  if (aiResearchStatus === 'loading' && aiResearchActiveKey === currentKey) {
    banner.innerHTML = `
      <div class="glass rounded-2xl px-4 py-3.5 border border-amber-400/35 flex items-center gap-3 fade-in">
        <span class="w-7 h-7 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
          <i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>
        </span>
        <div class="min-w-0">
          <div class="text-xs font-semibold text-white">${isPt ? `Pesquisando na web sobre "${role}"...` : `Researching "${role}" on the web...`}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">${isPt ? 'Usando Gemini + Google Search Grounding para criar workflows reais e sob medida.' : 'Using Gemini + Google Search Grounding to craft tailored, real-world workflows.'}</div>
        </div>
      </div>
    `;
  } else if (aiResearchStatus === 'error' && aiResearchActiveKey === currentKey) {
    banner.innerHTML = `
      <div role="alert" class="glass rounded-2xl px-4 py-3.5 border border-rose-400/35 bg-rose-500/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 fade-in">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-rose-200">${isPt ? 'Não foi possível concluir a pesquisa com IA' : 'Could not complete live AI research'}</div>
          <div class="text-[11px] text-slate-300 mt-0.5 break-words">${bridge.escapeHtml(aiResearchError)}</div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" id="ai-banner-retry-btn" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-white/10 text-white transition">${isPt ? 'Tentar novamente' : 'Retry'}</button>
          <button type="button" id="ai-banner-key-btn" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 transition">${isPt ? 'Alterar chave' : 'Update key'}</button>
        </div>
      </div>
    `;
  } else if (cached) {
    const sourcesHtml = (cached.sources || []).length
      ? `<div class="flex flex-wrap items-center gap-1.5 mt-2">
          ${cached.sources.map((src) => `<a href="${bridge.escapeHtml(src.uri)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-white/10 transition"><i data-lucide="external-link" class="w-2.5 h-2.5 text-amber-300/80"></i><span class="truncate max-w-[160px]">${bridge.escapeHtml(src.title)}</span></a>`).join('')}
        </div>`
      : '';
    banner.innerHTML = `
      <div class="glass rounded-2xl px-4 py-3 border border-emerald-400/30 fade-in">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
              <i data-lucide="globe" class="w-3.5 h-3.5"></i>
            </span>
            <span class="text-xs font-medium text-emerald-200">${isPt ? `Pesquisado com Gemini + Google Search para "${role}"` : `Researched with Gemini + Google Search for "${role}"`}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="ai-banner-save-all-btn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-amber-200 hover:text-white bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 transition">
              <i data-lucide="bookmark-plus" class="w-3 h-3"></i>
              <span>${isPt ? 'Salvar na Coleção' : 'Save all to Collection'}</span>
            </button>
            <button type="button" id="ai-banner-refresh-btn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-white/10 transition">
              <i data-lucide="refresh-cw" class="w-3 h-3"></i>
              <span>${isPt ? 'Atualizar pesquisa' : 'Re-research'}</span>
            </button>
          </div>
        </div>
        ${sourcesHtml}
      </div>
    `;
  } else if (!hasKey) {
    banner.innerHTML = `
      <div class="glass rounded-2xl px-4 py-3 border border-amber-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 fade-in">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 h-7 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
            <i data-lucide="globe" class="w-3.5 h-3.5"></i>
          </span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-white">${isPt ? `Quer prompts pesquisados na web para "${role}"?` : `Want web-researched prompts tailored for "${role}"?`}</div>
            <div class="text-[11px] text-slate-400">${isPt ? 'Conecte sua chave gratuita do Google AI Studio para pesquisa real com Google Search.' : 'Connect your free Google AI Studio key for live Google Search-grounded workflows.'}</div>
          </div>
        </div>
        <button type="button" id="ai-banner-key-btn" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold gemini-gradient text-white active:scale-[0.98] transition shrink-0">
          <i data-lucide="key-round" class="w-3.5 h-3.5"></i>
          <span>${isPt ? 'Ativar Pesquisa IA' : 'Enable AI Research'}</span>
        </button>
      </div>
    `;
  } else {
    banner.classList.add('hidden');
    banner.innerHTML = '';
    return;
  }

  banner.querySelector('#ai-banner-key-btn')?.addEventListener('click', openAiKeyModal);
  banner.querySelector('#ai-banner-retry-btn')?.addEventListener('click', () => {
    runAiProfessionResearch(s.customProfessionName, s.lang, true);
  });
  banner.querySelector('#ai-banner-refresh-btn')?.addEventListener('click', () => {
    runAiProfessionResearch(s.customProfessionName, s.lang, true);
  });
  banner.querySelector('#ai-banner-save-all-btn')?.addEventListener('click', async () => {
    if (!cached || !Array.isArray(cached.workflows) || !cached.workflows.length) return;
    const user = await ensureSignedIn();
    if (!user) return;
    const roleTag = String(s.customProfessionName || '').trim().toLowerCase().slice(0, 36);
    let savedCount = 0;
    for (const wf of cached.workflows) {
      if (!cloudPrompts.some((p) => p.sourceWorkflowId === wf.id)) {
        const resolved = bridge.resolvePrompt ? bridge.resolvePrompt(wf) : wf.template;
        const createdId = await createCloudPrompt({
          title: wf.title,
          prompt: resolved,
          originalPrompt: resolved,
          source: 'custom',
          sourceWorkflowId: wf.id,
          professionId: 'custom',
          apps: wf.apps || [],
          tags: roleTag ? [roleTag] : [],
        });
        if (createdId) savedCount += 1;
      }
    }
    bridge.showToast?.(
      isPt
        ? (savedCount > 0 ? `${savedCount} workflows salvos na Minha Coleção!` : 'Estes workflows já estão na sua Coleção.')
        : (savedCount > 0 ? `Saved ${savedCount} workflows to My Collection!` : 'These workflows are already in your Collection.')
    );
  });
  if (window.lucide) window.lucide.createIcons();
}

function openAiKeyModal() {
  const modal = document.getElementById('ai-key-modal');
  const input = document.getElementById('ai-key-input');
  if (!modal) return;
  syncAiKeyUi();
  if (input) input.value = getByokApiKey();
  modal.classList.remove('hidden');
  document.getElementById('header-menu-panel')?.classList.add('hidden');
  setTimeout(() => input?.focus(), 60);
  if (window.lucide) window.lucide.createIcons();
}

function closeAiKeyModal() {
  document.getElementById('ai-key-modal')?.classList.add('hidden');
}

// =========================================================================
// GLOBAL PROFILE CONTEXT MODAL (Auto-append Business / Tone / Schedule)
// =========================================================================
function syncContextUi() {
  const bridge = window.__appBridge;
  const isPt = bridge?.state?.lang === 'pt';
  const ctx = bridge?.state?.globalContext || { enabled: true, org: '', tone: '', schedule: '' };
  const hasValues = Boolean((ctx.org || '').trim() || (ctx.tone || '').trim() || (ctx.schedule || '').trim());
  const isActive = Boolean(ctx.enabled && hasValues);

  const menuLabel = document.getElementById('menu-context-label');
  if (menuLabel) {
    menuLabel.innerHTML = `<i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 text-indigo-300/80"></i><span>${isPt ? 'Meu Contexto' : 'My Context'}</span>`;
  }
  const menuStatus = document.getElementById('menu-context-status');
  if (menuStatus) {
    menuStatus.textContent = isActive ? (isPt ? 'Ativo' : 'Active') : (isPt ? 'Opcional' : 'Optional');
    menuStatus.className = isActive
      ? 'px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
      : 'px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-slate-800 text-slate-400 border border-white/10';
  }

  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  set('ctx-modal-eyebrow', isPt ? 'Contexto Pessoal' : 'Personal Context');
  set('ctx-modal-title', isPt ? 'Personalize Todos os Prompts' : 'Tailor Every Prompt Automatically');
  set(
    'ctx-modal-desc',
    isPt
      ? 'Padrões opcionais incluídos automaticamente quando você copia ou executa qualquer prompt no Gemini. Salvos localmente neste dispositivo.'
      : 'Optional defaults appended automatically when you copy or launch any prompt in Gemini. Saved locally on this device.'
  );
  set('ctx-org-label', isPt ? 'Nome do Negócio, Fazenda ou Empresa' : 'Business, Farm or Company Name');
  set('ctx-tone-label', isPt ? 'Estilo / Tom Preferido' : 'Preferred Output Style / Tone');
  set('ctx-schedule-label', isPt ? 'Horário de Trabalho e Fuso' : 'Working Hours & Timezone');
  set('ctx-enabled-label', isPt ? 'Incluir contexto automaticamente nos prompts' : 'Include context automatically in prompts');
  set('ctx-clear-btn', isPt ? 'Limpar' : 'Clear');
  set('ctx-cancel-btn', isPt ? 'Cancelar' : 'Cancel');
  set('ctx-save-label', isPt ? 'Salvar Contexto' : 'Save Context');
  set('stack-download-md-label', isPt ? 'Playbook .md' : 'Playbook .md');

  // Discreet active-context chip in the filter bar
  const chip = document.getElementById('active-context-chip');
  const chipLabel = document.getElementById('active-context-chip-label');
  if (chip && chipLabel) {
    chip.classList.toggle('hidden', !isActive);
    if (isActive) {
      const summary = (ctx.org || '').trim() || (ctx.tone || '').trim() || (ctx.schedule || '').trim();
      chipLabel.textContent = isPt ? `Contexto: ${summary}` : `Context: ${summary}`;
      chip.title = isPt ? 'Editar Meu Contexto' : 'Edit My Context';
    }
  }
}

function openContextModal() {
  const modal = document.getElementById('context-modal');
  const bridge = window.__appBridge;
  if (!modal || !bridge) return;
  syncContextUi();
  const ctx = bridge.state.globalContext || { enabled: true, org: '', tone: '', schedule: '' };
  const orgEl = document.getElementById('ctx-org-input');
  const toneEl = document.getElementById('ctx-tone-input');
  const schedEl = document.getElementById('ctx-schedule-input');
  const enEl = document.getElementById('ctx-enabled-input');
  if (orgEl) orgEl.value = ctx.org || '';
  if (toneEl) toneEl.value = ctx.tone || '';
  if (schedEl) schedEl.value = ctx.schedule || '';
  if (enEl) enEl.checked = ctx.enabled !== false;
  modal.classList.remove('hidden');
  document.getElementById('header-menu-panel')?.classList.add('hidden');
  setTimeout(() => orgEl?.focus(), 60);
  if (window.lucide) window.lucide.createIcons();
}

function closeContextModal() {
  document.getElementById('context-modal')?.classList.add('hidden');
}

function wirePolishInteractions() {
  const MODAL_IDS = [
    'stack-modal',
    'auth-modal',
    'shared-stack-modal',
    'paid-plan-modal',
    'ai-key-modal',
    'context-modal',
    'promo-video-modal',
    'owner-stats-modal',
    'legal-modal',
    'consulting-plans-modal',
    'feedback-modal',
    'share-modal',
    'simulator-modal',
  ];

  const syncBodyScrollLock = () => {
    const anyOpen = MODAL_IDS.some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
    document.body.classList.toggle('overflow-hidden', anyOpen);
  };

  const observer = new MutationObserver(syncBodyScrollLock);
  MODAL_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el, { attributes: true, attributeFilter: ['class'] });
  });

  // Global keyboard shortcuts: Escape closes modals/menu; "/" focuses workflow search
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      let closedAny = false;
      MODAL_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) {
          if (id === 'promo-video-modal') {
            document.getElementById('promo-video-player')?.pause();
          }
          if (id === 'owner-stats-modal') {
            closeOwnerStatsModal();
          }
          el.classList.add('hidden');
          closedAny = true;
        }
      });
      const menuPanel = document.getElementById('header-menu-panel');
      const menuBtn = document.getElementById('header-menu-btn');
      if (menuPanel && !menuPanel.classList.contains('hidden')) {
        menuPanel.classList.add('hidden');
        menuBtn?.setAttribute('aria-expanded', 'false');
        closedAny = true;
      }
      if (closedAny) syncBodyScrollLock();
      return;
    }

    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || document.activeElement?.isContentEditable) return;
      const mainView = document.getElementById('main-view');
      const searchInput = document.getElementById('workflow-search-input');
      if (mainView && !mainView.classList.contains('hidden') && searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    }
  });
}

function wireAiResearchControls() {
  document.getElementById('menu-ai-key-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    openAiKeyModal();
  });
  document.getElementById('onboarding-ai-key-btn')?.addEventListener('click', openAiKeyModal);
  document.getElementById('close-ai-key-btn')?.addEventListener('click', closeAiKeyModal);
  document.getElementById('ai-key-cancel-btn')?.addEventListener('click', closeAiKeyModal);
  document.getElementById('ai-key-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'ai-key-modal') closeAiKeyModal();
  });
  document.getElementById('ai-key-save-btn')?.addEventListener('click', () => {
    const bridge = window.__appBridge;
    const isPt = bridge?.state?.lang === 'pt';
    const val = (document.getElementById('ai-key-input')?.value || '').trim();
    if (!val || val.length < 10) {
      bridge?.showToast?.(isPt ? 'Cole uma Gemini API Key válida.' : 'Please paste a valid Gemini API Key.');
      return;
    }
    setByokApiKey(val);
    closeAiKeyModal();
    syncAiKeyUi();
    bridge?.showToast?.(isPt ? 'Chave Gemini salva neste navegador!' : 'Gemini API key saved in this browser!');
    if (bridge?.state?.isCustom && bridge?.state?.customProfessionName) {
      runAiProfessionResearch(bridge.state.customProfessionName, bridge.state.lang, false);
    }
  });
  document.getElementById('ai-key-remove-btn')?.addEventListener('click', () => {
    const bridge = window.__appBridge;
    const isPt = bridge?.state?.lang === 'pt';
    setByokApiKey('');
    aiResearchStatus = 'idle';
    aiResearchError = '';
    closeAiKeyModal();
    syncAiKeyUi();
    bridge?.showToast?.(isPt ? 'Chave removida deste navegador.' : 'API key removed from this browser.');
  });

  // Global Profile Context modal handlers
  document.getElementById('menu-context-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    openContextModal();
  });
  document.getElementById('active-context-chip')?.addEventListener('click', openContextModal);
  document.getElementById('close-ctx-btn')?.addEventListener('click', closeContextModal);
  document.getElementById('ctx-cancel-btn')?.addEventListener('click', closeContextModal);
  document.getElementById('context-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'context-modal') closeContextModal();
  });
  document.getElementById('ctx-save-btn')?.addEventListener('click', () => {
    const bridge = window.__appBridge;
    if (!bridge) return;
    const isPt = bridge.state.lang === 'pt';
    bridge.state.globalContext = {
      enabled: Boolean(document.getElementById('ctx-enabled-input')?.checked),
      org: (document.getElementById('ctx-org-input')?.value || '').trim().slice(0, 100),
      tone: (document.getElementById('ctx-tone-input')?.value || '').trim().slice(0, 100),
      schedule: (document.getElementById('ctx-schedule-input')?.value || '').trim().slice(0, 100),
    };
    bridge.saveState?.();
    closeContextModal();
    syncContextUi();
    bridge.renderUseCases?.();
    bridge.showToast?.(isPt ? 'Contexto pessoal salvo!' : 'Personal context saved!');
  });
  document.getElementById('ctx-clear-btn')?.addEventListener('click', () => {
    const bridge = window.__appBridge;
    if (!bridge) return;
    const isPt = bridge.state.lang === 'pt';
    bridge.state.globalContext = { enabled: true, org: '', tone: '', schedule: '' };
    bridge.saveState?.();
    closeContextModal();
    syncContextUi();
    bridge.renderUseCases?.();
    bridge.showToast?.(isPt ? 'Contexto pessoal limpo.' : 'Personal context cleared.');
  });

  wirePolishInteractions();
  syncAiKeyUi();
  syncContextUi();
}

window.__aiResearchApi = {
  getCachedWorkflows: (roleName, lang) => getCachedAiEntry(roleName, lang)?.workflows || null,
  onProfessionSelected: () => {
    sendTelemetryPing('profession');
    const s = window.__appBridge?.state;
    if (!s) return;
    if (s.isCustom && s.customProfessionName) {
      runAiProfessionResearch(s.customProfessionName, s.lang, false);
    } else {
      renderAiResearchBanner();
    }
  },
  syncUi: () => {
    applyGooglePlanUi();
    syncAiKeyUi();
    syncContextUi();
    const s = window.__appBridge?.state;
    if (s?.isCustom && s?.customProfessionName && getByokApiKey() && !getCachedAiEntry(s.customProfessionName, s.lang)) {
      runAiProfessionResearch(s.customProfessionName, s.lang, false);
    }
  },
};

// Publicly readable, Owner-editable Booking & Payment Links (appConfig/consultingLinks)
let cachedConsultingLinks = { bookingUrl: '', stripeTier1Url: '', stripeTier2Url: '', stripeTier3Url: '' };
window.__consultingLinks = cachedConsultingLinks;

function sanitizeHttpsUrl(val) {
  const s = String(val || '').trim().slice(0, 500);
  if (!s) return '';
  if (!/^https:\/\//i.test(s)) throw new Error('Links must start with https://');
  return s;
}

async function loadConsultingLinks() {
  try {
    const snap = await getDoc(doc(db, 'appConfig', 'consultingLinks'));
    if (snap.exists()) {
      const d = snap.data() || {};
      cachedConsultingLinks = {
        bookingUrl: typeof d.bookingUrl === 'string' && /^https:\/\//i.test(d.bookingUrl) ? d.bookingUrl : '',
        stripeTier1Url: typeof d.stripeTier1Url === 'string' && /^https:\/\//i.test(d.stripeTier1Url) ? d.stripeTier1Url : '',
        stripeTier2Url: typeof d.stripeTier2Url === 'string' && /^https:\/\//i.test(d.stripeTier2Url) ? d.stripeTier2Url : '',
        stripeTier3Url: typeof d.stripeTier3Url === 'string' && /^https:\/\//i.test(d.stripeTier3Url) ? d.stripeTier3Url : '',
      };
      window.__consultingLinks = cachedConsultingLinks;
      if (typeof window.renderConsultingPlans === 'function') window.renderConsultingPlans();
    }
  } catch (err) {
    console.warn('Could not load consulting links:', err?.message || err);
  }
  return cachedConsultingLinks;
}

async function saveConsultingLinks(input) {
  if (!isOwnerUser(currentUser)) throw new Error('Owner authentication required');
  const payload = {
    bookingUrl: sanitizeHttpsUrl(input?.bookingUrl),
    stripeTier1Url: sanitizeHttpsUrl(input?.stripeTier1Url),
    stripeTier2Url: sanitizeHttpsUrl(input?.stripeTier2Url),
    stripeTier3Url: sanitizeHttpsUrl(input?.stripeTier3Url),
    updatedAt: serverTimestamp(),
  };
  await setDoc(doc(db, 'appConfig', 'consultingLinks'), payload);
  cachedConsultingLinks = {
    bookingUrl: payload.bookingUrl,
    stripeTier1Url: payload.stripeTier1Url,
    stripeTier2Url: payload.stripeTier2Url,
    stripeTier3Url: payload.stripeTier3Url,
  };
  window.__consultingLinks = cachedConsultingLinks;
  if (typeof window.renderConsultingPlans === 'function') window.renderConsultingPlans();
  return cachedConsultingLinks;
}

// Preload consulting links in background for /consulting & /planos
loadConsultingLinks();

// Expose Vault API for My Collection virtual profession view
window.__vaultApi = {
  isSignedIn: () => Boolean(currentUser),
  getCloudPrompts: () => cloudPrompts,
  createPrompt: (opts) => createCloudPrompt(opts),
  updatePrompt: (docId, updates) => updateCloudPrompt(docId, updates),
  deletePrompt: (docId) => deleteCloudPrompt(docId),
  getConsultingLinks: () => cachedConsultingLinks,
  loadConsultingLinks,
  saveConsultingLinks,
  extractTemplateVars,
  substituteTemplateVars: (text, vals) => {
    const map = vals || {};
    return String(text || '').replace(/\{\{\s*([a-zA-Z0-9_\-\s]{1,40})\s*\}\}/g, (full, rawKey) => {
      const key = rawKey.trim();
      return map[key] && String(map[key]).trim() ? String(map[key]).trim() : full;
    });
  },
};

// =========================================================================
// OWNER-ONLY ANALYTICS CONSOLE & LIVE TELEMETRY
// =========================================================================
const OWNER_CONSOLE_EMAIL = 'kaioed@gmail.com';
let ownerRefreshTimer = null;
let cachedDirectoryUsers = [];
let telemetryHeartbeatTimer = null;

function isOwnerUser(user) {
  return Boolean(
    user &&
    user.email &&
    String(user.email).toLowerCase() === OWNER_CONSOLE_EMAIL &&
    user.emailVerified !== false
  );
}

function getTelemetrySid() {
  try {
    let sid = sessionStorage.getItem('gemini_ws_sid');
    if (!sid) {
      sid = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);
      sessionStorage.setItem('gemini_ws_sid', sid);
    }
    return sid;
  } catch {
    return 'anon-' + Math.random().toString(36).slice(2, 12);
  }
}

function sendTelemetryPing(eventName = 'heartbeat') {
  try {
    const s = window.__appBridge?.state;
    const role = s?.professionId
      ? (s.isCustom && s.customProfessionName ? s.customProfessionName.slice(0, 40) : s.professionId)
      : 'landing';
    const payload = {
      sid: getTelemetrySid(),
      role,
      lang: s?.lang === 'pt' ? 'pt' : 'en',
      theme: s?.theme === 'light' ? 'light' : 'dark',
      plan: ['free', 'ai_pro', 'workspace'].includes(s?.googlePlan) ? s.googlePlan : 'free',
      signedIn: Boolean(currentUser),
      event: eventName,
    };
    fetch('/api/ping', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

window.__ownerTelemetryPing = sendTelemetryPing;

function initTelemetryHeartbeats() {
  if (telemetryHeartbeatTimer) return;
  sendTelemetryPing('pageview');
  telemetryHeartbeatTimer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      sendTelemetryPing('heartbeat');
    }
  }, 45000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      sendTelemetryPing('heartbeat');
    }
  });
}

async function syncUserDirectory(user) {
  if (!db || !user || !user.uid) return;
  try {
    const s = window.__appBridge?.state;
    const ref = doc(db, 'userDirectory', user.uid);
    const snap = await getDoc(ref);
    const baseData = {
      uid: user.uid,
      displayName: String(user.displayName || '').slice(0, 120),
      photoURL: String(user.photoURL || '').startsWith('https://') ? String(user.photoURL).slice(0, 2048) : '',
      professionId: String(s?.professionId || '').slice(0, 100),
      googlePlan: ['free', 'ai_pro', 'workspace'].includes(s?.googlePlan) ? s.googlePlan : 'free',
      lang: s?.lang === 'pt' ? 'pt' : 'en',
      promptCount: Math.min(5000, Math.max(0, Array.isArray(cloudPrompts) ? cloudPrompts.length : 0)),
      lastSeenAt: serverTimestamp(),
    };
    if (user.emailVerified && user.email) {
      baseData.email = String(user.email).slice(0, 320);
    }
    if (!snap.exists()) {
      await setDoc(ref, { ...baseData, firstSeenAt: serverTimestamp() });
    } else {
      await updateDoc(ref, baseData);
    }
  } catch (err) {
    console.warn('[OwnerDirectory] sync skipped:', err?.message || err);
  }
}

function syncOwnerConsoleUi() {
  const show = isOwnerUser(currentUser);
  const onbBtn = document.getElementById('onboarding-owner-btn');
  const menuBtn = document.getElementById('menu-owner-btn');
  if (onbBtn) onbBtn.classList.toggle('hidden', !show);
  if (menuBtn) menuBtn.classList.toggle('hidden', !show);
}

function escOwnerHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatRelativeTime(ms) {
  if (!ms) return '—';
  const diffSec = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function renderOwnerUsersList(queryText = '') {
  const listEl = document.getElementById('owner-users-list');
  if (!listEl) return;
  const q = String(queryText || '').trim().toLowerCase();
  const filtered = cachedDirectoryUsers.filter((u) => {
    if (!q) return true;
    return (
      String(u.displayName || '').toLowerCase().includes(q) ||
      String(u.email || '').toLowerCase().includes(q) ||
      String(u.professionId || '').toLowerCase().includes(q) ||
      String(u.googlePlan || '').toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="py-6 text-center text-slate-400">No registered users match this filter.</div>`;
    return;
  }

  const planColors = {
    workspace: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
    ai_pro: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/35',
    free: 'bg-slate-800 text-slate-300 border-white/10',
  };

  listEl.innerHTML = filtered
    .map((u) => {
      const plan = u.googlePlan || 'free';
      const planCls = planColors[plan] || planColors.free;
      const planLabel = plan === 'workspace' ? 'Workspace' : plan === 'ai_pro' ? 'AI Pro' : 'Free';
      const avatar = u.photoURL
        ? `<img src="${escOwnerHtml(u.photoURL)}" alt="" class="w-8 h-8 rounded-full border border-white/15 object-cover shrink-0" referrerpolicy="no-referrer" />`
        : `<div class="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 font-semibold flex items-center justify-center shrink-0">${escOwnerHtml((u.displayName || u.email || 'U').charAt(0).toUpperCase())}</div>`;
      return `
        <div class="py-2.5 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            ${avatar}
            <div class="min-w-0">
              <div class="font-semibold text-slate-100 truncate">${escOwnerHtml(u.displayName || 'Unnamed User')}</div>
              <div class="text-[11px] text-slate-400 truncate">${escOwnerHtml(u.email || u.uid)}</div>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0 flex-wrap justify-end">
            ${u.professionId ? `<span class="px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/10 text-slate-300">${escOwnerHtml(u.professionId)}</span>` : ''}
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${planCls}">${planLabel}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] bg-sky-500/10 border border-sky-400/25 text-sky-200">${Number(u.promptCount || 0)} prompts</span>
            <span class="text-[10px] text-slate-400 w-14 text-right">${formatRelativeTime(u.lastSeenMs)}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderBarGroup(title, items, total) {
  const safeTotal = Math.max(1, total);
  if (!items.length) {
    return `<div><div class="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">${escOwnerHtml(title)}</div><div class="text-[11px] text-slate-500">No data yet</div></div>`;
  }
  return `
    <div>
      <div class="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">${escOwnerHtml(title)}</div>
      <div class="space-y-1.5">
        ${items
          .map(([label, count]) => {
            const pct = Math.min(100, Math.round((count / safeTotal) * 100));
            return `
              <div class="space-y-0.5">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="text-slate-200 truncate">${escOwnerHtml(label)}</span>
                  <span class="text-slate-400 font-medium">${count} (${pct}%)</span>
                </div>
                <div class="h-1.5 rounded-full bg-slate-800/90 overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r from-[#C8A15A] to-[#E5C794]" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

async function loadOwnerStats() {
  if (!isOwnerUser(currentUser)) return;
  const errEl = document.getElementById('owner-stats-error');
  const updEl = document.getElementById('owner-stats-updated');
  if (errEl) errEl.classList.add('hidden');

  try {
    const idToken = await currentUser.getIdToken();
    const [liveRes, dirSnap] = await Promise.all([
      fetch('/api/owner/stats', {
        headers: { Authorization: `Bearer ${idToken}` },
        cache: 'no-store',
      }),
      db ? getDocs(collection(db, 'userDirectory')) : Promise.resolve(null),
    ]);

    if (!liveRes.ok) {
      throw new Error(`Live telemetry returned HTTP ${liveRes.status}`);
    }
    const live = await liveRes.json();

    const users = [];
    if (dirSnap) {
      dirSnap.forEach((docSnap) => {
        const d = docSnap.data() || {};
        const lastSeenMs = d.lastSeenAt?.toMillis ? d.lastSeenAt.toMillis() : 0;
        const firstSeenMs = d.firstSeenAt?.toMillis ? d.firstSeenAt.toMillis() : 0;
        users.push({ id: docSnap.id, ...d, lastSeenMs, firstSeenMs });
      });
      users.sort((a, b) => (b.lastSeenMs || 0) - (a.lastSeenMs || 0));
    }
    cachedDirectoryUsers = users;

    // KPIs
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setText('owner-kpi-online', String(live.onlineTotal ?? 0));
    setText('owner-kpi-online-sub', `${live.onlineSignedIn ?? 0} signed-in · ${live.onlineGuests ?? 0} guests`);
    setText('owner-kpi-24h', String(live.unique24h ?? 0));
    setText('owner-kpi-24h-sub', `${live.pageviews24h ?? 0} views · ${live.videoPlays24h ?? 0} video plays`);

    const weekAgo = Date.now() - 7 * 86400000;
    const new7d = users.filter((u) => u.firstSeenMs >= weekAgo).length;
    const totalPrompts = users.reduce((sum, u) => sum + Number(u.promptCount || 0), 0);
    const avgPrompts = users.length ? (totalPrompts / users.length).toFixed(1) : '0';

    setText('owner-kpi-registered', String(users.length));
    setText('owner-kpi-registered-sub', `${new7d} new in last 7d`);
    setText('owner-kpi-prompts', String(totalPrompts));
    setText('owner-kpi-prompts-sub', `${avgPrompts} avg / registered user`);

    // Live active sessions list
    const liveListEl = document.getElementById('owner-live-list');
    if (liveListEl) {
      const sessions = Array.isArray(live.activeSessions) ? live.activeSessions : [];
      if (!sessions.length) {
        liveListEl.innerHTML = `<div class="py-6 text-center text-slate-500">No active sessions right now.</div>`;
      } else {
        liveListEl.innerHTML = sessions
          .map((s) => `
            <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-1.5 h-1.5 rounded-full ${s.signedIn ? 'bg-emerald-400' : 'bg-amber-300'} shrink-0"></span>
                <span class="font-medium text-slate-100 truncate">${escOwnerHtml(s.role)}</span>
                <span class="px-1.5 py-0.5 rounded text-[9.5px] bg-white/5 text-slate-300">${s.signedIn ? 'User' : 'Guest'}</span>
              </div>
              <div class="flex items-center gap-1.5 text-[10px] text-slate-400 shrink-0">
                <span class="uppercase">${escOwnerHtml(s.lang)}</span>
                <span>·</span>
                <span>${escOwnerHtml(s.theme)}</span>
                <span>·</span>
                <span>${s.idleSec}s</span>
              </div>
            </div>
          `)
          .join('');
      }
    }

    // Audience & Plan Breakdown
    const bdEl = document.getElementById('owner-breakdowns');
    if (bdEl) {
      const planCounts = { free: 0, ai_pro: 0, workspace: 0 };
      users.forEach((u) => {
        const p = ['free', 'ai_pro', 'workspace'].includes(u.googlePlan) ? u.googlePlan : 'free';
        planCounts[p] += 1;
      });
      const planItems = [
        ['Google Workspace', planCounts.workspace],
        ['Google AI Pro', planCounts.ai_pro],
        ['Free Plan', planCounts.free],
      ].filter(([, c]) => c > 0);
      const langItems = [
        ['English (EN)', live.langSplit?.en || 0],
        ['Português (PT-BR)', live.langSplit?.pt || 0],
      ].filter(([, c]) => c > 0);
      const topProfs = (live.topProfessions || []).slice(0, 5);
      const topProfTotal = topProfs.reduce((s, [, c]) => s + c, 0);

      bdEl.innerHTML = [
        renderBarGroup('Top Professions (24h)', topProfs, topProfTotal),
        renderBarGroup('Registered Users by Plan', planItems, users.length),
        renderBarGroup('Live Language Split', langItems, live.onlineTotal || 1),
      ].join('');
    }

    const searchVal = document.getElementById('owner-users-search')?.value || '';
    renderOwnerUsersList(searchVal);
    renderOwnerSparkline(users);

    if (updEl) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      updEl.textContent = `Updated at ${nowStr} · Auto-refreshes every 15s · Signed in as ${OWNER_CONSOLE_EMAIL}`;
    }
  } catch (err) {
    if (errEl) {
      errEl.textContent = `Unable to load owner analytics: ${err?.message || err}`;
      errEl.classList.remove('hidden');
    }
  }
}

function renderOwnerSparkline(users) {
  const svgWrap = document.getElementById('owner-sparkline-svg');
  const sumEl = document.getElementById('owner-sparkline-summary');
  if (!svgWrap) return;

  const days = 14;
  const now = new Date();
  const buckets = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    buckets.push({ key, label: `${d.getMonth() + 1}/${d.getDate()}`, active: 0, joined: 0 });
  }
  const map = new Map(buckets.map((b) => [b.key, b]));
  (users || []).forEach((u) => {
    if (u.lastSeenMs) {
      const k = new Date(u.lastSeenMs).toISOString().slice(0, 10);
      if (map.has(k)) map.get(k).active += 1;
    }
    if (u.firstSeenMs) {
      const k = new Date(u.firstSeenMs).toISOString().slice(0, 10);
      if (map.has(k)) map.get(k).joined += 1;
    }
  });

  const totalActive14 = buckets.reduce((s, b) => s + b.active, 0);
  const totalJoined14 = buckets.reduce((s, b) => s + b.joined, 0);
  if (sumEl) {
    sumEl.textContent = `${totalActive14} active · ${totalJoined14} new (14d)`;
  }

  const maxVal = Math.max(1, ...buckets.map((b) => b.active));
  const w = 560;
  const h = 72;
  const padX = 12;
  const padY = 10;
  const stepX = (w - padX * 2) / Math.max(1, days - 1);

  const pts = buckets.map((b, idx) => {
    const x = padX + idx * stepX;
    const y = h - padY - (b.active / maxVal) * (h - padY * 2);
    return { x, y, ...b };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)},${(h - padY).toFixed(1)} L${pts[0].x.toFixed(1)},${(h - padY).toFixed(1)} Z`;

  svgWrap.innerHTML = `
    <svg viewBox="0 0 ${w} ${h + 14}" class="w-full h-full overflow-visible" role="img" aria-label="14-day registered activity trend">
      <defs>
        <linearGradient id="ownerGoldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D8B77C" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#D8B77C" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <path d="${areaD}" fill="url(#ownerGoldGrad)" />
      <path d="${lineD}" fill="none" stroke="#E5C794" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      ${pts.map((p, idx) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.active > 0 ? 3.2 : 1.8}" fill="${p.active > 0 ? '#F4DFB4' : '#64748b'}">
          <title>${p.label}: ${p.active} active, ${p.joined} new</title>
        </circle>
        ${idx === 0 || idx === 6 || idx === 13 ? `<text x="${p.x.toFixed(1)}" y="${h + 10}" text-anchor="${idx === 0 ? 'start' : idx === 13 ? 'end' : 'middle'}" font-size="9" fill="#94a3b8">${p.label}</text>` : ''}
      `).join('')}
    </svg>
  `;
}

function exportOwnerUsersCsv() {
  if (!isOwnerUser(currentUser)) return;
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const headers = ['Name', 'Email', 'Profession', 'Google Plan', 'Saved Prompts', 'Language', 'First Seen', 'Last Seen'];
  const rows = (cachedDirectoryUsers || []).map((u) => [
    u.displayName || '',
    u.email || '',
    u.professionId || '',
    u.googlePlan || 'free',
    Number(u.promptCount || 0),
    u.lang || 'en',
    u.firstSeenMs ? new Date(u.firstSeenMs).toISOString() : '',
    u.lastSeenMs ? new Date(u.lastSeenMs).toISOString() : '',
  ]);
  const csv = [headers.map(csvEsc).join(','), ...rows.map((r) => r.map(csvEsc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gemini-workspace-users-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  window.__appBridge?.showToast?.('Users CSV exported!');
}

function openOwnerStatsModal() {
  if (!isOwnerUser(currentUser)) return;
  document.getElementById('header-menu-dropdown')?.classList.add('hidden');
  const modal = document.getElementById('owner-stats-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  loadOwnerStats();
  if (ownerRefreshTimer) clearInterval(ownerRefreshTimer);
  ownerRefreshTimer = setInterval(loadOwnerStats, 15000);
}

function closeOwnerStatsModal() {
  if (ownerRefreshTimer) {
    clearInterval(ownerRefreshTimer);
    ownerRefreshTimer = null;
  }
  document.getElementById('owner-stats-modal')?.classList.add('hidden');
}

function wireOwnerConsole() {
  document.getElementById('onboarding-owner-btn')?.addEventListener('click', openOwnerStatsModal);
  document.getElementById('menu-owner-btn')?.addEventListener('click', openOwnerStatsModal);
  document.getElementById('close-owner-modal-btn')?.addEventListener('click', closeOwnerStatsModal);
  document.getElementById('close-owner-modal-back-btn')?.addEventListener('click', closeOwnerStatsModal);
  document.getElementById('owner-refresh-btn')?.addEventListener('click', loadOwnerStats);
  document.getElementById('owner-export-csv-btn')?.addEventListener('click', exportOwnerUsersCsv);
  document.getElementById('owner-stats-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'owner-stats-modal') closeOwnerStatsModal();
  });
  document.getElementById('owner-users-search')?.addEventListener('input', (e) => {
    renderOwnerUsersList(e.target.value);
  });
  syncOwnerConsoleUi();
  initTelemetryHeartbeats();
}

// Register Offline PWA Service Worker
if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

if (window.__appBridge) {
  wireUiInteractions();
  wireAiResearchControls();
  wireOwnerConsole();
} else {
  window.addEventListener('app-bridge-ready', () => {
    wireUiInteractions();
    wireAiResearchControls();
    wireOwnerConsole();
  }, { once: true });
}
initFontSizeController();
initFirebase();
