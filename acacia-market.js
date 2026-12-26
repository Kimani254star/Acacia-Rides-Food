/* Shared shop stock, menus, orders and a server-held wallet. */
const dbItems = new Set();
async function api(path, body, extra) {
  const token = auth ? await accessToken() : AcaciaSync.KEY;
  const r = await fetch(AcaciaSync.URL + path, { method: body ? 'POST' : 'GET', headers: { apikey: AcaciaSync.KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', ...extra }, body: body && JSON.stringify(body) });
  const t = await r.text(), j = t ? JSON.parse(t) : null;
  if (!r.ok) throw new Error(j?.message || j?.error || 'Error ' + r.status);
  return j;
}
async function pullMarket() {
  try {
    for (const p of await api('/rest/v1/products?select=*')) {
      dbItems.add(p.id);
      const mine = auth && p.owner === auth.user.id;
      if (p.kind === 'shop') {
        const item = { id: p.id, owner_id: p.owner, cat: p.cat, icon: '👕', name: p.name, price: p.price, sizes: p.sizes, img: p.img, soldOut: !p.available };
        const i = SHOP.findIndex(x => x.id === p.id); i < 0 ? SHOP.unshift(item) : SHOP[i] = item;
      } else {
        const owner = mine ? auth.user.email.toLowerCase() : p.owner;
        let r = restaurants.find(x => x.owner === owner);
        if (!r) restaurants.push(r = { id: 'r-' + p.owner, owner, name: p.store, rating: 'New', category: 'Food', time: '30-45 min', img: p.img, menu: [] });
        const dish = { id: p.id, name: p.name, priceKES: p.price, available: p.available, img: p.img };
        const i = r.menu.findIndex(x => x.id === p.id); i < 0 ? r.menu.push(dish) : r.menu[i] = dish;
      }
    }
    if (auth) {
      const sales = await api('/rest/v1/orders?select=*&order=id.desc&seller=eq.' + auth.user.id);
      partnerOrders = sales.filter(o => o.kind === 'dish').map(o => ({ dbId: o.id, id: 'ORD-' + o.id, customer: o.customer, items: o.items + (o.paid ? ' (paid)' : ' (cash)'), totalKES: o.total, status: o.status }));
      shopOrders = sales.filter(o => o.kind === 'shop').map(o => ({ dbId: o.id, customer: o.customer, items: o.items + (o.paid ? ' (paid)' : ' (cash)'), total: o.total, status: o.status }));
      const led = await api('/rest/v1/wallet_ledger?select=*&order=id.desc');
      walletBalanceKES = led.reduce((s, t) => s + Number(t.amount), 0);
      walletTx = led.map(t => ({ label: t.note, date: new Date(t.created_at).toLocaleDateString(), amountKES: Math.abs(t.amount), pos: t.amount > 0 }));
    }
    renderShop(); renderRestaurants(); updateWalletUI();
  } catch (e) { console.warn('Market:', e.message); }
}
async function publish() {
  if (!auth) return;
  const me = auth.user.id, rows = [];
  SHOP.filter(p => /^shop-\d{10,}$/.test(p.id) && (!p.owner_id || p.owner_id === me)).forEach(p =>
    rows.push({ id: p.id, kind: 'shop', store: '', cat: p.cat, name: p.name, price: p.price, sizes: p.sizes, img: p.img || '', available: !p.soldOut }));
  const r = restaurants.find(x => x.owner === auth.user.email.toLowerCase());
  r?.menu.filter(m => /^m-\d+$/.test(m.id)).forEach(m =>
    rows.push({ id: m.id, kind: 'dish', store: clean(r.name), cat: '', name: m.name, price: m.priceKES, sizes: [], img: m.img || '', available: m.available !== false }));
  if (!rows.length) return;
  try { await api('/rest/v1/products', rows, { Prefer: 'resolution=merge-duplicates,return=minimal' }); rows.forEach(x => dbItems.add(x.id)); }
  catch (e) { showToast('Not shared: ' + e.message, 'error'); }
}
const localSet = window.lsSet;
window.lsSet = (k, v) => { localSet(k, v); if (k === 'acacia_shop' || k === 'acacia_restaurants') publish(); };

const localOrder = window.placeFoodOrder;
window.placeFoodOrder = async () => {
  const lines = cart.map(c => { const id = dbItems.has(c.id) ? c.id : c.id.slice(0, c.id.lastIndexOf('-'));
    return { id, qty: c.qty, size: id === c.id ? null : c.id.slice(id.length + 1), real: dbItems.has(id) }; });
  if (!lines.some(l => l.real)) return localOrder();               // sample items: demo order as before
  if (lines.some(l => !l.real)) return showToast('Order sample items separately', 'error');
  if (!auth) return openAuthModal('login');
  const pay = confirm('Pay from your wallet? Cancel = pay cash on delivery.');
  try {
    const total = await api('/rest/v1/rpc/place_order', { p_items: lines, p_customer: currentUser.name, p_pay: pay });
    activityLog.unshift({ type: food_or_shop(cart), title: cart.map(i => `${i.name} ×${i.qty}`).join(', '), date: new Date().toLocaleDateString(), amountKES: total, status: 'Preparing' });
    lsSet('acacia_activity', activityLog);
    cart = []; promoCode = null; renderCart(); closeModal('cart-drawer'); showToast('Order placed!', 'success'); pullMarket();
  } catch (e) { showToast(e.message, 'error'); }
};
for (const [fn, list] of [['advancePartnerOrder', () => partnerOrders], ['advanceShopOrder', () => shopOrders]]) {
  const old = window[fn];
  window[fn] = async i => { const o = list()[i]; if (!o.dbId) return old(i);
    await api('/rest/v1/rpc/advance_order', { p_id: o.dbId }); await pullMarket(); renderPortal(); };
}
window.topUpWallet = async () => {
  if (!auth) return openAuthModal('login');
  const phone = (prompt('M-Pesa number (07...)') || '').replace(/\D/g, '').replace(/^0/, '254');
  const amount = Number(prompt('Amount in KES'));
  if (!phone || !amount) return;
  try { await api('/functions/v1/mpesa', { phone, amount }); showToast('Enter your M-Pesa PIN on your phone', 'success'); }
  catch (e) { showToast(e.message, 'error'); }
};
window.sendP2PTransfer = () => showToast('Transfers are not available yet', 'error');
walletBalanceKES = 0; walletTx = [];
document.addEventListener('visibilitychange', () => { if (!document.hidden) pullMarket(); });
window.addEventListener('DOMContentLoaded', pullMarket);
setInterval(() => { if (!document.hidden) pullMarket(); }, 30000);
