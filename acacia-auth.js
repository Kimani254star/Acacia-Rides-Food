/* Real login on the shared Supabase project, plus per-user sync of this rider's own data. */
const AUTH_KEY = 'acx_rides_auth';
const KEYS = ['acacia_activity', 'acacia_saved_pins', 'acacia_saved_items', 'acacia_currency', 'acacia_theme', 'acacia_font_name', 'acacia_font_stack'];
AcaciaSync.init({
  app: 'rides',
  read: () => { const o = {}; KEYS.forEach(k => { const v = lsGet(k, undefined); if (v !== undefined) o[k] = v; }); return o; },
  write: d => KEYS.forEach(k => { if (k in d) lsSet(k, d[k]); }),
  clear: () => KEYS.forEach(k => localStorage.removeItem(k))
});
const readAuth = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY)); } catch (e) { return null; } };
let auth = readAuth(), keepSignedIn = !!localStorage.getItem(AUTH_KEY);
function saveAuth(j) {
  auth = { access: j.access_token, refresh: j.refresh_token, until: Date.now() + (j.expires_in - 60) * 1000, user: j.user };
  (keepSignedIn ? localStorage : sessionStorage).setItem(AUTH_KEY, JSON.stringify(auth));
}
function dropAuth() { auth = null; localStorage.removeItem(AUTH_KEY); sessionStorage.removeItem(AUTH_KEY); localStorage.removeItem('acacia_user'); }
async function authCall(path, body) {
  const r = await fetch(AcaciaSync.URL + '/auth/v1/' + path, { method: 'POST', headers: { apikey: AcaciaSync.KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.msg || j.error_description || j.message || 'Login failed'), { status: r.status });
  return j;
}
let refreshing = null;
async function accessToken() {
  if (Date.now() < auth.until) return auth.access;
  refreshing = refreshing || authCall('token?grant_type=refresh_token', { refresh_token: auth.refresh }).then(saveAuth).finally(() => { refreshing = null; });
  await refreshing;
  return auth.access;
}
function enter(role) {
  const u = auth.user, m = u.user_metadata || {};
  if (role === 'Admin' && !(u.app_metadata || {}).acacia_admin) role = 'Rider';   // only accounts marked in Supabase
  currentUser = { name: m.full_name || m.name || u.email.split('@')[0], email: u.email, role, company: m.company };
  lsSet('acacia_user', currentUser);
  updateAuthUI();
}
async function handleAuthSubmit(e) {
  e.preventDefault();
  const val = id => (document.getElementById(id)?.value || '').trim();
  const email = val('auth-email'), password = document.getElementById('auth-password').value, role = val('auth-role');
  keepSignedIn = document.getElementById('auth-remember').checked;
  try {
    let j;
    if (authMode === 'signup') {
      if (password !== document.getElementById('auth-confirm').value) return showToast('Passwords do not match', 'error');
      j = await authCall('signup', { email, password, data: { full_name: val('auth-fullname'), company: val('auth-company') } });
      if (!j.access_token) return showToast('Check your email to confirm, then log in', 'success');
    } else j = await authCall('token?grant_type=password', { email, password });
    dropAuth(); saveAuth(j); enter(role);
    closeModal('auth-modal'); activePortalSub = 'overview';
    switchMode(currentUser.role === 'Admin' ? 'admin' : 'portal');
    showToast(`Signed in as ${currentUser.role}`, 'success');
    await AcaciaSync.start(auth.user.id, accessToken);
  } catch (err) { showToast(err.message, 'error'); }
}
async function logoutUser() {
  if (!(await AcaciaSync.signOut())) return;
  dropAuth(); location.reload();
}
// on opening the app: resume the signed-in user, or drop an old password-less login
if (auth) { enter(lsGet('acacia_user', null)?.role || 'Rider'); AcaciaSync.start(auth.user.id, accessToken); }
else if (currentUser) { currentUser = null; localStorage.removeItem('acacia_user'); updateAuthUI(); }
