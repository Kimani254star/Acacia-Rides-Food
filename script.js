    (window.tailwind = window.tailwind || {}).config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            acacia: {
              50: '#ecfdf5',
              100: '#d1fae5',
              400: '#34d399',
              500: '#10b981',
              600: '#059669',
              700: '#047857',
              900: '#064e3b'
            }
          }
        }
      }
    };
  
    function lsGet(k, f) { try { const v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } }
    function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

    const places = ['Kanyariri Center, Nairobi', 'Kanyariri Market, Nairobi', 'Westlands Mall, Nairobi', 'CBD Kencom Stage, Nairobi', 'Jomo Kenyatta Intl Airport (JKIA)'];
    const PLACE_COORDS = {
      'Kanyariri Center, Nairobi': [-1.2584, 36.6881],
      'Kanyariri Market, Nairobi': [-1.2590, 36.6895],
      'Westlands Mall, Nairobi': [-1.2676, 36.8108],
      'CBD Kencom Stage, Nairobi': [-1.2856, 36.8255],
      'Jomo Kenyatta Intl Airport (JKIA)': [-1.3192, 36.9278]
    };
    const rideTiers = [
      { id: 'go', name: 'Acacia Go', desc: 'Affordable everyday rides', eta: '3 min', priceKES: 450, surge: 1.0 },
      { id: 'comfort', name: 'Acacia Comfort', desc: 'Extra legroom', eta: '5 min', priceKES: 650, surge: 1.15 },
      { id: 'boda', name: 'Acacia Boda', desc: 'Fast motorbike', eta: '2 min', priceKES: 180, surge: 1.0 },
      { id: 'xl', name: 'Acacia XL', desc: 'SUVs for groups', eta: '6 min', priceKES: 950, surge: 1.2 }
    ];

    const fontGroups = [
      { letter: 'A', fonts: [{ name: 'Aptos', stack: "'Aptos', 'Inter', sans-serif" }, { name: 'Arial', stack: "Arial, sans-serif" }, { name: 'Arial Black', stack: "'Arial Black', sans-serif" }] },
      { letter: 'B', fonts: [{ name: 'Bahnschrift', stack: "'Bahnschrift', 'Roboto', sans-serif" }, { name: 'Baskerville', stack: "Baskerville, Georgia, serif" }, { name: 'Book Antiqua', stack: "'Book Antiqua', Georgia, serif" }] },
      { letter: 'C', fonts: [{ name: 'Calibri', stack: "Calibri, 'Open Sans', sans-serif" }, { name: 'Cambria', stack: "Cambria, Georgia, serif" }, { name: 'Century Gothic', stack: "'Century Gothic', 'Montserrat', sans-serif" }] },
      { letter: 'D', fonts: [{ name: 'Dubai', stack: "'Dubai', 'Noto Sans', sans-serif" }] },
      { letter: 'E', fonts: [{ name: 'Ebrima', stack: "Ebrima, sans-serif" }, { name: 'Elephant', stack: "Elephant, Georgia, serif" }, { name: 'Engravers MT', stack: "'Engravers MT', Georgia, serif" }] },
      { letter: 'F', fonts: [{ name: 'Forte', stack: "Forte, cursive" }, { name: 'Franklin Gothic', stack: "'Franklin Gothic Medium', sans-serif" }, { name: 'Freestyle Script', stack: "'Freestyle Script', cursive" }] },
      { letter: 'G', fonts: [{ name: 'Garamond', stack: "Garamond, Georgia, serif" }, { name: 'Georgia', stack: "Georgia, serif" }, { name: 'Gill Sans MT', stack: "'Gill Sans MT', sans-serif" }] },
      { letter: 'H', fonts: [{ name: 'Haettenschweiler', stack: "Haettenschweiler, sans-serif" }, { name: 'Helvetica', stack: "Helvetica, Arial, sans-serif" }, { name: 'High Tower Text', stack: "'High Tower Text', Georgia, serif" }] },
      { letter: 'I', fonts: [{ name: 'Impact', stack: "Impact, sans-serif" }, { name: 'Ink Free', stack: "'Ink Free', cursive" }, { name: 'Inter', stack: "'Inter', system-ui, sans-serif" }] },
      { letter: 'J', fonts: [{ name: 'Javanese Text', stack: "'Javanese Text', serif" }, { name: 'Jokerman', stack: "Jokerman, fantasy" }, { name: 'Juice ITC', stack: "'Juice ITC', sans-serif" }] },
      { letter: 'K', fonts: [{ name: 'Kristen ITC', stack: "'Kristen ITC', cursive" }, { name: 'Kunstler Script', stack: "'Kunstler Script', cursive" }] },
      { letter: 'L', fonts: [{ name: 'Lato', stack: "'Lato', sans-serif" }, { name: 'Lucida Console', stack: "'Lucida Console', monospace" }, { name: 'Lucida Sans', stack: "'Lucida Sans', sans-serif" }] },
      { letter: 'M', fonts: [{ name: 'Merriweather', stack: "'Merriweather', Georgia, serif" }, { name: 'Microsoft Sans Serif', stack: "'Microsoft Sans Serif', sans-serif" }, { name: 'Montserrat', stack: "'Montserrat', sans-serif" }] },
      { letter: 'N', fonts: [{ name: 'Noto Sans', stack: "'Noto Sans', sans-serif" }, { name: 'Noto Serif', stack: "'Noto Serif', serif" }, { name: 'Nunito', stack: "'Nunito', sans-serif" }] },
      { letter: 'O', fonts: [{ name: 'OCR A Extended', stack: "'OCR A Extended', monospace" }, { name: 'Old English Text MT', stack: "'Old English Text MT', serif" }, { name: 'Open Sans', stack: "'Open Sans', sans-serif" }] },
      { letter: 'P', fonts: [{ name: 'Palatino Linotype', stack: "'Palatino Linotype', Georgia, serif" }, { name: 'Playfair Display', stack: "'Playfair Display', Georgia, serif" }, { name: 'Poppins', stack: "'Poppins', sans-serif" }] },
      { letter: 'Q', fonts: [{ name: 'Quicksand', stack: "'Quicksand', sans-serif" }] },
      { letter: 'R', fonts: [{ name: 'Roboto', stack: "'Roboto', sans-serif" }, { name: 'Roboto Mono', stack: "'Roboto Mono', monospace" }, { name: 'Rockwell', stack: "Rockwell, Georgia, serif" }] },
      { letter: 'S', fonts: [{ name: 'Segoe UI', stack: "'Segoe UI', sans-serif" }, { name: 'Sitka', stack: "'Sitka Text', Georgia, serif" }, { name: 'Stencil', stack: "Stencil, sans-serif" }] },
      { letter: 'T', fonts: [{ name: 'Tahoma', stack: "Tahoma, sans-serif" }, { name: 'Times New Roman', stack: "'Times New Roman', serif" }, { name: 'Trebuchet MS', stack: "'Trebuchet MS', sans-serif" }] },
      { letter: 'V', fonts: [{ name: 'Verdana', stack: "Verdana, sans-serif" }, { name: 'Viner Hand ITC', stack: "'Viner Hand ITC', cursive" }, { name: 'Vivaldi', stack: "Vivaldi, cursive" }] },
      { letter: 'W', fonts: [{ name: 'Wide Latin', stack: "'Wide Latin', serif" }, { name: 'Wingdings', stack: "Wingdings, sans-serif" }] },
      { letter: 'Y', fonts: [{ name: 'Yu Gothic', stack: "'Yu Gothic', sans-serif" }] }
    ];

    let currentUser = lsGet('acacia_user', null);
    let authMode = 'login';
    let currency = lsGet('acacia_currency', 'KES');
    const USD_RATE = 130;
    let selectedTierId = 'go';
    let selectedPayment = 'M-Pesa';
    let activeFontName = lsGet('acacia_font_name', 'Inter');
    let activeFontStack = lsGet('acacia_font_stack', "'Inter', system-ui, sans-serif");
    let walletBalanceKES = Number(lsGet('acacia_wallet', 0));
    let walletTx = lsGet('acacia_wallet_tx', []);
    let activityLog = lsGet('acacia_activity', []);
    var PLATFORM_RATE = 0.15;
    let commissionLedger = lsGet('acacia_commission_ledger', []);
    let savedPins = lsGet('acacia_saved_pins', {});
    let promoCode = null;
    let promoCodes = lsGet('acacia_promos', { ACACIA20: 0.2 });
    let restaurants = lsGet('acacia_restaurants', [
      { id: 'r1', name: 'Nyama Choma Hub', category: 'Kenyan Local', rating: 4.8, time: '25-35 min', img: 'https://placehold.co/600x360/064e3b/ecfdf5?text=Nyama+Choma+Hub', menu: [{ id: 'm1', name: '1kg Goat Nyama Choma', priceKES: 1200, available: true }] },
      { id: 'r2', name: 'Acacia Smash Burgers', category: 'Burgers', rating: 4.7, time: '20-30 min', img: 'https://placehold.co/600x360/1e293b/ffffff?text=Acacia+Smash+Burgers', menu: [{ id: 'm2', name: 'Double Cheese Smash', priceKES: 780, available: true }] }
    ]);
    let partnerOrders = lsGet('acacia_partner_orders', [
      { id: 'ORD-501', customer: 'Amina H.', items: '1kg Goat Nyama Choma', totalKES: 1350, status: 'Pending' }
    ]);
    let driverRequests = lsGet('acacia_driver_requests', [
      { id: 'REQ-81', pickup: 'Kanyariri Center', dropoff: 'Westlands Mall', fareKES: 450 }
    ]);
    let driverShift = lsGet('acacia_driver_shift', { online: true, hoursToday: 4.5, licenseExpiry: '2027-08-15' });
    let payoutRequests = lsGet('acacia_payout_requests', []);
    let adminDrivers = lsGet('acacia_admin_drivers', [
      { id: 'drv-1', name: 'James Kamau', rating: 4.92, status: 'Active' },
      { id: 'drv-2', name: 'Peter Mwangi', rating: 2.85, status: 'Warning' }
    ]);
    let adminComplaints = lsGet('acacia_admin_complaints', [
      { id: 'CMP-104', reporter: 'Amina H.', target: 'Peter Mwangi', message: 'Route detour near Kikuyu.', status: 'Open', reply: '' }
    ]);
    let adminCustomers = lsGet('acacia_admin_customers', [
      { name: 'Amina Hassan', type: 'Rider & Food', trips: 14 }
    ]);
    let activeAdminSub = 'dashboard';
    let activePortalSub = 'overview';
    let cart = [];
    let splitCount = 2;
    let splitPaid = {};
    let mapPinMode = 'dropoff';
    let realMap = null, pickupMarker = null, stopMarker = null, dropoffMarker = null, routeLine = null, activeTileLayer = null;
    const TILE_URLS = {
      voyager: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      osm: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    };

    function isAdminUser() { return Boolean(currentUser && currentUser.role === 'Admin'); }
    function formatPrice(kes) { return currency === 'USD' ? '$' + (kes / USD_RATE).toFixed(2) : 'KES ' + Math.round(kes).toLocaleString(); }
    function showToast(msg, type = 'success') {
      const box = document.getElementById('toast-container');
      const el = document.createElement('div');
      const colors = { success: 'bg-slate-900 dark:bg-acacia-600 text-white', info: 'bg-slate-800 text-white', error: 'bg-red-600 text-white' };
      el.className = `toast-enter px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold ${colors[type] || colors.info}`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => el.remove(), 2600);
    }
    function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
    function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }
    function toggleTheme() {
      const isDark = document.documentElement.classList.toggle('dark');
      lsSet('acacia_theme', isDark ? 'dark' : 'light');
      document.getElementById('theme-icon')?.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      if (window.lucide) lucide.createIcons();
    }
    function toggleCurrency() {
      currency = currency === 'KES' ? 'USD' : 'KES';
      lsSet('acacia_currency', currency);
      document.getElementById('currency-btn').textContent = currency;
      renderRideTiers(); renderRestaurants(); renderCart(); updateWalletUI();
    }

    function openAuthModal(mode = 'login') { switchAuthMode(mode); openModal('auth-modal'); }
    function switchAuthMode(mode) {
      authMode = mode;
      const isSignup = mode === 'signup';
      document.getElementById('auth-heading').textContent = isSignup ? 'Create account' : 'Login';
      document.getElementById('auth-submit-btn').textContent = isSignup ? 'Create account' : 'Login';
      document.getElementById('auth-tab-login').className = !isSignup
        ? 'px-3 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm transition'
        : 'px-3 py-1 rounded-lg text-xs font-bold text-slate-600 transition';
      document.getElementById('auth-tab-signup').className = isSignup
        ? 'px-3 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm transition'
        : 'px-3 py-1 rounded-lg text-xs font-bold text-slate-600 transition';
      document.getElementById('auth-fullname-wrap').classList.toggle('hidden', !isSignup);
      document.getElementById('auth-plan-wrap').classList.toggle('hidden', !isSignup);
      document.getElementById('auth-confirm-wrap').classList.toggle('hidden', !isSignup);
      document.getElementById('auth-company-wrap').classList.toggle('hidden', !isSignup);
      document.getElementById('auth-switch-text').innerHTML = isSignup
        ? `Already have an account? <button type="button" onclick="switchAuthMode('login')" class="font-bold text-slate-900 hover:text-[#0b4fe6] hover:underline">Login</button>`
        : `Don't have an account? <button type="button" onclick="switchAuthMode('signup')" class="font-bold text-slate-900 hover:text-[#0b4fe6] hover:underline">Create account</button>`;
    }
    function handleAuthSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const role = document.getElementById('auth-role').value;
      const fullName = document.getElementById('auth-fullname')?.value?.trim();
      const company = document.getElementById('auth-company')?.value?.trim();
      const name = authMode === 'signup' && fullName ? fullName : email.split('@')[0];
      currentUser = { name, email, role, company };
      if (document.getElementById('auth-remember')?.checked) lsSet('acacia_user', currentUser);
      updateAuthUI(); closeModal('auth-modal');
      activePortalSub = 'overview';
      switchMode(role === 'Admin' ? 'admin' : 'portal');
      showToast(`Signed in as ${role}`, 'success');
    }
    function logoutUser() {
      currentUser = null;
      try { localStorage.removeItem('acacia_user'); } catch (e) {}
      updateAuthUI(); switchMode('ride');
    }
    function updateAuthUI() {
      const showAdmin = isAdminUser();
      const showPortal = Boolean(currentUser && !showAdmin);
      document.getElementById('header-auth-btn').classList.toggle('hidden', Boolean(currentUser));
      document.getElementById('header-user-pill').classList.toggle('hidden', !currentUser);
      if (currentUser) {
        document.getElementById('header-user-name').textContent = currentUser.name;
        document.getElementById('header-user-role').textContent = currentUser.role;
        document.getElementById('header-user-initials').textContent = currentUser.name.slice(0, 2).toUpperCase();
      }
      document.getElementById('nav-admin-btn').classList.toggle('hidden', !showAdmin);
      document.getElementById('nav-portal-btn').classList.toggle('hidden', !showPortal);
      if (showPortal) {
        document.getElementById('nav-portal-label').textContent = currentUser.role === 'Driver' ? 'Driver Hub' : currentUser.role === 'Restaurant Partner' ? 'Store Hub' : currentUser.role === 'Cloth Seller' ? 'Seller Hub' : 'My Hub';
      }
    }

    function switchMode(mode) {
      if (mode === 'admin' && !isAdminUser()) return openAuthModal('login');
      if (mode === 'portal' && !currentUser) return openAuthModal('login');
      document.getElementById('ride-section').classList.toggle('hidden', mode !== 'ride');
      document.getElementById('food-section').classList.toggle('hidden', mode !== 'food');
      document.body.classList.toggle('cv-mode', mode === 'food' || mode === 'clothes');
      document.getElementById('clothes-section').classList.toggle('hidden', mode !== 'clothes');
      if (mode === 'clothes') renderShop();
      if (mode === 'food') renderRestaurants();
      document.getElementById('admin-section').classList.toggle('hidden', mode !== 'admin');
      document.getElementById('portal-section').classList.toggle('hidden', mode !== 'portal');
      if (mode === 'ride') setTimeout(() => realMap && realMap.invalidateSize(), 120);
      if (mode === 'admin') { updateAdminKPIs(); renderAdminWorkspace(); }
      if (mode === 'portal') renderPortal();
      if (window.lucide) lucide.createIcons();
    }

    function switchAdminSub(sub) {
      activeAdminSub = sub;
      document.querySelectorAll('.admin-sub-btn').forEach(b => {
        b.className = b.dataset.asub === sub
          ? 'admin-sub-btn w-full text-left px-3 py-2.5 rounded-2xl text-xs font-extrabold bg-[#0b4fe6]/10 text-[#0b4fe6]'
          : 'admin-sub-btn w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800';
      });
      renderAdminWorkspace();
    }
    function updateAdminKPIs() {
      const gross = commissionLedger.reduce((s, r) => s + r.grossKES, 0);
      const comm = commissionLedger.reduce((s, r) => s + Math.round(r.grossKES * r.rate), 0);
      document.getElementById('admin-kpi-gross').textContent = formatPrice(gross);
      document.getElementById('admin-kpi-comm').textContent = formatPrice(comm);
      document.getElementById('admin-kpi-payouts').textContent = formatPrice(Math.max(0, gross - comm));
      document.getElementById('admin-kpi-blocked').textContent = String(adminDrivers.filter(d => d.status === 'Blocked').length);
    }
    function renderAdminWorkspace() {
      const ws = document.getElementById('admin-workspace');
      if (activeAdminSub === 'complaints') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Complaints Queue</h2>` + adminComplaints.map(c => `<div class="p-3.5 rounded-2xl border space-y-2 text-xs"><div class="flex justify-between font-bold"><span>${c.id} • ${c.reporter} → ${c.target}</span><span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">${c.status}</span></div><p>${c.message}</p><div class="flex gap-2"><input id="rep-${c.id}" value="${c.reply || ''}" placeholder="Admin reply..." class="flex-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800"/><button onclick="setComplaintStatus('${c.id}','Investigating')" class="px-3 py-1.5 rounded-xl bg-amber-500 text-white font-bold">Investigate</button><button onclick="setComplaintStatus('${c.id}','Resolved')" class="px-3 py-1.5 rounded-xl bg-acacia-600 text-white font-bold">Resolve</button></div></div>`).join('');
      } else if (activeAdminSub === 'drivers') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Drivers &amp; Rating Blocks</h2>` + adminDrivers.map(d => `<div class="p-3.5 rounded-2xl border flex justify-between items-center text-xs"><div><div class="font-bold">${d.name} • ★ ${d.rating}</div><div class="text-slate-500">${d.status}</div></div><button onclick="toggleDriverBlock('${d.id}')" class="px-3 py-1.5 rounded-xl ${d.status === 'Blocked' ? 'bg-acacia-600' : 'bg-red-600'} text-white font-bold">${d.status === 'Blocked' ? 'Unblock' : 'Block'}</button></div>`).join('');
      } else if (activeAdminSub === 'payouts') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Driver Payout Requests</h2>` + (payoutRequests.map((p, i) => `<div class="p-3.5 rounded-2xl border flex justify-between items-center text-xs"><div><div class="font-bold">${p.driver} • ${formatPrice(p.amountKES)}</div><div class="text-slate-500">${p.status}</div></div><button onclick="approvePayout(${i})" class="px-3 py-1.5 rounded-xl bg-acacia-600 text-white font-bold">Approve</button></div>`).join('') || '<div class="text-xs text-slate-400">No payout requests.</div>');
      } else if (activeAdminSub === 'customers') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Customers</h2>` + adminCustomers.map(c => `<div class="p-3 rounded-2xl border text-xs flex justify-between"><b>${c.name}</b><span>${c.type} • ${c.trips} trips</span></div>`).join('');
      } else if (activeAdminSub === 'settings') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Settings &amp; Fonts</h2><p class="text-xs text-slate-500">Active font: <b>${activeFontName}</b></p><button onclick="openFontStudio()" class="px-4 py-2 rounded-xl bg-acacia-600 text-white text-xs font-bold">Open Font Studio (A–Y)</button>`;
      } else {
        ws.innerHTML = `<h2 class="text-base font-extrabold capitalize">${activeAdminSub}</h2><div class="text-xs text-slate-500">Ledger entries: ${commissionLedger.length} • Complaints: ${adminComplaints.length} • Active module ready.</div>`;
      }
    }
    function setComplaintStatus(id, status) {
      const reply = document.getElementById(`rep-${id}`)?.value || '';
      adminComplaints = adminComplaints.map(c => c.id === id ? { ...c, status, reply } : c);
      lsSet('acacia_admin_complaints', adminComplaints); renderAdminWorkspace(); showToast(`${id} → ${status}`, 'success');
    }
    function toggleDriverBlock(id) {
      adminDrivers = adminDrivers.map(d => d.id === id ? { ...d, status: d.status === 'Blocked' ? 'Active' : 'Blocked' } : d);
      lsSet('acacia_admin_drivers', adminDrivers); updateAdminKPIs(); renderAdminWorkspace();
    }
    function approvePayout(i) {
      payoutRequests[i].status = 'Approved';
      lsSet('acacia_payout_requests', payoutRequests); renderAdminWorkspace(); showToast('Payout approved', 'success');
    }
    function exportCommissionCSV() {
      const csv = ['ID,Service,Gross_KES,Commission_KES'].concat(commissionLedger.map(r => `${r.id},${r.service},${r.grossKES},${Math.round(r.grossKES * r.rate)}`)).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'acacia-commission.csv'; a.click();
    }

    function renderPortal() {
      const role = currentUser.role;
      document.getElementById('portal-section').classList.toggle('seller', role === 'Cloth Seller');
      if (role === 'Cloth Seller') return renderSellerHub();
      const sidebar = document.getElementById('portal-sidebar');
      const ws = document.getElementById('portal-workspace');

      const config = role === 'Driver'
        ? {
            brand: 'Acacia Driver',
            sub: 'Fleet & Earnings',
            badge: 'DRIVER',
            groups: [
              { title: 'Dispatch', items: [['overview', '🏠', 'Dashboard'], ['requests', '🚗', 'Ride Requests'], ['shifts', '⏱️', 'Shifts & Documents']] },
              { title: 'Finance', items: [['payouts', '💸', 'Payouts & Ledger']] }
            ]
          }
        : role === 'Restaurant Partner'
          ? {
              brand: 'Acacia Partner',
              sub: 'Kitchen & Menu',
              badge: 'PARTNER',
              groups: [
                { title: 'Kitchen', items: [['overview', '🏠', 'Dashboard'], ['orders', '📦', 'Bookings & Orders'], ['menu', '🍽️', 'Menu & Stock'], ['promos', '🎟️', 'Promos & Quotes']] },
                { title: 'Account', items: [['invoices', '🧾', 'Invoices']] }
              ]
            }
          : {
              brand: 'Acacia Rider',
              sub: 'Trips & Food',
              badge: 'RIDER',
              groups: [
                { title: 'Activity', items: [['overview', '🏠', 'Dashboard'], ['saved', '📍', 'Saved Places'], ['orders', '🧾', 'Trips & Repeat Orders']] },
                { title: 'Payments', items: [['wallet', '💳', 'Wallet & Split Fare']] }
              ]
            };

      const groupHtml = config.groups.map(g =>
        `<div class="pt-2 pb-1 px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${g.title}</div>` +
        g.items.map(([k, ico, lbl]) =>
          `<button onclick="activePortalSub='${k}';renderPortal();" class="w-full text-left px-3 py-2.5 rounded-2xl text-xs flex items-center gap-2 ${activePortalSub === k ? 'font-extrabold bg-[#0b4fe6]/10 text-[#0b4fe6]' : 'font-bold hover:bg-slate-100 dark:hover:bg-slate-800'}">${ico} <span>${lbl}</span></button>`
        ).join('')
      ).join('');

      sidebar.innerHTML =
        `<div class="px-3 py-2 flex items-center justify-between">
          <div>
            <div class="text-base font-extrabold text-[#0b4fe6]">${config.brand}</div>
            <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">${config.sub}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[#0b4fe6] dark:text-blue-300 text-[10px] font-extrabold">${config.badge}</span>
        </div>` +
        groupHtml +
        `<div class="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
          <button onclick="switchMode('ride')" class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">🗺️ <span>Back to Map</span></button>
          <button onclick="openFontStudio()" class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">🔤 <span>Font Studio (A–Y)</span></button>
          <button onclick="logoutUser()" class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">🚪 <span>Logout</span></button>
        </div>`;

      if (role === 'Driver' && activePortalSub === 'requests') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Incoming Ride Requests</h2>` + (driverRequests.map((req, i) => `<div class="p-4 rounded-2xl border flex justify-between items-center text-xs"><div><b>${req.pickup} → ${req.dropoff}</b><div class="text-acacia-600 font-bold">${formatPrice(req.fareKES)}</div></div><div class="flex gap-2"><button onclick="acceptDriverReq(${i})" class="px-3 py-1.5 rounded-xl bg-acacia-600 text-white font-bold">Accept</button><button onclick="declineDriverReq(${i})" class="px-3 py-1.5 rounded-xl bg-slate-200 font-bold">Decline</button></div></div>`).join('') || '<div class="text-xs text-slate-400">No pending requests.</div>');
      } else if (role === 'Driver' && activePortalSub === 'shifts') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Shift &amp; Documents</h2><div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs space-y-2"><div>Status: <b>${driverShift.online ? 'Online' : 'Offline'}</b> • Hours today: <b>${driverShift.hoursToday}h</b></div><div>License expiry: <b>${driverShift.licenseExpiry}</b></div><button onclick="driverShift.online=!driverShift.online;lsSet('acacia_driver_shift',driverShift);renderPortal();" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold">Toggle Shift</button></div>`;
      } else if (role === 'Driver' && activePortalSub === 'payouts') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Request Payout</h2><div class="flex gap-2 text-xs"><input id="payout-amt" type="number" placeholder="Amount KES" class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><button onclick="requestDriverPayout()" class="px-4 py-2 rounded-xl bg-acacia-600 text-white font-bold">Submit</button></div>`;
      } else if (role === 'Restaurant Partner' && activePortalSub === 'orders') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Live Orders</h2>` + partnerOrders.map((o, i) => `<div class="p-4 rounded-2xl border flex justify-between items-center text-xs"><div><b>${o.id} • ${o.customer}</b><div class="text-slate-500">${o.items} • ${formatPrice(o.totalKES)}</div></div><button onclick="advancePartnerOrder(${i})" class="px-3 py-1.5 rounded-xl bg-acacia-600 text-white font-bold">${o.status} → Next</button></div>`).join('');
      } else if (role === 'Restaurant Partner' && activePortalSub === 'menu') {
        const r = myRestaurant();
        ws.innerHTML = `<h2 class="text-base font-extrabold">Menu &amp; Stock (${r.name})</h2>` + r.menu.map((m, i) => `<div class="p-3 rounded-2xl border flex justify-between items-center text-xs"><span><b>${m.name}</b> • ${formatPrice(m.priceKES)}</span><button onclick="toggleDishStock(${i})" class="px-3 py-1 rounded-xl ${m.available ? 'bg-acacia-600' : 'bg-slate-400'} text-white font-bold">${m.available ? 'In Stock' : 'Sold Out'}</button></div>`).join('') + `<div class="flex gap-2 text-xs"><input id="new-dish-name" placeholder="New dish" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><input id="new-dish-price" type="number" placeholder="KES" class="w-24 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><input id="new-dish-photo" type="file" accept="image/*" aria-label="Food photo" class="w-40"/><button onclick="addPartnerDish()" class="px-4 py-2 rounded-xl bg-[#0b4fe6] text-white font-bold">+ Add</button></div>`;
      } else if (role === 'Restaurant Partner' && activePortalSub === 'promos') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Promo Codes</h2><div class="flex gap-2 text-xs"><input id="new-promo-code" placeholder="CODE" class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 uppercase"/><input id="new-promo-pct" type="number" placeholder="% off" class="w-24 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><button onclick="addPartnerPromo()" class="px-4 py-2 rounded-xl bg-acacia-600 text-white font-bold">Create</button></div><div class="text-xs text-slate-500">Active codes: ${Object.keys(promoCodes).join(', ')}</div>`;
      } else if (role === 'Rider' && activePortalSub === 'saved') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Saved Places</h2><div class="text-xs space-y-1"><div>Home: <b>${savedPins.home || 'Kanyariri Market, Nairobi'}</b></div><div>Work: <b>${savedPins.work || 'CBD Kencom Stage, Nairobi'}</b></div></div>`;
      } else if (role === 'Rider' && activePortalSub === 'orders') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Repeat Past Orders</h2>` + (activityLog.map((a, i) => `<div class="p-3 rounded-2xl border flex justify-between items-center text-xs"><span><b>${a.title}</b> • ${formatPrice(a.amountKES)}</span><button onclick="repeatActivity(${i})" class="px-3 py-1 rounded-xl bg-acacia-600 text-white font-bold">Repeat</button></div>`).join('') || '<div class="text-xs text-slate-400">No orders yet.</div>');
      } else if (role === 'Rider' && activePortalSub === 'wallet') {
        ws.innerHTML = `<h2 class="text-base font-extrabold">Wallet: ${formatPrice(walletBalanceKES)}</h2><button onclick="openWalletModal()" class="px-4 py-2 rounded-xl bg-[#0b4fe6] text-white text-xs font-bold">Open Wallet &amp; P2P</button>`;
      } else {
        ws.innerHTML = `<div class="p-5 rounded-2xl bg-slate-900 text-white"><h2 class="text-xl font-extrabold">${currentUser.name} — ${role} Hub</h2><p class="text-xs text-white/75 mt-1">Active Font: ${activeFontName} • Wallet: ${formatPrice(walletBalanceKES)}</p></div>`;
      }
    }
    function acceptDriverReq(i) {
      const req = driverRequests[i];
      activityLog.unshift({ type: 'ride', title: `${req.pickup} → ${req.dropoff}`, date: 'Just now', amountKES: req.fareKES, status: 'Accepted' });
      commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4), service: 'Ride', ref: req.pickup, grossKES: req.fareKES, rate: PLATFORM_RATE, status: 'Settled' });
      driverRequests.splice(i, 1);
      lsSet('acacia_activity', activityLog); lsSet('acacia_commission_ledger', commissionLedger); lsSet('acacia_driver_requests', driverRequests);
      renderPortal(); showToast('Ride accepted & logged!', 'success');
    }
    function declineDriverReq(i) { driverRequests.splice(i, 1); lsSet('acacia_driver_requests', driverRequests); renderPortal(); }
    function requestDriverPayout() {
      const amt = Number(document.getElementById('payout-amt')?.value) || 0;
      if (amt <= 0) return;
      payoutRequests.unshift({ driver: currentUser.name, amountKES: amt, status: 'Pending' });
      lsSet('acacia_payout_requests', payoutRequests); showToast('Payout requested!', 'success');
    }
    function advancePartnerOrder(i) {
      const flow = ['Pending', 'Preparing', 'Ready', 'Completed'];
      const cur = partnerOrders[i].status;
      partnerOrders[i].status = flow[Math.min(flow.length - 1, flow.indexOf(cur) + 1)];
      lsSet('acacia_partner_orders', partnerOrders); renderPortal();
    }
    function toggleDishStock(i) { const m = myRestaurant().menu[i]; m.available = m.available === false; lsSet('acacia_restaurants', restaurants); renderPortal(); renderRestaurants(); }
    function addPartnerDish() {
      const name = document.getElementById('new-dish-name')?.value?.trim();
      const priceKES = Number(document.getElementById('new-dish-price')?.value) || 0;
      if (!name || !priceKES) return;
      readPhoto('new-dish-photo', img => {
        myRestaurant().menu.push({ id: 'm-' + Date.now(), name: clean(name), priceKES, available: true, img });
        lsSet('acacia_restaurants', restaurants); renderPortal(); renderRestaurants(); showToast('Dish added!', 'success');
      });
    }
    function addPartnerPromo() {
      const code = (document.getElementById('new-promo-code')?.value || '').trim().toUpperCase();
      const pct = Number(document.getElementById('new-promo-pct')?.value) || 0;
      if (!code || pct <= 0) return;
      promoCodes[code] = Math.min(0.8, pct / 100);
      lsSet('acacia_promos', promoCodes); renderPortal(); showToast(`Promo ${code} active`, 'success');
    }
    function repeatActivity(i) { showToast(`Repeating ${activityLog[i].title}`, 'info'); switchMode('food'); }

    function openFontStudio() { renderFontList(); openModal('font-studio-drawer'); }
    function renderFontList() {
      const q = (document.getElementById('font-search-input')?.value || '').toLowerCase();
      document.getElementById('font-list-container').innerHTML = fontGroups.map(g => {
        const matches = g.fonts.filter(f => f.name.toLowerCase().includes(q));
        if (!matches.length) return '';
        return `<div class="space-y-1.5"><div class="text-xs font-black text-acacia-600 uppercase tracking-widest px-1">${g.letter}</div>` +
          matches.map(f => `<button type="button" onclick="applyFont('${f.name}', decodeURIComponent('${encodeURIComponent(f.stack).replace(/'/g, '%27')}'))" class="w-full text-left px-4 py-2.5 rounded-2xl border flex items-center justify-between ${activeFontName === f.name ? 'border-acacia-500 bg-acacia-50 text-acacia-800 font-extrabold' : 'border-slate-200 dark:border-slate-800 font-bold text-sm'}" style="font-family:${f.stack}"><span>${f.name}</span><span class="text-[10px] opacity-60">Aa</span></button>`).join('') +
          `</div>`;
      }).join('');
    }
    // Windows / Office fonts are missing on phones and Macs: load a similar Google Font as backup.
    const FONT_SUBS = {'Aptos': 'Source Sans 3', 'Arial': 'Arimo', 'Arial Black': 'Archivo Black', 'Bahnschrift': 'Barlow Semi Condensed', 'Baskerville': 'Libre Baskerville', 'Book Antiqua': 'Crimson Text', 'Calibri': 'Carlito', 'Cambria': 'Caladea', 'Century Gothic': 'Questrial', 'Dubai': 'Cairo', 'Ebrima': 'Hind', 'Elephant': 'Abril Fatface', 'Engravers MT': 'Cinzel', 'Forte': 'Lobster', 'Franklin Gothic': 'Libre Franklin', 'Freestyle Script': 'Dancing Script', 'Garamond': 'EB Garamond', 'Georgia': 'Gelasio', 'Gill Sans MT': 'Cabin', 'Haettenschweiler': 'Oswald', 'Helvetica': 'Arimo', 'High Tower Text': 'Cormorant Garamond', 'Impact': 'Anton', 'Ink Free': 'Caveat', 'Javanese Text': 'Noto Sans Javanese', 'Jokerman': 'Mystery Quest', 'Juice ITC': 'Amatic SC', 'Kristen ITC': 'Patrick Hand', 'Kunstler Script': 'Great Vibes', 'Lucida Console': 'Ubuntu Mono', 'Lucida Sans': 'Ubuntu', 'Microsoft Sans Serif': 'Arimo', 'Old English Text MT': 'UnifrakturMaguntia', 'OCR A Extended': 'Share Tech Mono', 'Palatino Linotype': 'Crimson Pro', 'Rockwell': 'Arvo', 'Segoe UI': 'Open Sans', 'Sitka': 'Merriweather', 'Stencil': 'Stardos Stencil', 'Tahoma': 'PT Sans', 'Times New Roman': 'Tinos', 'Trebuchet MS': 'Fira Sans', 'Verdana': 'Noto Sans', 'Viner Hand ITC': 'Indie Flower', 'Vivaldi': 'Tangerine', 'Wide Latin': 'Ultra', 'Yu Gothic': 'Zen Kaku Gothic New', 'Franklin Gothic Medium': 'Libre Franklin'};
    function webFontStack(stack) {
      const first = stack.split(',')[0].replace(/'/g, '').trim();
      const sub = FONT_SUBS[first];
      if (!sub) return stack;
      const id = 'font-' + sub.replace(/ /g, '-');
      if (!document.getElementById(id)) {
        const base = 'https://fonts.googleapis.com/css2?display=swap&family=' + sub.replace(/ /g, '+');
        const link = document.createElement('link');
        link.id = id; link.rel = 'stylesheet'; link.href = base + ':wght@400;700';
        link.onerror = () => { link.onerror = null; link.href = base; }; // single-weight fonts
        document.head.appendChild(link);
      }
      const parts = stack.split(',');
      parts.splice(1, 0, " '" + sub + "'");
      return parts.join(',');
    }
    function applyFont(name, stack) {
      activeFontName = name; activeFontStack = stack || `'${name}', sans-serif`;
      lsSet('acacia_font_name', activeFontName); lsSet('acacia_font_stack', activeFontStack);
      document.documentElement.style.setProperty('--app-font', webFontStack(activeFontStack));
      document.getElementById('active-font-badge').textContent = activeFontName;
      renderFontList(); showToast(`Font set to ${activeFontName}`, 'success');
    }
    function setFontSize(v) { document.documentElement.style.setProperty('--app-font-size', v + 'px'); document.getElementById('font-size-val').textContent = v + 'px'; }
    function resetTypography() { applyFont('Inter', "'Inter', system-ui, sans-serif"); setFontSize(15); }

    function setMapLayer(key) {
      if (!realMap || !TILE_URLS[key]) return;
      if (activeTileLayer) realMap.removeLayer(activeTileLayer);
      activeTileLayer = L.tileLayer(TILE_URLS[key], { maxZoom: 19 }).addTo(realMap);
    }
    function toggleStopInput(show) {
      const w = document.getElementById('stop-input-wrapper');
      w.classList.toggle('hidden', !show);
      if (!show) document.getElementById('stop-input').value = '';
      updateRealMapRoute();
    }
    function saveCurrentPin(slot) {
      const loc = document.getElementById('dropoff-input')?.value?.trim();
      if (!loc) return;
      savedPins[slot] = loc; lsSet('acacia_saved_pins', savedPins);
      showToast(`Saved ${slot.toUpperCase()}`, 'success');
    }
    function useSavedOrPreset(slot, fallback) { quickDestination(savedPins[slot] || fallback); }
    function quickDestination(p) { document.getElementById('dropoff-input').value = p; updateRealMapRoute(); }
    function clearLocationInput(w) { document.getElementById(`${w}-input`).value = ''; }
    function showPlaceSuggestions(which) {
      const inp = document.getElementById(`${which}-input`), box = document.getElementById(`${which}-suggestions`);
      const q = (inp.value || '').toLowerCase();
      const m = places.filter(p => p.toLowerCase().includes(q));
      box.innerHTML = m.map(p => `<button type="button" onclick="document.getElementById('${which}-input').value='${p}';document.getElementById('${which}-suggestions').classList.add('hidden');updateRealMapRoute();" class="w-full text-left px-4 py-2 text-xs hover:bg-slate-100">${p}</button>`).join('');
      box.classList.toggle('hidden', !m.length);
    }
    function createTeardropIcon(isPickup = false) {
      return L.divIcon({ className: '', html: `<div class="gmap-pin ${isPickup ? 'gmap-pin-pickup' : ''}"></div>`, iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26] });
    }
    function initRealMap() {
      if (realMap || typeof L === 'undefined') return;
      realMap = L.map('real-map', { center: [-1.2630, 36.7500], zoom: 12 });
      activeTileLayer = L.tileLayer(TILE_URLS.voyager, { maxZoom: 19 }).addTo(realMap);
      realMap.on('click', (e) => {
        const label = `Pinned (${e.latlng.lat.toFixed(3)}, ${e.latlng.lng.toFixed(3)})`;
        PLACE_COORDS[label] = [e.latlng.lat, e.latlng.lng];
        if (mapPinMode === 'pickup') { document.getElementById('pickup-input').value = label; mapPinMode = 'dropoff'; }
        else { document.getElementById('dropoff-input').value = label; mapPinMode = 'pickup'; }
        updateRealMapRoute();
      });
      updateRealMapRoute();
    }
    async function updateRealMapRoute() {
      if (!realMap) return;
      const pName = document.getElementById('pickup-input')?.value || 'Kanyariri Center, Nairobi';
      const sName = document.getElementById('stop-input')?.value?.trim() || '';
      const dName = document.getElementById('dropoff-input')?.value || 'Westlands Mall, Nairobi';
      const p = PLACE_COORDS[pName] || [-1.2584, 36.6881];
      const s = sName ? (PLACE_COORDS[sName] || null) : null;
      const d = PLACE_COORDS[dName] || [-1.2676, 36.8108];
      const waypoints = s ? [p, s, d] : [p, d];
      [pickupMarker, stopMarker, dropoffMarker, routeLine].forEach(l => l && realMap.removeLayer(l));
      pickupMarker = L.marker(p, { icon: createTeardropIcon(true) }).bindPopup(`<div class="gmap-callout-title">${pName.split(',')[0]}</div><div class="gmap-callout-sub">Pickup</div>`).addTo(realMap);
      if (s) stopMarker = L.circleMarker(s, { radius: 8, color: '#f59e0b', fillColor: '#fbbf24', fillOpacity: 1 }).addTo(realMap);
      dropoffMarker = L.marker(d, { icon: createTeardropIcon(false) }).bindPopup(`<div class="gmap-callout-title">${dName.split(',')[0]}</div><div class="gmap-callout-sub">Destination</div>`, { autoClose: false, closeOnClick: false }).addTo(realMap);
      let coords = waypoints, distKm = null, durMin = null;
      try {
        const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${waypoints.map(([lat, lng]) => `${lng},${lat}`).join(';')}?overview=full&geometries=geojson`);
        if (res.ok) {
          const data = await res.json();
          const route = data?.routes?.[0];
          if (route?.geometry?.coordinates?.length) {
            coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
            distKm = (route.distance / 1000).toFixed(1);
            durMin = Math.max(2, Math.round(route.duration / 60));
          }
        }
      } catch (e) {}
      routeLine = L.polyline(coords, { color: '#ea4335', weight: 4, opacity: 0.9 }).addTo(realMap);
      realMap.fitBounds(L.latLngBounds(waypoints), { padding: [55, 55] });
      dropoffMarker.openPopup();
      if (distKm && durMin) document.getElementById('map-route-stats').textContent = `Est. ${distKm} km • ${durMin} min`;
    }

    function renderRideTiers() {
      const sched = document.getElementById('ride-schedule-select')?.value || 'Now';
      document.getElementById('ride-tiers-list').innerHTML = rideTiers.map(t => `<button type="button" onclick="selectedTierId='${t.id}';renderRideTiers();" class="w-full p-3 rounded-2xl border-2 text-left flex justify-between ${t.id === selectedTierId ? 'border-acacia-500 bg-acacia-50 dark:bg-acacia-900/20' : 'border-slate-200 dark:border-slate-800'}"><div><div class="font-extrabold text-sm">${t.name} ${t.surge > 1 ? `<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800">${t.surge}x</span>` : ''}</div><div class="text-[11px] text-slate-500">${t.desc} • ${sched}</div></div><div class="font-extrabold text-sm">${formatPrice(Math.round(t.priceKES * t.surge))}</div></button>`).join('');
      const cur = rideTiers.find(t => t.id === selectedTierId) || rideTiers[0];
      document.getElementById('request-ride-btn').textContent = `Request ${cur.name} • ${formatPrice(Math.round(cur.priceKES * cur.surge))}`;
    }
    function startRideBooking() {
      const pickup = document.getElementById('pickup-input')?.value?.trim() || 'Kanyariri Center, Nairobi';
      const dropoff = document.getElementById('dropoff-input')?.value?.trim() || 'Westlands Mall, Nairobi';
      const tier = rideTiers.find(t => t.id === selectedTierId) || rideTiers[0];
      const fare = Math.round(tier.priceKES * tier.surge);
      if (selectedPayment === 'Wallet') {
        if (walletBalanceKES < fare) return showToast('Insufficient Wallet balance', 'error');
        walletBalanceKES -= fare;
        walletTx.unshift({ label: `Ride: ${pickup.split(',')[0]} → ${dropoff.split(',')[0]}`, date: 'Just now', amountKES: fare, pos: false });
        lsSet('acacia_wallet', walletBalanceKES); lsSet('acacia_wallet_tx', walletTx); updateWalletUI();
      } else if (selectedPayment === 'M-Pesa') {
        const phone = document.getElementById('mpesa-phone-input')?.value?.trim() || '0712 345 678';
        showToast(`M-Pesa STK prompt sent to ${phone}`, 'info');
      }
      document.getElementById('active-trip-card').classList.remove('hidden');
      document.getElementById('trip-status-badge').textContent = 'Driver Assigned';
      document.getElementById('trip-status-title').textContent = `James Kamau • ${tier.name}`;
      document.getElementById('trip-eta-badge').textContent = tier.eta;
      document.getElementById('trip-progress-bar').style.width = '65%';
      activityLog.unshift({ type: 'ride', title: `${pickup.split(',')[0]} → ${dropoff.split(',')[0]}`, date: 'Just now', amountKES: fare, status: 'Completed' });
      lsSet('acacia_activity', activityLog);
      commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4), service: 'Ride', ref: `${pickup.split(',')[0]} → ${dropoff.split(',')[0]}`, pay: selectedPayment, grossKES: fare, rate: PLATFORM_RATE, status: 'Settled' });
      lsSet('acacia_commission_ledger', commissionLedger);
    }
    function cancelActiveTrip() { document.getElementById('active-trip-card').classList.add('hidden'); }
    function openSplitFareModal() {
      const t = rideTiers.find(x => x.id === selectedTierId) || rideTiers[0];
      const each = Math.ceil((t.priceKES * t.surge) / splitCount);
      document.getElementById('split-count').textContent = splitCount;
      document.getElementById('split-per-person').textContent = formatPrice(each);
      document.getElementById('split-shares-list').innerHTML = Array.from({ length: splitCount }, (_, idx) => `<div class="flex justify-between items-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800"><span>Rider ${idx + 1} (${formatPrice(each)})</span><button onclick="splitPaid[${idx}]=!splitPaid[${idx}];openSplitFareModal();" class="px-2.5 py-1 rounded-lg font-bold ${splitPaid[idx] ? 'bg-acacia-600 text-white' : 'bg-amber-100 text-amber-800'}">${splitPaid[idx] ? 'Paid' : 'Pending'}</button></div>`).join('');
      openModal('split-fare-modal');
    }
    function changeSplitCount(d) { splitCount = Math.min(6, Math.max(2, splitCount + d)); openSplitFareModal(); }
    function openSafetyModal() { openModal('safety-modal'); }
    function openChatDrawer(p) { document.getElementById('chat-peer-name').textContent = p; openModal('chat-drawer'); }
    function sendChatFromInput() { const i = document.getElementById('chat-input'); if (!i.value.trim()) return; document.getElementById('chat-messages').innerHTML += `<div class="bg-acacia-600 text-white p-3 rounded-2xl max-w-[85%] ml-auto">${i.value}</div>`; i.value = ''; }

    function renderRestaurants() {
      const q = (document.getElementById('food-search-input')?.value || '').toLowerCase();
      renderDishes(q);
      document.getElementById('restaurants-grid').innerHTML = restaurants.filter(r => r.name.toLowerCase().includes(q)).map(r => `<div onclick="openMenuDrawer('${r.id}')" class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border cursor-pointer"><img src="${photoPath(r.name)}" data-alt="${r.img}" onerror="this.onerror=()=>{this.onerror=null;this.src=plate};this.src=this.dataset.alt" class="w-full h-40 object-cover"/><div class="p-4"><div class="flex justify-between font-extrabold"><span>${r.name}</span><span>★ ${r.rating}</span></div><div class="text-xs text-slate-500 mt-1">${r.category} • ${r.time}</div></div></div>`).join('');
    }
    function openMenuDrawer(id) {
      const r = restaurants.find(x => x.id === id);
      document.getElementById('menu-drawer-content').innerHTML = `<img src="${photoPath(r.name)}" data-alt="${r.img}" onerror="this.onerror=()=>{this.onerror=null;this.src=plate};this.src=this.dataset.alt" class="w-full h-44 object-cover"/><div class="p-4 space-y-3"><h2 class="text-xl font-extrabold">${r.name}</h2>${r.menu.map(m => `<div class="p-3 rounded-2xl border flex justify-between items-center"><div><div class="font-bold text-sm"><img src="${m.img || photoPath(m.name)}" alt="" onerror="this.remove()" class="w-16 h-16 rounded-xl object-cover mb-1">${m.name}</div><div class="text-xs text-acacia-600 font-bold">${formatPrice(m.priceKES)}</div></div><button ${m.available === false ? 'disabled' : ''} onclick="addToCart('${m.id}','${m.name}',${m.priceKES})" class="px-3 py-1.5 rounded-xl ${m.available === false ? 'bg-slate-300' : 'bg-acacia-600'} text-white text-xs font-bold">${m.available === false ? 'Sold Out' : '+ Add'}</button></div>`).join('')}</div>`;
      openModal('menu-drawer');
    }
    function addToCart(id, name, priceKES) { const e = cart.find(c => c.id === id); if (e) e.qty++; else cart.push({ id, name, priceKES, qty: 1 }); renderCart(); showToast(`${name} added`, 'success'); }
    function openCartDrawer() { renderCart(); openModal('cart-drawer'); }
    function applyPromoCode() {
      const code = (document.getElementById('promo-input')?.value || '').trim().toUpperCase();
      if (promoCodes[code]) { promoCode = code; renderCart(); showToast(`Applied ${code}`, 'success'); }
      else showToast('Unknown promo code', 'error');
    }
    function renderCart() {
      const sub = cart.reduce((s, i) => s + i.priceKES * i.qty, 0);
      const disc = cartDiscount(sub);
      const badge = document.getElementById('header-cart-badge');
      badge.textContent = cart.reduce((s, i) => s + i.qty, 0);
      badge.classList.toggle('hidden', !cart.length);
      document.getElementById('cart-items-container').innerHTML = cart.map(i => `<div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 flex justify-between text-xs font-bold"><span>${i.name} ×${i.qty}</span><span>${formatPrice(i.priceKES * i.qty)}</span></div>`).join('') || '<div class="text-center text-xs text-slate-400 py-8">Cart is empty</div>';
      document.getElementById('cart-total').textContent = formatPrice(sub ? Math.max(0, sub + 150 - disc) : 0);
    }
    function placeFoodOrder() {
      if (!cart.length) return showToast('Cart is empty', 'error');
      const sub = cart.reduce((s, i) => s + i.priceKES * i.qty, 0);
      const disc = cartDiscount(sub);
      const total = Math.max(0, sub + 150 - disc);
      const itemsText = cart.map(i => `${i.name} ×${i.qty}`).join(', ');
      activityLog.unshift({ type: food_or_shop(cart), title: itemsText, date: 'Just now', amountKES: total, status: 'Preparing' });
      const food = cart.filter(i => !String(i.id).startsWith('shop-'));
      if (food.length) partnerOrders.unshift({ id: 'ORD-' + Date.now().toString().slice(-3), customer: currentUser?.name || 'Guest', items: food.map(i => `${i.name} ×${i.qty}`).join(', '), totalKES: food.length === cart.length ? total : food.reduce((s, i) => s + i.priceKES * i.qty, 0), status: 'Pending' });
      recordSales(cart, total - 150);
      lsSet('acacia_activity', activityLog); lsSet('acacia_partner_orders', partnerOrders); lsSet('acacia_commission_ledger', commissionLedger);
      saveShopOrder(cart, currentUser?.name || 'Guest');
      cart = []; promoCode = null; renderCart(); closeModal('cart-drawer'); showToast('Order placed!', 'success'); renderShop(); renderRestaurants();
    }

    function updateWalletUI() {
      document.getElementById('header-wallet-bal').textContent = formatPrice(walletBalanceKES);
      document.getElementById('wallet-modal-bal').textContent = formatPrice(walletBalanceKES);
      document.getElementById('wallet-tx-list').innerHTML = walletTx.map(t => `<div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 flex justify-between"><span>${t.label}</span><span class="font-bold">${t.pos ? '+' : '-'}${formatPrice(t.amountKES)}</span></div>`).join('');
    }
    function openWalletModal() { updateWalletUI(); openModal('wallet-modal'); }
    function topUpWallet() {
      walletBalanceKES += 1000;
      walletTx.unshift({ label: 'M-Pesa Top Up', date: 'Just now', amountKES: 1000, pos: true });
      lsSet('acacia_wallet', walletBalanceKES); lsSet('acacia_wallet_tx', walletTx);
      updateWalletUI(); showToast('Added KES 1,000', 'success');
    }
    function sendP2PTransfer() {
      const rec = document.getElementById('p2p-recipient')?.value?.trim();
      const amt = Number(document.getElementById('p2p-amount')?.value) || 0;
      if (!rec || amt <= 0 || amt > walletBalanceKES) return showToast('Check recipient & balance', 'error');
      walletBalanceKES -= amt;
      walletTx.unshift({ label: `Transfer → ${rec}`, date: 'Just now', amountKES: amt, pos: false });
      lsSet('acacia_wallet', walletBalanceKES); lsSet('acacia_wallet_tx', walletTx);
      updateWalletUI(); showToast(`Sent ${formatPrice(amt)} to ${rec}`, 'success');
    }
    function downloadReceipt(i) {
      const a = activityLog[i];
      const txt = `ACACIA RECEIPT\nItem: ${a.title}\nAmount: ${formatPrice(a.amountKES)}\nStatus: ${a.status}\nDate: ${a.date}`;
      const el = document.createElement('a'); el.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); el.download = `acacia-receipt-${i + 1}.txt`; el.click();
    }
    function openActivityModal() {
      document.getElementById('activity-list').innerHTML = activityLog.map((a, i) => `<div class="p-3 rounded-2xl border flex justify-between items-center gap-2"><div><div class="font-bold">${a.title}</div><div class="text-[10px] text-slate-400">${a.date} • ${a.status}</div></div><div class="flex items-center gap-2"><span class="font-extrabold">${formatPrice(a.amountKES)}</span><button onclick="downloadReceipt(${i})" class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">Receipt</button></div></div>`).join('') || '<div class="text-center text-slate-400 py-6">No activity yet.</div>';
      openModal('activity-modal');
    }

    window.addEventListener('DOMContentLoaded', () => {
      if (lsGet('acacia_theme', 'dark') === 'dark') document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('--app-font', webFontStack(activeFontStack));
      document.getElementById('active-font-badge').textContent = activeFontName;
      document.getElementById('currency-btn').textContent = currency;
      updateAuthUI(); renderRideTiers(); renderRestaurants(); renderCart(); updateWalletUI();
      if (window.lucide) lucide.createIcons();
      initRealMap();
    });
  

;window.__SUPA_URL__ = "https://xglsampckermarjpczdf.supabase.co";
    window.__SUPA_KEY__ = "sb_publishable_x-dPR7pzhvJgag9soW0I8w_yfKTmi6A";
    window.ACX_APP = "Rider";
  

;
// Clothes & Shoes. Sample stock: change names and prices here; add img: 'photo.jpg' to show a real photo.
const SHOE = ['37','38','39','40','41','42','43','44','45'], WEAR = ['S','M','L','XL','XXL'], KIDS = ['2-3y','4-5y','6-7y','8-9y','10-11y'], ONE = ['One size'];
const DEFAULT_SHOP = [
  ['Shoes','👟','White Sneakers',2500,SHOE], ['Shoes','👟','Running Shoes',3200,SHOE], ['Shoes','👞','Leather Office Shoes',3800,SHOE],
  ['Shoes','🥾','Ankle Boots',4200,SHOE], ['Shoes','👠','High Heels',2800,SHOE], ['Shoes','🥿','Flat Pumps',1500,SHOE], ['Shoes','🩴','Sandals',900,SHOE],
  ['Men','👕','Cotton T-Shirt',700,WEAR], ['Men','👔','Formal Shirt',1600,WEAR], ['Men','👖','Slim Jeans',1900,WEAR], ['Men','🧥','Jacket',3500,WEAR], ['Men','🩳','Shorts',850,WEAR],
  ['Women','👗','Summer Dress',2200,WEAR], ['Women','👚','Blouse',1200,WEAR], ['Women','👖','High-Waist Jeans',2000,WEAR], ['Women','🧶','Sweater',1800,WEAR],
  ['Kids','👕','Kids T-Shirt',450,KIDS], ['Kids','👗','Kids Dress',950,KIDS], ['Kids','🧥','Kids Hoodie',1100,KIDS],
  ['Accessories','🧢','Cap',500,ONE], ['Accessories','👜','Handbag',2400,ONE], ['Accessories','🧦','Socks 3-pack',350,ONE], ['Accessories','🕶️','Sunglasses',800,ONE]
].map(([cat, icon, name, price, sizes], i) => ({ id: 'shop-' + i, cat, icon, name, price, sizes }));
let SHOP = lsGet('acacia_shop', DEFAULT_SHOP);
let shopOrders = lsGet('acacia_shop_orders', []);
let shopCat = 'All';
function food_or_shop(items) { return items.every(i => String(i.id).startsWith('shop-')) ? 'shop' : 'food'; }
function pickShopCat(c) { shopCat = c; renderShop(); }
function renderShop() {
  const q = document.getElementById('shop-search').value.toLowerCase();
  const max = Number(document.getElementById('shop-max').value);
  document.getElementById('shop-max-label').textContent = max >= 10000 ? 'Any' : formatPrice(max);
  document.getElementById('shop-cats').innerHTML = ['All','Shoes','Men','Women','Kids','Accessories'].map(c =>
    `<button onclick="pickShopCat('${c}')" class="chip ${c === shopCat ? 'on' : ''}"><span>${c}</span><b>${SHOP.filter(p => !p.soldOut && (c === 'All' || p.cat === c)).length}</b></button>`).join('');
  document.getElementById('shop-grid').innerHTML = SHOP.filter(p => !p.soldOut && (shopCat === 'All' || p.cat === shopCat) && (max >= 10000 || p.price <= max) && (p.name + ' ' + p.cat).toLowerCase().includes(q)).map(p =>
    `<article class="item">
      <div class="pic"><img src="${p.img || photoPath(p.name)}" alt="${p.name}" data-icon="${p.icon}" onerror="this.replaceWith(this.dataset.icon)"><span class="tag">${p.cat}</span></div>
      <div class="info"><h3>${p.name}</h3>
        <select id="size-${p.id}" aria-label="Size">${p.sizes.map(s => `<option>${s}</option>`).join('')}</select>
        <div class="buy"><strong>${formatPrice(p.price)}</strong><button onclick="addShopItem('${p.id}')">+ Add to Cart</button></div></div></article>`).join('') || '<p>Nothing found.</p>';
}
function addShopItem(id) {
  const p = SHOP.find(x => x.id === id), size = document.getElementById('size-' + id).value;
  addToCart(id + '-' + size, `${p.name} (${size})`, p.price);
}

/* ---------- Cloth Seller hub ---------- */
const clean = t => String(t).replace(/[<>&"'`]/g, '').trim();
function saveShopOrder(items, customer) {
  const mine = items.filter(i => String(i.id).startsWith('shop-'));
  if (!mine.length) return;
  shopOrders.unshift({ customer, items: mine.map(i => `${i.name} ×${i.qty}`).join(', '), total: mine.reduce((s, i) => s + i.priceKES * i.qty, 0), status: 'Pending' });
  lsSet('acacia_shop_orders', shopOrders);
}
function sellerTab(t) { activePortalSub = t; renderPortal(); }
function saveShop() { lsSet('acacia_shop', SHOP); renderPortal(); }
function advanceShopOrder(i) {
  const next = { Pending: 'Packed', Packed: 'Out for delivery', 'Out for delivery': 'Delivered' };
  shopOrders[i].status = next[shopOrders[i].status] || 'Delivered';
  lsSet('acacia_shop_orders', shopOrders); renderPortal();
}
function addStock() {
  const v = id => clean(document.getElementById(id).value);
  const name = v('new-item-name'), price = Number(v('new-item-price')), cat = v('new-item-cat');
  if (!name || !(price > 0)) return showToast('Enter a name and price', 'error');
  const sizes = v('new-item-sizes').split(',').map(s => s.trim()).filter(Boolean);
  readPhoto('new-item-photo', img => {
  SHOP.unshift({ img, id: 'shop-' + Date.now(), cat, icon: cat === 'Shoes' ? '👟' : cat === 'Accessories' ? '👜' : '👕', name, price, sizes: sizes.length ? sizes : ['One size'] });
  saveShop(); showToast('Item added', 'success');
  });
}
function setPrice(i, value) { if (Number(value) > 0) { SHOP[i].price = Number(value); saveShop(); } }
function toggleStock(i) { SHOP[i].soldOut = !SHOP[i].soldOut; saveShop(); }
function renderSellerHub() {
  const tab = ['orders', 'stock'].includes(activePortalSub) ? activePortalSub : 'overview';
  const box = 'p-3 rounded-2xl border flex justify-between items-center gap-2 text-xs', input = 'px-3 py-2 rounded-xl border bg-transparent text-xs', btn = 'px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold';
  document.getElementById('portal-sidebar').innerHTML = '<div class="px-3 py-2 text-base font-extrabold">Acacia Seller</div>' +
    [['overview', '🏠 Dashboard'], ['orders', '📦 Orders'], ['stock', '👕 Clothes & Stock']].map(([k, l]) => `<button onclick="sellerTab('${k}')" class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold ${k === tab ? 'bg-emerald-600 text-white' : ''}">${l}</button>`).join('') +
    '<button onclick="logoutUser()" class="w-full text-left px-3 py-2.5 text-xs font-bold text-red-600">🚪 Logout</button>';
  const ws = document.getElementById('portal-workspace');
  if (tab === 'orders') ws.innerHTML = '<h2 class="text-base font-extrabold">Clothes Orders</h2>' + (shopOrders.map((o, i) => `<div class="${box}"><div><b>${clean(o.customer)}</b><div>${o.items} • ${formatPrice(o.total)}</div></div>${o.status === 'Delivered' ? '<b>Delivered</b>' : `<button onclick="advanceShopOrder(${i})" class="${btn}">${o.status} → Next</button>`}</div>`).join('') || '<p class="text-xs">No orders yet.</p>');
  else if (tab === 'stock') ws.innerHTML = `<h2 class="text-base font-extrabold">Clothes & Stock</h2><div class="flex flex-wrap gap-2"><input id="new-item-name" placeholder="Item name" class="${input}"><input id="new-item-price" type="number" placeholder="Price KES" class="${input}"><select id="new-item-cat" class="${input}">${['Shoes', 'Men', 'Women', 'Kids', 'Accessories'].map(c => `<option>${c}</option>`).join('')}</select><input id="new-item-photo" type="file" accept="image/*" aria-label="Item photo" class="${input}"><input id="new-item-sizes" placeholder="Sizes e.g. S,M,L" class="${input}"><button onclick="addStock()" class="${btn}">+ Add</button></div>` +
    SHOP.map((p, i) => `<div class="${box}"><span class="flex-1">${p.icon} <b>${p.name}</b></span><input type="number" aria-label="Price in KES" value="${p.price}" onchange="setPrice(${i}, this.value)" class="${input} w-24"><button onclick="toggleStock(${i})" class="${btn}">${p.soldOut ? 'Sold Out' : 'In Stock'}</button></div>`).join('');
  else ws.innerHTML = `<h2 class="text-base font-extrabold">${clean(currentUser.company || currentUser.name)} — Seller Hub</h2><p class="text-sm">${shopOrders.filter(o => o.status !== 'Delivered').length} open orders • ${SHOP.filter(p => !p.soldOut).length} items in stock</p>`;
}

/* ---------- shared by restaurant and clothes sellers ---------- */
// Shrinks the chosen photo so it fits in browser storage.
function readPhoto(inputId, done) {
  const file = document.getElementById(inputId)?.files[0];
  if (!file) return done('');
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 320 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = img.width * k; c.height = img.height * k;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src); done(c.toDataURL('image/jpeg', 0.75));
  };
  img.onerror = () => showToast('That photo could not be read', 'error');
  img.src = URL.createObjectURL(file);
}
// Each restaurant partner gets their own restaurant, created the first time they open their menu.
function myRestaurant() {
  const owner = currentUser.email.toLowerCase();
  let r = restaurants.find(x => x.owner === owner);
  if (!r) {
    r = { id: 'r-' + Date.now(), owner, name: clean(currentUser.company || currentUser.name), rating: 'New', category: 'Food', time: '30-45 min', menu: [],
      img: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160"><rect width="400" height="160" fill="#d1fae5"/><text x="200" y="105" font-size="70" text-anchor="middle">🍽️</text></svg>') };
    restaurants.push(r); lsSet('acacia_restaurants', restaurants); renderRestaurants();
  }
  return r;
}

;
/* acacia-support.js - customer-side live chat with the Acacia developer panel (Support Hub).
   Upload this file in the SAME folder as each app's index.html (Books, CRM, Sell, Expenses, Payroll, Projects).
   Defines window.acxOpenSupportPanel(). Messages are stored in Supabase (acacia_tickets / acacia_ticket_messages)
   through the acx_ticket_* functions from acacia_support_chat.sql, and appear in the panel under Support. */
(function () {
  'use strict';
  if (window.__acxSupport) return;
  window.__acxSupport = true;

  var root = null, view = 'list', current = null, timer = null, lastCount = -1, sending = false;
  var tickets = [], msgs = [];

  function cfg() {
    var A = window.AcaciaCloud || {};
    return { url: window.__SUPA_URL__ || A.URL, key: window.__SUPA_KEY__ || A.KEY };
  }
  function session() {
    var s = null;
    try { s = window.acxSession && window.acxSession(); } catch (e) {}
    if (!s || !s.companyId) return null;
    var o = s.obj || {};
    var email = String(o.email || o.username || o.user || o.login || '').trim().toLowerCase();
    return {
      companyId: String(s.companyId),
      companyName: String(o.companyName || o.company || o.companyname || ''),
      name: String(o.name || o.fullName || o.fullname || o.displayName || o.username || email || 'Customer'),
      email: email,
      app: String(window.ACX_APP || 'Books')
    };
  }
  function rpc(fn, args) {
    var c = cfg();
    if (!c.url || !c.key) return Promise.reject(new Error('Support is not connected to the cloud yet.'));
    return fetch(c.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('Request failed (' + r.status + ')'));
        return j;
      });
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ago(d) {
    var m = Math.round((Date.now() - new Date(d).getTime()) / 60000);
    if (m < 2) return 'just now'; if (m < 90) return m + ' min ago';
    var h = Math.round(m / 60); if (h < 36) return h + ' h ago';
    return Math.round(h / 24) + ' d ago';
  }

  function css() {
    if (document.getElementById('acxsCss')) return;
    var st = document.createElement('style'); st.id = 'acxsCss';
    st.textContent =
      '#acxsRoot{position:fixed;right:18px;bottom:18px;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 36px);z-index:2147483200;background:#fff;color:#111;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:flex;flex-direction:column;overflow:hidden;font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;border:1px solid #e5e7eb}' +
      '#acxsRoot *{box-sizing:border-box}' +
      '.acxs-h{background:#22615D;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
      '.acxs-h b{flex:1;font-size:15px}.acxs-h small{display:block;opacity:.8;font-weight:400;font-size:11px}' +
      '.acxs-h button{background:transparent;border:0;color:#fff;font-size:18px;cursor:pointer;padding:2px 6px;border-radius:6px}' +
      '.acxs-h button:hover{background:rgba(255,255,255,.18)}' +
      '.acxs-b{flex:1;overflow:auto;padding:12px;background:#f7f7f5}' +
      '.acxs-new{width:100%;padding:11px;border:0;border-radius:10px;background:#22615D;color:#fff;font-weight:600;cursor:pointer;margin-bottom:10px}' +
      '.acxs-item{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:10px 12px;margin-bottom:8px;cursor:pointer}' +
      '.acxs-item:hover{border-color:#22615D}.acxs-item .t{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.acxs-item .m{font-size:12px;color:#6b7280;margin-top:2px;display:flex;gap:8px;align-items:center}' +
      '.acxs-pill{font-size:11px;padding:1px 8px;border-radius:999px;background:#e5e7eb;color:#374151}' +
      '.acxs-pill.open{background:#dcfce7;color:#166534}.acxs-pill.reply{background:#fee2e2;color:#991b1b}' +
      '.acxs-row{display:flex;margin:6px 0}.acxs-row.me{justify-content:flex-end}' +
      '.acxs-msg{max-width:82%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;background:#fff;border:1px solid #e5e7eb}' +
      '.acxs-row.me .acxs-msg{background:#22615D;color:#fff;border-color:#22615D}' +
      '.acxs-msg small{display:block;font-size:10px;opacity:.65;margin-top:3px}' +
      '.acxs-empty{color:#6b7280;text-align:center;padding:22px 10px;font-size:13px}' +
      '.acxs-f{padding:10px;border-top:1px solid #e5e7eb;background:#fff;display:flex;gap:8px;align-items:flex-end}' +
      '.acxs-f textarea{flex:1;resize:none;border:1px solid #d1d5db;border-radius:10px;padding:8px 10px;font:inherit;max-height:100px;outline:none}' +
      '.acxs-f textarea:focus{border-color:#22615D}' +
      '.acxs-f button{border:0;background:#22615D;color:#fff;border-radius:10px;padding:9px 14px;font-weight:600;cursor:pointer}' +
      '.acxs-f button:disabled{opacity:.5;cursor:default}' +
      '.acxs-err{color:#b91c1c;font-size:12px;padding:6px 12px;background:#fef2f2}';
    document.head.appendChild(st);
  }

  function build() {
    css();
    if (root) root.remove();
    root = document.createElement('div'); root.id = 'acxsRoot';
    document.body.appendChild(root);
  }
  function close() {
    stopPoll();
    if (root) { root.remove(); root = null; }
  }
  function stopPoll() { if (timer) { clearInterval(timer); timer = null; } }
  function startPoll(fn, ms) { stopPoll(); timer = setInterval(fn, ms); }
  function setErr(t) {
    var e = root && root.querySelector('.acxs-err');
    if (e) { e.textContent = t || ''; e.style.display = t ? 'block' : 'none'; }
  }

  /* ---------- list view ---------- */
  function showList() {
    view = 'list'; current = null; lastCount = -1;
    var s = session();
    root.innerHTML =
      '<div class="acxs-h"><b>Acacia Support<small>Chat with the developer team</small></b><button id="acxsX" title="Close">&times;</button></div>' +
      '<div class="acxs-b" id="acxsBody"><div class="acxs-empty">Loading your conversations...</div></div><div class="acxs-err" style="display:none"></div>';
    root.querySelector('#acxsX').onclick = close;
    var load = function () {
      rpc('acx_ticket_list', { p_company: s.companyId, p_email: s.email }).then(function (rows) {
        tickets = rows || [];
        if (view !== 'list') return;
        if (!tickets.length && lastCount === -1) { lastCount = 0; return openThread(null); }
        lastCount = tickets.length; drawList();
      }).catch(function (e) {
        if (view !== 'list') return;
        var b = root.querySelector('#acxsBody');
        if (b && lastCount === -1) b.innerHTML = '<div class="acxs-empty">Could not load conversations.<br><small>' + esc(e.message) + '</small><br><br>Ask the developer to run <b>acacia_support_chat.sql</b> in Supabase.</div>';
      });
    };
    load(); startPoll(load, 8000);
  }
  function drawList() {
    var b = root.querySelector('#acxsBody'); if (!b) return;
    b.innerHTML = '<button class="acxs-new" id="acxsNew">+ New conversation</button>' +
      tickets.map(function (t) {
        var reply = t.status !== 'resolved' && t.last_sender === 'support';
        return '<div class="acxs-item" data-id="' + esc(t.id) + '"><div class="t">' + esc(t.subject || 'Support request') + '</div>' +
          '<div class="m"><span class="acxs-pill ' + (reply ? 'reply' : (t.status === 'resolved' ? '' : 'open')) + '">' +
          (reply ? 'New reply' : (t.status === 'resolved' ? 'Resolved' : 'Open')) + '</span><span>' + ago(t.updated_at) + '</span></div></div>';
      }).join('');
    b.querySelector('#acxsNew').onclick = function () { openThread(null); };
    [].forEach.call(b.querySelectorAll('.acxs-item'), function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-id');
        openThread(tickets.filter(function (t) { return String(t.id) === id; })[0]);
      };
    });
  }

  /* ---------- thread view ---------- */
  function openThread(t) {
    view = 'thread'; current = t || null; msgs = []; lastCount = -1;
    var s = session(), hasList = tickets.length > 0;
    root.innerHTML =
      '<div class="acxs-h">' + (hasList ? '<button id="acxsBack" title="Back">&larr;</button>' : '') +
      '<b>' + esc(t ? (t.subject || 'Support request') : 'New conversation') + '<small>' + esc(s.app) + '</small></b><button id="acxsX" title="Close">&times;</button></div>' +
      '<div class="acxs-b" id="acxsBody"></div><div class="acxs-err" style="display:none"></div>' +
      '<div class="acxs-f"><textarea id="acxsIn" rows="1" placeholder="Type your message..."></textarea><button id="acxsSend">Send</button></div>';
    root.querySelector('#acxsX').onclick = close;
    var back = root.querySelector('#acxsBack'); if (back) back.onclick = showList;
    var ta = root.querySelector('#acxsIn');
    ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    root.querySelector('#acxsSend').onclick = send;
    drawThread();
    if (t) { pull(); startPoll(pull, 4000); } else stopPoll();
    setTimeout(function () { ta.focus(); }, 50);
  }
  function drawThread() {
    var b = root && root.querySelector('#acxsBody'); if (!b) return;
    if (!msgs.length) {
      b.innerHTML = '<div class="acxs-empty">' + (current ? 'No messages yet.' : 'Hi! Tell us what you need help with and a developer will reply here.') + '</div>';
      return;
    }
    b.innerHTML = msgs.map(function (m) {
      var me = m.sender === 'customer';
      return '<div class="acxs-row ' + (me ? 'me' : '') + '"><div class="acxs-msg">' + esc(m.body) +
        '<small>' + (me ? 'You' : 'Support') + ' &middot; ' + ago(m.created_at) + '</small></div></div>';
    }).join('');
    b.scrollTop = b.scrollHeight;
  }
  function pull() {
    if (!current || view !== 'thread') return;
    var s = session(); if (!s) return;
    rpc('acx_ticket_messages', { p_ticket: current.id, p_email: s.email }).then(function (rows) {
      rows = rows || [];
      if (view !== 'thread' || rows.length === lastCount) return;
      lastCount = rows.length; msgs = rows; drawThread();
    }).catch(function () {});
  }
  function send() {
    if (sending) return;
    var ta = root.querySelector('#acxsIn'), btn = root.querySelector('#acxsSend');
    var text = (ta.value || '').trim(); if (!text) return;
    var s = session();
    if (!s || !s.email) { setErr('Please sign in again, then reopen support.'); return; }
    sending = true; btn.disabled = true; setErr('');
    var p;
    if (current) {
      p = rpc('acx_ticket_post', { p_ticket: current.id, p_email: s.email, p_body: text });
    } else {
      var subject = text.replace(/\s+/g, ' ').slice(0, 70);
      p = rpc('acx_ticket_create', {
        p_company: s.companyId, p_company_name: s.companyName, p_app: s.app,
        p_name: s.name, p_email: s.email, p_subject: subject, p_body: text
      }).then(function (id) { current = { id: id, subject: subject, status: 'open' }; });
    }
    p.then(function () {
      ta.value = ''; sending = false; btn.disabled = false;
      msgs.push({ sender: 'customer', body: text, created_at: new Date().toISOString() });
      lastCount = msgs.length; drawThread();
      var h = root.querySelector('.acxs-h b'); if (h && current) h.firstChild.nodeValue = current.subject || 'Support request';
      startPoll(pull, 4000);
    }).catch(function (e) {
      sending = false; btn.disabled = false;
      setErr('Could not send: ' + e.message);
    });
  }

  /* ---------- public entry ---------- */
  window.acxOpenSupportPanel = function () {
    var s = session();
    build();
    if (!s || !s.email) {
      root.innerHTML = '<div class="acxs-h"><b>Acacia Support</b><button id="acxsX">&times;</button></div>' +
        '<div class="acxs-b"><div class="acxs-empty">Please sign in to chat with support.</div></div>';
      root.querySelector('#acxsX').onclick = close;
      return;
    }
    showList();
  };
  window.acxCloseSupportPanel = close;
})();

;
/* Acacia Support popup (Acacia Rider & Food) - same look and help options as Acacia Books: a "Support" button, then Navigate, AI Assistant, Chat, Email.
   Self-contained: injects its own styles and button. The Navigate list is read from this app's own left sidebar, so it always matches the menu. */
(function () {
  'use strict';
  if (window.__acxHelp) return; window.__acxHelp = true;
  var CFG = {
    app: "Rider", title: "Acacia Rider & Food", email: "developeracaciabooks@gmail.com,adminacaciabooks@gmail.com",
    nav: "#nav-ride-btn, #nav-food-btn, #nav-clothes-btn, #nav-portal-btn, #nav-admin-btn, header button[title]", skip: ".hidden, #currency-btn, [title='Log out']", active: ".none",
    general: [{"module": "Booking a ride", "keywords": ["ride", "book", "pickup", "dropoff", "fare"], "answer": "Open <b>Ride</b>, set your pickup and drop-off, choose a ride type and payment, then confirm."}, {"module": "Ordering food", "keywords": ["food", "order", "restaurant", "cart", "delivery"], "answer": "Open <b>Food</b>, pick a restaurant, add dishes to your cart, then check out."}, {"module": "Wallet and payments", "keywords": ["wallet", "pay", "payment", "m-pesa", "balance", "split"], "answer": "Tap the wallet in the top bar, or open it from your hub."}]
  };
  CFG.screens = [];
  var KB = [], NAVEL = {}, history = [];
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // Rider's login has no password check, so chats are tied to a random ID kept on this device,
  // never to the typed email (otherwise anyone could type it and read that person's chats).
  var deviceId;
  try { deviceId = localStorage.getItem('acx_rider_chat_id'); } catch (e) {}
  if (!deviceId) {
    deviceId = 'rider-' + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2)) + '@device.acacia';
    try { localStorage.setItem('acx_rider_chat_id', deviceId); } catch (e) {}
  }
  window.acxSession = function () {
    var u = null;
    try { u = currentUser; } catch (e) {}
    return { companyId: 'acacia-rider', obj: { companyName: 'Acacia Rider & Food', email: deviceId, name: u ? u.name + ' (' + u.email + ')' : 'Guest rider' } };
  };

  /* ---------- app hooks ---------- */
  function loggedIn() { return true; } // guests can get help too
  function navItems() {
    var out = [], seen = {};
    Array.prototype.forEach.call(document.querySelectorAll(CFG.nav), function (el) {
      if (CFG.skip && el.matches(CFG.skip)) return;
      var t = (el.title || el.textContent.trim() || '').replace(/\s+/g, ' ').trim().replace(/\s*\d+$/, '').trim();
      if (!t || t.length > 40 || seen[t]) return; seen[t] = 1;
      out.push({ el: el, label: t });
    });
    return out;
  }
  function refreshKB() {
    NAVEL = {};
    var rows = navItems();
    CFG.screens = rows.map(function (r, i) { var id = 'n' + i; NAVEL[id] = r.el; return { id: id, module: r.label, el: r.el }; });
    KB = CFG.screens.map(function (s) {
      var m = s.module.toLowerCase();
      return { module: s.module, tab: s.id, keywords: [m, 'navigate ' + m, 'open ' + m, 'where is ' + m],
        answer: '\ud83d\udccd <b>' + esc(s.module) + '</b>\n\nHow to get there:\nClick <b>' + esc(s.module) + '</b>.' };
    }).concat(CFG.general || []);
  }
  function currentScreen() {
    for (var i = 0; i < CFG.screens.length; i++) { var el = CFG.screens[i].el; if (el && el.matches && el.matches(CFG.active)) return CFG.screens[i]; }
    return null;
  }
  function go(id) {
    try { var el = NAVEL[id]; if (el) el.click(); } catch (e) { console.error(e); }
    $('acxhPop').classList.remove('open');
  }
  refreshKB();

  /* ---------- styles + markup ---------- */
  var css = '' +
    '#acxhFab{position:fixed;right:16px;bottom:96px;z-index:45;padding:6px 14px;border-radius:9999px;border:0;background:#1e3a8a;color:#fff;font:600 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);display:block;transition:transform .15s,background .15s}' +
    '#acxhFab:hover{background:#1e40af;transform:scale(1.05)}' +
    '#acxhPop{position:fixed;right:16px;bottom:140px;z-index:46;width:384px;max-width:calc(100vw - 24px);max-height:calc(100vh - 160px);overflow-y:auto!important;background:#fff;color:#0f172a;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);overflow:hidden;display:none;flex-direction:column;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '#acxhPop.open{display:flex}' +
    '#acxhPop *{box-sizing:border-box}' +
    '.acxh-head{display:flex;align-items:center;justify-content:space-between;padding:12px;background:#fff;border-bottom:1px solid #e5e7eb;box-shadow:0 4px 6px -1px rgba(0,0,0,.1)}' +
    '.acxh-who{display:flex;align-items:center;gap:10px}.acxh-av{position:relative;width:32px;height:32px;border-radius:50%;background:#f3f4f6;border:1px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:14px}' +
    '.acxh-av i{position:absolute;right:0;bottom:0;width:10px;height:10px;background:#34d399;border:2px solid #fff;border-radius:50%}' +
    '.acxh-head b{display:block;font-size:14px;font-weight:700;letter-spacing:.025em;line-height:1;color:#000}.acxh-head small{display:block;color:#6b7280;font-size:12px;line-height:1.2;margin-top:2px}' +
    '.acxh-x{border:0;background:none;color:#64748b;font-size:16px;cursor:pointer;width:28px;height:28px;border-radius:8px}.acxh-x:hover{background:#f1f5f9;color:#000}' +
    '.acxh-ctx{display:none;justify-content:space-between;gap:8px;background:#eff6ff;border-bottom:1px solid #dbeafe;color:#1e3a8a;padding:6px 12px;font-size:12.5px}' +
    '.acxh-ctx.show{display:flex}.acxh-ctx button{border:0;background:none;color:#1e3a8a;font-weight:600;text-decoration:underline;cursor:pointer;font-size:12.5px}' +
    '.acxh-pane{display:none;flex-direction:column}.acxh-pane.show{display:flex}' +
    '.acxh-menu{padding:12px;background:#f8fafc}.acxh-menu p{margin:0 0 8px;color:#64748b;font-size:13px}' +
    '.acxh-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.acxh-card{display:flex;flex-direction:column;gap:2px;text-align:left;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px;cursor:pointer;font:inherit;box-shadow:0 1px 2px rgba(0,0,0,.05)}' +
    '.acxh-card:hover{background:#eff6ff;border-color:#93c5fd}.acxh-card b{font-size:13.5px}.acxh-card span{color:#64748b;font-size:12px}' +
    '.acxh-bar{display:flex;gap:8px;align-items:center;padding:8px;border-bottom:1px solid #e2e8f0;background:#fff}' +
    '.acxh-back{border:0;background:none;color:#475569;font-weight:600;cursor:pointer;padding:4px 6px;border-radius:6px;font-size:13px}.acxh-back:hover{background:#f1f5f9}' +
    '.acxh-bar input,.acxh-send input{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:7px 10px;font:inherit;font-size:13.5px;min-width:0;background:#f8fafc;color:#0f172a}' +
    '.acxh-bar input:focus,.acxh-send input:focus{outline:2px solid #2563eb;background:#fff}' +
    '.acxh-list{height:300px;overflow-y:auto;padding:8px;background:#f8fafc;display:flex;flex-direction:column;gap:6px}' +
    '.acxh-item{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:9px 10px;cursor:pointer;font:inherit;font-weight:600;color:#0f172a}' +
    '.acxh-item:hover{background:#eff6ff;border-color:#93c5fd}.acxh-item i{color:#94a3b8;font-style:normal}' +
    '.acxh-box{background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:10px;line-height:1.5}' +
    '.acxh-go{display:block;width:100%;margin-top:8px;background:#1e3a8a;color:#fff;border:0;border-radius:8px;padding:8px 10px;font:inherit;font-weight:600;cursor:pointer}.acxh-go:hover{background:#1d4ed8}' +
    '.acxh-msgs{height:260px;overflow-y:auto;padding:10px;background:#f8fafc;display:flex;flex-direction:column;gap:8px}' +
    '.acxh-me{align-self:flex-end;background:#1e3a8a;color:#fff;border-radius:10px;padding:8px 10px;max-width:85%}' +
    '.acxh-bot{align-self:flex-start;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;max-width:90%;line-height:1.5}' +
    '.acxh-send{display:flex;gap:6px;padding:8px;border-top:1px solid #e2e8f0;background:#fff}' +
    '.acxh-send button{border:0;background:#1e3a8a;color:#fff;border-radius:8px;padding:0 14px;font:inherit;font-weight:600;cursor:pointer}' +
    '.acxh-esc{display:none;gap:6px;padding:0 8px 8px;background:#fff}.acxh-esc.show{display:flex}' +
    '.acxh-esc button{flex:1;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:6px;font:inherit;font-size:12.5px;cursor:pointer}.acxh-esc button:hover{background:#f1f5f9}';

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var fab = document.createElement('button');
    fab.id = 'acxhFab'; fab.type = 'button'; fab.title = 'Help & Support'; fab.textContent = 'Support';
    var pop = document.createElement('div'); pop.id = 'acxhPop';
    pop.innerHTML =
      '<div class="acxh-head"><div class="acxh-who"><div class="acxh-av">🤖<i></i></div><div><b>Acacia Support</b><small>How can we help?</small></div></div><button class="acxh-x" data-a="close" type="button">✕</button></div>' +
      '<div class="acxh-ctx" id="acxhCtx"></div>' +
      '<div class="acxh-pane acxh-menu show" id="acxhMenu"><p>Pick how you\'d like help:</p><div class="acxh-grid">' +
        '<button class="acxh-card" data-a="nav" type="button"><span>🧭</span><b>Navigate</b><span>Find any module & how to get there</span></button>' +
        '<button class="acxh-card" data-a="ai" type="button"><span>🤖</span><b>AI Assistant</b><span>Ask a question, get an instant answer</span></button>' +
        '<button class="acxh-card" data-a="chat" type="button"><span>💬</span><b>Chat</b><span>Live chat with our team</span></button>' +
        '<button class="acxh-card" data-a="email" type="button"><span>✉️</span><b>Email</b><span>Send us an email about this screen</span></button>' +
      '</div></div>' +
      '<div class="acxh-pane" id="acxhNav"><div class="acxh-bar"><button class="acxh-back" data-a="menu" type="button">← Back</button><input id="acxhSearch" placeholder="Search modules…" autocomplete="off"></div><div class="acxh-list" id="acxhRes"></div></div>' +
      '<div class="acxh-pane" id="acxhAI"><div class="acxh-bar"><button class="acxh-back" data-a="menu" type="button">← Back</button><b style="font-size:13px">🤖 AI Assistant</b></div><div class="acxh-msgs" id="acxhMsgs"></div>' +
        '<div class="acxh-esc" id="acxhEsc"><button data-a="email" type="button">✉️ Email support</button><button data-a="chat" type="button">💬 Chat with us</button></div>' +
        '<form class="acxh-send" id="acxhForm"><input id="acxhQ" placeholder="Ask about ' + esc(CFG.title) + '…" autocomplete="off"><button type="submit">Send</button></form></div>';
    document.body.appendChild(fab); document.body.appendChild(pop);

    fab.addEventListener('click', toggle);
    pop.addEventListener('click', function (e) {
      var t = e.target.closest('[data-a],[data-m],[data-go]'); if (!t) return;
      if (t.dataset.go) return go(t.dataset.go);
      if (t.dataset.m) return showDetail(t.dataset.m);
      var a = t.dataset.a;
      if (a === 'close') pop.classList.remove('open');
      else if (a === 'menu') show('menu');
      else if (a === 'nav') show('nav');
      else if (a === 'ai') show('ai');
      else if (a === 'chat') openChat();
      else if (a === 'email') openEmail();
      else if (a === 'ctx') { show('nav'); showDetail(t.dataset.name); }
    });
    $('acxhSearch').addEventListener('input', function () { renderList(this.value); });
    $('acxhForm').addEventListener('submit', function (e) { e.preventDefault(); ask(); });
    setInterval(function () { fab.style.display = loggedIn() ? 'block' : 'none'; if (!loggedIn()) pop.classList.remove('open'); }, 1000);
  }

  function show(mode) {
    ['Menu', 'Nav', 'AI'].forEach(function (n) { $('acxh' + n).classList.remove('show'); });
    if (mode === 'nav') { $('acxhNav').classList.add('show'); $('acxhSearch').value = ''; renderList(''); $('acxhSearch').focus(); }
    else if (mode === 'ai') { $('acxhAI').classList.add('show'); initAI(); $('acxhQ').focus(); }
    else $('acxhMenu').classList.add('show');
  }
  function toggle() {
    var pop = $('acxhPop'), opening = !pop.classList.contains('open');
    pop.classList.toggle('open');
    if (opening) { updateCtx(); show('menu'); }
  }
  function updateCtx() { refreshKB();
    var bar = $('acxhCtx'), s = currentScreen();
    if (!s) { bar.className = 'acxh-ctx'; bar.innerHTML = ''; return; }
    bar.className = 'acxh-ctx show';
    bar.innerHTML = '<span>📍 You\'re in <b>' + esc(s.module) + '</b></span><button data-a="ctx" data-name="' + esc(s.module) + '" type="button">Get help with this</button>';
  }

  /* ---------- navigate ---------- */
  function renderList(q) {
    var t = (q || '').toLowerCase().trim(), box = $('acxhRes');
    var rows = KB.filter(function (e) { return e.tab && (!t || e.module.toLowerCase().indexOf(t) > -1 || e.keywords.some(function (k) { return k.toLowerCase().indexOf(t) > -1; })); });
    box.innerHTML = rows.length ? rows.map(function (e) { return '<button class="acxh-item" data-m="' + esc(e.module) + '" type="button"><span>' + esc(e.module) + '</span><i>›</i></button>'; }).join('')
      : '<div style="text-align:center;color:#94a3b8;padding:30px 0">No matching screens. Try a shorter keyword.</div>';
  }
  function showDetail(name) {
    var e = KB.filter(function (x) { return x.module === name; })[0]; if (!e) return;
    $('acxhRes').innerHTML = '<div class="acxh-box"><button class="acxh-back" data-a="nav" type="button" style="padding:0 0 6px">← All screens</button><div>' + e.answer.replace(/\n/g, '<br>') + '</div>' +
      (e.tab ? '<button class="acxh-go" data-go="' + esc(e.tab) + '" type="button">Take me there →</button>' : '') + '</div>';
  }

  /* ---------- AI assistant ---------- */
  function initAI() {
    var m = $('acxhMsgs'); if (m.childNodes.length) return;
    m.innerHTML = '<div class="acxh-bot">👋 <b>Hello!</b> I\'m Acacia AI Support. Ask me how to do something in ' + esc(CFG.title) + ', or where to find a screen.</div>';
  }
  function say(who, html, tab) {
    var m = $('acxhMsgs'), d = document.createElement('div');
    d.className = who === 'me' ? 'acxh-me' : 'acxh-bot';
    d.innerHTML = html + (tab ? '<button class="acxh-go" data-go="' + esc(tab) + '" type="button">📍 Take me there</button>' : '');
    m.appendChild(d); m.scrollTop = m.scrollHeight; return d;
  }
  function search(q) {
    var n = (q || '').toLowerCase(), best = null, score = 0;
    KB.forEach(function (e) {
      var s = 0;
      e.keywords.forEach(function (k) { k = k.toLowerCase(); if (n.indexOf(k) > -1) s += k.indexOf(' ') > -1 ? 2 : 1; });
      if (s > score) { score = s; best = e; }
    });
    return best;
  }
  async function ask() {
    var inp = $('acxhQ'), q = inp.value.trim(); if (!q) return;
    inp.value = ''; say('me', esc(q)); history.push({ role: 'user', text: q });
    var hit = search(q), esc_ = $('acxhEsc');
    if (hit) { history.push({ role: 'assistant', text: hit.answer }); say('bot', hit.answer.replace(/\n/g, '<br>'), hit.tab); esc_.classList.remove('show'); return; }
    var typing = say('bot', '…');
    try {
      var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 5000);
      var r = await fetch('/api/support', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, history: history, app: CFG.app }), signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) throw new Error('bad');
      var j = await r.json();
      if (j.supportRequired || !j.answer) throw new Error('none');
      history.push({ role: 'assistant', text: j.answer });
      typing.innerHTML = esc(j.answer).replace(/\n/g, '<br>'); esc_.classList.remove('show');
    } catch (e) {
      typing.innerHTML = 'I couldn\'t find an exact answer for that.<br><br>Please contact our support team below.';
      esc_.classList.add('show');
    }
    $('acxhMsgs').scrollTop = $('acxhMsgs').scrollHeight;
  }

  /* ---------- email + live chat ---------- */
  function openEmail() {
    var s = currentScreen(), n = s ? CFG.title + ' – ' + s.module : CFG.title;
    var subj = encodeURIComponent('Support request - ' + n);
    var body = encodeURIComponent('Hi Acacia support team,\n\nI need help with: ' + n + '\n\n(Describe your issue here)\n');
    window.location.href = 'mailto:' + CFG.email + '?subject=' + subj + '&body=' + body;
  }
  function openChat() {
    var start = function () { $('acxhPop').classList.remove('open'); window.acxOpenSupportPanel(); };
    if (window.acxOpenSupportPanel) return start();
    try {
      var A = window.AcaciaCloud;
      window.ACX_APP = CFG.app;
      if (A && A.URL && !window.__SUPA_URL__) { window.__SUPA_URL__ = A.URL; window.__SUPA_KEY__ = A.KEY; }
      window.acxSession = window.acxSession || function () { try { return CURRENT_USER && CURRENT_USER.companyId ? { companyId: String(CURRENT_USER.companyId), obj: CURRENT_USER } : null; } catch (e) { return null; } };
    } catch (e) {}
    var s = document.createElement('script'); s.src = 'acacia-support.js';
    s.onload = function () { if (window.acxOpenSupportPanel) start(); else alert('Support chat loaded but did not start correctly. Please refresh and try again, or use Email.'); };
    s.onerror = function () { alert('Live chat is not available in this app yet. Please use Email, or ask the AI Assistant.'); };
    document.head.appendChild(s);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

;
// Install support. Works only when the app is served over https (or localhost).
(function () {
    'use strict';
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline support unavailable:', err));
    }

    // Floating "Install app" pill with a close button, the same as in Acacia POS.
    // It sits above the Support button and under drawers and pop-ups.
    let prompt = null, button = null;
    const KEY = 'acx_rider_install_hidden';
    const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
    const remove = () => { button?.remove(); button = null; };
    const hidden = () => { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } };

    const show = () => {
        if (button || !document.body || standalone() || hidden()) return;
        button = document.createElement('div');
        button.style.cssText = 'position:fixed;right:16px;bottom:140px;z-index:44;display:flex;align-items:center;gap:6px;background:#059669;color:#fff;border-radius:999px;padding:5px 6px;font:600 13px system-ui,Segoe UI,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.28)';
        button.innerHTML = '<button type="button" style="border:0;background:none;color:inherit;font:inherit;padding:4px 4px 4px 10px;cursor:pointer">Install app</button>' +
            '<button type="button" data-x aria-label="Hide install button" style="border:0;background:none;color:inherit;font-size:16px;line-height:1;padding:4px 8px;opacity:.85;cursor:pointer">&times;</button>';
        button.addEventListener('click', async e => {
            if (e.target.hasAttribute('data-x')) {
                try { sessionStorage.setItem(KEY, '1'); } catch (x) {}
                remove();
                return;
            }
            if (!prompt) {
                // iPhone and some browsers have no install prompt, so say how to do it by hand
                const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
                alert(ios ? 'To install: tap Share, then "Add to Home Screen".'
                          : 'To install: open the browser menu, then choose "Install app" or "Add to Home screen".');
                return;
            }
            const p = prompt;
            prompt = null;
            remove();
            p.prompt();
            await p.userChoice;
        });
        document.body.appendChild(button);
    };

    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        prompt = e;
        if (document.body) show();
        else document.addEventListener('DOMContentLoaded', show, { once: true });
    });
    // show the button even if the browser never offers its own prompt
    window.addEventListener('load', () => setTimeout(show, 3000));
    window.addEventListener('appinstalled', remove);
})();

function photoPath(name) { return 'images/' + String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.jpg'; }

var plate;
function plateImage() { return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="400" height="220" fill="#7c5a3a"/><text x="200" y="135" font-size="80" text-anchor="middle">🍽️</text></svg>'); }
function renderDishes(q) {
  plate = plateImage();
  document.getElementById('dishes-grid').innerHTML = restaurants.flatMap(r => r.menu.map(m => ({ r, m })))
    .filter(({ r, m }) => (m.name + ' ' + r.name).toLowerCase().includes(q))
    .map(({ r, m }) => `<article class="item"><div class="pic"><img src="${m.img || photoPath(m.name)}" alt="${m.name}" onerror="this.replaceWith('🍽️')"><span class="tag">${r.name}</span></div>
      <div class="info"><h3>${m.name}</h3><div class="buy"><strong>${formatPrice(m.priceKES)}</strong>${m.available === false ? '<button disabled>Sold Out</button>' : `<button onclick="addToCart('${m.id}','${m.name.replace(/['"\\<>]/g, '')}',${m.priceKES})">+ Add to Cart</button>`}</div></div></article>`).join('');
}

/* ---------- Food and Clothes pages (cellar-style layout). These replace the earlier renderers. ---------- */
var CV;
function cvState(mode) {
  CV = CV || { saved: lsGet('acacia_saved_items', []), food: {}, clothes: {}, size: {} };
  return Object.assign(CV[mode], { q: '', cat: 'All', max: 0, sort: 'featured', list: false, savedOnly: false, ...CV[mode] });
}
function cvText(t) { return String(t).replace(/[<>"'`\\]/g, ''); }
function cvItems(mode) {
  if (mode === 'clothes') return SHOP.filter(p => !p.soldOut).map(p => ({ id: p.id, name: p.name, by: 'Acacia Clothes', cat: p.cat, price: p.price, img: p.img, icon: p.icon, sizes: p.sizes, tag: p.cat }));
  return restaurants.flatMap(r => r.menu.map(m => ({ id: m.id, name: m.name, by: r.name, cat: r.category, price: m.priceKES, img: m.img, icon: '🍽️', tag: r.time, rating: r.rating === 'New' ? '' : r.rating, off: m.available === false })));
}
function renderShop() { cvRender('clothes'); }
function renderRestaurants() { cvRender('food'); }
function cvSet(mode, key, value) { cvState(mode)[key] = value; cvRender(mode); }
function cvReset(mode) { CV[mode] = {}; document.getElementById(mode + '-section').innerHTML = ''; cvRender(mode); }
function cvRender(mode) {
  const st = cvState(mode), root = document.getElementById(mode + '-section'), all = cvItems(mode), title = mode === 'food' ? 'Food' : 'Clothes';
  const cats = ['All', ...(mode === 'food' ? new Set(all.map(i => i.cat)) : ['Shoes', 'Men', 'Women', 'Kids', 'Accessories'])];
  const top = Math.max(100, ...all.map(i => i.price)), set = (k, v) => `cvSet('${mode}','${k}',${v})`;
  if (!root.querySelector('.cv')) {
    root.innerHTML = `<div class="cv"><aside class="cv-side"><div class="cv-brand"><i>${mode === 'food' ? '🍴' : '👕'}</i><div><h2>Acacia ${title}</h2><small>${mode === 'food' ? 'Fresh meals & delivery' : 'Fine clothes & shoes'}</small></div></div>
      <div class="cv-box">Currency<select onchange="if(this.value!==currency)toggleCurrency();cvRender('${mode}')"><option value="KES" ${currency === 'KES' ? 'selected' : ''}>KES - Kenyan Shilling</option><option value="USD" ${currency === 'USD' ? 'selected' : ''}>USD - US Dollar</option></select></div>
      <div class="side-title">Navigation</div><div class="cv-menu"></div><hr>
      <div class="side-title">Filters <button onclick="cvReset('${mode}')">Reset All Filters</button></div>
      <label>Category<select class="cv-cat" onchange="${set('cat', 'this.value')}"></select></label>
      <label><span>Max Price <b class="cv-max"></b></span><input type="range" min="0" max="${top}" step="50" value="${top}" oninput="${set('max', 'Number(this.value)')}"></label>
      <div class="cv-promo"><b>Mixed Cart Privilege <span>10% OFF</span></b>Mix any 6+ food or clothes items for automatic 10% savings.</div></aside>
      <div class="cv-main"><div class="cv-bar"><input class="cv-search" placeholder="Search ${title.toLowerCase()}..." oninput="${set('q', 'this.value')}">
        <select aria-label="Sort" onchange="${set('sort', 'this.value')}"><option value="featured">Featured picks</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
        <button class="cv-view" onclick="${set('list', `!CV.${mode}.list`)}"></button><button onclick="openCartDrawer()">🛍️ <b class="cv-count"></b></button></div>
      <div class="cv-chips"></div><div class="cv-head"><div><h1>Curated ${title}${mode === 'food' ? ' & Meals' : ' & Shoes'}</h1><span class="cv-total"></span><p>${mode === 'food' ? 'Freshly cooked dishes from local kitchens.' : 'Quality pieces for men, women and children.'} Delivery ${formatPrice(150)}.</p></div><div class="cv-deal"></div></div><div class="cv-grid"></div></div></div>`;
  }
  const $ = s => root.querySelector(s), inCart = cart.reduce((s, i) => s + i.qty, 0);
  let items = all.filter(i => (st.cat === 'All' || i.cat === st.cat) && (!st.max || i.price <= st.max) && (!st.savedOnly || CV.saved.includes(i.id)) && (i.name + ' ' + i.by).toLowerCase().includes(st.q.toLowerCase()));
  if (st.sort !== 'featured') items.sort((a, b) => st.sort === 'low' ? a.price - b.price : b.price - a.price);
  $('.cv-menu').innerHTML = `<button class="cv-nav ${st.savedOnly ? '' : 'on'}" onclick="${set('savedOnly', false)}">▦ All ${title}<b>${all.length}</b></button>
    <button class="cv-nav ${st.savedOnly ? 'on' : ''}" onclick="${set('savedOnly', true)}">♡ Saved<b>${all.filter(i => CV.saved.includes(i.id)).length}</b></button>
    <button class="cv-nav" onclick="openCartDrawer()">🛍️ Shopping Cart<b>${inCart}</b></button>
    <button class="cv-nav" onclick="switchMode('${mode === 'food' ? 'clothes' : 'food'}')">${mode === 'food' ? '👕 Clothes' : '🍔 Food'}</button>
    <button class="cv-nav" onclick="switchMode('ride')">🚗 Rides</button>
    <button class="cv-nav" onclick="currentUser ? switchMode(isAdminUser() ? 'admin' : 'portal') : openAuthModal('login')">👤 ${currentUser ? 'My Account' : 'Sign In'}</button>`;
  $('.cv-deal').textContent = inCart >= 6 ? '🎉 10% discount unlocked' : `📦 Add ${6 - inCart} more to unlock 10% discount`;
  $('.cv-cat').innerHTML = cats.map(c => `<option ${c === st.cat ? 'selected' : ''}>${c}</option>`).join('');
  $('.cv-chips').innerHTML = cats.map(c => `<button class="chip ${c === st.cat ? 'on' : ''}" onclick="${set('cat', `'${cvText(c)}'`)}">${c}</button>`).join('');
  $('.cv-max').textContent = st.max ? formatPrice(st.max) : 'Any price';
  $('.cv-view').textContent = st.list ? '▦ Grid' : '☰ List';
  $('.cv-count').textContent = inCart;
  $('.cv-total').textContent = items.length + ' items';
  $('.cv-grid').className = 'cv-grid' + (st.list ? ' list' : '');
  $('.cv-grid').innerHTML = items.map(i => {
    const size = i.sizes ? (CV.size[i.id] || i.sizes[0]) : '', line = cart.find(c => c.id === (size ? i.id + '-' + size : i.id)), qty = n => `cvQty('${mode}','${i.id}',${n})`;
    return `<article class="item"><div class="pic"><img src="${i.img || photoPath(i.name)}" alt="${i.name}" onerror="this.replaceWith('${i.icon}')">
      <div class="badges"><span class="badge">${mode === 'food' ? i.by : i.cat}</span><span class="badge dark">${i.off ? 'Sold out' : 'In stock'}</span></div>
      <button class="heart" aria-label="Save" onclick="cvSave('${mode}','${i.id}')">${CV.saved.includes(i.id) ? '♥' : '♡'}</button><span class="tag">${i.cat}</span><span class="rate">★ ${i.rating || 'New'}</span></div>
      <div class="info"><div class="by"><small>${i.by}</small><em>${size ? i.sizes.length + ' sizes' : i.tag}</em></div><h3>${i.name}</h3>
      <div class="pills">${size ? i.sizes.map(s => `<button class="pill ${s === size ? 'on' : ''}" onclick="CV.size['${i.id}']='${s}';cvRender('${mode}')">${s}</button>`).join('') : [i.cat, i.tag, 'Delivery'].map(t => `<span class="pill">${t}</span>`).join('')}</div>
      <div class="buy"><div><strong>${formatPrice(i.price)}</strong><span class="deal">${formatPrice(Math.round(i.price * 0.9))} ea. in 6+</span></div>${i.off ? '<button disabled>Sold Out</button>' : line ? `<span class="step"><button onclick="${qty(-1)}">−</button>${line.qty}<button onclick="${qty(1)}">+</button></span>` : `<button class="add" onclick="${qty(1)}">+ Add to Cart</button>`}</div></div></article>`;
  }).join('') || '<p>Nothing found.</p>';
}
function cvQty(mode, id, n) {
  const i = cvItems(mode).find(x => x.id === id), size = i.sizes ? (CV.size[id] || i.sizes[0]) : '', key = size ? id + '-' + size : id;
  const line = cart.find(c => c.id === key);
  if (line) { line.qty += n; if (line.qty < 1) cart = cart.filter(c => c !== line); renderCart(); }
  else addToCart(key, cvText(i.name) + (size ? ` (${size})` : ''), i.price);
  cvRender(mode);
}
function cvSave(mode, id) {
  CV.saved = CV.saved.includes(id) ? CV.saved.filter(x => x !== id) : [...CV.saved, id];
  lsSet('acacia_saved_items', CV.saved); cvRender(mode);
}

// 10% off six or more items; a promo code replaces it only when the code is worth more.
function cartDiscount(sub) {
  const bulk = cart.reduce((n, i) => n + i.qty, 0) >= 6 ? 0.1 : 0;
  return Math.round(sub * Math.max(bulk, (promoCode && promoCodes[promoCode]) || 0));
}
// Put your page links between the quotes.
var SOCIAL = { whatsapp: '', facebook: '', x: '', instagram: '' };
function openSocial(k) { SOCIAL[k] ? window.open(SOCIAL[k], '_blank', 'noopener') : showToast('Link not added yet', 'info'); }
(function () {
  const bar = document.createElement('div'); bar.className = 'cv-social';
  bar.innerHTML = [['whatsapp', '#25d366', '✆'], ['facebook', '#1877f2', 'f'], ['x', '#000', '𝕏'], ['instagram', '#e1306c', '◎']]
    .map(([k, c, t]) => `<button aria-label="${k}" style="background:${c}" onclick="openSocial('${k}')">${t}</button>`).join('') + '<button aria-label="Light or dark" style="background:#fff" onclick="toggleTheme()">🌞</button>';
  document.body.appendChild(bar);
})();

function recordSales(items, goodsKES) {
  const before = commissionLedger.length;
  const full = items.reduce((n, i) => n + i.priceKES * i.qty, 0);
  [['Food', false], ['Shop', true]].forEach(([service, shop]) => {
    const part = items.filter(i => String(i.id).startsWith('shop-') === shop).reduce((n, i) => n + i.priceKES * i.qty, 0);
    if (part) commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4) + service[0], service, ref: 'Acacia', grossKES: Math.round(goodsKES * part / full), rate: PLATFORM_RATE, status: 'Settled' });
  });
  if (commissionLedger.length > before) commissionLedger[0].deliveryKES = 150;
}
// Shows drivers, restaurants and clothes sellers what they sold, the platform fee and what is theirs.
var basePortal = renderPortal;
renderPortal = function () {
  basePortal();
  const service = { 'Driver': 'Ride', 'Restaurant Partner': 'Food', 'Cloth Seller': 'Shop' }[currentUser.role];
  if (!service) return;
  const rows = commissionLedger.filter(r => r.service === service);
  const gross = rows.reduce((n, r) => n + r.grossKES, 0), fee = rows.reduce((n, r) => n + Math.round(r.grossKES * r.rate), 0);
  document.getElementById('portal-workspace').insertAdjacentHTML('afterbegin',
    `<div class="p-3 rounded-2xl border text-xs space-y-1"><b>Acacia takes 15% of every ${service === 'Ride' ? 'ride' : 'sale'}</b><div>Total: ${formatPrice(gross)} • Commission: ${formatPrice(fee)} • <b>You keep: ${formatPrice(gross - fee)}</b></div></div>`);
};

/* ---------- Admin wallet: customer payments come here first, then 85% is paid out ---------- */
var PAYEES = { Ride: 'Drivers', Food: 'Restaurants', Shop: 'Clothes sellers' };
function walletTotals() {
  const paid = lsGet('acacia_paid_out', []), t = { received: 0, commission: 0, delivery: 0, cashFee: 0, owed: { Ride: 0, Food: 0, Shop: 0 }, paid };
  commissionLedger.forEach(r => {
    const fee = Math.round(r.grossKES * r.rate);
    if (r.pay === 'Cash') { t.cashFee += fee; return; } // the driver is holding this money
    t.received += r.grossKES + (r.deliveryKES || 0); t.commission += fee; t.delivery += r.deliveryKES || 0; t.owed[r.service] += r.grossKES - fee;
  });
  paid.forEach(p => { t.owed[p.service] -= p.amountKES; });
  t.balance = t.commission + t.delivery + t.owed.Ride + t.owed.Food + t.owed.Shop;
  return t;
}
function payOut(service) {
  const amountKES = walletTotals().owed[service];
  if (amountKES <= 0 || !confirm(`Have you sent ${formatPrice(amountKES)} to ${PAYEES[service].toLowerCase()}? This records it as paid.`)) return;
  lsSet('acacia_paid_out', [{ service, amountKES, date: new Date().toLocaleString() }, ...lsGet('acacia_paid_out', [])]);
  renderAdminWallet();
}
function renderAdminWallet() {
  const section = document.getElementById('admin-section');
  let box = document.getElementById('admin-wallet');
  if (!box) { box = document.createElement('div'); box.id = 'admin-wallet'; section.prepend(box); }
  const t = walletTotals(), row = 'flex justify-between items-center gap-2 py-2 border-t text-xs';
  box.className = 'p-5 rounded-3xl border space-y-1';
  box.innerHTML = `<div class="text-xs font-bold">Admin Wallet</div><div class="text-3xl font-extrabold">${formatPrice(t.balance)}</div>
    <div class="${row}"><span>Received from customers</span><b>${formatPrice(t.received)}</b></div>
    <div class="${row}"><span>Your 15% commission</span><b>${formatPrice(t.commission)}</b></div>
    <div class="${row}"><span>Delivery fees</span><b>${formatPrice(t.delivery)}</b></div>
    <div class="${row}"><span>Commission drivers owe you from cash rides</span><b>${formatPrice(t.cashFee)}</b></div>` +
    Object.keys(PAYEES).map(k => `<div class="${row}"><span>Owed to ${PAYEES[k].toLowerCase()}: <b>${formatPrice(t.owed[k])}</b></span>${t.owed[k] > 0 ? `<button onclick="payOut('${k}')" class="px-3 py-1.5 rounded-xl bg-acacia-600 text-white font-bold">Mark as paid</button>` : ''}</div>`).join('') +
    t.paid.slice(0, 5).map(p => `<div class="text-[11px]">Paid ${formatPrice(p.amountKES)} to ${PAYEES[p.service].toLowerCase()} • ${p.date}</div>`).join('');
}
var baseAdmin = renderAdminWorkspace;
renderAdminWorkspace = function () { baseAdmin(); renderAdminWallet(); };
