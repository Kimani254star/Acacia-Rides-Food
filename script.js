    tailwind.config = {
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
        document.getElementById('nav-portal-label').textContent = currentUser.role === 'Driver' ? 'Driver Hub' : currentUser.role === 'Restaurant Partner' ? 'Store Hub' : 'My Hub';
      }
    }

    function switchMode(mode) {
      if (mode === 'admin' && !isAdminUser()) return openAuthModal('login');
      if (mode === 'portal' && !currentUser) return openAuthModal('login');
      document.getElementById('ride-section').classList.toggle('hidden', mode !== 'ride');
      document.getElementById('food-section').classList.toggle('hidden', mode !== 'food');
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
        const r = restaurants[0];
        ws.innerHTML = `<h2 class="text-base font-extrabold">Menu &amp; Stock (${r.name})</h2>` + r.menu.map((m, i) => `<div class="p-3 rounded-2xl border flex justify-between items-center text-xs"><span><b>${m.name}</b> • ${formatPrice(m.priceKES)}</span><button onclick="toggleDishStock(${i})" class="px-3 py-1 rounded-xl ${m.available ? 'bg-acacia-600' : 'bg-slate-400'} text-white font-bold">${m.available ? 'In Stock' : 'Sold Out'}</button></div>`).join('') + `<div class="flex gap-2 text-xs"><input id="new-dish-name" placeholder="New dish" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><input id="new-dish-price" type="number" placeholder="KES" class="w-24 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"/><button onclick="addPartnerDish()" class="px-4 py-2 rounded-xl bg-[#0b4fe6] text-white font-bold">+ Add</button></div>`;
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
      commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4), service: 'Ride', ref: req.pickup, grossKES: req.fareKES, rate: 0.18, status: 'Settled' });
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
    function toggleDishStock(i) { restaurants[0].menu[i].available = !restaurants[0].menu[i].available; lsSet('acacia_restaurants', restaurants); renderPortal(); renderRestaurants(); }
    function addPartnerDish() {
      const name = document.getElementById('new-dish-name')?.value?.trim();
      const priceKES = Number(document.getElementById('new-dish-price')?.value) || 0;
      if (!name || !priceKES) return;
      restaurants[0].menu.push({ id: 'm-' + Date.now(), name, priceKES, available: true });
      lsSet('acacia_restaurants', restaurants); renderPortal(); showToast('Dish added!', 'success');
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
      commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4), service: 'Ride', ref: `${pickup.split(',')[0]} → ${dropoff.split(',')[0]}`, grossKES: fare, rate: 0.18, status: 'Settled' });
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
      document.getElementById('restaurants-grid').innerHTML = restaurants.filter(r => r.name.toLowerCase().includes(q)).map(r => `<div onclick="openMenuDrawer('${r.id}')" class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border cursor-pointer"><img src="${r.img}" class="w-full h-40 object-cover"/><div class="p-4"><div class="flex justify-between font-extrabold"><span>${r.name}</span><span>★ ${r.rating}</span></div><div class="text-xs text-slate-500 mt-1">${r.category} • ${r.time}</div></div></div>`).join('');
    }
    function openMenuDrawer(id) {
      const r = restaurants.find(x => x.id === id);
      document.getElementById('menu-drawer-content').innerHTML = `<img src="${r.img}" class="w-full h-44 object-cover"/><div class="p-4 space-y-3"><h2 class="text-xl font-extrabold">${r.name}</h2>${r.menu.map(m => `<div class="p-3 rounded-2xl border flex justify-between items-center"><div><div class="font-bold text-sm">${m.name}</div><div class="text-xs text-acacia-600 font-bold">${formatPrice(m.priceKES)}</div></div><button ${m.available === false ? 'disabled' : ''} onclick="addToCart('${m.id}','${m.name}',${m.priceKES})" class="px-3 py-1.5 rounded-xl ${m.available === false ? 'bg-slate-300' : 'bg-acacia-600'} text-white text-xs font-bold">${m.available === false ? 'Sold Out' : '+ Add'}</button></div>`).join('')}</div>`;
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
      const disc = promoCode && promoCodes[promoCode] ? Math.round(sub * promoCodes[promoCode]) : 0;
      const badge = document.getElementById('header-cart-badge');
      badge.textContent = cart.reduce((s, i) => s + i.qty, 0);
      badge.classList.toggle('hidden', !cart.length);
      document.getElementById('cart-items-container').innerHTML = cart.map(i => `<div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 flex justify-between text-xs font-bold"><span>${i.name} ×${i.qty}</span><span>${formatPrice(i.priceKES * i.qty)}</span></div>`).join('') || '<div class="text-center text-xs text-slate-400 py-8">Cart is empty</div>';
      document.getElementById('cart-total').textContent = formatPrice(sub ? Math.max(0, sub + 150 - disc) : 0);
    }
    function placeFoodOrder() {
      if (!cart.length) return showToast('Cart is empty', 'error');
      const sub = cart.reduce((s, i) => s + i.priceKES * i.qty, 0);
      const disc = promoCode && promoCodes[promoCode] ? Math.round(sub * promoCodes[promoCode]) : 0;
      const total = Math.max(0, sub + 150 - disc);
      const itemsText = cart.map(i => `${i.name} ×${i.qty}`).join(', ');
      activityLog.unshift({ type: 'food', title: itemsText, date: 'Just now', amountKES: total, status: 'Preparing' });
      partnerOrders.unshift({ id: 'ORD-' + Date.now().toString().slice(-3), customer: currentUser?.name || 'Guest', items: itemsText, totalKES: total, status: 'Pending' });
      commissionLedger.unshift({ id: 'TX-' + Date.now().toString().slice(-4), service: 'Food', ref: 'Acacia Food', grossKES: total, rate: 0.15, status: 'Settled' });
      lsSet('acacia_activity', activityLog); lsSet('acacia_partner_orders', partnerOrders); lsSet('acacia_commission_ledger', commissionLedger);
      cart = []; promoCode = null; renderCart(); closeModal('cart-drawer'); showToast('Order placed!', 'success');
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
      if (lsGet('acacia_theme', 'light') === 'dark') document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('--app-font', webFontStack(activeFontStack));
      document.getElementById('active-font-badge').textContent = activeFontName;
      document.getElementById('currency-btn').textContent = currency;
      updateAuthUI(); renderRideTiers(); renderRestaurants(); renderCart(); updateWalletUI();
      if (window.lucide) lucide.createIcons();
      initRealMap();
    });
  
