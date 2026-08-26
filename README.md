# 🍛 Resep Nusantara API

**Resep Nusantara API** adalah layanan SaaS (Software as a Service) yang menyediakan akses data resep kuliner tradisional Indonesia melalui REST API. Layanan ini menggunakan sistem autentikasi **JWT** untuk manajemen akun, dan **API Key** untuk mengakses data — mirip dengan model layanan seperti OpenWeatherMap atau OpenRouter.

## ✨ Fitur Utama

- 🔐 **Autentikasi JWT** — Register & login untuk mendapatkan akses ke dashboard akun
- 🔑 **Manajemen API Key** — User dapat membuat, melihat, dan mencabut API Key miliknya sendiri
- 📊 **Rate Limiting** — Tier Free dibatasi 100 request/hari, tercatat via tabel log penggunaan
- 🍲 **57 Data Resep Nusantara** — Lengkap dengan bahan, langkah memasak, kategori, dan daerah asal
- 🔍 **Filter & Pencarian** — Filter berdasarkan kategori, daerah, tingkat kesulitan, level pedas, dan kata kunci
- 📄 **Pagination** — Semua endpoint list mendukung pagination
- 📈 **Usage Analytics** — User bisa memantau statistik pemakaian API Key miliknya

## 🛠️ Tech Stack

| Komponen | Teknologi |
|---|---|
| Backend Framework | Express.js |
| Database | PostgreSQL (Supabase) |
| Autentikasi | JSON Web Token (JWT) + bcrypt |
| Deployment | Vercel (Serverless Functions) |
| Security | Helmet, CORS |

## 📂 Struktur Project

```
resep-nusantara-api/
├── api/
│   └── index.js              # Entry point untuk Vercel serverless
├── src/
│   ├── app.js                 # Konfigurasi Express app & routing
│   ├── server.js              # Entry point untuk local development
│   ├── config/
│   │   └── db.js              # Koneksi PostgreSQL pool
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile
│   │   ├── apiKeyController.js    # CRUD API Key & usage stats
│   │   └── recipeController.js    # Data resep, kategori, daerah
│   ├── middlewares/
│   │   ├── jwtAuth.js          # Verifikasi JWT
│   │   ├── apiKeyAuth.js       # Verifikasi API Key + rate limit
│   │   └── errorHandler.js     # 404 & error handler global
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── apiKeyRoutes.js
│   │   └── dataRoutes.js
│   ├── utils/
│   │   ├── auth.js             # Generate JWT & API Key
│   │   └── response.js         # Format response konsisten
│   └── db/
│       ├── schema.sql          # Skema seluruh tabel database
│       ├── migrate.js          # Script migrasi
│       ├── seed.js             # Script seeding data
│       ├── seedData.js         # Data kategori, daerah, bahan
│       └── recipesData.js      # 57 data resep lengkap
├── docs/                       # Laporan (ERD, use case, activity diagram)
├── .env.example
├── vercel.json
└── package.json
```

## 🗄️ Skema Database (8 Tabel)

1. **users** — akun pengguna platform
2. **api_keys** — API key milik user (tier, limit, status)
3. **categories** — kategori hidangan
4. **regions** — daerah asal resep
5. **ingredients** — master data bahan makanan
6. **recipes** — data resep utama (57 baris)
7. **recipe_ingredients** — relasi many-to-many resep & bahan
8. **api_usage_logs** — log setiap request API Key (untuk rate limit & analytics)

Lihat detail lengkap ERD di `/docs`.

## 🚀 Cara Menjalankan Secara Lokal

### 1. Clone & install dependencies
```bash
git clone <repo-url>
cd resep-nusantara-api
npm install
```

### 2. Setup environment variable
```bash
cp .env.example .env
```
Isi `DATABASE_URL` dengan connection string dari [Supabase](https://supabase.com) (Project Settings → Database → Connection String), dan `JWT_SECRET` dengan string acak yang aman.

### 3. Migrasi & seed database
```bash
npm run migrate   # membuat semua tabel
npm run seed       # mengisi data kategori, daerah, bahan, dan 57 resep
```

### 4. Jalankan server
```bash
npm run dev   # development dengan nodemon
# atau
npm start     # production
```

Server berjalan di `http://localhost:4000`.

## 📡 Dokumentasi Endpoint

Setelah server berjalan, buka `GET /api/v1/docs` untuk melihat ringkasan seluruh endpoint.

### Autentikasi (Publik)

| Method | Endpoint | Deskripsi |
|---|---|---|
| POST | `/api/v1/auth/register` | Registrasi akun baru |
| POST | `/api/v1/auth/login` | Login, mengembalikan JWT |
| GET | `/api/v1/auth/profile` | Profil user (butuh JWT) |

**Contoh Register:**
```bash
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Budi Santoso","email":"budi@mail.com","password":"rahasia123"}'
```

### Manajemen API Key (Butuh JWT — `Authorization: Bearer <token>`)

| Method | Endpoint | Deskripsi |
|---|---|---|
| POST | `/api/v1/keys` | Membuat API Key baru |
| GET | `/api/v1/keys` | Melihat semua API Key milik user |
| DELETE | `/api/v1/keys/:id` | Mencabut/menonaktifkan API Key |
| GET | `/api/v1/keys/:id/usage` | Statistik pemakaian API Key |

**Contoh membuat API Key:**
```bash
curl -X POST http://localhost:4000/api/v1/keys \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"label":"My First Key"}'
```

### Data Resep (Butuh API Key — header `x-api-key`)

| Method | Endpoint | Deskripsi |
|---|---|---|
| GET | `/api/v1/data/recipes` | Daftar resep (filter, search, pagination) |
| GET | `/api/v1/data/recipes/:id` | Detail resep + bahan-bahan |
| GET | `/api/v1/data/recipes/random` | Resep acak |
| GET | `/api/v1/data/categories` | Daftar kategori |
| GET | `/api/v1/data/regions` | Daftar daerah asal |

**Contoh mengambil data resep:**
```bash
curl http://localhost:4000/api/v1/data/recipes?category=Makanan%20Berat&region=Bali&page=1&limit=5 \
  -H "x-api-key: <API_KEY>"
```

**Query parameter yang didukung `/recipes`:**
- `page` — halaman (default 1)
- `limit` — jumlah data per halaman, maksimal 50 (default 10)
- `category` — filter nama kategori
- `region` — filter nama daerah
- `difficulty` — `mudah` | `sedang` | `sulit`
- `is_spicy` — `true` | `false`
- `search` — pencarian nama resep

## 🔒 Rate Limiting

Setiap API Key bertipe **free** dibatasi **100 request per hari** (dihitung ulang setiap tengah malam berdasarkan `CURRENT_DATE` di PostgreSQL). Ketika limit tercapai, API mengembalikan status `429 Too Many Requests`.

## ☁️ Deployment ke Vercel

1. Push project ke GitHub.
2. Buat project baru di [Vercel](https://vercel.com), import dari repo GitHub ini.
3. Tambahkan environment variables di Vercel Dashboard (Settings → Environment Variables):
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `FREE_TIER_DAILY_LIMIT`
4. Deploy. Vercel otomatis mendeteksi `vercel.json` dan menjalankan `api/index.js` sebagai serverless function.
5. Setelah deploy, jalankan migrasi & seed sekali dari lokal dengan `DATABASE_URL` yang sama menunjuk ke database Supabase produksi:
   ```bash
   npm run migrate
   npm run seed
   ```

## 👤 Akun Demo (setelah seeding)

```
Email    : demo@resepnusantara.dev
Password : demo12345
```
Akun ini otomatis memiliki 1 API Key bertipe `free` untuk keperluan testing/demo.

## 📄 Lisensi

MIT License.
