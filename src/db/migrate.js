const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

async function migrate() {
  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    console.log('Menjalankan migrasi skema database...');
    await pool.query(schema);
    console.log('✅ Migrasi berhasil! Semua tabel telah dibuat.');
  } catch (err) {
    console.error('❌ Migrasi gagal:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
