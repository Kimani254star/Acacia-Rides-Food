
    // =========================================================================
    // 1. GLOBAL SHARED STATE
    // =========================================================================
    const state = {
      currentRole: 'customer',
      customerTab: 'rides',
      selectedVehicleId: 'boda',
      selectedCategory: 'All',
      activeRideId: null,
      activeFoodOrderId: null,
      driverOnline: true,
      driverEarnings: 0,
      driverCompletedTrips: 0,
      nextId: 105,
      destinationDistances: {
        'westlands': 11.5,
        'nairobi cbd': 14.0,
        'cbd': 14.0,
        'jkia': 29.0,
        'airport': 29.0,
        'kikuyu': 5.2,
        'kanyariri': 2.0
      },
      vehicles: [
        { id: 'boda', name: 'Boda (Motorbike)', emoji: '🏍️', seats: '1 seat', eta: '2 min', baseFare: 60, perKm: 18 },
        { id: 'economy', name: 'Economy Car', emoji: '🚗', seats: '4 seats', eta: '4 min', baseFare: 120, perKm: 32 },
        { id: 'xl', name: 'Comfort XL', emoji: '🚙', seats: '6 seats', eta: '6 min', baseFare: 200, perKm: 45 }
      ],
      menuItems: [],
      cart: [],
      driverJobs: [],
      foodOrders: []
    };

    // =========================================================================
    // 2. TOAST NOTIFICATION HELPER
    // =========================================================================
    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      const bgClass = type === 'warning' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-white';
      toast.className = `toast-in pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 ${bgClass}`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3000);
    }

    // =========================================================================
    // 3. ROLE & TAB NAVIGATION + LIVE FONT SWITCHER
    // =========================================================================
    let adminUnlocked = false;
    let isAdminLoggedIn = false;

    function openLoginModal() {
      document.getElementById('login-modal').classList.remove('hidden');
    }

    function closeLoginModal() {
      document.getElementById('login-modal').classList.add('hidden');
    }

    function unlockHiddenAdmin() {
      if (adminUnlocked) {
        showToast('Admin option is already unlocked in the role dropdown.');
        return;
      }
      adminUnlocked = true;
      const roleSelect = document.getElementById('login-role');
      const opt = document.createElement('option');
      opt.value = 'admin';
      opt.textContent = 'Admin';
      roleSelect.appendChild(opt);
      roleSelect.value = 'admin';
      document.getElementById('login-email').value = 'admin@quickbolt.co.ke';
      document.getElementById('hidden-admin-pill').classList.remove('hidden');
      showToast('Hidden Admin login unlocked!');
    }

    
    function handleLoginSubmit(event) {
      event.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const role = document.getElementById('login-role').value;

      if (role === 'admin') {
        isAdminLoggedIn = true;
        document.getElementById('role-btn-admin').classList.remove('hidden');
        renderAdminDashboard();
      }

      document.getElementById('header-login-btn').textContent = role === 'admin' ? 'Admin' : email.split('@')[0];
      closeLoginModal();
      switchRole(role);
      showToast(`Signed in as ${role.charAt(0).toUpperCase() + role.slice(1)}`);
    }

    function renderAdminDashboard() {
      document.getElementById('admin-kpi-jobs').textContent = state.driverJobs.length;
      document.getElementById('admin-kpi-orders').textContent = state.foodOrders.length;
      document.getElementById('admin-kpi-earnings').textContent = `KES ${state.driverEarnings.toLocaleString()}`;
      document.getElementById('admin-kpi-menu').textContent = state.menuItems.length;
    }

    function logoutAdmin() {
      isAdminLoggedIn = false;
      document.getElementById('role-btn-admin').classList.add('hidden');
      document.getElementById('header-login-btn').textContent = 'Login';
      switchRole('customer');
      showToast('Admin panel locked.');
    }

    function changeAppFont(fontStack) {
      document.documentElement.style.setProperty('--app-font', fontStack);
      document.body.style.fontFamily = fontStack;
      const selectEl = document.getElementById('font-switcher');
      const fontLabel = selectEl && selectEl.options[selectEl.selectedIndex]
        ? selectEl.options[selectEl.selectedIndex].text
        : fontStack;
      if (typeof showToast === 'function') {
        showToast(`Font changed to ${fontLabel}`);
      }
    }

    function switchRole(role) {
      if (role === 'admin' && !isAdminLoggedIn) {
        openLoginModal();
        unlockHiddenAdmin();
        return;
      }
      state.currentRole = role;
      ['customer', 'driver', 'restaurant', 'admin'].forEach(r => {
        const view = document.getElementById(`view-${r}`);
        const btn = document.getElementById(`role-btn-${r}`);
        if (!view || !btn) return;
        if (r === role) {
          view.classList.remove('hidden');
          btn.className = 'role-tab px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-emerald-700 shadow-sm whitespace-nowrap flex items-center gap-1.5';
        } else {
          view.classList.add('hidden');
          btn.className = 'role-tab px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all text-white hover:bg-emerald-600/80 whitespace-nowrap flex items-center gap-1.5';
        }
      });

      if (role === 'customer' && state.customerTab === 'rides' && map) {
        setTimeout(() => map.invalidateSize(), 120);
      }
      if (role === 'driver') renderDriverPortal();
      if (role === 'restaurant') renderRestaurantDashboard();
      if (role === 'admin') renderAdminDashboard();
    }

    function switchCustomerTab(tab) {
      state.customerTab = tab;
      const ridesEl = document.getElementById('customer-rides');
      const foodEl = document.getElementById('customer-food');
      const ridesBtn = document.getElementById('subtab-rides');
      const foodBtn = document.getElementById('subtab-food');

      if (tab === 'rides') {
        ridesEl.classList.remove('hidden');
        foodEl.classList.add('hidden');
        ridesBtn.className = 'px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all bg-emerald-600 text-white shadow-sm flex items-center gap-2';
        foodBtn.className = 'px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2';
        if (map) setTimeout(() => map.invalidateSize(), 120);
      } else {
        foodEl.classList.remove('hidden');
        ridesEl.classList.add('hidden');
        foodBtn.className = 'px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all bg-emerald-600 text-white shadow-sm flex items-center gap-2';
        ridesBtn.className = 'px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2';
        renderFoodMenu();
      }
    }

    function updateNavBadges() {
      const driverOpen = state.driverJobs.filter(j => j.status !== 'Completed').length;
      const driverBadge = document.getElementById('driver-badge');
      driverBadge.textContent = driverOpen;
      driverBadge.classList.toggle('hidden', driverOpen === 0);

      const restOpen = state.foodOrders.filter(o => o.status !== 'Delivered').length;
      const restBadge = document.getElementById('restaurant-badge');
      restBadge.textContent = restOpen;
      restBadge.classList.toggle('hidden', restOpen === 0);
    }

    // =========================================================================
    // 4. LEAFLET MAP SETUP (CENTERED ON KANYARIRI / NAIROBI)
    // =========================================================================
    let map, demoLayer, driverMarker;
    function initMap() {
      const kanyariri = [-1.2585, 36.7335];
      map = L.map('map').setView(kanyariri, 13);

      // Use CARTO Voyager tiles (free, clean, and not blocked in embedded previews)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      // User Pickup Marker
      L.marker(kanyariri).addTo(map)
        .bindPopup('<div class="text-xs font-semibold">📍 Your Pickup<br/>Kanyariri, Kiambu</div>')
        .openPopup();

      // Nearby Driver Markers
      const drivers = [
        { coords: [-1.2535, 36.7395], label: '🏍️ Peter M. — Boda (2 min away)' },
        { coords: [-1.2630, 36.7280], label: '🚗 James M. — Economy (4 min away)' },
        { coords: [-1.2510, 36.7265], label: '🚗 Mercy W. — Economy (5 min away)' },
        { coords: [-1.2645, 36.7420], label: '🚙 David K. — Comfort XL (6 min away)' }
      ];

      demoLayer = L.layerGroup().addTo(map);
      drivers.forEach(d => {
        L.circleMarker(d.coords, {
          radius: 8,
          fillColor: '#059669',
          color: '#ffffff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.95
        }).addTo(demoLayer).bindPopup(`<div class="text-xs font-semibold">${d.label}</div>`);
      });
    }

    function recenterMap() {
      if (map) {
        map.setView([-1.2585, 36.7335], 13, { animate: true });
        showToast('Map centered on Kanyariri, Kiambu');
      }
    }

    // =========================================================================
    // 5. CUSTOMER RIDES LOGIC
    // =========================================================================
    function getEstimatedDistance() {
      const dest = (document.getElementById('ride-destination').value || '').trim().toLowerCase();
      if (!dest) return 6.5;
      for (const [key, km] of Object.entries(state.destinationDistances)) {
        if (dest.includes(key)) return km;
      }
      // Deterministic estimate based on text length for custom destinations
      return Math.max(3.5, Math.min(25, 5 + (dest.length * 0.7)));
    }

    function calculateFare(vehicle, distanceKm) {
      return Math.round((vehicle.baseFare + vehicle.perKm * distanceKm) / 10) * 10;
    }

    function setDestination(place) {
      document.getElementById('ride-destination').value = place;
      updateRideFares();
    }

    function updateRideFares() {
      const dist = getEstimatedDistance();
      document.getElementById('distance-estimate-label').textContent = `Est. ${dist.toFixed(1)} km`;
      renderVehicleList(dist);
    }

    function selectVehicle(id) {
      state.selectedVehicleId = id;
      renderVehicleList(getEstimatedDistance());
    }

    function renderVehicleList(dist) {
      const container = document.getElementById('vehicle-list');
      container.innerHTML = state.vehicles.map(v => {
        const fare = calculateFare(v, dist);
        const active = v.id === state.selectedVehicleId;
        if (active) {
          document.getElementById('confirm-veh-name').textContent = v.name.split(' ')[0];
          document.getElementById('confirm-veh-price').textContent = `KES ${fare}`;
        }
        return `
          <div onclick="selectVehicle('${v.id}')"
            class="cursor-pointer rounded-xl p-3 flex items-center justify-between transition-all border-2 ${active ? 'border-emerald-500 bg-emerald-50/70' : 'border-slate-200 bg-white hover:bg-slate-50'}">
            <div class="flex items-center gap-3">
              <span class="text-2xl">${v.emoji}</span>
              <div>
                <p class="text-sm font-bold text-slate-900">${v.name}</p>
                <p class="text-xs text-slate-500">${v.seats} • ${v.eta} away</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-extrabold ${active ? 'text-emerald-700' : 'text-slate-900'}">KES ${fare}</p>
            </div>
          </div>`;
      }).join('');
    }

    function togglePaymentFields(context) {
      const method = document.getElementById(`${context}-payment-method`).value;
      if (context === 'ride') {
        document.getElementById('ride-pay-mpesa').classList.toggle('hidden', method !== 'M-Pesa');
        document.getElementById('ride-pay-card').classList.toggle('hidden', method !== 'Card');
        document.getElementById('ride-pay-bank').classList.toggle('hidden', method !== 'Bank Transfer');
      }
    }

    function confirmRide() {
      const pickup = document.getElementById('ride-pickup').value.trim() || 'Kanyariri, Kiambu';
      const destination = document.getElementById('ride-destination').value.trim();
      if (!destination) {
        showToast('Please enter or select a destination first.', 'warning');
        return;
      }

      const vehicle = state.vehicles.find(v => v.id === state.selectedVehicleId);
      const fare = calculateFare(vehicle, getEstimatedDistance());
      const payment = document.getElementById('ride-payment-method').value;
      const newId = `QB-R${state.nextId++}`;

      const job = {
        id: newId,
        type: 'ride',
        title: `${pickup} → ${destination}`,
        vehicle: vehicle.name,
        fare,
        payment,
        customer: 'You (Customer)',
        status: 'Searching Driver',
        driver: null,
        plate: null
      };

      state.driverJobs.unshift(job);
      state.activeRideId = newId;

      renderActiveRideTracker();
      updateNavBadges();
      showToast(`Ride requested! Sent to Driver Portal (${newId}).`);
    }

    function dismissActiveRide() {
      state.activeRideId = null;
      document.getElementById('active-ride-tracker').classList.add('hidden');
      document.getElementById('ride-booking-card').classList.remove('hidden');
    }

    function renderActiveRideTracker() {
      if (!state.activeRideId) return;
      const job = state.driverJobs.find(j => j.id === state.activeRideId);
      if (!job) return;

      document.getElementById('ride-booking-card').classList.add('hidden');
      document.getElementById('active-ride-tracker').classList.remove('hidden');

      document.getElementById('ride-tracker-route').textContent = job.title;
      document.getElementById('ride-tracker-meta').textContent = `${job.vehicle} • KES ${job.fare} • ${job.payment}`;

      const badge = document.getElementById('ride-tracker-badge');
      badge.textContent = job.status;
      badge.className = job.status === 'Completed'
        ? 'inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800'
        : 'inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800';

      const steps = ['Searching Driver', 'Driver Assigned', 'Arriving', 'On Trip', 'Completed'];
      const currentIdx = Math.max(0, steps.indexOf(job.status));
      document.getElementById('ride-progress-steps').innerHTML = steps.map((s, idx) => `
        <div class="h-1.5 rounded-full transition-all ${idx <= currentIdx ? 'bg-emerald-500' : 'bg-slate-200'}" title="${s}"></div>
      `).join('');

      if (job.status === 'Searching Driver') {
        document.getElementById('tracker-driver-name').textContent = 'Matching nearby driver...';
        document.getElementById('tracker-driver-plate').textContent = 'Accept in Driver Portal';
        document.getElementById('tracker-driver-rating').textContent = '— ★';
      } else {
        document.getElementById('tracker-driver-name').textContent = job.driver || 'Your driver';
        document.getElementById('tracker-driver-plate').textContent = job.plate || 'Vehicle details pending';
        document.getElementById('tracker-driver-rating').textContent = '';
      }
    }

    // =========================================================================
    // 6. CUSTOMER FOOD DELIVERY LOGIC
    // =========================================================================
    const FOOD_CATEGORIES = ['All', 'Grill', 'Burgers', 'Swahili', 'Drinks'];

    function renderFoodCategories() {
      const container = document.getElementById('food-category-pills');
      container.innerHTML = FOOD_CATEGORIES.map(cat => {
        const active = cat === state.selectedCategory;
        return `
          <button onclick="selectFoodCategory('${cat}')"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${active ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
            ${cat}
          </button>`;
      }).join('');
    }

    function selectFoodCategory(cat) {
      state.selectedCategory = cat;
      renderFoodCategories();
      renderFoodMenu();
    }

    function renderFoodMenu() {
      const query = (document.getElementById('food-search').value || '').trim().toLowerCase();
      const filtered = state.menuItems.filter(item => {
        const matchesCat = state.selectedCategory === 'All' || item.category === state.selectedCategory;
        const matchesSearch = !query || item.name.toLowerCase().includes(query) || item.restaurant.toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });

      const grid = document.getElementById('food-menu-grid');
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="sm:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400 text-sm">${state.menuItems.length ? 'No dishes match your search.' : 'No restaurant has added dishes yet.<br><span class="text-xs">Restaurant owners: sign up as a Restaurant, get approved, then add dishes in the Restaurant tab.</span>'}</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between transition hover:shadow-md ${!item.available ? 'opacity-65' : ''}">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-2xl shrink-0">
                  ${item.emoji}
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-sm leading-snug">${item.name}</h3>
                  <p class="text-xs text-slate-500">${item.restaurant}</p>
                </div>
              </div>
              <span class="text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-lg shrink-0">
                ${item.rating} ★
              </span>
            </div>
            <p class="text-xs text-slate-500 mt-3 leading-relaxed">${item.desc}</p>
          </div>
          <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
            <div>
              <p class="text-sm font-extrabold text-emerald-700">KES ${item.price}</p>
              <p class="text-[11px] text-slate-400">${item.prepTime}</p>
            </div>
            ${item.available
              ? `<button onclick="addToCart('${item.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition">+ Add</button>`
              : `<span class="text-xs font-bold text-red-500 bg-red-50 px-2.5 py-1 rounded-lg">Sold Out</span>`
            }
          </div>
        </div>
      `).join('');
    }

    function addToCart(itemId) {
      const item = state.menuItems.find(m => m.id === itemId);
      if (!item || !item.available) return;

      const existing = state.cart.find(c => c.id === itemId);
      if (existing) {
        existing.qty++;
      } else {
        state.cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
      }
      renderCart();
      showToast(`Added ${item.name} to cart`);
    }

    function changeCartQty(itemId, delta) {
      const idx = state.cart.findIndex(c => c.id === itemId);
      if (idx === -1) return;
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
      }
      renderCart();
    }

    function clearCart() {
      state.cart = [];
      renderCart();
    }

    function renderCart() {
      const container = document.getElementById('cart-items-list');
      const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
      const pill = document.getElementById('cart-count-pill');
      if (pill) {
        pill.textContent = totalQty;
        pill.classList.toggle('hidden', totalQty === 0);
      }
      document.getElementById('clear-cart-btn').classList.toggle('hidden', totalQty === 0);

      if (state.cart.length === 0) {
        container.innerHTML = `
          <div class="text-center py-8 text-slate-400">
            <span class="text-3xl block mb-1">🛒</span>
            <p class="text-sm font-medium">Your cart is empty</p>
            <p class="text-xs mt-0.5">Add delicious local dishes to begin.</p>
          </div>`;
        document.getElementById('cart-subtotal').textContent = 'KES 0';
        document.getElementById('cart-delivery').textContent = 'KES 0';
        document.getElementById('cart-total').textContent = 'KES 0';
        return;
      }

      const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const delivery = 100;
      const total = subtotal + delivery;

      container.innerHTML = state.cart.map(item => `
        <div class="flex items-center justify-between gap-2 bg-slate-50 border border-slate-100 rounded-xl p-2.5">
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-800 truncate">${item.name}</p>
            <p class="text-[11px] text-emerald-700 font-semibold">KES ${item.price * item.qty}</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="changeCartQty('${item.id}', -1)" class="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100">−</button>
            <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
            <button onclick="changeCartQty('${item.id}', 1)" class="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100">+</button>
          </div>
        </div>
      `).join('');

      document.getElementById('cart-subtotal').textContent = `KES ${subtotal}`;
      document.getElementById('cart-delivery').textContent = `KES ${delivery}`;
      document.getElementById('cart-total').textContent = `KES ${total}`;
    }

    function placeFoodOrder() {
      if (state.cart.length === 0) {
        showToast('Your cart is empty. Add a dish first!', 'warning');
        return;
      }

      const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const total = subtotal + 100;
      const payment = document.getElementById('food-payment-method').value;
      const orderId = `QB-O${state.nextId++}`;

      const order = {
        id: orderId,
        customer: 'You (Customer)',
        items: state.cart.map(i => ({ ...i })),
        total,
        payment,
        status: 'Confirmed'
      };

      state.foodOrders.unshift(order);
      state.activeFoodOrderId = orderId;
      state.cart = [];

      renderCart();
      renderActiveFoodTracker();
      updateNavBadges();
      showToast(`Order ${orderId} sent to Restaurant Dashboard!`);
    }

    function renderActiveFoodTracker() {
      if (!state.activeFoodOrderId) return;
      const order = state.foodOrders.find(o => o.id === state.activeFoodOrderId);
      if (!order) return;

      document.getElementById('active-food-tracker').classList.remove('hidden');
      document.getElementById('food-tracker-id').textContent = `Order ${order.code || order.id}`;

      const badge = document.getElementById('food-tracker-badge');
      badge.textContent = order.status;
      badge.className = order.status === 'Delivered'
        ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800'
        : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800';

      const steps = ['Confirmed', 'Preparing', 'Ready for Courier', 'Courier Assigned', 'Delivered'];
      const currentIdx = Math.max(0, steps.indexOf(order.status));
      document.getElementById('food-progress-steps').innerHTML = steps.map((s, idx) => `
        <div class="h-1.5 rounded-full transition-all ${idx <= currentIdx ? 'bg-emerald-500' : 'bg-slate-200'}" title="${s}"></div>
      `).join('');
    }

    // =========================================================================
    // 7. DRIVER / COURIER PORTAL LOGIC
    // =========================================================================
    function toggleDriverOnline() {
      state.driverOnline = !state.driverOnline;
      const btn = document.getElementById('driver-online-toggle');
      const txt = document.getElementById('driver-online-text');
      if (state.driverOnline) {
        btn.className = 'inline-flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-sm transition-all bg-emerald-600 text-white shadow-sm';
        txt.textContent = 'Online — Accepting Jobs';
        showToast('You are now Online and ready for jobs.');
      } else {
        btn.className = 'inline-flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-sm transition-all bg-slate-200 text-slate-700';
        txt.textContent = 'Offline — Paused';
        showToast('You are now Offline.', 'warning');
      }
      renderDriverPortal();
    }

    function renderDriverPortal() {
      document.getElementById('driver-kpi-earnings').textContent = `KES ${state.driverEarnings.toLocaleString()}`;
      document.getElementById('driver-kpi-trips').textContent = state.driverCompletedTrips;

      const activeCount = state.driverJobs.filter(j => j.status !== 'Completed').length;
      document.getElementById('driver-jobs-count').textContent = `${activeCount} active`;

      const container = document.getElementById('driver-jobs-list');
      if (state.driverJobs.length === 0) {
        container.innerHTML = `<div class="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400 text-sm">No incoming jobs yet.</div>`;
        return;
      }

      container.innerHTML = state.driverJobs.map(job => {
        const isDone = job.status === 'Completed';
        let actionBtn = '';
        if (!isDone && state.driverOnline) {
          if (job.type === 'ride') {
            if (job.status === 'Searching Driver') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'Driver Assigned')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">Accept Ride</button>`;
            else if (job.status === 'Driver Assigned') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'Arriving')" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl">Mark Arriving</button>`;
            else if (job.status === 'Arriving') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'On Trip')" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl">Start Ride</button>`;
            else if (job.status === 'On Trip') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'Completed')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">End Ride</button>`;
          } else {
            if (job.status === 'Ready for Courier') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'Courier Assigned')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">Accept Pickup</button>`;
            else if (job.status === 'Courier Assigned') actionBtn = `<button onclick="advanceDriverJob('${job.id}', 'Completed')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">Complete Delivery</button>`;
          }
        }

        return `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between gap-3 ${isDone ? 'opacity-65' : ''}">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-lg ${job.type === 'ride' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                  ${job.type === 'ride' ? '🚗 Ride' : '🍔 Food Delivery'} • ${job.code || job.id}
                </span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}">
                  ${job.status}
                </span>
              </div>
              <h3 class="font-bold text-slate-900 mt-2 text-sm">${job.title}</h3>
              <p class="text-xs text-slate-500 mt-0.5">${job.type === 'ride' ? job.vehicle : job.details} • ${job.customer}</p>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <p class="text-sm font-extrabold text-emerald-700">KES ${job.fare}</p>
                <p class="text-[11px] text-slate-400">${job.payment}</p>
              </div>
              ${actionBtn || (isDone ? '<span class="text-xs font-bold text-emerald-600">Paid & Logged ✓</span>' : '<span class="text-xs text-slate-400">Go Online to accept</span>')}
            </div>
          </div>
        `;
      }).join('');
    }

    function advanceDriverJob(jobId, nextStatus) {
      const job = state.driverJobs.find(j => j.id === jobId);
      if (!job) return;

      job.status = nextStatus;
      if (job.type === 'ride' && nextStatus === 'Driver Assigned') {
        job.driver = 'James Mwangi';
        job.plate = 'KDA 482B • Silver Vitz';
      }

      if (nextStatus === 'Completed') {
        state.driverEarnings += job.fare;
        state.driverCompletedTrips += 1;
        if (job.type === 'food' && job.orderId) {
          const order = state.foodOrders.find(o => o.id === job.orderId);
          if (order) order.status = 'Delivered';
        }
        showToast(`Job completed! +KES ${job.fare} added to earnings.`);
      } else {
        showToast(`Job ${jobId} updated to: ${nextStatus}`);
      }

      renderDriverPortal();
      renderActiveRideTracker();
      renderActiveFoodTracker();
      updateNavBadges();
    }

    // =========================================================================
    // 8. RESTAURANT DASHBOARD LOGIC
    // =========================================================================
    function renderRestaurantDashboard() {
      // Incoming Orders
      const ordersEl = document.getElementById('restaurant-orders-list');
      if (state.foodOrders.length === 0) {
        ordersEl.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400 text-sm">No incoming orders yet.</div>`;
      } else {
        ordersEl.innerHTML = state.foodOrders.map(order => {
          const isDone = order.status === 'Delivered';
          let buttons = '';
          if (order.status === 'Confirmed') {
            buttons = `<button onclick="advanceOrderStatus('${order.id}', 'Preparing')" class="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl">Start Preparing</button>`;
          } else if (order.status === 'Preparing') {
            buttons = `<button onclick="advanceOrderStatus('${order.id}', 'Ready for Courier')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">Mark Ready for Courier</button>`;
          }

          return `
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3 ${isDone ? 'opacity-65' : ''}">
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-bold text-slate-900 text-sm">${order.code || order.id}</span>
                  <span class="text-xs text-slate-500 ml-2">${order.customer}</span>
                </div>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  ${order.status}
                </span>
              </div>
              <ul class="text-xs text-slate-600 space-y-1 bg-slate-50 rounded-xl p-3">
                ${order.items.map(i => `<li class="flex justify-between"><span><b>${i.qty}x</b> ${i.name}</span><span>KES ${i.price * i.qty}</span></li>`).join('')}
              </ul>
              <div class="flex items-center justify-between pt-2">
                <span class="text-sm font-extrabold text-emerald-700">KES ${order.total} <span class="text-xs font-normal text-slate-400">(${order.payment})</span></span>
                ${buttons || (isDone ? '<span class="text-xs font-bold text-emerald-600">Delivered ✓</span>' : '<span class="text-xs font-semibold text-slate-500">With courier</span>')}
              </div>
            </div>
          `;
        }).join('');
      }

      // Menu Manager
      const menuEl = document.getElementById('restaurant-menu-manager');
      menuEl.innerHTML = state.menuItems.map(item => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-100 bg-slate-50/70">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="text-xl">${item.emoji}</span>
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-800 truncate">${item.name}</p>
              <p class="text-[11px] text-slate-500">KES ${item.price} • ${item.category}</p>
            </div>
          </div>
          <button onclick="toggleMenuItemAvailability('${item.id}')"
            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition shrink-0 ${item.available ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}">
            ${item.available ? 'Available' : 'Sold Out'}
          </button>
        </div>
      `).join('');
    }

    function advanceOrderStatus(orderId, nextStatus) {
      const order = state.foodOrders.find(o => o.id === orderId);
      if (!order) return;

      order.status = nextStatus;

      // When ready for courier, push a delivery job to the Driver Portal if not already there
      if (nextStatus === 'Courier Assigned') {
        const exists = state.driverJobs.some(j => j.orderId === orderId);
        if (!exists) {
          state.driverJobs.unshift({
            id: `QB-F${state.nextId++}`,
            type: 'food',
            title: `Kitchen → ${order.customer}`,
            details: order.items.map(i => `${i.qty}x ${i.name}`).join(', '),
            fare: 120,
            payment: order.payment,
            customer: order.customer,
            status: 'Ready for Courier',
            orderId
          });
        }
      }

      renderRestaurantDashboard();
      renderActiveFoodTracker();
      updateNavBadges();
      showToast(`Order ${orderId} marked as ${nextStatus}`);
    }

    function toggleMenuItemAvailability(itemId) {
      const item = state.menuItems.find(m => m.id === itemId);
      if (!item) return;
      item.available = !item.available;
      renderRestaurantDashboard();
      renderFoodMenu();
      showToast(`${item.name} is now ${item.available ? 'Available' : 'Sold Out'}.`);
    }

    // =========================================================================
    // 9. INITIALIZATION ON WINDOW LOAD
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      initMap();
      updateRideFares();
      renderFoodCategories();
      renderFoodMenu();
      renderCart();
      updateNavBadges();
    });
  
  


/* =====================================================================
   ACACIA RIDES & FOOD — Supabase layer. Replaces Acacia's in-memory demo data.
   Public client values only; never put a service-role key here.
   ===================================================================== */
const SB_URL = 'https://dvyboakfwecqnjqjczur.supabase.co';
const SB_KEY = 'sb_publishable__bL-cHZPo4AejqQXtf0HTg_x5TjXPDe';
const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'acacia-rides-auth' } });

let me = null, chan = null, refreshTimer = null, authMode = 'in';
const dismissedRides = new Set();
const RS = { searching:'Searching Driver', accepted:'Driver Assigned', arrived:'Arriving', in_progress:'On Trip', completed:'Completed' };
const RK = Object.fromEntries(Object.entries(RS).map(([k, v]) => [v, k]));
const OS = { placed:'Confirmed', preparing:'Preparing', ready:'Ready for Courier', on_the_way:'Courier Assigned', delivered:'Delivered' };
const OK = Object.fromEntries(Object.entries(OS).map(([k, v]) => [v, k]));
const FOOD_JOB = { ready:'Ready for Courier', on_the_way:'Courier Assigned', delivered:'Completed' };
const DELIVERY_FEE = 100;
const code = (p, id) => `${p}-${id.slice(0, 4).toUpperCase()}`;
const esc2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const ALLOWED = { customer:['customer'], driver:['driver'], restaurant:['restaurant'], admin:['admin'] };

/* ---------- sign in / sign up ---------- */
window.openLoginModal = () => document.getElementById('login-modal').classList.remove('hidden');
window.closeLoginModal = () => { if (me) document.getElementById('login-modal').classList.add('hidden'); };
window.unlockHiddenAdmin = () => {};
window.setAuthMode = mode => {
  authMode = mode;
  document.getElementById('signup-fields').classList.toggle('hidden', mode !== 'up');
  document.getElementById('auth-title').textContent = mode === 'up' ? 'Create account' : 'Login';
  document.getElementById('auth-submit').textContent = mode === 'up' ? 'Create account' : 'Login';
  document.getElementById('auth-switch').textContent = mode === 'up' ? 'Have an account? Login' : 'New here? Create an account';
  window.signupRoleChanged();
};
window.signupRoleChanged = () => {
  const r = document.getElementById('su-role').value;
  document.getElementById('su-rest').classList.toggle('hidden', r !== 'restaurant');
  document.getElementById('su-plate').classList.toggle('hidden', r !== 'driver');
};
window.handleLoginSubmit = async e => {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  let res;
  if (authMode === 'up') {
    const name = document.getElementById('su-name').value.trim();
    if (!name) return showToast('Please enter your full name.', 'warning');
    res = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname, data: {
      full_name: name, phone: document.getElementById('su-phone').value.trim(),
      arf_role: document.getElementById('su-role').value,
      restaurant_name: document.getElementById('su-rest').value.trim(),
      vehicle_plate: document.getElementById('su-plate').value.trim() } } });
  } else {
    res = await sb.auth.signInWithPassword({ email, password });
  }
  if (res.error) {
    if (/not confirmed/i.test(res.error.message)) offerResend(email);
    return showToast(res.error.message, 'warning');
  }
  if (!res.data.session) { offerResend(email); return showToast('Check your email (and spam) to confirm your account, then log in.'); }
  startSession(res.data.session.user);
};
window.forgotPassword = async () => {
  const email = document.getElementById('login-email').value.trim();
  if (!email) return showToast('Type your email first.', 'warning');
  const { error } = await sb.auth.resetPasswordForEmail(email);
  showToast(error ? error.message : 'Password reset link sent to your email.', error ? 'warning' : 'success');
};
window.signOut = async () => { await sb.auth.signOut(); location.reload(); };
window.logoutAdmin = window.signOut;

async function startSession(user) {
  let { data: p } = await sb.from('arf_profiles').select('*').eq('id', user.id).maybeSingle();
  if (!p) {
    const m = user.user_metadata || {};
    const role = ['customer', 'driver', 'restaurant'].includes(m.arf_role) ? m.arf_role : 'customer';
    const ins = await sb.from('arf_profiles').insert({ id: user.id, full_name: m.full_name || user.email.split('@')[0],
      phone: m.phone || null, role, restaurant_name: m.restaurant_name || null, vehicle_plate: m.vehicle_plate || null }).select().single();
    if (ins.error) return showToast(ins.error.message, 'warning');
    p = ins.data;
  }
  me = p; isAdminLoggedIn = me.role === 'admin';
  document.getElementById('login-modal').classList.add('hidden');
  const btn = document.getElementById('header-login-btn');
  btn.textContent = `${me.full_name.split(' ')[0]} · Sign out`; btn.onclick = window.signOut;
  const init = me.full_name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('driver-initials').textContent = init;
  document.getElementById('driver-name-label').textContent = `${me.full_name} • ${me.vehicle_plate || 'No plate set'} • Nairobi / Kanyariri Zone`;
  document.getElementById('driver-kpi-vehicle').textContent = me.vehicle_plate || '—';
  document.getElementById('restaurant-name-label').textContent = me.restaurant_name || me.full_name;
  window.switchRole(me.role);
  await refresh();
  if (chan) sb.removeChannel(chan);
  chan = sb.channel('arf-live');
  ['arf_rides', 'arf_food_orders', 'arf_menu_items', 'arf_alerts'].forEach(t =>
    chan.on('postgres_changes', { event: '*', schema: 'public', table: t }, () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(refresh, 250); }));
  chan.subscribe();
}

const _switchRole = window.switchRole;
const applyTabs = () => ['customer', 'driver', 'restaurant', 'admin'].forEach(r => document.getElementById('role-btn-' + r).classList.toggle('hidden', !(me && ALLOWED[me.role].includes(r))));
window.switchRole = role => { if (!me || !ALLOWED[me.role].includes(role)) return; _switchRole(role); applyTabs(); };

/* ---------- load everything the signed-in role is allowed to see (RLS decides) ---------- */
async function refresh() {
  if (!me) return;
  const q = t => sb.from(t).select('*').order('created_at', { ascending: false }).limit(200);
  const [r, o, m, pr] = await Promise.all([q('arf_rides'), q('arf_food_orders'), q('arf_menu_items'),
    me.role === 'admin' ? sb.from('arf_profiles').select('*').in('role', ['driver', 'restaurant']).order('created_at', { ascending: false }).limit(200) : Promise.resolve({ data: [] })]);
  state.profiles = pr.data || [];
  state.rawRides = r.data || []; state.rawOrders = o.data || [];
  const R = r.data || [], O = o.data || [], M = m.data || [], role = me.role;

  state.menuItems = M.filter(i => role !== 'restaurant' || i.restaurant_id === me.id).map(i => ({
    id: i.id, name: i.name, restaurant: i.restaurant_name || 'Restaurant', restaurantId: i.restaurant_id, category: i.category || 'Other',
    emoji: i.emoji || '🍽️', price: +i.price, rating: i.rating || 'New', prepTime: i.prep_time || '15-25 min', desc: i.description || '', available: i.available }));

  const jobs = R.filter(x => x.status !== 'cancelled').map(x => ({
    id: x.id, code: code('R', x.id), type: 'ride', title: `${x.pickup} → ${x.destination}`, vehicle: x.vehicle, fare: +x.fare, payment: x.payment,
    customer: x.customer_name || 'Customer', status: RS[x.status], driver: x.driver_name, plate: x.driver_plate, driverId: x.driver_id, at: x.created_at,
    pickup: x.pickup, dest: x.destination, driverPhone: x.driver_phone, customerPhone: x.customer_phone, startedAt: x.started_at, endedAt: x.ended_at, rating: x.rating, review: x.review, driverLat: x.driver_lat, driverLng: x.driver_lng, locAt: x.driver_loc_at, tip: +x.tip || 0, discount: +x.discount || 0, promo: x.promo_code, baseFare: +x.base_fare || +x.fare }));
  if (role === 'driver' || role === 'admin') O.filter(x => FOOD_JOB[x.status]).forEach(x => jobs.push({
    id: x.id, code: code('F', x.id), type: 'food', title: `${x.restaurant_name} → ${x.address || 'Customer'}`,
    details: x.items.map(i => `${i.qty}x ${i.name}`).join(', '), fare: +x.delivery_fee, payment: x.payment,
    customer: x.customer_name || 'Customer', status: FOOD_JOB[x.status], driverId: x.courier_id, orderId: x.id, at: x.created_at, address: x.address }));
  jobs.sort((a, b) => b.at.localeCompare(a.at));
  state.driverJobs = jobs;
  state.foodOrders = O.filter(x => x.status !== 'cancelled').map(x => ({ id: x.id, code: code('O', x.id), customer: x.customer_name || 'Customer',
    items: x.items, total: +x.total, payment: x.payment, status: OS[x.status], customerId: x.customer_id, restaurant: x.restaurant_name, courierName: x.courier_name, courierPhone: x.courier_phone }));

  const done = jobs.filter(j => j.status === 'Completed' && (role === 'admin' || j.driverId === me.id));
  state.driverEarnings = done.reduce((s, j) => s + j.fare + (j.tip || 0), 0); state.driverCompletedTrips = done.length;

  const mineRide = role === 'customer' ? jobs.find(j => j.type === 'ride' && !dismissedRides.has(j.id)) : null;
  state.activeRideId = mineRide ? mineRide.id : null;
  const mineOrder = role === 'customer' ? state.foodOrders.find(o => o.customerId === me.id && o.status !== 'Delivered') : null;
  state.activeFoodOrderId = mineOrder ? mineOrder.id : null;
  paint();
}

function paint() {
  const cats = [...new Set(state.menuItems.map(i => i.category))];
  FOOD_CATEGORIES.splice(0, FOOD_CATEGORIES.length, 'All', ...cats);
  if (!FOOD_CATEGORIES.includes(state.selectedCategory)) state.selectedCategory = 'All';
  const ride = !!state.activeRideId;
  document.getElementById('ride-booking-card').classList.toggle('hidden', ride);
  document.getElementById('active-ride-tracker').classList.toggle('hidden', !ride);
  if (ride) renderActiveRideTracker();
  document.getElementById('active-food-tracker').classList.toggle('hidden', !state.activeFoodOrderId);
  if (state.activeFoodOrderId) renderActiveFoodTracker();
  renderFoodCategories(); renderFoodMenu(); renderCart(); renderDriverPortal(); renderRestaurantDashboard(); renderAdminDashboard(); updateNavBadges();
  rideExtras(); liveExtras();
  const j = state.driverJobs.find(x => x.id === state.activeRideId), nb = document.getElementById('new-ride-btn');
  if (nb) nb.textContent = j && ['Searching Driver', 'Driver Assigned'].includes(j.status) ? 'Cancel ride' : 'New ride';
  const rated = state.driverJobs.filter(x => x.type === 'ride' && x.driverId === me.id && x.rating), kr = document.getElementById('driver-kpi-rating');
  if (kr && me.role === 'driver') kr.textContent = rated.length ? `★ ${(rated.reduce((t, x) => t + x.rating, 0) / rated.length).toFixed(1)} average (${rated.length} rating${rated.length > 1 ? 's' : ''})` : 'No ratings yet';
}

/* ---------- ride extras: call, destination, start/end times, rating ---------- */
let pendingStars = 0, pendingReview = '';
const tel = p => 'tel:' + String(p).replace(/[^\d+]/g, '');
const mapsUrl = (o, d) => 'https://www.google.com/maps/dir/?api=1' + (o ? '&origin=' + encodeURIComponent(o) : '') + '&destination=' + encodeURIComponent(d);
const hm = iso => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const BTN = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold';
window.setStars = n => { pendingStars = n; rideExtras(); };
window.setReview = v => { pendingReview = v; };
function rideExtras() {
  const box = document.getElementById('ride-extras'); if (!box) return;
  if (document.activeElement && document.activeElement.id === 'rate-note') return;
  const j = state.driverJobs.find(x => x.id === state.activeRideId);
  if (!j) { box.innerHTML = ''; return; }
  let h = `<div class="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs space-y-1"><p>📍 Pickup: <b>${esc2(j.pickup)}</b></p><p>🏁 Destination: <b>${esc2(j.dest)}</b></p>` +
    (j.startedAt ? `<p class="text-slate-500">Ride started at ${hm(j.startedAt)}</p>` : '') +
    (j.startedAt && j.endedAt ? `<p class="text-slate-500">Ride ended at ${hm(j.endedAt)} · ${Math.max(1, Math.round((new Date(j.endedAt) - new Date(j.startedAt)) / 60000))} min</p>` : '') + '</div>';
  if (j.driver && j.status !== 'Completed') h += `<div class="flex flex-wrap gap-2">${j.driverPhone ? `<a href="${tel(j.driverPhone)}" class="${BTN} bg-emerald-600 text-white">📞 Call driver</a>` : '<span class="text-[11px] text-slate-500">The driver has not saved a phone number.</span>'}<a target="_blank" rel="noopener" href="${mapsUrl(null, j.dest)}" class="${BTN} border border-slate-200 text-slate-700">🗺️ View destination</a></div>`;
  if (j.status === 'Completed') h += j.rating
    ? `<p class="text-sm font-bold text-slate-800">You rated this ride <span class="text-amber-500">${'★'.repeat(j.rating)}${'☆'.repeat(5 - j.rating)}</span></p>`
    : `<div class="space-y-2"><p class="text-xs font-bold text-slate-700">Rate your driver</p><div class="flex gap-1">${[1, 2, 3, 4, 5].map(n => `<button onclick="setStars(${n})" aria-label="${n} stars" class="text-3xl leading-none ${n <= pendingStars ? 'text-amber-500' : 'text-slate-300'}">★</button>`).join('')}</div><textarea id="rate-note" oninput="setReview(this.value)" rows="2" maxlength="300" placeholder="Add a comment (optional)" class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl">${esc2(pendingReview)}</textarea><button onclick="submitRating()" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-sm">Submit rating</button></div>`;
  box.innerHTML = h;
}
window.submitRating = async () => {
  if (!pendingStars) return showToast('Tap a star to rate your driver.', 'warning');
  const { error } = await sb.rpc('arf_rate_ride', { p_ride: state.activeRideId, p_stars: pendingStars, p_review: pendingReview || null });
  if (error) return showToast(error.message, 'warning');
  pendingStars = 0; pendingReview = ''; showToast('Thanks for rating your driver!'); await refresh();
};
function decorateDriverCards() {
  const list = document.getElementById('driver-jobs-list'); if (!list || !me) return;
  [...list.children].forEach((card, i) => {
    const j = state.driverJobs[i]; if (!j || j.status === 'Completed') return;
    const mine = j.driverId === me.id; let a = '';
    if (j.type === 'ride') {
      if (!mine) a = `<a target="_blank" rel="noopener" href="${mapsUrl(j.pickup, j.dest)}" class="${BTN} border border-slate-200 text-slate-700">🗺️ View route</a>`;
      else {
        if (j.customerPhone) a += `<a href="${tel(j.customerPhone)}" class="${BTN} bg-emerald-600 text-white">📞 Call rider</a>`;
        if (['Driver Assigned', 'Arriving'].includes(j.status)) a += `<button onclick="releaseRide('${j.id}')" class="${BTN} border border-red-200 text-red-600">Release ride</button>`;
        a += j.status === 'On Trip' ? `<a target="_blank" rel="noopener" href="${mapsUrl(j.pickup, j.dest)}" class="${BTN} border border-slate-200 text-slate-700">🏁 Navigate to destination</a>`
          : `<a target="_blank" rel="noopener" href="${mapsUrl(null, j.pickup)}" class="${BTN} border border-slate-200 text-slate-700">📍 Navigate to pickup</a>`;
      }
    } else if (mine && j.address) a = `<a target="_blank" rel="noopener" href="${mapsUrl(null, j.address)}" class="${BTN} border border-slate-200 text-slate-700">📍 Navigate to customer</a>`;
    if (a) card.insertAdjacentHTML('beforeend', `<div class="flex flex-wrap gap-2">${a}</div>`);
  });
}
const _rdp = window.renderDriverPortal;
window.renderDriverPortal = () => { _rdp(); decorateDriverCards(); };

/* ---------- customer: rides ---------- */
window.confirmRide = async () => {
  const pickup = document.getElementById('ride-pickup').value.trim() || 'Kanyariri, Kiambu';
  const destination = document.getElementById('ride-destination').value.trim();
  if (!destination) return showToast('Please enter or select a destination first.', 'warning');
  const v = state.vehicles.find(x => x.id === state.selectedVehicleId), dist = getEstimatedDistance();
  const { data, error } = await sb.from('arf_rides').insert({ customer_id: me.id, customer_name: me.full_name, pickup, destination,
    vehicle: v.name, distance_km: dist, fare: calculateFare(v, dist), payment: document.getElementById('ride-payment-method').value, promo_code: (document.getElementById('promo-code') || {}).value || null }).select().single();
  if (error) return showToast(error.message, 'warning');
  showToast('Ride requested! Nearby drivers can see it now.'); promoState = null; const pc = document.getElementById('promo-code'); if (pc) pc.value = ''; const pm = document.getElementById('promo-msg'); if (pm) pm.textContent = ''; await refresh();
};
window.dismissActiveRide = async () => {
  pendingStars = 0; pendingReview = '';
  const j = state.driverJobs.find(x => x.id === state.activeRideId);
  if (j && ['Searching Driver', 'Driver Assigned'].includes(j.status)) {
    const { error } = await sb.from('arf_rides').update({ status: 'cancelled' }).eq('id', j.id);
    showToast(error ? error.message : 'Ride cancelled.', 'warning');
  }
  if (state.activeRideId) dismissedRides.add(state.activeRideId);
  await refresh();
};

/* ---------- customer: food ---------- */
window.placeFoodOrder = async () => {
  if (!state.cart.length) return showToast('Your cart is empty. Add a dish first!', 'warning');
  const rids = [...new Set(state.cart.map(c => (state.menuItems.find(m => m.id === c.id) || {}).restaurantId))];
  if (rids.length > 1) return showToast('Please order from one restaurant at a time.', 'warning');
  const first = state.menuItems.find(m => m.id === state.cart[0].id), subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const { error } = await sb.from('arf_food_orders').insert({ customer_id: me.id, customer_name: me.full_name, restaurant_id: first.restaurantId,
    restaurant_name: first.restaurant, items: state.cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })), subtotal, delivery_fee: DELIVERY_FEE,
    total: subtotal + DELIVERY_FEE, payment: document.getElementById('food-payment-method').value,
    address: document.getElementById('food-address').value.trim() || 'Kanyariri, Kiambu' });
  if (error) return showToast(error.message, 'warning');
  state.cart = []; showToast('Order sent to the restaurant!'); await refresh();
};

/* ---------- driver / courier ---------- */
window.advanceDriverJob = async (id, next) => {
  const job = state.driverJobs.find(j => j.id === id); if (!job) return;
  if (job.type === 'ride' && next === 'Driver Assigned') {
    const { error } = await sb.rpc('arf_accept_ride', { p_ride: id });
    showToast(error ? error.message : 'Ride accepted — call or navigate to the rider.', error ? 'warning' : 'success');
    return refresh();
  }
  if (job.type === 'ride' && next === 'On Trip') {
    const pin = prompt('Ask the rider for their 4-digit trip PIN:'); if (pin === null) return;
    const { data: res, error: pe } = await sb.rpc('arf_start_ride', { p_ride: id, p_pin: pin });
    const msg = { ok: 'Ride started.', wrong: 'Wrong PIN. Ask the rider to check their app.', locked: 'Too many wrong PINs. Contact Acacia support.', notready: 'This ride is not ready to start.' };
    showToast(pe ? pe.message : msg[res] || 'Could not start the ride.', !pe && res === 'ok' ? 'success' : 'warning');
    return refresh();
  }
  let q;
  if (job.type === 'ride') {
    const patch = { status: RK[next] };
    q = sb.from('arf_rides').update(patch).eq('id', id);
  } else {
    const patch = next === 'Courier Assigned' ? { status: 'on_the_way', courier_id: me.id } : { status: 'delivered' };
    q = sb.from('arf_food_orders').update(patch).eq('id', id); if (next === 'Courier Assigned') q = q.eq('status', 'ready');
  }
  const { data, error } = await q.select();
  if (error) showToast(error.message, 'warning');
  else if (!data.length) showToast('Another driver already took this job.', 'warning');
  else showToast(next === 'Completed' ? `Ride ended. +KES ${job.fare} added to earnings.` : next === 'On Trip' ? 'Ride started.' : `Job updated to: ${next}`);
  await refresh();
};

/* ---------- restaurant ---------- */
window.advanceOrderStatus = async (id, next) => {
  const { error } = await sb.from('arf_food_orders').update({ status: OK[next] }).eq('id', id);
  showToast(error ? error.message : `Order marked as ${next}`, error ? 'warning' : 'success'); await refresh();
};
window.toggleMenuItemAvailability = async id => {
  const i = state.menuItems.find(m => m.id === id); if (!i) return;
  const { error } = await sb.from('arf_menu_items').update({ available: !i.available }).eq('id', id);
  if (error) showToast(error.message, 'warning'); await refresh();
};
window.addDish = async () => {
  const g = id => document.getElementById(id), name = g('dish-name').value.trim(), price = parseFloat(g('dish-price').value);
  if (!name || !(price >= 0)) return showToast('Enter a dish name and price.', 'warning');
  const { error } = await sb.from('arf_menu_items').insert({ restaurant_id: me.id, restaurant_name: me.restaurant_name || me.full_name, name, price,
    emoji: g('dish-emoji').value.trim() || '🍽️', category: g('dish-category').value.trim() || 'Other', prep_time: g('dish-prep').value.trim() || null,
    description: g('dish-desc').value.trim() || null });
  if (error) return showToast(error.message, 'warning');
  ['dish-name', 'dish-price', 'dish-emoji', 'dish-category', 'dish-prep', 'dish-desc'].forEach(i => g(i).value = '');
  showToast('Dish added to your menu.'); await refresh();
};

/* ---------- admin (read-only overview) ---------- */
window.renderAdminDashboard = () => {
  const g = id => document.getElementById(id);
  g('admin-kpi-jobs').textContent = state.driverJobs.filter(j => j.status !== 'Completed').length;
  g('admin-kpi-orders').textContent = state.foodOrders.length;
  g('admin-kpi-earnings').textContent = `KES ${state.driverEarnings.toLocaleString()}`;
  g('admin-kpi-menu').textContent = state.menuItems.length;
  g('admin-recent').innerHTML = state.driverJobs.slice(0, 12).map(j => `<div class="flex justify-between gap-3 text-xs py-2 border-t border-slate-100"><span><b>${esc2(j.code)}</b> ${j.type === 'ride' ? '🚗' : '🍔'} ${esc2(j.title)}</span><span class="font-semibold text-slate-600 whitespace-nowrap">${esc2(j.status)} · KES ${j.fare}</span></div>`).join('') || '<p class="text-xs text-slate-400">No activity yet.</p>';
};

/* ---------- fonts remembered between visits ---------- */
const _font = window.changeAppFont;
window.changeAppFont = f => { _font(f); try { localStorage.setItem('arf-font', f); } catch (e) {} };

window.addEventListener('DOMContentLoaded', async () => {
  try { const f = localStorage.getItem('arf-font'), s = document.getElementById('font-switcher');
    if (f && s) { s.value = f; if (s.value === f) { document.documentElement.style.setProperty('--app-font', f); document.body.style.fontFamily = f; } } } catch (e) {}
  const { data: { session } } = await sb.auth.getSession();
  if (session) startSession(session.user); else window.openLoginModal();
});

  

/* ---------- installable app (PWA) ---------- */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; document.getElementById('install-btn').classList.remove('hidden'); });
document.addEventListener('click', async e => {
  if (e.target.id !== 'install-btn' || !installEvt) return;
  installEvt.prompt(); await installEvt.userChoice; installEvt = null; e.target.classList.add('hidden');
});
window.addEventListener('appinstalled', () => document.getElementById('install-btn').classList.add('hidden'));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(reg => {
  reg.addEventListener('updatefound', () => { const w = reg.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) showBar('update-bar', 'A new version is ready.', 'Reload', () => location.reload()); }); });
}).catch(() => {});


/* ---------- dark mode ---------- */
function syncThemeBtn() {
  const dark = document.documentElement.classList.contains('dark'), b = document.getElementById('theme-btn');
  if (b) b.textContent = dark ? '☀' : '☾';
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? '#064e3b' : '#059669';
}
window.toggleTheme = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('arf-theme', dark ? 'dark' : 'light'); } catch (e) {}
  syncThemeBtn();
};
window.addEventListener('DOMContentLoaded', syncThemeBtn);


/* ---------- upgrade 1: live location, approvals, profile, courier info, offline notices ---------- */
const LIVE = ['Driver Assigned', 'Arriving', 'On Trip'];
function showBar(id, text, btnText, onClick) {
  let b = document.getElementById(id); if (b) b.remove();
  b = document.createElement('div'); b.id = id;
  b.className = 'fixed bottom-3 left-1/2 -translate-x-1/2 z-[130] bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-3 max-w-[92vw]';
  b.innerHTML = `<span>${esc2(text)}</span>` + (btnText ? `<button class="bg-emerald-500 text-white rounded-lg px-2.5 py-1 font-bold">${esc2(btnText)}</button>` : '');
  if (btnText) b.querySelector('button').onclick = () => { b.remove(); onClick && onClick(); };
  document.body.appendChild(b);
}
window.addEventListener('offline', () => showBar('net-bar', "You're offline. Booking and ordering need internet; the last loaded data stays visible."));
window.addEventListener('online', () => { const b = document.getElementById('net-bar'); if (b) b.remove(); showToast('Back online.'); refresh(); });

function liveExtras() {
  approvalBanner(); ensureProfileUI(); trackDriverMarker(); locationSharing(); foodExtras(); renderAdminUsers(); boltExtras();
  const j = state.driverJobs.find(x => x.id === state.activeRideId), box = document.getElementById('ride-extras');
  if (box && j && j.driverLat != null && LIVE.includes(j.status) && j.locAt)
    box.insertAdjacentHTML('beforeend', `<p class="text-[11px] text-slate-500">📡 Driver location shown on the map · updated ${hm(j.locAt)}</p>`);
}

/* customer: real driver marker on the map (demo drivers hidden while a real one is tracked) */
function trackDriverMarker() {
  if (!map || !me || me.role !== 'customer') return;
  const j = state.driverJobs.find(x => x.id === state.activeRideId);
  if (!j || j.driverLat == null || !LIVE.includes(j.status)) {
    if (driverMarker) { map.removeLayer(driverMarker); driverMarker = null; }
    if (demoLayer && !map.hasLayer(demoLayer)) demoLayer.addTo(map);
    return;
  }
  const ll = [j.driverLat, j.driverLng];
  if (demoLayer && map.hasLayer(demoLayer)) map.removeLayer(demoLayer);
  if (!driverMarker) {
    driverMarker = L.marker(ll, { icon: L.divIcon({ className: '', html: '<div style="font-size:26px;line-height:1">🚗</div>', iconSize: [26, 26], iconAnchor: [13, 13] }) }).addTo(map)
      .bindPopup(`<div class="text-xs font-semibold">${esc2(j.driver || 'Your driver')}</div>`);
    map.setView(ll, 15);
  } else driverMarker.setLatLng(ll);
}

/* driver: share GPS position every ~10 s while holding an active ride */
let geoWatch = null, lastSent = 0, sharingRide = null;
function stopGeo() { if (geoWatch !== null) { navigator.geolocation.clearWatch(geoWatch); geoWatch = null; } sharingRide = null; }
function locationSharing() {
  const mine = me && me.role === 'driver' && state.driverOnline ? state.driverJobs.find(j => j.type === 'ride' && j.driverId === me.id && LIVE.includes(j.status)) : null;
  if (!mine || !navigator.geolocation) return stopGeo();
  sharingRide = mine.id;
  if (geoWatch !== null) return;
  showToast('Sharing your live location with the rider during this trip.');
  geoWatch = navigator.geolocation.watchPosition(pos => {
    const now = Date.now(); if (!sharingRide || now - lastSent < 10000) return; lastSent = now;
    sb.rpc('arf_update_location', { p_ride: sharingRide, p_lat: pos.coords.latitude, p_lng: pos.coords.longitude });
  }, () => {}, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
}
window.releaseRide = async id => {
  if (!confirm('Release this ride so another driver can take it?')) return;
  const { error } = await sb.rpc('arf_release_ride', { p_ride: id });
  showToast(error ? error.message : 'Ride released.', error ? 'warning' : 'success'); await refresh();
};

/* customer: courier details + cancel before the restaurant starts cooking */
function foodExtras() {
  const t = document.getElementById('active-food-tracker'); if (!t) return;
  let box = document.getElementById('food-extras');
  if (!box) { box = document.createElement('div'); box.id = 'food-extras'; box.className = 'space-y-2'; t.appendChild(box); }
  const o = state.foodOrders.find(x => x.id === state.activeFoodOrderId); let h = '';
  if (o && o.courierName && o.status !== 'Delivered') h += `<div class="flex flex-wrap items-center gap-2 text-xs"><span>🛵 Courier: <b>${esc2(o.courierName)}</b></span>${o.courierPhone ? `<a href="${tel(o.courierPhone)}" class="${BTN} bg-emerald-600 text-white">📞 Call courier</a>` : ''}</div>`;
  if (o && o.status === 'Confirmed') h += `<button onclick="cancelFoodOrder('${o.id}')" class="${BTN} border border-red-200 text-red-600">Cancel order</button>`;
  box.innerHTML = h;
}
window.cancelFoodOrder = async id => {
  if (!confirm('Cancel this order?')) return;
  const { data, error } = await sb.from('arf_food_orders').update({ status: 'cancelled' }).eq('id', id).eq('status', 'placed').select();
  showToast(error ? error.message : data.length ? 'Order cancelled.' : 'The restaurant already started this order.', error || !data.length ? 'warning' : 'success'); await refresh();
};

/* approvals: drivers and restaurants wait for an admin */
function approvalBanner() {
  let b = document.getElementById('approval-banner');
  if (!me || me.approved !== false) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'approval-banner'; b.className = 'bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold rounded-xl p-3 mb-4'; document.querySelector('main').prepend(b); }
  b.textContent = `Your ${me.role} account is waiting for approval by Acacia. You can't take jobs or manage a menu until it is approved.`;
}
async function recheckApproval() {
  if (!me || me.approved !== false) return;
  const { data } = await sb.from('arf_profiles').select('approved').eq('id', me.id).maybeSingle();
  if (data && data.approved) { me.approved = true; showToast('Your account has been approved!'); approvalBanner(); refresh(); }
}
setInterval(recheckApproval, 30000);
window.setApproval = async (id, ok) => {
  const { error } = await sb.rpc('arf_set_approval', { p_user: id, p_approved: ok });
  showToast(error ? error.message : ok ? 'Account approved.' : 'Account suspended.', error ? 'warning' : 'success'); await refresh();
};
function renderAdminUsers() {
  const host = document.getElementById('view-admin'); if (!host || !me || me.role !== 'admin') return;
  let box = document.getElementById('admin-users');
  if (!box) { box = document.createElement('div'); box.id = 'admin-users'; box.className = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-5'; host.appendChild(box); }
  const P = state.profiles || [], pending = P.filter(x => !x.approved).length;
  box.innerHTML = `<h2 class="text-base font-bold text-slate-900 mb-2">Drivers &amp; restaurants ${pending ? `<span class="ml-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">${pending} waiting</span>` : ''}</h2>` +
    (P.map(x => `<div class="flex flex-wrap justify-between items-center gap-2 text-xs py-2 border-t border-slate-100"><span>${x.role === 'driver' ? '🚗' : '🍽️'} <b>${esc2(x.full_name)}</b> · ${esc2(x.role === 'driver' ? (x.vehicle_plate || 'no plate') : (x.restaurant_name || 'no name'))} · ${esc2(x.phone || 'no phone')}</span>` +
      (x.approved ? `<button onclick="setApproval('${x.id}', false)" class="${BTN} border border-red-200 text-red-600">Suspend</button>` : `<button onclick="setApproval('${x.id}', true)" class="${BTN} bg-emerald-600 text-white">Approve</button>`) + '</div>').join('') || '<p class="text-xs text-slate-400">No drivers or restaurants yet.</p>');
}

/* profile: so drivers can add the phone number riders call */
function ensureProfileUI() {
  if (!me || document.getElementById('profile-btn')) return;
  const hb = document.getElementById('header-login-btn'); if (!hb) return;
  const b = document.createElement('button'); b.id = 'profile-btn'; b.textContent = 'Profile'; b.className = hb.className; b.onclick = window.openProfile;
  hb.parentNode.insertBefore(b, hb);
}
window.openProfile = () => {
  let m = document.getElementById('profile-modal'); if (m) m.remove();
  m = document.createElement('div'); m.id = 'profile-modal'; m.className = 'fixed inset-0 z-[125] bg-slate-950/60 flex items-center justify-center p-4';
  const f = (id, label, val, ph) => `<label class="block text-xs font-bold text-slate-600">${label}<input id="${id}" value="${esc2(val || '')}" placeholder="${ph || ''}" class="mt-1 w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl font-normal"></label>`;
  m.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3"><h2 class="text-base font-bold text-slate-900">Your profile</h2>${f('pf-name', 'Full name', me.full_name)}${f('pf-phone', 'Phone (riders and customers call this)', me.phone, '07XX XXX XXX')}` +
    (me.role === 'driver' ? f('pf-plate', 'Vehicle plate', me.vehicle_plate) : '') + (me.role === 'restaurant' ? f('pf-rest', 'Restaurant name', me.restaurant_name) : '') +
    `<div class="flex gap-2 pt-1"><button onclick="document.getElementById('profile-modal').remove()" class="flex-1 ${BTN} justify-center border border-slate-200 text-slate-700">Cancel</button><button onclick="saveProfile()" class="flex-1 ${BTN} justify-center bg-emerald-600 text-white">Save</button></div></div>`;
  document.body.appendChild(m);
};
window.saveProfile = async () => {
  const g = id => (document.getElementById(id) || {}).value;
  const { data, error } = await sb.rpc('arf_update_profile', { p_name: g('pf-name'), p_phone: g('pf-phone'), p_plate: g('pf-plate') || null, p_restaurant: g('pf-rest') || null });
  if (error) return showToast(error.message, 'warning');
  me = data; document.getElementById('profile-modal').remove(); showToast('Profile saved.');
  document.getElementById('header-login-btn').textContent = `${me.full_name.split(' ')[0]} · Sign out`;
  document.getElementById('driver-name-label').textContent = `${me.full_name} • ${me.vehicle_plate || 'No plate set'} • Nairobi / Kanyariri Zone`;
  document.getElementById('driver-kpi-vehicle').textContent = me.vehicle_plate || '—';
  document.getElementById('restaurant-name-label').textContent = me.restaurant_name || me.full_name;
};


/* ---------- upgrade 2: Bolt-style features ---------- */
let promoState = null;

/* saved places + promo code field on the booking card (added once) */
function bookingExtras() {
  const dest = document.getElementById('ride-destination'); if (!dest || document.getElementById('saved-places')) return;
  const row = document.createElement('div'); row.id = 'saved-places'; row.className = 'flex flex-wrap gap-2 mt-2';
  dest.closest('div.relative').insertAdjacentElement('afterend', row); renderSavedPlaces();
  const pay = document.getElementById('ride-payment-method').parentElement;
  pay.insertAdjacentHTML('beforebegin', `<div class="space-y-1.5"><label class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Promo code</label>
    <div class="flex gap-2"><input id="promo-code" maxlength="20" placeholder="e.g. WELCOME20" class="flex-1 uppercase px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"><button type="button" onclick="applyPromo()" class="${BTN} bg-slate-100 text-slate-700">Apply</button></div>
    <p id="promo-msg" class="text-[11px] text-emerald-700 font-semibold"></p></div>`);
}
const SP_KEY = 'arf-places';
const getPlaces = () => { try { return JSON.parse(localStorage.getItem(SP_KEY)) || {}; } catch (e) { return {}; } };
function renderSavedPlaces() {
  const row = document.getElementById('saved-places'); if (!row) return; const P = getPlaces();
  const chip = (k, icon) => P[k]
    ? `<span class="inline-flex rounded-full border border-slate-200 text-xs font-semibold overflow-hidden"><button type="button" onclick="usePlace('${k}')" class="px-3 py-1.5 bg-slate-50 text-slate-700">${icon} ${k}: ${esc2(P[k].slice(0, 18))}</button><button type="button" onclick="clearPlace('${k}')" aria-label="Remove ${k}" class="px-2 bg-slate-50 text-slate-400">×</button></span>`
    : `<button type="button" onclick="savePlace('${k}')" class="px-3 py-1.5 rounded-full border border-dashed border-slate-300 text-xs font-semibold text-slate-500">${icon} Set ${k}</button>`;
  row.innerHTML = chip('Home', '🏠') + chip('Work', '💼');
}
window.savePlace = k => {
  const v = (document.getElementById('ride-destination').value || '').trim() || (prompt(`Type your ${k} address:`) || '').trim(); if (!v) return;
  const P = getPlaces(); P[k] = v; try { localStorage.setItem(SP_KEY, JSON.stringify(P)); } catch (e) {} renderSavedPlaces(); showToast(`${k} saved.`);
};
window.usePlace = k => { const v = getPlaces()[k]; if (v) { document.getElementById('ride-destination').value = v; updateRideFares(); } };
window.clearPlace = k => { const P = getPlaces(); delete P[k]; try { localStorage.setItem(SP_KEY, JSON.stringify(P)); } catch (e) {} renderSavedPlaces(); };

window.applyPromo = async () => {
  const code = (document.getElementById('promo-code').value || '').trim(), msg = document.getElementById('promo-msg');
  if (!code) { promoState = null; msg.textContent = ''; return; }
  const { data, error } = await sb.rpc('arf_check_promo', { p_code: code });
  if (error || !data || !data.ok) { promoState = null; msg.className = 'text-[11px] text-red-600 font-semibold'; msg.textContent = error ? error.message : data.message; return; }
  promoState = data; msg.className = 'text-[11px] text-emerald-700 font-semibold';
  msg.textContent = `${data.code} applied: ${data.percent}% off, up to KES ${data.max}. Discount is taken from your fare when you book.`;
};

/* everything that depends on the active ride / history, redrawn on each refresh */
function boltExtras() {
  if (me && me.role === 'customer') { bookingExtras(); renderHistory(); }
  if (me && me.role === 'restaurant') starterMenu();
  const j = state.driverJobs.find(x => x.id === state.activeRideId), box = document.getElementById('ride-extras');
  if (!box || !j || !me || me.role !== 'customer') return;
  if (document.activeElement && document.activeElement.id === 'rate-note') return;
  const meta = document.getElementById('ride-tracker-meta');
  if (meta && j.discount) meta.textContent = `${j.vehicle} • KES ${j.fare - j.discount} (KES ${j.discount} promo off) • ${j.payment}`;
  let h = '';
  if (j.status === 'Searching Driver') {
    const room = Math.floor(j.baseFare * 1.5 - j.fare);
    h += `<div class="flex flex-wrap items-center gap-2 text-xs"><span class="text-slate-500">No driver yet?</span>${room >= 20 ? `<button onclick="raiseFare(20)" class="${BTN} bg-amber-400 text-slate-900">Raise fare +KES 20</button>` : '<span class="text-slate-400">Fare is at its maximum.</span>'}</div>`;
  }
  if (['Driver Assigned', 'Arriving'].includes(j.status) && state.pin) h += `<div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center"><p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Your trip PIN</p><p class="text-3xl font-black tracking-[.4em] text-emerald-800">${esc2(state.pin)}</p><p class="text-[11px] text-slate-500">Tell this to your driver when you are in the vehicle.</p></div>`;
  if (LIVE.includes(j.status)) h += `<div class="flex flex-wrap gap-2"><button onclick="shareTrip()" class="${BTN} border border-slate-200 text-slate-700">🔗 Share trip</button><button onclick="openSafety()" class="${BTN} border border-red-200 text-red-600">🆘 Safety</button></div>`;
  if (j.status === 'Completed' && j.rating && !j.tip) h += `<div class="space-y-1"><p class="text-xs font-bold text-slate-700">Add a tip for your driver?</p><div class="flex gap-2">${[20, 50, 100].map(n => `<button onclick="tipDriver(${n})" class="${BTN} border border-emerald-200 text-emerald-700">KES ${n}</button>`).join('')}</div></div>`;
  if (j.status === 'Completed' && j.tip) h += `<p class="text-xs text-slate-500">You tipped KES ${j.tip}. Thank you!</p>`;
  if (h) box.insertAdjacentHTML('beforeend', `<div class="space-y-2">${h}</div>`);
  if (['Driver Assigned', 'Arriving'].includes(j.status) && !state.pin && !state.pinLoading) {
    state.pinLoading = true;
    sb.from('arf_ride_pins').select('pin').eq('ride_id', j.id).maybeSingle().then(({ data }) => { state.pinLoading = false; if (data) { state.pin = data.pin; boltExtras(); } });
  }
  if (!['Driver Assigned', 'Arriving'].includes(j.status)) state.pin = null;
}
window.raiseFare = async n => {
  const { error } = await sb.rpc('arf_raise_fare', { p_ride: state.activeRideId, p_extra: n });
  showToast(error ? error.message : `Fare raised by KES ${n}. Drivers see the higher price.`, error ? 'warning' : 'success'); await refresh();
};
window.tipDriver = async n => {
  const { error } = await sb.rpc('arf_tip_ride', { p_ride: state.activeRideId, p_amount: n });
  showToast(error ? error.message : 'Tip sent. Thank you!', error ? 'warning' : 'success'); await refresh();
};
window.shareTrip = async () => {
  const j = state.driverJobs.find(x => x.id === state.activeRideId); if (!j) return;
  const text = `I'm on an Acacia Rides trip from ${j.pickup} to ${j.dest}. Driver: ${j.driver || 'pending'}${j.plate ? ' (' + j.plate + ')' : ''}${j.driverPhone ? ', ' + j.driverPhone : ''}. Route: ${mapsUrl(j.pickup, j.dest)}`;
  try { if (navigator.share) return await navigator.share({ title: 'My trip', text }); } catch (e) { return; }
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
};
window.openSafety = () => {
  let m = document.getElementById('safety-modal'); if (m) m.remove();
  m = document.createElement('div'); m.id = 'safety-modal'; m.className = 'fixed inset-0 z-[125] bg-slate-950/60 flex items-center justify-center p-4';
  m.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3"><h2 class="text-base font-bold text-slate-900">Safety</h2>
    <a href="tel:999" class="${BTN} w-full justify-center bg-red-600 text-white">📞 Call emergency services (999)</a>
    <button onclick="sendSOS()" class="${BTN} w-full justify-center border border-red-200 text-red-600">🚨 Alert Acacia with my location</button>
    <button onclick="shareTrip()" class="${BTN} w-full justify-center border border-slate-200 text-slate-700">🔗 Share trip with a friend</button>
    <button onclick="document.getElementById('safety-modal').remove()" class="${BTN} w-full justify-center text-slate-500">Close</button></div>`;
  document.body.appendChild(m);
};
window.sendSOS = () => {
  const send = (lat, lng) => sb.rpc('arf_send_sos', { p_ride: state.activeRideId, p_lat: lat, p_lng: lng }).then(({ error }) => {
    showToast(error ? error.message : 'Alert sent to Acacia. If you are in danger, call 999 now.', error ? 'warning' : 'success'); const m = document.getElementById('safety-modal'); if (m) m.remove(); });
  if (!navigator.geolocation) return send(null, null);
  navigator.geolocation.getCurrentPosition(p => send(p.coords.latitude, p.coords.longitude), () => send(null, null), { timeout: 8000, maximumAge: 15000 });
};

/* history with Ride again / Order again */
function renderHistory() {
  const anchor = document.getElementById('active-ride-tracker'); if (!anchor) return;
  let box = document.getElementById('history-card');
  if (!box) { box = document.createElement('div'); box.id = 'history-card'; box.className = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-2'; anchor.insertAdjacentElement('afterend', box); }
  const rides = (state.rawRides || []).filter(x => x.customer_id === me.id && ['completed', 'cancelled'].includes(x.status)).map(x => ({ t: x.created_at, k: 'ride', x }));
  const orders = (state.rawOrders || []).filter(x => x.customer_id === me.id && ['delivered', 'cancelled'].includes(x.status)).map(x => ({ t: x.created_at, k: 'food', x }));
  const all = [...rides, ...orders].sort((a, b) => b.t.localeCompare(a.t)).slice(0, 8);
  const d = iso => new Date(iso).toLocaleDateString([], { day: 'numeric', month: 'short' });
  box.innerHTML = `<h2 class="text-sm font-bold text-slate-900">Recent trips &amp; orders</h2>` + (all.map(({ k, x }) => k === 'ride'
    ? `<div class="flex items-center justify-between gap-2 text-xs py-2 border-t border-slate-100"><span>🚗 <b>${esc2(x.destination)}</b><br><span class="text-slate-500">${d(x.created_at)} · KES ${x.fare - (+x.discount || 0)} · ${x.status === 'completed' ? 'Completed' : 'Cancelled'}${x.rating ? ' · ' + '★'.repeat(x.rating) : ''}</span></span><button onclick="rideAgain('${x.id}')" class="${BTN} border border-slate-200 text-slate-700">Ride again</button></div>`
    : `<div class="flex items-center justify-between gap-2 text-xs py-2 border-t border-slate-100"><span>🍔 <b>${esc2(x.restaurant_name)}</b><br><span class="text-slate-500">${d(x.created_at)} · KES ${x.total} · ${x.status === 'delivered' ? 'Delivered' : 'Cancelled'}</span></span><button onclick="orderAgain('${x.id}')" class="${BTN} border border-slate-200 text-slate-700">Order again</button></div>`).join('') || '<p class="text-xs text-slate-400">Your finished trips and orders will show here.</p>');
}
window.rideAgain = id => {
  const x = (state.rawRides || []).find(r => r.id === id); if (!x) return;
  document.getElementById('ride-pickup').value = x.pickup || ''; document.getElementById('ride-destination').value = x.destination; updateRideFares();
  window.scrollTo({ top: 0, behavior: 'smooth' }); showToast('Trip filled in. Pick a vehicle and confirm.');
};
window.orderAgain = id => {
  const x = (state.rawOrders || []).find(o => o.id === id); if (!x) return; let added = 0, skipped = 0; state.cart = [];
  x.items.forEach(i => { const m = state.menuItems.find(mm => mm.id === i.id); if (m && m.available) { state.cart.push({ id: m.id, name: m.name, price: m.price, qty: i.qty }); added++; } else skipped++; });
  renderCart(); showToast(added ? `${added} item(s) added to your cart${skipped ? `, ${skipped} no longer available` : ''}.` : 'Those dishes are no longer available.', added ? 'success' : 'warning');
  if (added) window.switchCustomerTab && window.switchCustomerTab('food');
};

/* admin: SOS alerts at the top of the admin view */
const _rad = window.renderAdminDashboard;
window.renderAdminDashboard = () => { _rad(); renderAlerts(); };
async function renderAlerts() {
  if (!me || me.role !== 'admin') return;
  const { data } = await sb.from('arf_alerts').select('*').eq('resolved', false).order('created_at', { ascending: false });
  let box = document.getElementById('admin-alerts');
  if (!box) { box = document.createElement('div'); box.id = 'admin-alerts'; document.getElementById('view-admin').prepend(box); }
  box.innerHTML = (data || []).map(a => `<div class="bg-red-50 border border-red-300 text-red-800 rounded-2xl p-4 mb-3 flex flex-wrap items-center justify-between gap-2 text-xs"><span>🚨 <b>SOS</b> from <b>${esc2(a.user_name || 'a rider')}</b>${a.phone ? ` · <a class="underline" href="${tel(a.phone)}">${esc2(a.phone)}</a>` : ''} · ${hm(a.created_at)}${a.lat != null ? ` · <a class="underline" target="_blank" rel="noopener" href="https://www.google.com/maps?q=${a.lat},${a.lng}">View location</a>` : ''}</span><button onclick="resolveAlert('${a.id}')" class="${BTN} bg-red-600 text-white">Mark handled</button></div>`).join('');
}
window.resolveAlert = async id => { const { error } = await sb.rpc('arf_resolve_alert', { p_alert: id }); if (error) showToast(error.message, 'warning'); renderAlerts(); };


/* restaurant: one-tap starter menu so the food tab is never empty */
function starterMenu() {
  const anchor = document.getElementById('dish-name'); if (!anchor || document.getElementById('starter-menu-btn')) return;
  const b = document.createElement('button'); b.id = 'starter-menu-btn'; b.type = 'button'; b.textContent = '✨ Add sample dishes';
  b.className = `${BTN} col-span-2 justify-center border border-emerald-200 text-emerald-700`; b.onclick = window.addSampleDishes;
  anchor.parentElement.insertBefore(b, anchor);
}
window.addSampleDishes = async () => {
  if (me.approved === false) return showToast('Your restaurant account must be approved first.', 'warning');
  const rn = me.restaurant_name || me.full_name;
  const D = [['Nyama Choma (500g)', 'Grill', '🍖', 850, '25-35 min', 'Roast goat with kachumbari and ugali'], ['Chicken Pilau', 'Swahili', '🍛', 450, '15-25 min', 'Spiced rice with tender chicken'],
    ['Ugali Sukuma', 'Swahili', '🥬', 250, '10-15 min', 'Ugali with sautéed sukuma wiki'], ['Chips Kuku', 'Grill', '🍗', 600, '20-30 min', 'Fried chicken and crispy chips'],
    ['Beef Burger', 'Burgers', '🍔', 550, '15-20 min', 'Grilled beef patty, cheese, fries'], ['Fresh Passion Juice', 'Drinks', '🥤', 150, '5 min', 'Freshly squeezed, chilled'], ['Soda 500ml', 'Drinks', '🥤', 80, '2 min', 'Assorted sodas']];
  const { error } = await sb.from('arf_menu_items').insert(D.map(([name, category, emoji, price, prep_time, description]) => ({ restaurant_id: me.id, restaurant_name: rn, name, category, emoji, price, prep_time, description })));
  showToast(error ? error.message : 'Sample dishes added. Edit prices to match your menu.', error ? 'warning' : 'success'); await refresh();
};


/* email confirmation: resend the link if it never arrived */
function offerResend(email) {
  showBar('resend-bar', 'No confirmation email? It can take a few minutes and may land in spam.', 'Resend email', async () => {
    const { error } = await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: location.origin + location.pathname } });
    showToast(error ? error.message : 'Confirmation email sent again.', error ? 'warning' : 'success');
  });
}
