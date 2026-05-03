// ========== API CLIENT ==========
const API = {
    base: '/api',
    async request(method, path, body) {
        const opts = { method, headers: { 'Content-Type': 'application/json' } };
        if (body) opts.body = JSON.stringify(body);
        try {
            const res = await fetch(this.base + path, opts);
            if (!res.ok) {
                const err = await res.json().catch(() => ({ message: 'Terjadi kesalahan' }));
                throw new Error(err.message || 'Request gagal');
            }
            const text = await res.text();
            return text ? JSON.parse(text) : null;
        } catch (e) {
            if (e.message === 'Failed to fetch') throw new Error('Server tidak dapat dihubungi');
            throw e;
        }
    },
    get(p) { return this.request('GET', p); },
    post(p, b) { return this.request('POST', p, b); },
    put(p, b) { return this.request('PUT', p, b); },
    del(p) { return this.request('DELETE', p); }
};

// ========== STATE ==========
let currentUser = null;
let currentPage = 'dashboard';

// ========== TOAST ==========
function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

// ========== MODAL ==========
function openModal(title, html) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('modal-overlay').classList.add('active');
}
function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

// ========== AUTH ==========
document.getElementById('show-register').addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.add('active');
});
document.getElementById('show-login').addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('register-form').classList.remove('active');
    document.getElementById('login-form').classList.add('active');
});

document.getElementById('login-form').addEventListener('submit', async e => {
    e.preventDefault();
    try {
        const user = await API.post('/auth/login', {
            email: document.getElementById('login-email').value,
            password: document.getElementById('login-password').value
        });
        currentUser = user;
        localStorage.setItem('bb_user', JSON.stringify(user));
        enterApp();
        showToast('Login berhasil!', 'success');
    } catch (err) {
        showToast('Email atau password salah', 'error');
    }
});

document.getElementById('register-form').addEventListener('submit', async e => {
    e.preventDefault();
    try {
        await API.post('/auth/register', {
            name: document.getElementById('reg-name').value,
            email: document.getElementById('reg-email').value,
            phone: document.getElementById('reg-phone').value,
            password: document.getElementById('reg-password').value,
            role: document.getElementById('reg-role').value
        });
        showToast('Registrasi berhasil! Silakan login.', 'success');
        document.getElementById('register-form').classList.remove('active');
        document.getElementById('login-form').classList.add('active');
    } catch (err) {
        showToast(err.message, 'error');
    }
});

document.getElementById('btn-logout').addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('bb_user');
    document.getElementById('app').classList.add('hidden');
    document.getElementById('auth-screen').style.display = '';
    showToast('Berhasil logout', 'info');
});

function enterApp() {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-role').textContent = currentUser.role;
    document.getElementById('user-avatar').textContent = currentUser.name.charAt(0).toUpperCase();
    navigateTo('dashboard');
}

// ========== NAVIGATION ==========
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(item.dataset.page);
        // close mobile sidebar
        document.getElementById('sidebar').classList.remove('open');
    });
});
document.getElementById('btn-menu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
});

function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + page);
    if (el) el.classList.add('active');
    document.getElementById('page-title').textContent = document.querySelector(`.nav-item[data-page="${page}"] span`).textContent;
    loadPageData(page);
}

async function loadPageData(page) {
    const loaders = {
        dashboard: loadDashboard,
        donors: loadDonors,
        'blood-stock': loadBloodStock,
        requests: loadRequests,
        donations: loadDonations,
        locations: loadLocations,
        complaints: loadComplaints
    };
    if (loaders[page]) {
        try { await loaders[page](); } catch (e) { console.error(e); }
    }
}

// ========== DASHBOARD ==========
async function loadDashboard() {
    try {
        const stats = await API.get('/dashboard/stats');
        document.getElementById('stat-users').textContent = stats.totalUsers || 0;
        document.getElementById('stat-donors').textContent = stats.totalDonors || 0;
        document.getElementById('stat-stock').textContent = stats.totalBloodStock || 0;
        document.getElementById('stat-requests').textContent = stats.totalRequests || 0;
        document.getElementById('stat-donations').textContent = stats.totalDonations || 0;
        document.getElementById('stat-locations').textContent = stats.totalLocations || 0;
        document.getElementById('stat-pending').textContent = stats.pendingRequests || 0;
        document.getElementById('stat-complaints').textContent = stats.totalComplaints || 0;
        animateCounters();
    } catch (e) { /* silent */ }

    try {
        const requests = await API.get('/blood-requests');
        const recent = requests.slice(-5).reverse();
        const el = document.getElementById('recent-requests');
        if (recent.length === 0) { el.innerHTML = '<div class="empty-state">Belum ada permintaan</div>'; return; }
        el.innerHTML = '<table class="data-table"><thead><tr><th>User</th><th>Gol. Darah</th><th>Status</th></tr></thead><tbody>' +
            recent.map(r => `<tr><td>${r.user?.name || '-'}</td><td>${r.blood_type}</td><td><span class="badge badge-${(r.status||'').toLowerCase()}">${r.status}</span></td></tr>`).join('') +
            '</tbody></table>';
    } catch (e) { document.getElementById('recent-requests').innerHTML = '<div class="empty-state">Tidak dapat memuat data</div>'; }

    try {
        const stocks = await API.get('/blood-stocks');
        const el = document.getElementById('blood-stock-overview');
        if (stocks.length === 0) { el.innerHTML = '<div class="empty-state">Belum ada stok</div>'; return; }
        const grouped = {};
        stocks.forEach(s => { grouped[s.blood_type] = (grouped[s.blood_type] || 0) + (s.quantity || 0); });
        el.innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.75rem;">' +
            Object.entries(grouped).map(([t, q]) => `<div class="blood-type-card"><div class="blood-type-name">${t}</div><div class="blood-type-qty">${q} kantong</div></div>`).join('') + '</div>';
    } catch (e) { document.getElementById('blood-stock-overview').innerHTML = '<div class="empty-state">Tidak dapat memuat data</div>'; }
}

function animateCounters() {
    document.querySelectorAll('.stat-value').forEach(el => {
        const target = parseInt(el.textContent) || 0;
        if (target === 0) return;
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current;
        }, 30);
    });
}

// ========== DONORS ==========
async function loadDonors() {
    try {
        const donors = await API.get('/donors');
        const tbody = document.getElementById('donors-tbody');
        if (donors.length === 0) { tbody.innerHTML = '<tr><td colspan="7" class="empty-state">Belum ada data donor</td></tr>'; return; }
        tbody.innerHTML = donors.map(d => `<tr>
            <td>${d.id_donor}</td><td><span class="badge badge-pending">${d.golongan_darah}</span></td>
            <td>${d.gender}</td><td>${d.nama_ayah || '-'}</td><td>${d.nama_ibu || '-'}</td>
            <td>${d.alamat || '-'}</td>
            <td><button class="btn-sm btn-danger" onclick="deleteDonor(${d.id_donor})">Hapus</button></td>
        </tr>`).join('');
    } catch (e) { showToast('Gagal memuat data donor', 'error'); }
}

document.getElementById('btn-add-donor').addEventListener('click', () => {
    openModal('Tambah Donor', `
        <div class="form-group"><label>User ID</label><input type="number" id="m-donor-uid" required></div>
        <div class="form-group"><label>Golongan Darah</label>
            <select id="m-donor-blood"><option>A</option><option>B</option><option>AB</option><option>O</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div>
        <div class="form-group"><label>Gender</label><select id="m-donor-gender"><option>Laki-laki</option><option>Perempuan</option></select></div>
        <div class="form-group"><label>Nama Ayah</label><input id="m-donor-father"></div>
        <div class="form-group"><label>Nama Ibu</label><input id="m-donor-mother"></div>
        <div class="form-group"><label>Alamat</label><textarea id="m-donor-addr" rows="2"></textarea></div>
        <button class="btn-primary btn-full" onclick="submitDonor()">Simpan</button>
    `);
});

window.submitDonor = async function() {
    try {
        await API.post('/donors', {
            user: { id_user: parseInt(document.getElementById('m-donor-uid').value) },
            golongan_darah: document.getElementById('m-donor-blood').value,
            gender: document.getElementById('m-donor-gender').value,
            nama_ayah: document.getElementById('m-donor-father').value,
            nama_ibu: document.getElementById('m-donor-mother').value,
            alamat: document.getElementById('m-donor-addr').value
        });
        closeModal(); showToast('Donor berhasil ditambahkan', 'success'); loadDonors();
    } catch (e) { showToast(e.message, 'error'); }
};

window.deleteDonor = async function(id) {
    if (!confirm('Yakin hapus donor ini?')) return;
    try { await API.del('/donors/' + id); showToast('Donor dihapus', 'success'); loadDonors(); }
    catch (e) { showToast(e.message, 'error'); }
};

// ========== BLOOD STOCK ==========
async function loadBloodStock() {
    try {
        const stocks = await API.get('/blood-stocks');
        // Summary cards
        const grouped = {};
        stocks.forEach(s => { grouped[s.blood_type] = (grouped[s.blood_type] || 0) + (s.quantity || 0); });
        const allTypes = ['A','B','AB','O','A+','A-','B+','B-','AB+','AB-','O+','O-'];
        const maxQty = Math.max(1, ...Object.values(grouped));
        const grid = document.getElementById('blood-type-grid');
        const typesToShow = Object.keys(grouped).length > 0 ? Object.keys(grouped) : allTypes.slice(0, 4);
        grid.innerHTML = typesToShow.map(t => {
            const q = grouped[t] || 0;
            const pct = Math.round((q / maxQty) * 100);
            return `<div class="blood-type-card"><div class="blood-type-name">${t}</div><div class="blood-type-qty">${q} kantong</div><div class="blood-type-bar"><div class="blood-type-bar-fill" style="width:${pct}%"></div></div></div>`;
        }).join('');

        // Table
        const tbody = document.getElementById('stock-tbody');
        if (stocks.length === 0) { tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Belum ada stok</td></tr>'; return; }
        tbody.innerHTML = stocks.map(s => `<tr>
            <td>${s.id_stock}</td><td>${s.location?.name || '-'}</td>
            <td><span class="badge badge-pending">${s.blood_type}</span></td><td>${s.quantity}</td>
            <td><button class="btn-sm btn-outline" onclick="editStock(${s.id_stock},'${s.blood_type}',${s.quantity})">Edit</button></td>
        </tr>`).join('');
    } catch (e) { showToast('Gagal memuat stok darah', 'error'); }
}

document.getElementById('btn-add-stock').addEventListener('click', () => {
    openModal('Tambah Stok Darah', `
        <div class="form-group"><label>Location ID</label><input type="number" id="m-stock-loc" required></div>
        <div class="form-group"><label>Golongan Darah</label>
            <select id="m-stock-type"><option>A</option><option>B</option><option>AB</option><option>O</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div>
        <div class="form-group"><label>Jumlah</label><input type="number" id="m-stock-qty" required></div>
        <button class="btn-primary btn-full" onclick="submitStock()">Simpan</button>
    `);
});

window.submitStock = async function() {
    try {
        await API.post('/blood-stocks', {
            location: { id_location: parseInt(document.getElementById('m-stock-loc').value) },
            blood_type: document.getElementById('m-stock-type').value,
            quantity: parseInt(document.getElementById('m-stock-qty').value)
        });
        closeModal(); showToast('Stok berhasil ditambahkan', 'success'); loadBloodStock();
    } catch (e) { showToast(e.message, 'error'); }
};

window.editStock = function(id, type, qty) {
    openModal('Edit Stok Darah', `
        <div class="form-group"><label>Golongan Darah</label><input id="m-estock-type" value="${type}"></div>
        <div class="form-group"><label>Jumlah</label><input type="number" id="m-estock-qty" value="${qty}"></div>
        <button class="btn-primary btn-full" onclick="updateStock(${id})">Update</button>
    `);
};

window.updateStock = async function(id) {
    try {
        await API.put('/blood-stocks/' + id, {
            blood_type: document.getElementById('m-estock-type').value,
            quantity: parseInt(document.getElementById('m-estock-qty').value)
        });
        closeModal(); showToast('Stok berhasil diupdate', 'success'); loadBloodStock();
    } catch (e) { showToast(e.message, 'error'); }
};

// ========== REQUESTS ==========
async function loadRequests() {
    try {
        const requests = await API.get('/blood-requests');
        const tbody = document.getElementById('requests-tbody');
        if (requests.length === 0) { tbody.innerHTML = '<tr><td colspan="8" class="empty-state">Belum ada permintaan</td></tr>'; return; }
        tbody.innerHTML = requests.map(r => `<tr>
            <td>${r.id_request}</td><td>${r.user?.name || '-'}</td><td>${r.location?.name || '-'}</td>
            <td><span class="badge badge-pending">${r.blood_type}</span></td><td>${r.quantity}</td>
            <td><span class="badge badge-${(r.status||'').toLowerCase()}">${r.status}</span></td>
            <td>${r.created_at ? new Date(r.created_at).toLocaleDateString('id-ID') : '-'}</td>
            <td>${r.status === 'Pending' ? `<button class="btn-sm btn-success" onclick="approveReq(${r.id_request})">Approve</button>` : '-'}</td>
        </tr>`).join('');
    } catch (e) { showToast('Gagal memuat permintaan', 'error'); }
}

document.getElementById('btn-add-request').addEventListener('click', () => {
    openModal('Buat Permintaan Darah', `
        <div class="form-group"><label>User ID</label><input type="number" id="m-req-uid" value="${currentUser?.id_user || ''}" required></div>
        <div class="form-group"><label>Location ID</label><input type="number" id="m-req-loc" required></div>
        <div class="form-group"><label>Golongan Darah</label>
            <select id="m-req-type"><option>A</option><option>B</option><option>AB</option><option>O</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div>
        <div class="form-group"><label>Jumlah</label><input type="number" id="m-req-qty" required></div>
        <button class="btn-primary btn-full" onclick="submitRequest()">Kirim Permintaan</button>
    `);
});

window.submitRequest = async function() {
    try {
        await API.post('/blood-requests', {
            userId: parseInt(document.getElementById('m-req-uid').value),
            locationId: parseInt(document.getElementById('m-req-loc').value),
            bloodType: document.getElementById('m-req-type').value,
            quantity: parseInt(document.getElementById('m-req-qty').value)
        });
        closeModal(); showToast('Permintaan berhasil dikirim', 'success'); loadRequests();
    } catch (e) { showToast(e.message, 'error'); }
};

window.approveReq = async function(id) {
    if (!confirm('Approve permintaan ini?')) return;
    try { await API.put('/blood-requests/' + id + '/approve'); showToast('Permintaan disetujui', 'success'); loadRequests(); }
    catch (e) { showToast(e.message, 'error'); }
};

// ========== DONATIONS ==========
async function loadDonations() {
    try {
        const donations = await API.get('/donations');
        const tbody = document.getElementById('donations-tbody');
        if (donations.length === 0) { tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Belum ada riwayat donasi</td></tr>'; return; }
        tbody.innerHTML = donations.map(d => `<tr>
            <td>${d.id_donation}</td><td>${d.donor?.user?.name || 'Donor #' + (d.donor?.id_donor || '-')}</td>
            <td>${d.location?.name || '-'}</td>
            <td>${d.tanggal_donor || '-'}</td><td>${d.jumlah_darah || '-'}</td>
            <td><span class="badge badge-${(d.status||'selesai').toLowerCase()}">${d.status || 'Selesai'}</span></td>
        </tr>`).join('');
    } catch (e) { showToast('Gagal memuat riwayat donasi', 'error'); }
}

document.getElementById('btn-add-donation').addEventListener('click', () => {
    openModal('Catat Donasi Baru', `
        <div class="form-group"><label>Donor ID</label><input type="number" id="m-don-did" required></div>
        <div class="form-group"><label>Location ID</label><input type="number" id="m-don-loc" required></div>
        <div class="form-group"><label>Tanggal</label><input type="date" id="m-don-date" required></div>
        <div class="form-group"><label>Jumlah Darah</label><input id="m-don-qty" placeholder="misal: 350ml" required></div>
        <div class="form-group"><label>Status</label><select id="m-don-status"><option>Selesai</option><option>Pending</option></select></div>
        <button class="btn-primary btn-full" onclick="submitDonation()">Simpan</button>
    `);
});

window.submitDonation = async function() {
    try {
        await API.post('/donations', {
            donor: { id_donor: parseInt(document.getElementById('m-don-did').value) },
            location: { id_location: parseInt(document.getElementById('m-don-loc').value) },
            tanggal_donor: document.getElementById('m-don-date').value,
            jumlah_darah: document.getElementById('m-don-qty').value,
            status: document.getElementById('m-don-status').value
        });
        closeModal(); showToast('Donasi berhasil dicatat', 'success'); loadDonations();
    } catch (e) { showToast(e.message, 'error'); }
};

// ========== LOCATIONS (with Leaflet Map) ==========
let locationMap = null;
let mapMarkers = [];

function initMap() {
    if (locationMap) return;
    const mapEl = document.getElementById('location-map');
    if (!mapEl) return;

    // Bandung center coordinates
    locationMap = L.map('location-map', {
        center: [-6.9175, 107.6191],
        zoom: 13,
        zoomControl: true,
        attributionControl: true
    });

    // CartoDB Dark Matter tiles — very lightweight & dark themed
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(locationMap);
}

function createBloodDropIcon() {
    return L.divIcon({
        className: 'custom-marker',
        html: '<svg width="28" height="40" viewBox="0 0 28 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2C14 2 2 16 2 24C2 30.627 7.373 36 14 36C20.627 36 26 30.627 26 24C26 16 14 2 14 2Z" fill="#ff4757" stroke="#c0392b" stroke-width="1.5"/><path d="M11 23H17M14 20V26" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>',
        iconSize: [28, 40],
        iconAnchor: [14, 40],
        popupAnchor: [0, -42]
    });
}

async function loadLocations() {
    initMap();

    try {
        const locs = await API.get('/lokasi');
        const grid = document.getElementById('locations-grid');

        // Clear existing markers
        mapMarkers.forEach(m => locationMap.removeLayer(m));
        mapMarkers = [];

        if (locs.length === 0) {
            grid.innerHTML = '<div class="empty-state">Belum ada lokasi terdaftar. Klik "Tambah Lokasi" untuk menambahkan.</div>';
            return;
        }

        // Add markers to map
        const icon = createBloodDropIcon();
        const bounds = [];

        locs.forEach(l => {
            if (l.latitude && l.longitude) {
                const marker = L.marker([l.latitude, l.longitude], { icon })
                    .addTo(locationMap)
                    .bindPopup(`<h4>${l.name}</h4><p>${l.address}</p><p><strong>${l.city}</strong></p>`);
                mapMarkers.push(marker);
                bounds.push([l.latitude, l.longitude]);
            }
        });

        if (bounds.length > 0) {
            locationMap.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
        }

        // Render location cards
        grid.innerHTML = locs.map(l => `<div class="location-card" ${l.latitude ? `onclick="flyToLocation(${l.latitude},${l.longitude})" style="cursor:pointer"` : ''}>
            <h4>${l.name}</h4>
            <p>${l.address}</p>
            <span class="location-city">📍 ${l.city}</span>
        </div>`).join('');

    } catch (e) { showToast('Gagal memuat lokasi', 'error'); }

    // Fix map rendering after tab switch
    setTimeout(() => { if (locationMap) locationMap.invalidateSize(); }, 100);
}

window.flyToLocation = function(lat, lng) {
    if (locationMap) {
        locationMap.flyTo([lat, lng], 16, { duration: 0.8 });
    }
};

document.getElementById('btn-add-location').addEventListener('click', () => {
    openModal('Tambah Lokasi', `
        <div class="form-group"><label>Nama</label><input id="m-loc-name" required></div>
        <div class="form-group"><label>Alamat</label><textarea id="m-loc-addr" rows="2" required></textarea></div>
        <div class="form-group"><label>Kota</label><input id="m-loc-city" value="Bandung" required></div>
        <div class="form-group"><label>Latitude</label><input type="number" step="any" id="m-loc-lat" placeholder="-6.9xxx"></div>
        <div class="form-group"><label>Longitude</label><input type="number" step="any" id="m-loc-lng" placeholder="107.6xxx"></div>
        <button class="btn-primary btn-full" onclick="submitLocation()">Simpan</button>
    `);
});

window.submitLocation = async function() {
    try {
        await API.post('/lokasi', {
            name: document.getElementById('m-loc-name').value,
            address: document.getElementById('m-loc-addr').value,
            city: document.getElementById('m-loc-city').value,
            latitude: parseFloat(document.getElementById('m-loc-lat').value) || null,
            longitude: parseFloat(document.getElementById('m-loc-lng').value) || null
        });
        closeModal(); showToast('Lokasi berhasil ditambahkan', 'success'); loadLocations();
    } catch (e) { showToast(e.message, 'error'); }
};

// ========== COMPLAINTS ==========
async function loadComplaints() {
    try {
        const list = await API.get('/complaints');
        const tbody = document.getElementById('complaints-tbody');
        if (list.length === 0) { tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Belum ada komplain</td></tr>'; return; }
        tbody.innerHTML = list.map(c => `<tr>
            <td>${c.id_complaint}</td><td>${c.user?.name || '-'}</td>
            <td style="white-space:normal;max-width:250px">${c.message}</td>
            <td><span class="badge badge-${(c.status||'pending').toLowerCase()}">${c.status}</span></td>
            <td>${c.created_at ? new Date(c.created_at).toLocaleDateString('id-ID') : '-'}</td>
            <td>${c.status === 'Pending' ? `<button class="btn-sm btn-success" onclick="resolveComplaint(${c.id_complaint})">Selesaikan</button>` : '-'}</td>
        </tr>`).join('');
    } catch (e) { showToast('Gagal memuat komplain', 'error'); }
}

document.getElementById('btn-add-complaint').addEventListener('click', () => {
    openModal('Kirim Komplain', `
        <div class="form-group"><label>User ID</label><input type="number" id="m-cmp-uid" value="${currentUser?.id_user || ''}" required></div>
        <div class="form-group"><label>Pesan</label><textarea id="m-cmp-msg" rows="4" required></textarea></div>
        <button class="btn-primary btn-full" onclick="submitComplaint()">Kirim</button>
    `);
});

window.submitComplaint = async function() {
    try {
        await API.post('/complaints', {
            user: { id_user: parseInt(document.getElementById('m-cmp-uid').value) },
            message: document.getElementById('m-cmp-msg').value
        });
        closeModal(); showToast('Komplain berhasil dikirim', 'success'); loadComplaints();
    } catch (e) { showToast(e.message, 'error'); }
};

window.resolveComplaint = async function(id) {
    try { await API.put('/complaints/' + id + '/status', { status: 'Selesai' }); showToast('Komplain diselesaikan', 'success'); loadComplaints(); }
    catch (e) { showToast(e.message, 'error'); }
};

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('bb_user');
    if (saved) {
        try {
            currentUser = JSON.parse(saved);
            enterApp();
        } catch (e) { localStorage.removeItem('bb_user'); }
    }
});
