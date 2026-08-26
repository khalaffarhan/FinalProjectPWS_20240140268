const { Pool } = require('pg');
require('dotenv').config();

// Supabase/PostgreSQL memerlukan SSL saat koneksi dari luar (production/Vercel)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : { rejectUnauthorized: false },
  // Di lingkungan serverless (Vercel) tiap invocation bisa membuat pool baru,
  // sehingga nilai max dijaga kecil agar tidak menghabiskan connection limit Supabase.
  max: process.env.VERCEL ? 1 : 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
  console.error('Unexpected error pada PostgreSQL pool', err);
});

module.exports = pool;
