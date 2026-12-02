export function initStayPilot() {
  const $ = (id) => document.getElementById(id);
  const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
  const esc = (x) =>
    String(x ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  const key = 'staypilot-unified-v1';
  const amenities = ['Pool', 'Breakfast', 'Wi-Fi', 'Spa', 'Parking', 'Air conditioning', 'Gym'];
  const types = ['Hotel', 'Resort', 'Boutique', 'Apartment', 'Guesthouse'];
  const img = (id) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=950&q=80';
  const fallbackPhoto = img('1520250497591-112f2f40a3f4');
  const fallbackRoomPhoto = img('1590490360182-c33d57733427');
  const brokenSeedPhoto = img('1582719478250-2e0e7b6c7b39');
  const seedHotels = [
    ['The Palm House', 'Candolim, Goa', 4850, 4.8, 5, 'Resort', ['Pool', 'Breakfast', 'Wi-Fi', 'Spa'], 'A relaxed retreat close to the coast.', '1566073771259-6a8506099945'],
    ['Casa Verde Retreat', 'Assagao, Goa', 3250, 4.7, 4, 'Boutique', ['Breakfast', 'Wi-Fi', 'Parking'], 'A peaceful boutique stay with warm interiors.', '1542314831-068cd1dbfeeb'],
    ['The Ivory Suites', 'Panjim, Goa', 5900, 4.9, 5, 'Hotel', ['Wi-Fi', 'Spa', 'Breakfast', 'Parking'], 'Premium rooms and convenient city access.', '1611892440504-42a792e24d32'],
    ['Azure Bay Resort', 'Calangute, Goa', 7200, 4.8, 5, 'Resort', ['Pool', 'Spa', 'Wi-Fi', 'Breakfast'], 'A resort for a relaxing beach holiday.', '1571896349842-33c89424de2d'],
    ['Fern & Stone', 'Anjuna, Goa', 2400, 4.5, 3, 'Boutique', ['Wi-Fi', 'Parking'], 'Affordable accommodation with a relaxed atmosphere.', '1564501049412-61c2a3083791'],
    ['Coastal Haven', 'Baga, Goa', 4100, 4.6, 4, 'Hotel', ['Pool', 'Wi-Fi', 'Parking'], 'Comfortable accommodation for family holidays.', '1520250497591-112f2f40a3f4'],
  ];

  const defaultPerks = [
    '☕ Complimentary Gourmet Breakfast',
    '🍹 Welcome Drink & Fruit Basket',
    '⚡ Premium High-Speed Wi-Fi',
    '🕒 Complimentary Late Checkout (2 PM)',
  ];
  const seedUsers = [
    {
      id: 'U101',
      name: 'Aaryan Shende',
      email: 'aaryan@staymatch.com',
      password: 'aaryan123',
      phone: '9876543210',
      is_premier: true,
      visit_count: 5,
      rewardPoints: 2450,
      complimentary_perks: [...defaultPerks],
    },
    {
      id: 'U102',
      name: 'Priya Sharma',
      email: 'priya@staymatch.com',
      password: 'priya123',
      phone: '9823456789',
      is_premier: true,
      visit_count: 4,
      rewardPoints: 1800,
      complimentary_perks: ['☕ Complimentary Gourmet Breakfast', '💆 20% Off Spa & Wellness', '⚡ Premium High-Speed Wi-Fi'],
    },
    {
      id: 'U103',
      name: 'Neha Kapoor',
      email: 'neha@staymatch.com',
      password: 'neha123',
      phone: '9811223344',
      is_premier: true,
      visit_count: 6,
      rewardPoints: 3100,
      complimentary_perks: [...defaultPerks, '🚗 Complimentary Airport Transfer'],
    },
    {
      id: 'U104',
      name: 'Rohan Verma',
      email: 'rohan@staymatch.com',
      password: 'rohan123',
      phone: '9899887766',
      is_premier: false,
      visit_count: 1,
      rewardPoints: 300,
      complimentary_perks: [],
    },
  ];
  const seedQueue = [
    { id: 'Q101', guest: 'Aaryan Shende', email: 'aaryan@staymatch.com', hotelName: 'The Palm House', roomName: 'Family suite', is_premier: true, status: 'Waiting', createdAt: '10:15 AM' },
    { id: 'Q102', guest: 'Rohan Verma', email: 'rohan@staymatch.com', hotelName: 'Casa Verde Retreat', roomName: 'Deluxe room', is_premier: false, status: 'Waiting', createdAt: '10:22 AM' },
    { id: 'Q103', guest: 'Priya Sharma', email: 'priya@staymatch.com', hotelName: 'The Ivory Suites', roomName: 'Deluxe room', is_premier: true, status: 'Waiting', createdAt: '10:30 AM' },
  ];

  function seed() {
    const hotels = seedHotels.map((a, i) => ({
      id: 'H' + (101 + i),
      name: a[0],
      location: a[1],
      price: a[2],
      rating: a[3],
      stars: a[4],
      type: a[5],
      amenities: a[6],
      description: a[7],
      photos: [img(a[8])],
      status: 'Active',
    }));
    return {
      hotels,
      rooms: hotels.flatMap((h, i) => [
        {
          id: 'R' + (101 + i * 2),
          hotel: h.id,
          type: 'Deluxe room',
          inventory: 8,
          price: h.price,
          capacity: 2,
          photos: [img('1611892440504-42a792e24d32')],
          status: 'Available',
        },
        {
          id: 'R' + (102 + i * 2),
          hotel: h.id,
          type: 'Family suite',
          inventory: 3,
          price: h.price + 1800,
          capacity: 4,
          photos: [img('1590490360182-c33d57733427')],
          status: 'Available',
        },
      ]),
      bookings: [],
      saved: [],
      users: structuredClone(seedUsers),
      queue: structuredClone(seedQueue),
    };
  }

  let db;
  try {
    db = JSON.parse(localStorage.getItem(key)) || seed();
    if (Array.isArray(db?.hotels)) {
      db.hotels = db.hotels.map((h) => ({
        ...h,
        photos: h.photos?.length ? h.photos.map((p) => (p === brokenSeedPhoto ? fallbackPhoto : p)) : [fallbackPhoto],
      }));
    }
    if (Array.isArray(db?.rooms)) {
      db.rooms = db.rooms.map((r) => ({
        ...r,
        photos: r.photos?.length ? r.photos.map((p) => (p === brokenSeedPhoto ? fallbackRoomPhoto : p)) : [fallbackRoomPhoto],
      }));
    }
    if (!Array.isArray(db?.users) || !db.users.length) db.users = structuredClone(seedUsers);
    else {
      db.users = db.users.map((u) => {
        const seeded = seedUsers.find((s) => s.email === u.email);
        return u.password ? u : { ...u, password: seeded?.password || 'user123' };
      });
    }
    if (!Array.isArray(db?.queue)) db.queue = structuredClone(seedQueue);
  } catch {
    db = seed();
  }

  function commit(next) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      alert('Browser storage is unavailable or full. Remove photos or use smaller files. Changes were not saved.');
      return false;
    }
    db = next;
    return true;
  }

  function change(fn) {
    const next = structuredClone(db);
    fn(next);
    return commit(next);
  }

  const modePaths = {
    customer: '/user',
    admin: '/admin',
    userLogin: '/user/login',
    adminLogin: '/admin/login',
  };

  function modeFromPath(path) {
    const p = (path || '/').toLowerCase().replace(/\/+$/, '') || '/';
    if (p === '/admin/login') return 'adminLogin';
    if (p === '/admin') return 'admin';
    if (p === '/user/login') return 'userLogin';
    return 'customer';
  }

  let mode = modeFromPath(window.location.pathname);
  if (window.location.pathname === '/') {
    window.history.replaceState({}, '', '/user');
  }
  let customerPage = 'explore';
  let adminPage = 'Dashboard';
  let profile = null;
  let adminProfile = null;
  const compare = new Set();
  let query = '';
  let statusFilter = 'All';
  let filterOpen = false;
  let search = { destination: 'Goa, India', checkin: '', checkout: '', guests: 2, rooms: 1 };
  let filters = { budget: 15000, stars: 0, amenities: [], category: 'All stays', sort: 'Recommended' };

  const hotel = (id) => db.hotels.find((h) => h.id === id);
  const room = (id) => db.rooms.find((r) => r.id === id);
  const id = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const nights = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
  const validDates = (a, b) => !!a && !!b && nights(a, b) > 0;

  function dateToday() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  }

  function safePhoto(s) {
    return typeof s === 'string' && (/^(https?:\/\/)/i.test(s) || /^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(s)) ? s : '';
  }

  function photoMarkup(p, cls = '') {
    const src = safePhoto(p) || fallbackPhoto;
    return `<img class="${cls}" src="${esc(src)}" alt="Property photograph" onerror="this.onerror=null;this.src='${esc(fallbackPhoto)}'">`;
  }

  function thumb(p) {
    return photoMarkup(p, 'thumb');
  }

  function status(s) {
    return `<span class="status ${s === 'Pending' ? 'pending' : ['Cancelled', 'Inactive', 'Unavailable'].includes(s) ? 'off' : ''}">${esc(s)}</span>`;
  }

  function peakInventory(bookings, a, b) {
    const events = new Map();
    for (const x of bookings) {
      const start = x.checkin > a ? x.checkin : a;
      const end = x.checkout < b ? x.checkout : b;
      if (start >= end) continue;
      events.set(start, (events.get(start) || 0) + Number(x.rooms));
      events.set(end, (events.get(end) || 0) - Number(x.rooms));
    }
    let active = 0;
    let peak = 0;
    for (const day of [...events.keys()].sort()) {
      active += events.get(day);
      peak = Math.max(peak, active);
    }
    return peak;
  }

  function availability(r, a, b, skip) {
    if (r.status !== 'Available') return 0;
    if (!validDates(a, b)) return r.inventory;
    return Math.max(
      0,
      r.inventory - peakInventory(db.bookings.filter((x) => x.room === r.id && x.id !== skip && ['Pending', 'Confirmed'].includes(x.status)), a, b)
    );
  }

  function matchingRooms(h) {
    return db.rooms.filter(
      (r) =>
        r.hotel === h.id &&
        r.status === 'Available' &&
        r.capacity * search.rooms >= search.guests &&
        availability(r, search.checkin, search.checkout) >= search.rooms
    );
  }

  function fromPrice(h) {
    const rs = matchingRooms(h);
    return rs.length ? Math.min(...rs.map((r) => r.price)) : h.price;
  }

  function closeDialog() {
    if ($('dialog')?.open) $('dialog').close();
  }

  function show(html, wide = false) {
    $('dialog').classList.toggle('wide', !!wide);
    $('dialogContent').innerHTML = html;
    if (!$('dialog').open) $('dialog').showModal();
  }

  function switchMode(m, push = true) {
    closeDialog();
    mode = m;
    const nextPath = modePaths[m] || '/user';
    if (push && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    render();
  }

  function render() {
    if (!$('app')) return;
    if (mode === 'customer') renderCustomer();
    else if (mode === 'admin') renderAdmin();
    else renderLogin(mode === 'adminLogin');
  }

  function customerView(p) {
    customerPage = p;
    renderCustomer();
  }

  function setFilter(k, v) {
    filters[k] = v;
    renderCustomer();
  }

  function toggleAmenity(a, on) {
    filters.amenities = on ? [...filters.amenities, a] : filters.amenities.filter((x) => x !== a);
    renderCustomer();
  }

  function resetFilters() {
    filters = { budget: Math.max(15000, ...db.rooms.map((r) => r.price)), stars: 0, amenities: [], category: 'All stays', sort: 'Recommended' };
    renderCustomer();
  }

  function saveHotel(h) {
    if (change((d) => { d.saved = d.saved.includes(h) ? d.saved.filter((x) => x !== h) : [...d.saved, h]; })) {
      renderCustomer();
    }
  }

  function toggleCompare(h) {
    if (compare.has(h)) compare.delete(h);
    else if (compare.size < 3) compare.add(h);
    else alert('Compare up to three hotels.');
    renderCustomer();
  }

  function searchSubmit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const a = f.checkin.value;
    const b = f.checkout.value;
    if ((a || b) && (!validDates(a, b) || a < dateToday())) {
      return alert('Choose valid future check-in and check-out dates.');
    }
    search = {
      destination: f.destination.value.trim(),
      checkin: a,
      checkout: b,
      guests: +f.guests.value,
      rooms: +f.rooms.value,
    };
    customerPage = 'explore';
    renderCustomer();
  }

  function renderCustomer() {
    const dest = search.destination.toLowerCase().split(',')[0].trim();
    const list = db.hotels.filter(
      (h) =>
        h.status === 'Active' &&
        (!dest || h.location.toLowerCase().includes(dest) || h.name.toLowerCase().includes(dest) || dest === 'india') &&
        matchingRooms(h).length &&
        fromPrice(h) <= filters.budget &&
        h.stars >= filters.stars &&
        filters.amenities.every((a) => h.amenities.includes(a)) &&
        (customerPage !== 'saved' || db.saved.includes(h.id)) &&
        (filters.category === 'All stays' ||
          filters.category === h.type ||
          (filters.category === 'Budget stays' && fromPrice(h) < 4000) ||
          (filters.category === 'Luxury' && h.stars === 5))
    );
    const score = (h) => h.rating * 20 + h.stars - fromPrice(h) / 1000;
    list.sort((a, b) =>
      filters.sort === 'Price: low to high'
        ? fromPrice(a) - fromPrice(b)
        : filters.sort === 'Price: high to low'
        ? fromPrice(b) - fromPrice(a)
        : filters.sort === 'Guest rating'
        ? b.rating - a.rating
        : score(b) - score(a)
    );
    const max = Math.max(15000, ...db.rooms.map((r) => r.price), filters.budget);
    const categories = ['All stays', ...types, 'Budget stays', 'Luxury'];
    const myBookings = db.bookings.filter((b) => b.source === 'customer' && (!profile || b.email === profile.email));
    const currentUser = profile ? db.users.find((u) => u.email === profile.email) : null;
    const myQueue = db.queue.filter((q) => !profile || q.email === profile.email);
    const recommendedList = [...db.hotels]
      .filter((h) => h.status === 'Active' && matchingRooms(h).length)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 3);
    const hotelCard = (h, i, showTag = true) =>
      `<article class="hotel" style="cursor:pointer" onclick="detail('${h.id}')"><div class="photo">${photoMarkup(h.photos?.[0])}${showTag ? `<span class="tag">${filters.sort === 'Recommended' && i === 0 ? 'Top match' : fromPrice(h) < 4000 ? 'Best value' : h.stars === 5 ? 'Premium stay' : 'Guest favourite'}</span>` : `<span class="tag">✧ Recommended</span>`}<button class="heart" onclick="event.stopPropagation();saveHotel('${h.id}')" aria-label="Save hotel">${db.saved.includes(h.id) ? '♥' : '♡'}</button></div><div class="info"><div class="rating">★ ${h.rating.toFixed(1)} · ${h.stars}-star ${esc(h.type)}</div><h3>${esc(h.name)}</h3><div class="muted">⌖ ${esc(h.location)}</div><div class="amenities">${h.amenities.map((a) => `<span>${esc(a)}</span>`).join('')}</div><div class="reason">✓ ${h.rating >= 4.5 ? 'Highly rated by guests.' : 'Matches your selected filters.'} ${fromPrice(h) < 4000 ? 'Great nightly value.' : ''}</div><div class="price"><div><strong>${money(fromPrice(h))}</strong><small> / night</small></div><button onclick="event.stopPropagation();detail('${h.id}')">View stay</button></div><label class="muted" onclick="event.stopPropagation()"><input type="checkbox" ${compare.has(h.id) ? 'checked' : ''} onchange="toggleCompare('${h.id}')"> Add to compare</label></div></article>`;

    $('app').innerHTML = `<header class="topnav"><a class="brand" href="#" onclick="customerView('explore');return false">staymatch<span>.</span></a><div class="navlinks"><button class="link ${customerPage === 'explore' ? 'active' : ''}" onclick="customerView('explore')">Explore</button><button class="link ${customerPage === 'saved' ? 'active' : ''}" onclick="customerView('saved')">♡ Saved (${db.saved.length})</button><button class="link ${customerPage === 'trips' ? 'active' : ''}" onclick="customerView('trips')">My trips</button><button class="link ${customerPage === 'rewards' ? 'active' : ''}" onclick="customerView('rewards')">👑 Rewards</button></div><div class="actions">${currentUser?.is_premier ? `<span class="status">👑 Premier · ${currentUser.rewardPoints} pts</span>` : ''}<button class="primary" onclick="${profile ? 'userSignOut()' : "switchMode('userLogin')"}">${profile ? 'Sign out' : 'Sign in'}</button></div></header><section class="hero"><div class="eyebrow">The art of staying well</div><h1>Somewhere wonderful<br>is waiting for you.</h1><p>Discover exceptional stays, thoughtfully selected for your next journey.</p></section><form class="searchbar" onsubmit="searchSubmit(event)"><label><small>Destination</small><input name="destination" value="${esc(search.destination)}" placeholder="City or hotel"></label><label><small>Check-in</small><input type="date" name="checkin" min="${dateToday()}" value="${search.checkin}"></label><label><small>Check-out</small><input type="date" name="checkout" min="${dateToday()}" value="${search.checkout}"></label><label><small>Guests</small><select name="guests">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${n === search.guests ? 'selected' : ''}>${n} guest${n === 1 ? '' : 's'}</option>`).join('')}</select></label><label><small>Rooms</small><select name="rooms">${[1, 2, 3, 4].map((n) => `<option ${n === search.rooms ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button class="primary">Search stays</button></form><main class="wrap"><div class="heading"><div><small>Explore / ${esc(search.destination || 'All destinations')}</small><h2>${customerPage === 'saved' ? 'Your saved stays' : customerPage === 'trips' ? 'Your trips' : customerPage === 'rewards' ? 'Premier Rewards & Priority Queue' : 'Find your perfect stay'}</h2><span class="muted">${customerPage === 'trips' ? myBookings.length + ' reservations' : customerPage === 'rewards' ? 'Complimentary perks, points & priority check-in' : list.length + ' matching properties'}</span></div>${['trips', 'rewards'].includes(customerPage) ? '' : `<select aria-label="Sort hotels" onchange="setFilter('sort',this.value)">${['Recommended', 'Price: low to high', 'Price: high to low', 'Guest rating'].map((x) => `<option ${x === filters.sort ? 'selected' : ''}>${x}</option>`).join('')}</select>`}</div>${
      customerPage === 'rewards'
        ? `${currentUser
            ? `<div class="banner"><div><b>👑 ${esc(currentUser.name)} · ${currentUser.is_premier ? 'Premier Member' : 'Standard Member'}</b><div class="muted">${esc(currentUser.email)} · ${currentUser.visit_count} stays · <b>${currentUser.rewardPoints} Reward Points</b></div></div>${currentUser.is_premier ? '<span class="status">Priority Check-in Active</span>' : '<span class="status pending">Book 3 stays to unlock Premier</span>'}</div><div class="panel" style="margin-bottom:16px"><h3>Your Complimentary Perks</h3>${currentUser.complimentary_perks?.length ? `<div class="amenities">${currentUser.complimentary_perks.map((p) => `<span>${esc(p)}</span>`).join('')}</div>` : '<p class="muted">Complete 3 stays or request Premier upgrade from Admin to unlock complimentary breakfast, welcome drinks, and late checkout.</p>'}</div>`
            : `<div class="banner"><div><b>👑 Unlock Premier Member Rewards</b><div class="muted">Sign in to view your reward points, complimentary perks, and priority check-in queue.</div></div><button class="primary" onclick="switchMode('userLogin')">Sign in</button></div>`}<div class="panel"><h3>Priority Check-in Queue (${myQueue.length})</h3>${myQueue.map((q) => `<div class="banner" style="background:white"><div><b>${q.is_premier ? '👑 ' : ''}${esc(q.guest)}</b> · ${esc(q.hotelName)}<div class="muted">${esc(q.roomName)} · Added ${esc(q.createdAt)}</div></div><div>${q.is_premier ? '<span class="status">Premier Priority</span> ' : ''}${status(q.status)}</div></div>`).join('') || '<p class="muted">No active check-in queue entries.</p>'}</div>`
        : customerPage === 'trips'
        ? myBookings
            .map(
              (b) =>
                `<div class="panel" style="margin-bottom:12px"><div class="heading"><div><b>${esc(b.hotelName)}</b><div class="muted">${esc(b.id)} · ${esc(b.roomName)} · ${b.rooms} room(s)${b.paymentMethod ? ' · ' + esc(b.paymentMethod) : ''}</div><p>${esc(b.checkin)} → ${esc(b.checkout)} · ${money(b.total)}</p></div><div>${status(b.status)} ${['Pending', 'Confirmed'].includes(b.status) ? `<button class="danger" onclick="cancelBooking('${b.id}')">Cancel</button>` : ''}</div></div></div>`
            )
            .join('') || '<div class="empty">No trips yet. Your reservations will appear here.</div>'
        : `<div class="chips">${categories.map((c) => `<button class="${c === filters.category ? 'active' : ''}" onclick="setFilter('category','${c}')">${c}</button>`).join('')}</div><button class="mobile-admin" style="margin-bottom:12px" onclick="toggleFilterPanel()">Filters</button><div class="browse"><aside class="panel filters ${filterOpen ? 'open' : ''}"><div class="heading"><b>Filters</b><button class="link" onclick="resetFilters()">Reset</button></div><h4>Nightly budget</h4><b id="budgetText">Up to ${money(filters.budget)}</b><input type="range" min="0" max="${max}" step="100" value="${filters.budget}" oninput="document.getElementById('budgetText').textContent='Up to '+money(this.value)" onchange="setFilter('budget',+this.value)"><hr><h4>Hotel class</h4><select onchange="setFilter('stars',+this.value)">${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${n === filters.stars ? 'selected' : ''}>${n ? n + ' stars & above' : 'Any class'}</option>`).join('')}</select><hr><h4>Amenities</h4>${amenities.map((a) => `<label><input type="checkbox" ${filters.amenities.includes(a) ? 'checked' : ''} onchange="toggleAmenity('${a}',this.checked)"> ${a}</label>`).join('')}</aside><section>${compare.size ? `<div class="banner"><b>${compare.size} hotels selected</b><div class="actions"><button onclick="clearCompare()">Clear</button><button class="primary" onclick="compareHotels()" ${compare.size < 2 ? 'disabled' : ''}>Compare hotels</button></div></div>` : ''}<div class="grid">${list.map((h, i) => hotelCard(h, i, true)).join('') || '<div class="empty">No matching stays. Try another destination, dates or filters.</div>'}</div>${recommendedList.length ? `<div style="margin-top:28px"><div class="banner"><div><b>✧ Recommended for your stay</b><div class="muted">Ranked by guest rating, hotel class, value and your selected filters.</div></div><small>CURATED STAYS</small></div><div class="grid">${recommendedList.map((h, i) => hotelCard(h, i, false)).join('')}</div></div>` : ''}</section></div>`
    }</main><footer>StayMatch · Local demo · Razorpay Test Mode enabled</footer>`;
  }

  function compareHotels() {
    const hs = db.hotels.filter((h) => compare.has(h.id));
    show(
      `<h2>Compare stays</h2><div class="tablewrap"><table><tr><th>Hotel</th>${hs.map((h) => `<th>${esc(h.name)}</th>`).join('')}</tr>${[
        ['Nightly price', (h) => money(fromPrice(h))],
        ['Rating', (h) => h.rating],
        ['Class', (h) => h.stars + ' stars'],
        ['Location', (h) => h.location],
        ['Amenities', (h) => h.amenities.join(', ')],
      ]
        .map(([k, f]) => `<tr><td>${k}</td>${hs.map((h) => `<td>${esc(f(h))}</td>`).join('')}</tr>`)
        .join('')}<tr><td></td>${hs.map((h) => `<td><button onclick="detail('${h.id}')">View stay</button></td>`).join('')}</tr></table></div>`
    );
  }

  function detail(hid) {
    const h = hotel(hid);
    if (!h || h.status !== 'Active') return;
    const allRooms = db.rooms.filter((r) => r.hotel === h.id);
    const featured = allRooms.find((r) => r.status === 'Available') || allRooms[0];
    const taxes = featured ? Math.round(featured.price * 0.18) : 0;
    const isSaved = db.saved.includes(h.id);
    const starsStr = '★'.repeat(h.stars) + '☆'.repeat(Math.max(0, 5 - h.stars));
    const ratingWord = h.rating >= 4.7 ? 'Excellent' : h.rating >= 4.3 ? 'Very Good' : 'Good';
    const side1 = h.photos?.[1] || allRooms[0]?.photos?.[0] || fallbackRoomPhoto;
    const side2 = h.photos?.[2] || allRooms[1]?.photos?.[0] || img('1578683010236-d716f9a3f461');
    const amenityIcons = {
      Pool: '🏊',
      Breakfast: '☕',
      'Wi-Fi': '📶',
      Spa: '💆',
      Parking: '🅿️',
      'Air conditioning': '❄️',
      Gym: '🏋️',
    };
    const recommended = db.hotels
      .filter((x) => x.id !== h.id && x.status === 'Active')
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 2);

    show(
      `<div class="detail-top">
        <div class="detail-title">
          <span style="color:var(--green);font-weight:800">✔</span>
          <h2>${esc(h.name)}</h2>
          <span class="rating" style="font-size:14px">${starsStr}</span>
        </div>
        <button onclick="saveHotel('${h.id}');detail('${h.id}')">${isSaved ? '♥ Saved in Wishlist' : '♡ Add to Wishlist'}</button>
      </div>
      <div class="detail-grid">
        <div>
          <div class="detail-mosaic">
            <div class="main-pic">
              ${photoMarkup(h.photos?.[0])}
              <span class="mosaic-badge">${Math.max(3, (h.photos?.length || 1) + allRooms.length)} Property &amp; Guest Photos →</span>
            </div>
            <div class="side-pics">
              <div class="side-pic">${photoMarkup(side1)}</div>
              <div class="side-pic">${photoMarkup(side2)}</div>
            </div>
          </div>
          <h3 style="margin:0 0 6px">About Property</h3>
          <p style="margin:0 0 10px">${esc(h.description || 'Lavish rooms, multiple dining spots, and a host of amenities await you for a delightful stay at this property.')}</p>
          <div class="highlight-pills">
            <span class="highlight-pill">🏢 Property Highlights</span>
            <span class="highlight-pill">🏃 Activities &amp; Experiences</span>
            <span class="highlight-pill">🕒 Check-in 2 PM · Check-out 11 AM</span>
          </div>
          <h4 style="margin:14px 0 8px">Amenities</h4>
          <div class="amenities">${h.amenities.map((a) => `<span>${amenityIcons[a] || '✓'} ${esc(a)}</span>`).join('')}</div>
          <h4 style="margin:16px 0 6px">Discover the Best of ${esc(h.type)}</h4>
          <div class="exp-row">
            <div class="exp-pill">${photoMarkup(img('1542314831-068cd1dbfeeb'))}<span>Holistic Wellness Therapies</span></div>
            <div class="exp-pill">${photoMarkup(img('1564501049412-61c2a3083791'))}<span>Incredible Culinary Journey</span></div>
          </div>
        </div>
        <aside class="detail-sidebar">
          ${featured ? `<div class="detail-card">
            <b style="font-size:16px">${esc(featured.type)}</b>
            <div class="muted">Fits ${featured.capacity} Adults · ${availability(featured, search.checkin, search.checkout)} available</div>
            <ul>
              <li>${h.amenities.includes('Breakfast') ? 'Complimentary Gourmet Breakfast' : 'Flexible Check-in & Support'}</li>
              <li>${h.amenities.includes('Spa') ? 'Special Spa & Wellness Privileges' : 'High-Speed Wi-Fi Included'}</li>
              <li>Pay at Hotel / UPI / Card / Net Banking</li>
            </ul>
            <div class="muted">Per Night:</div>
            <div style="margin:4px 0 12px"><strong style="font-size:24px">${money(featured.price)}</strong> <small>+ ${money(taxes)} taxes &amp; fees</small></div>
            <button class="primary" style="width:100%" ${featured.status !== 'Available' || availability(featured, search.checkin, search.checkout) < 1 ? 'disabled' : ''} onclick="checkout('${featured.id}')">BOOK THIS NOW</button>
          </div>` : ''}
          <div class="detail-card">
            <div class="score-row">
              <span class="score-pill">${h.rating.toFixed(1)}</span>
              <div>
                <b>${ratingWord}</b>
                <div class="muted">${Math.round(h.rating * 320)} verified guest ratings</div>
              </div>
            </div>
          </div>
          <div class="detail-card">
            <div class="row" style="flex-wrap:nowrap">
              <span style="font-size:22px">📍</span>
              <div>
                <b>${esc(h.location)}</b>
                <div class="muted">Prime ${esc(h.type.toLowerCase())} location · Easy local access</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <h3 style="margin:18px 0 10px">All Available Rooms (${allRooms.length})</h3>
      ${allRooms
        .map(
          (r) =>
            `<div class="banner"><div class="row">${thumb(r.photos?.[0])}<div><b>${esc(r.type)}</b><div class="muted">${r.capacity} guests / room · ${availability(r, search.checkin, search.checkout)} available · ${esc(r.status)}</div><b>${money(r.price)} / night</b></div></div><button class="primary" ${r.status !== 'Available' || availability(r, search.checkin, search.checkout) < 1 ? 'disabled' : ''} onclick="checkout('${r.id}')">Select &amp; Pay</button></div>`
        )
        .join('') || '<p>No rooms listed for this hotel.</p>'}
      ${recommended.length ? `<div style="margin-top:18px;border-top:1px solid var(--line);padding-top:14px"><div class="banner"><div><b>✧ Recommended stays</b><div class="muted">Other top-rated properties you may like.</div></div><small>CURATED STAYS</small></div>${recommended.map((x) => `<div class="banner" style="background:white"><div class="row">${thumb(x.photos?.[0])}<div><b>${esc(x.name)}</b><div class="muted">★ ${x.rating.toFixed(1)} · ${esc(x.location)} · ${money(fromPrice(x))}/night</div></div></div><button onclick="detail('${x.id}')">View stay</button></div>`).join('')}</div>` : ''}`,
      true
    );
  }

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

  function checkout(rid) {
    const r = room(rid);
    const h = hotel(r.hotel);
    show(
      `<h2>Complete your reservation</h2><p>${esc(h.name)} · ${esc(r.type)}</p><form id="checkout" onsubmit="submitBooking(event,'${rid}')" oninput="updateTotal('${rid}')"><label>Full name<input name="guest" required value="${esc(profile?.name || '')}"></label><label>Email<input name="email" type="email" required value="${esc(profile?.email || '')}"></label><div class="formgrid"><label>Check-in<input name="checkin" type="date" required min="${dateToday()}" value="${search.checkin}"></label><label>Check-out<input name="checkout" type="date" required min="${dateToday()}" value="${search.checkout}"></label><label>Guests<input name="guests" type="number" min="1" required value="${search.guests}"></label><label>Rooms<input name="rooms" type="number" min="1" required value="${search.rooms}"></label></div><label>Payment option<select name="paymentMethod"><option value="Razorpay Online">Razorpay Online (Test Mode — UPI / Card / NetBanking)</option><option value="Pay at Hotel">Pay at Hotel (Pay on arrival)</option></select></label><div class="banner"><b>Estimated total</b><b id="total">Select dates</b></div><div class="notice">Choose <b>Razorpay Online</b> to pay via Razorpay Test Mode, or <b>Pay at Hotel</b> to reserve now and pay on arrival.</div><button id="payBtn" class="primary">Proceed to payment</button></form>`
    );
    updateTotal(rid);
  }

  function updateTotal(rid) {
    const f = $('checkout');
    const r = room(rid);
    const n = nights(f.checkin.value, f.checkout.value);
    $('total').textContent = n > 0 && +f.rooms.value > 0 ? money(n * r.price * +f.rooms.value) : 'Select valid dates';
  }

  function recordBookingWithRewards(d, booking) {
    d.bookings.push(booking);
    let u = d.users.find((x) => x.email === booking.email);
    if (!u) {
      u = {
        id: id('U'),
        name: booking.guest,
        email: booking.email,
        phone: '',
        is_premier: false,
        visit_count: 0,
        rewardPoints: 0,
        complimentary_perks: [],
      };
      d.users.push(u);
    }
    u.visit_count += 1;
    u.rewardPoints += 250;
    if (u.visit_count >= 3 && !u.is_premier) {
      u.is_premier = true;
      u.complimentary_perks = [...defaultPerks];
    }
    d.queue.unshift({
      id: id('Q'),
      guest: booking.guest,
      email: booking.email,
      hotelName: booking.hotelName,
      roomName: booking.roomName,
      is_premier: !!u.is_premier,
      status: 'Waiting',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }

  async function submitBooking(e, rid) {
    e.preventDefault();
    const f = e.currentTarget;
    const r = room(rid);
    const h = hotel(r.hotel);
    const a = f.checkin.value;
    const b = f.checkout.value;
    const q = +f.rooms.value;
    const g = +f.guests.value;
    if (!validDates(a, b) || a < dateToday() || g > r.capacity * q || q > availability(r, a, b) || h.status !== 'Active') {
      return alert('Please check dates, guest capacity and available room inventory.');
    }

    const totalAmount = nights(a, b) * r.price * q;
    const paymentMethod = f.paymentMethod?.value || 'Pay at Hotel';
    const booking = {
      id: id('B'),
      hotel: h.id,
      room: r.id,
      hotelName: h.name,
      roomName: r.type,
      guest: f.guest.value.trim(),
      email: f.email.value.trim().toLowerCase(),
      checkin: a,
      checkout: b,
      rooms: q,
      guests: g,
      total: totalAmount,
      paymentMethod,
      paymentStatus: 'Pending',
      status: 'Pending',
      source: 'customer',
    };

    if (paymentMethod === 'Razorpay Online') {
      const btn = $('payBtn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Opening Razorpay...';
      }
      try {
        if (!window.Razorpay) {
          throw new Error('Razorpay checkout script failed to load. Check your internet connection.');
        }
        const [keyRes, orderRes] = await Promise.all([
          fetch(`${apiBase}/payments/key`),
          fetch(`${apiBase}/payments/order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amount: totalAmount,
              currency: 'INR',
              receipt: booking.id,
              notes: { hotel: h.name, room: r.type, guest: booking.guest },
            }),
          }),
        ]);
        const keyData = await keyRes.json();
        const orderData = await orderRes.json();
        if (!keyRes.ok || !keyData.keyId) throw new Error(keyData.error || 'Could not load Razorpay key.');
        if (!orderRes.ok || !orderData.id) throw new Error(orderData.error || 'Could not create Razorpay order.');

        closeDialog();

        const rzp = new window.Razorpay({
          key: keyData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: 'StayMatch',
          description: `${h.name} · ${r.type}`,
          order_id: orderData.id,
          prefill: { name: booking.guest, email: booking.email },
          theme: { color: '#17634d' },
          handler: async (resp) => {
            try {
              const verifyRes = await fetch(`${apiBase}/payments/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(resp),
              });
              const verifyData = await verifyRes.json();
              if (!verifyRes.ok || !verifyData.verified) {
                return alert(verifyData.error || 'Payment verification failed.');
              }
              booking.status = 'Confirmed';
              booking.paymentStatus = 'Paid (Test)';
              booking.paymentId = resp.razorpay_payment_id;
              booking.orderId = resp.razorpay_order_id;
              if (change((d) => recordBookingWithRewards(d, booking))) {
                renderCustomer();
                show(
                  `<h2>Payment successful ✓</h2><p>Reference: <b>${esc(booking.id)}</b></p><p>Payment ID: <b>${esc(booking.paymentId)}</b></p><p>Status: <b>Confirmed</b> (${esc(booking.paymentStatus)}) · <b>+250 Reward Points earned!</b></p><button class="primary" onclick="closeDialog();customerView('trips')">View my trips</button>`
                );
              }
            } catch (err) {
              alert('Payment verification error: ' + err.message);
            }
          },
        });
        rzp.on('payment.failed', (resp) => {
          alert('Payment failed: ' + (resp?.error?.description || 'Please try again.'));
        });
        rzp.open();
        return;
      } catch (err) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Proceed to payment';
        }
        return alert(err.message);
      }
    }

    if (change((d) => recordBookingWithRewards(d, booking))) {
      renderCustomer();
      show(
        `<h2>Reservation requested ✓</h2><p>Reference: ${esc(booking.id)}</p><p>Payment option: <b>${esc(booking.paymentMethod)}</b> · <b>+250 Reward Points earned!</b></p><p>Your request is visible in the admin booking dashboard. Status: Pending.</p><button class="primary" onclick="closeDialog();customerView('trips')">View my trips</button>`
      );
    }
  }

  function cancelBooking(bid) {
    if (!confirm('Cancel this reservation?')) return;
    if (change((d) => { d.bookings.find((b) => b.id === bid).status = 'Cancelled'; })) render();
  }

  function userSignOut() {
    profile = null;
    renderCustomer();
  }

  function adminGo(p) {
    adminPage = p;
    query = '';
    statusFilter = 'All';
    renderAdmin();
  }

  function togglePremier(uid) {
    if (change((d) => {
      const u = d.users.find((x) => x.id === uid);
      if (!u) return;
      u.is_premier = !u.is_premier;
      u.complimentary_perks = u.is_premier ? [...defaultPerks] : [];
      d.queue.forEach((q) => {
        if (q.email === u.email) q.is_premier = u.is_premier;
      });
    })) renderAdmin();
  }

  function grantPoints(uid, pts = 250) {
    if (change((d) => {
      const u = d.users.find((x) => x.id === uid);
      if (u) u.rewardPoints += pts;
    })) renderAdmin();
  }

  function serveQueueItem(qid) {
    if (change((d) => {
      const q = d.queue.find((x) => x.id === qid);
      if (q) q.status = q.status === 'Waiting' ? 'Checked In' : 'Waiting';
    })) renderAdmin();
  }

  function renderAdmin() {
    const pages = ['Dashboard', 'Hotels', 'Rooms', 'Bookings', 'Priority Queue'];
    $('app').innerHTML = `<div class="admin"><aside class="sidebar"><div class="brand">staymatch.</div><div class="eyebrow">ADMIN WORKSPACE</div>${pages
      .map((p, i) => `<button class="${p === adminPage ? 'active' : ''}" onclick="adminGo('${p}')">${['▦', '▤', '▣', '▧', '👑'][i]} &nbsp; ${p}</button>`)
      .join('')}</aside><section><header class="adminheader"><span class="muted">Workspace / ${adminPage}</span><span>◉ &nbsp; ${esc(adminProfile?.name || 'Administrator')}</span></header><main class="admincontent"><div class="heading"><div><h1>${adminPage === 'Dashboard' ? 'Dashboard overview' : adminPage}</h1><div class="muted">${adminPage === 'Dashboard' ? 'Monitor your hotel booking operations.' : 'Manage your ' + adminPage.toLowerCase() + ' from one place.'}</div></div>${['Hotels', 'Rooms'].includes(adminPage) ? `<button class="primary" onclick="editRecord('${adminPage.toLowerCase()}')">＋ Add ${adminPage === 'Hotels' ? 'hotel' : 'room'}</button>` : ''}</div><div id="adminSection"></div></main></section></div>`;

    if (adminPage === 'Priority Queue') {
      const sortedQueue = [...db.queue].sort((a, b) => Number(b.is_premier) - Number(a.is_premier));
      $('adminSection').innerHTML = `<div class="notice" style="margin-bottom:16px">👑 <b>Premier Priority Queue</b> — Premier guests are automatically placed at the top of the check-in queue and receive complimentary perks.</div><div class="panel" style="margin-bottom:18px"><h3>Check-in Priority Queue (${sortedQueue.length})</h3>${table(
        ['Guest', 'Hotel / Room', 'Priority Tier', 'Time', 'Status', 'Action'],
        sortedQueue.map((q) => [
          `<b>${esc(q.guest)}</b><div class="muted">${esc(q.email)}</div>`,
          `<b>${esc(q.hotelName)}</b><div class="muted">${esc(q.roomName)}</div>`,
          q.is_premier ? '<span class="status">👑 Premier Priority</span>' : '<span class="status pending">Standard</span>',
          esc(q.createdAt),
          status(q.status === 'Checked In' ? 'Confirmed' : 'Pending'),
          `<button onclick="serveQueueItem('${q.id}')">${q.status === 'Waiting' ? 'Check In' : 'Re-queue'}</button>`,
        ])
      )}</div><div class="panel"><h3>Premier Users &amp; Rewards (${db.users.length})</h3>${table(
        ['Member', 'Visits', 'Reward Points', 'Tier', 'Complimentary Perks', 'Actions'],
        db.users.map((u) => [
          `<b>${esc(u.name)}</b><div class="muted">${esc(u.email)}</div>`,
          u.visit_count,
          `<b>${u.rewardPoints} pts</b>`,
          u.is_premier ? '<span class="status">👑 Premier</span>' : '<span class="status pending">Standard</span>',
          u.complimentary_perks?.length ? `<small>${u.complimentary_perks.map((p) => esc(p)).join(' · ')}</small>` : '<span class="muted">None</span>',
          `<button onclick="togglePremier('${u.id}')">${u.is_premier ? 'Remove Premier' : 'Make Premier'}</button> <button onclick="grantPoints('${u.id}',250)">+250 pts</button>`,
        ])
      )}</div>`;
      return;
    }

    if (adminPage === 'Dashboard') {
      const stats = [
        ['Active hotels', db.hotels.filter((h) => h.status === 'Active').length, 'Listed properties'],
        ['Room inventory', db.rooms.reduce((s, r) => s + r.inventory, 0), 'Total listed rooms'],
        ['Confirmed bookings', db.bookings.filter((b) => b.status === 'Confirmed').length, 'Confirmed reservations'],
        ['Pending bookings', db.bookings.filter((b) => b.status === 'Pending').length, 'Awaiting confirmation'],
      ];
      const max = Math.max(1, ...db.hotels.map((h) => db.rooms.filter((r) => r.hotel === h.id).reduce((s, r) => s + r.inventory, 0)));
      $('adminSection').innerHTML = `<div class="notice">Shared local workspace — hotel and room updates appear on the customer website.</div><div class="metrics">${stats
        .map((s) => `<div class="card"><small>${s[0]}</small><div class="metric">${s[1]}</div><small>${s[2]}</small></div>`)
        .join('')}</div><div class="split"><div class="panel"><h3>Room inventory by hotel</h3>${
        db.hotels
          .map((h) => {
            const n = db.rooms.filter((r) => r.hotel === h.id).reduce((s, r) => s + r.inventory, 0);
            return `<div class="heading" style="margin:0"><span>${esc(h.name)}</span><b>${n} rooms</b></div><div class="progress"><i style="width:${(n / max) * 100}%"></i></div>`;
          })
          .join('') || '<p>No properties yet.</p>'
      }</div><div class="panel"><h3>Booking status</h3>${['Confirmed', 'Pending', 'Cancelled', 'Completed']
        .map((s) => {
          const n = db.bookings.filter((b) => b.status === s).length;
          return `<div class="heading" style="margin:0">${s}<b>${n}</b></div><div class="progress"><i style="width:${(100 * n) / Math.max(1, db.bookings.length)}%"></i></div>`;
        })
        .join('')}</div></div><div class="panel"><div class="heading"><b>Recent bookings</b><button onclick="adminGo('Bookings')">View bookings</button></div>${bookingTable(db.bookings.slice(-5).reverse(), false)}</div>`;
      return;
    }

    const statuses = adminPage === 'Hotels' ? ['Active', 'Inactive'] : adminPage === 'Rooms' ? ['Available', 'Unavailable'] : ['Pending', 'Confirmed', 'Cancelled', 'Completed'];
    $('adminSection').innerHTML = `<div class="panel"><div class="toolbar"><input placeholder="Search ${adminPage.toLowerCase()}…" value="${esc(query)}" oninput="setAdminQuery(this.value)"><select onchange="setAdminStatus(this.value)">${['All', ...statuses].map((s) => `<option ${s === statusFilter ? 'selected' : ''}>${s}</option>`).join('')}</select></div><div id="records"></div></div>`;
    renderTable();
  }

  function table(headers, rows) {
    return `<div class="tablewrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${headers.length}" class="muted">No records found.</td></tr>`}</tbody></table></div>`;
  }

  function bookingTable(rows, actions = true) {
    return table(
      ['Reference', 'Guest', 'Hotel / room', 'Stay dates', 'Rooms', 'Total', 'Status', ...(actions ? ['Actions'] : [])],
      rows.map((b) => [
        esc(b.id),
        `<b>${esc(b.guest)}</b><div class="muted">${esc(b.email)}</div>`,
        `<b>${esc(b.hotelName)}</b><div class="muted">${esc(b.roomName)}</div>`,
        `${esc(b.checkin)} → ${esc(b.checkout)}`,
        b.rooms,
        `${money(b.total)}<div class="muted">${esc(b.paymentMethod || 'Pay at Hotel')}</div>`,
        status(b.status),
        ...(actions ? [`<button onclick="editBooking('${b.id}')">Manage</button>`] : []),
      ])
    );
  }

  function renderTable() {
    const kind = adminPage.toLowerCase();
    const rows = db[kind].filter(
      (r) =>
        (statusFilter === 'All' || r.status === statusFilter) &&
        [r.name, r.location, r.type, r.id, r.guest, r.email, r.hotelName, hotel(r.hotel)?.name].join(' ').toLowerCase().includes(query.toLowerCase())
    );
    const actions = (r) => `<button onclick="editRecord('${kind}','${r.id}')">Edit</button> <button class="danger" onclick="deleteRecord('${kind}','${r.id}')">Delete</button>`;
    $('records').innerHTML =
      kind === 'hotels'
        ? table(
            ['Photo', 'Hotel', 'Location', 'Class / Rating', 'From price', 'Status', 'Actions'],
            rows.map((h) => [thumb(h.photos?.[0]), `<b>${esc(h.name)}</b><div class="muted">${esc(h.type)} · ${h.photos?.length || 0} photos</div>`, esc(h.location), `${h.stars} stars · ★ ${h.rating}`, money(fromPrice(h)), status(h.status), actions(h)])
          )
        : kind === 'rooms'
        ? table(
            ['Photo', 'Room type', 'Hotel', 'Inventory', 'Capacity', 'Nightly price', 'Status', 'Actions'],
            rows.map((r) => [thumb(r.photos?.[0]), esc(r.type), esc(hotel(r.hotel)?.name || 'Unknown'), r.inventory, r.capacity, money(r.price), status(r.status), actions(r)])
          )
        : bookingTable(rows);
  }

  let draftPhotos = [];
  let editSession = 0;

  function options(values, current) {
    return values.map((v) => `<option ${v === current ? 'selected' : ''}>${esc(v)}</option>`).join('');
  }

  function editRecord(kind, rid) {
    const r = db[kind].find((x) => x.id === rid) || {};
    const isHotel = kind === 'hotels';
    if (!isHotel && !db.hotels.length) return alert('Add a hotel before adding rooms.');
    draftPhotos = [...(r.photos || [])];
    editSession++;
    const form = isHotel
      ? `<label>Hotel name<input name="name" required value="${esc(r.name || '')}"></label><label>Location<input name="location" required placeholder="City, State" value="${esc(r.location || '')}"></label><div class="formgrid"><label>Property type<select name="type">${options(types, r.type || 'Hotel')}</select></label><label>Hotel class<select name="stars">${options([1, 2, 3, 4, 5], r.stars || 3)}</select></label><label>Guest rating (0–5)<input name="rating" type="number" min="0" max="5" step="0.1" required value="${r.rating ?? 0}"></label><label>Base price (₹)<input name="price" type="number" min="0" step="1" required value="${r.price ?? 0}"></label></div><label>Status<select name="status">${options(['Active', 'Inactive'], r.status || 'Active')}</select></label><label>Description<textarea name="description" rows="3">${esc(r.description || '')}</textarea></label><div><b>Amenities</b><div class="row">${amenities.map((a) => `<label style="font-weight:400"><input type="checkbox" name="amenities" value="${a}" ${(r.amenities || []).includes(a) ? 'checked' : ''}> ${a}</label>`).join('')}</div></div>`
      : `<label>Hotel<select name="hotel" ${rid ? 'disabled' : ''}>${db.hotels.map((h) => `<option value="${h.id}" ${h.id === r.hotel ? 'selected' : ''}>${esc(h.name)}</option>`).join('')}</select></label><label>Room type<input name="type" required value="${esc(r.type || '')}"></label><div class="formgrid"><label>Room inventory<input name="inventory" type="number" min="0" step="1" required value="${r.inventory ?? 1}"></label><label>Guests per room<input name="capacity" type="number" min="1" step="1" required value="${r.capacity ?? 2}"></label></div><label>Nightly price (₹)<input name="price" type="number" min="0" step="1" required value="${r.price ?? 0}"></label><label>Status<select name="status">${options(['Available', 'Unavailable'], r.status || 'Available')}</select></label>`;

    show(
      `<h2>${rid ? 'Edit' : 'Add'} ${isHotel ? 'hotel' : 'room'}</h2><form id="recordForm" onsubmit="saveRecord(event,'${kind}','${rid || ''}')">${form}<div style="border-top:1px solid var(--line);padding-top:14px"><b>${isHotel ? 'Hotel' : 'Room'} photographs</b><div class="muted">Upload up to five images. The first photo is the cover.</div><div id="photoGrid" class="photogrid"></div><label>Upload photos<input type="file" accept="image/jpeg,image/png,image/webp" multiple onchange="uploadPhotos(this)"></label><div class="row" style="margin-top:10px;flex-wrap:nowrap"><input type="url" id="photoUrl" placeholder="https://example.com/photo.jpg"><button type="button" onclick="addPhotoUrl()">Add URL</button></div><div class="muted" id="photoMessage"></div></div><div class="actions" style="justify-content:flex-end"><button type="button" onclick="closeDialog()">Cancel</button><button id="saveRecordBtn" class="primary">Save ${isHotel ? 'hotel' : 'room'}</button></div></form>`
    );
    renderPhotos();
  }

  function renderPhotos() {
    if (!$('photoGrid')) return;
    $('photoGrid').innerHTML =
      draftPhotos
        .map(
          (p, i) =>
            `<div class="panel">${photoMarkup(p)}<div class="row"><small>${i === 0 ? 'Cover' : 'Photo ' + (i + 1)}</small>${i ? `<button type="button" onclick="coverPhoto(${i})">Make cover</button>` : ''}<button type="button" class="danger" onclick="removePhoto(${i})">Remove</button></div></div>`
        )
        .join('') || '<small>No photographs yet.</small>';
  }

  function coverPhoto(i) {
    draftPhotos.unshift(draftPhotos.splice(i, 1)[0]);
    renderPhotos();
  }

  function removePhoto(i) {
    draftPhotos.splice(i, 1);
    renderPhotos();
  }

  function addPhotoUrl() {
    const field = $('photoUrl');
    const url = field.value.trim();
    if (!/^https?:\/\//i.test(url)) return alert('Enter an HTTP or HTTPS image URL.');
    if (draftPhotos.length >= 5) return alert('Maximum five images.');
    draftPhotos.push(url);
    field.value = '';
    renderPhotos();
  }

  function compress(file) {
    return new Promise((resolve, reject) => {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return reject(Error('Unsupported file'));
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        try {
          const ratio = Math.min(1, 950 / Math.max(image.width, image.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(image.width * ratio));
          c.height = Math.max(1, Math.round(image.height * ratio));
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(image, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.72));
        } catch (e) {
          reject(e);
        } finally {
          URL.revokeObjectURL(url);
        }
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(Error('Invalid image'));
      };
      image.src = url;
    });
  }

  async function uploadPhotos(input) {
    const session = editSession;
    const files = [...input.files];
    const btn = $('saveRecordBtn');
    input.disabled = true;
    btn.disabled = true;
    let errors = 0;
    for (const file of files) {
      if (draftPhotos.length >= 5) break;
      try {
        const p = await compress(file);
        if (session !== editSession || !$('dialog').open) return;
        if (draftPhotos.length < 5) draftPhotos.push(p);
      } catch {
        errors++;
      }
    }
    if (session !== editSession || !$('dialog').open) return;
    input.value = '';
    input.disabled = false;
    btn.disabled = false;
    renderPhotos();
    $('photoMessage').textContent = errors ? 'Some images could not be loaded.' : draftPhotos.length + ' of 5 photos selected.';
  }

  function saveRecord(e, kind, rid) {
    e.preventDefault();
    const f = e.currentTarget;
    const old = db[kind].find((x) => x.id === rid);
    const isHotel = kind === 'hotels';
    const record = isHotel
      ? {
          id: rid || id('H'),
          name: f.elements.name.value.trim(),
          location: f.location.value.trim(),
          type: f.type.value,
          stars: +f.stars.value,
          rating: +f.rating.value,
          price: +f.price.value,
          status: f.status.value,
          description: f.description.value.trim(),
          amenities: [...f.querySelectorAll('[name=amenities]:checked')].map((x) => x.value),
          photos: [...draftPhotos],
        }
      : {
          id: rid || id('R'),
          hotel: old?.hotel || f.hotel.value,
          type: f.type.value.trim(),
          inventory: +f.inventory.value,
          capacity: +f.capacity.value,
          price: +f.price.value,
          status: f.status.value,
          photos: [...draftPhotos],
        };

    if ((isHotel && (!record.name || !record.location)) || (!isHotel && !record.type)) {
      return alert('Enter the required details.');
    }
    if (!isHotel && old) {
      const live = db.bookings.filter((b) => b.room === rid && ['Pending', 'Confirmed'].includes(b.status) && b.checkout > dateToday());
      if (live.some((b) => b.guests > record.capacity * b.rooms || b.rooms > record.inventory) || peakInventory(live, dateToday(), '9999-12-31') > record.inventory) {
        return alert('Inventory or capacity would conflict with existing reservations.');
      }
    }
    if (
      change((d) => {
        const i = d[kind].findIndex((x) => x.id === rid);
        if (i < 0) d[kind].push(record);
        else d[kind][i] = record;
      })
    ) {
      closeDialog();
      renderAdmin();
    }
  }

  function deleteRecord(kind, rid) {
    if (kind === 'hotels' && (db.rooms.some((r) => r.hotel === rid) || db.bookings.some((b) => b.hotel === rid))) {
      return alert('This hotel has room or booking records. Deactivate it instead, or remove unbooked rooms first.');
    }
    if (kind === 'rooms' && db.bookings.some((b) => b.room === rid)) {
      return alert('This room has booking history. Set it to Unavailable instead.');
    }
    if (!confirm('Delete this record?')) return;
    if (
      change((d) => {
        d[kind] = d[kind].filter((x) => x.id !== rid);
        if (kind === 'hotels') d.saved = d.saved.filter((x) => x !== rid);
      })
    ) {
      compare.delete(rid);
      renderAdmin();
    }
  }

  function editBooking(bid) {
    const b = db.bookings.find((x) => x.id === bid);
    const allowed = b.status === 'Pending' ? ['Pending', 'Confirmed', 'Cancelled'] : b.status === 'Confirmed' ? ['Confirmed', 'Completed', 'Cancelled'] : [b.status];
    show(
      `<h2>Manage reservation</h2><div class="muted">${esc(b.id)}</div><p><b>${esc(b.guest)}</b> · ${esc(b.email)}</p><p>${esc(b.hotelName)} · ${esc(b.roomName)}<br>${esc(b.checkin)} → ${esc(b.checkout)}<br>${b.guests} guests · ${b.rooms} rooms · ${money(b.total)}</p><form onsubmit="updateBooking(event,'${bid}')"><label>Booking status<select name="status">${options(allowed, b.status)}</select></label><button class="primary">Save booking status</button></form>`
    );
  }

  function updateBooking(e, bid) {
    e.preventDefault();
    const s = e.currentTarget.status.value;
    const b = db.bookings.find((x) => x.id === bid);
    const r = room(b.room);
    if (s === 'Confirmed' && b.status !== 'Confirmed' && (!r || availability(r, b.checkin, b.checkout, b.id) < b.rooms)) {
      return alert('Room inventory is no longer available.');
    }
    if (s === 'Completed' && b.checkout > dateToday()) {
      return alert('A booking cannot be completed before checkout.');
    }
    if (change((d) => { d.bookings.find((x) => x.id === bid).status = s; })) {
      closeDialog();
      renderAdmin();
    }
  }

  function renderLogin(admin) {
    $('app').innerHTML = `<main class="login"><section class="loginaside"><div class="brand">staymatch.</div><div class="eyebrow">${admin ? 'ADMIN WORKSPACE' : 'YOUR NEXT JOURNEY'}</div><h1>${admin ? 'Manage every stay with confidence.' : 'Your favourite stays, all in one place.'}</h1><p>${admin ? 'Manage hotel listings, room inventory and reservations.' : 'Save properties and keep your upcoming trips together.'}</p><button style="align-self:flex-start" onclick="switchMode('${admin ? 'admin' : 'customer'}')">← ${admin ? 'Back to admin panel' : 'Continue exploring'}</button></section><section class="loginbody"><div class="loginform"><small>${admin ? 'ADMINISTRATOR ACCESS' : 'CUSTOMER ACCOUNT'}</small><h1>${admin ? 'Admin sign in' : 'Welcome back'}</h1><p class="muted">${admin ? 'Sign in to your management workspace.' : 'Sign in to personalize your stay.'}</p><form onsubmit="loginSubmit(event,${admin})"><label>${admin ? 'Admin email' : 'Email address'}<input name="email" type="email" required placeholder="${admin ? 'admin@staymatch.com' : 'you@example.com'}" autocomplete="email"></label><label>Password<input name="password" type="password" required autocomplete="current-password" placeholder="Enter your password"></label><label style="font-weight:400"><input type="checkbox" onchange="this.form.password.type=this.checked?'text':'password'"> Show password</label><button class="primary">${admin ? 'Sign in as administrator' : 'Sign in'}</button><button type="button" class="link" onclick="switchMode('${admin ? 'admin' : 'customer'}')">Skip sign in</button></form></div></section></main>`;
  }

  function loginSubmit(e, admin) {
    e.preventDefault();
    const f = e.currentTarget;
    const email = f.email.value.trim().toLowerCase();
    const password = f.password.value;
    if (admin) {
      if (password !== 'admin123') {
        return alert('Invalid admin password.');
      }
      adminProfile = { email, name: email.split('@')[0] };
      return switchMode('admin');
    }

    const existing = db.users.find((u) => u.email === email);
    if (existing) {
      if (existing.password && existing.password !== password) {
        return alert('Invalid email or password.');
      }
      profile = { email: existing.email, name: existing.name };
    } else {
      const newUser = {
        id: id('U'),
        name: email.split('@')[0],
        email,
        password,
        phone: '',
        is_premier: false,
        visit_count: 0,
        rewardPoints: 0,
        complimentary_perks: [],
      };
      change((d) => d.users.push(newUser));
      profile = { email: newUser.email, name: newUser.name };
    }
    switchMode('customer');
  }

  function adminSignOut() {
    adminProfile = null;
    renderAdmin();
  }

  Object.assign(window, {
    togglePremier,
    grantPoints,
    serveQueueItem,
    money,
    closeDialog,
    switchMode,
    customerView,
    setFilter,
    toggleAmenity,
    resetFilters,
    saveHotel,
    toggleCompare,
    clearCompare: () => {
      compare.clear();
      renderCustomer();
    },
    toggleFilterPanel: () => {
      filterOpen = !filterOpen;
      renderCustomer();
    },
    searchSubmit,
    compareHotels,
    detail,
    checkout,
    updateTotal,
    submitBooking,
    cancelBooking,
    userSignOut,
    adminGo,
    setAdminQuery: (v) => {
      query = v;
      renderTable();
    },
    setAdminStatus: (v) => {
      statusFilter = v;
      renderTable();
    },
    editRecord,
    coverPhoto,
    removePhoto,
    addPhotoUrl,
    uploadPhotos,
    saveRecord,
    deleteRecord,
    editBooking,
    updateBooking,
    loginSubmit,
    adminSignOut,
  });

  const onStorage = (e) => {
    if (e.key === key && e.newValue) {
      try {
        db = JSON.parse(e.newValue);
        closeDialog();
        render();
      } catch {
        // ignore storage parse error
      }
    }
  };

  const onPopState = () => {
    switchMode(modeFromPath(window.location.pathname), false);
  };

  window.addEventListener('storage', onStorage);
  window.addEventListener('popstate', onPopState);
  render();

  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('popstate', onPopState);
  };
}
