# Blood Bank - Penyempurnaan Backend & Pembuatan Web Frontend

## Ringkasan

Project ini adalah aplikasi **Blood Bank (Bank Darah)** berbasis Spring Boot dengan 8 entitas (User, Donor, BloodStock, BloodRequest, Donation, Location, Complaint, ServiceHistory). Saat ini backend masih **belum lengkap** — hanya ada 2 controller (Auth & Location) dan 1 service (BloodRequest). Rencana ini mencakup:

1. **Menyempurnakan Backend Java** — menambah controller, service, konfigurasi, dan validasi yang hilang
2. **Membuat Web Frontend** — single-page app modern dengan desain premium yang dilayani langsung dari Spring Boot

---

## Analisis Kondisi Saat Ini

### ✅ Yang Sudah Ada
| Komponen | Status |
|---|---|
| 8 Model Entities | ✅ Lengkap |
| 8 Repositories | ✅ Lengkap |
| AuthController (register/login) | ✅ Ada |
| LocationController (CRUD) | ✅ Ada |
| BloodRequestService + Impl | ✅ Ada |
| BloodRequestDTO & MessageResponse | ✅ Ada |
| Docker & docker-compose | ✅ Ada |

### ❌ Yang Belum Ada / Perlu Diperbaiki
| Komponen | Masalah |
|---|---|
| application.properties | Belum ada konfigurasi database |
| CORS Configuration | Tidak ada — frontend tidak bisa akses API |
| Controller untuk BloodRequest | Tidak ada |
| Controller untuk Donor | Tidak ada |
| Controller untuk Donation | Tidak ada |
| Controller untuk BloodStock | Tidak ada |
| Controller untuk Complaint | Tidak ada |
| Controller untuk ServiceHistory | Tidak ada |
| Service layer | Hanya BloodRequest yang punya service |
| Global Exception Handler | Tidak ada |
| Validation (Bean Validation) | Tidak ada |
| Web Frontend | Tidak ada |

---

## Proposed Changes

### 1. Backend Configuration

#### [MODIFY] [application.properties](file:///d:/bloodbank/bloodbank/src/main/resources/application.properties)
- Menambahkan konfigurasi database MySQL/MariaDB (sesuai docker-compose)
- Konfigurasi JPA/Hibernate (ddl-auto, show-sql)
- Konfigurasi server port

---

### 2. CORS & Web Configuration

#### [NEW] `config/WebConfig.java`
- Mengizinkan CORS dari frontend (karena SPA di static folder, ini sebenarnya same-origin, tapi tetap baik untuk disiapkan)
- Konfigurasi CORS global via `WebMvcConfigurer`

---

### 3. Global Exception Handling

#### [NEW] `exception/GlobalExceptionHandler.java`
- `@RestControllerAdvice` untuk menangani exception secara global
- Handle `RuntimeException`, `EntityNotFoundException`, `MethodArgumentNotValidException`
- Return format error yang konsisten dengan `MessageResponse`

#### [NEW] `exception/ResourceNotFoundException.java`
- Custom exception untuk resource yang tidak ditemukan

---

### 4. Missing Controllers (6 Controller Baru)

#### [NEW] `controller/BloodRequestController.java`
- `POST /api/blood-requests` — submit request baru
- `GET /api/blood-requests` — lihat semua request
- `PUT /api/blood-requests/{id}/approve` — approve request
- `GET /api/blood-requests/user/{userId}` — request per user

#### [NEW] `controller/DonorController.java`
- `GET /api/donors` — lihat semua donor
- `GET /api/donors/{id}` — detail donor
- `POST /api/donors` — daftar donor baru
- `PUT /api/donors/{id}` — update donor
- `DELETE /api/donors/{id}` — hapus donor

#### [NEW] `controller/DonationController.java`
- `GET /api/donations` — semua donasi
- `POST /api/donations` — catat donasi baru
- `GET /api/donations/donor/{donorId}` — riwayat donasi per donor

#### [NEW] `controller/BloodStockController.java`
- `GET /api/blood-stocks` — semua stok
- `GET /api/blood-stocks/location/{locationId}` — stok per lokasi
- `POST /api/blood-stocks` — tambah stok
- `PUT /api/blood-stocks/{id}` — update stok

#### [NEW] `controller/ComplaintController.java`
- `GET /api/complaints` — semua komplain
- `POST /api/complaints` — kirim komplain baru
- `PUT /api/complaints/{id}/status` — update status komplain

#### [NEW] `controller/ServiceHistoryController.java`
- `GET /api/service-history` — semua riwayat
- `GET /api/service-history/request/{requestId}` — riwayat per request

#### [NEW] `controller/DashboardController.java`
- `GET /api/dashboard/stats` — statistik dashboard (total donor, stok, request, dll)

---

### 5. Web Frontend (Single Page Application)

Frontend akan ditempatkan di `src/main/resources/static/` agar dilayani langsung oleh Spring Boot (no separate server needed).

#### Desain
- **Theme**: Dark mode dengan aksen merah (sesuai tema bank darah / blood / red cross)
- **Style**: Glassmorphism, gradient, micro-animations
- **Font**: Google Fonts (Inter)
- **Layout**: Sidebar navigation + main content area
- **Responsive**: Mobile-friendly

#### Halaman / Sections
1. **Dashboard** — statistik overview (cards animasi, counter)
2. **Donor** — tabel + form CRUD donor
3. **Stok Darah** — visual stok per golongan darah per lokasi
4. **Permintaan Darah** — tabel request + approve action
5. **Riwayat Donasi** — timeline donasi
6. **Lokasi** — daftar lokasi PMI
7. **Komplain** — form & daftar komplain
8. **Login/Register** — autentikasi

#### File Frontend

#### [NEW] `src/main/resources/static/index.html`
- Single page HTML5 dengan semua sections
- SEO meta tags, semantic HTML
- Google Fonts import

#### [NEW] `src/main/resources/static/css/style.css`
- Design system lengkap (CSS custom properties)
- Dark theme dengan aksen merah
- Glassmorphism cards
- Responsive grid
- Animasi dan transisi
- Sidebar & navigation styling

#### [NEW] `src/main/resources/static/js/app.js`
- API client untuk komunikasi dengan backend
- Router sederhana (hash-based SPA routing)
- State management
- CRUD operations untuk setiap entity
- Dashboard stats rendering
- Form handling & validation
- Toast notifications
- Loading states

---

## Open Questions

> [!IMPORTANT]
> **Database**: Apakah Anda sudah menjalankan MariaDB via Docker, atau ingin saya setup juga untuk testing lokal (misal H2 in-memory database sebagai fallback)?

> [!IMPORTANT]
> **Bahasa UI**: Apakah interface web sebaiknya dalam **Bahasa Indonesia** atau **English**?

> [!NOTE]
> Password di `AuthController` saat ini disimpan dalam plain text tanpa hashing. Untuk project kuliah/demo ini cukup, tapi jika ingin ditambahkan Spring Security + BCrypt, beri tahu saya.

---

## Verification Plan

### Automated Tests
- Build project dengan `mvnw.cmd compile` untuk memastikan tidak ada error kompilasi
- Pastikan semua endpoint accessible via browser developer tools

### Manual Verification
- Buka `http://localhost:8080` di browser untuk melihat web frontend
- Test semua CRUD operations melalui UI
- Verifikasi responsiveness di berbagai ukuran layar
