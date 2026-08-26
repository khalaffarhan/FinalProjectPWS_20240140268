const pool = require('../config/db');
const { failure } = require('../utils/response');

/**
 * Middleware untuk memvalidasi API Key pada endpoint data publik (resep, dsb).
 * API Key dikirim via header: x-api-key
 * Sekaligus melakukan pengecekan & pencatatan rate limit harian sesuai tier.
 */
async function authenticateApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return failure(res, 401, 'API Key tidak ditemukan. Sertakan header x-api-key pada request Anda.');
  }

  try {
    const keyResult = await pool.query(
      `SELECT id, user_id, tier, daily_limit, is_active FROM api_keys WHERE key_value = $1`,
      [apiKey]
    );

    if (keyResult.rows.length === 0) {
      return failure(res, 403, 'API Key tidak valid.');
    }

    const key = keyResult.rows[0];

    if (!key.is_active) {
      return failure(res, 403, 'API Key ini telah dinonaktifkan.');
    }

    // Hitung penggunaan hari ini (rate limiting berbasis tabel log)
    const usageResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM api_usage_logs
       WHERE api_key_id = $1 AND requested_at >= CURRENT_DATE`,
      [key.id]
    );
    const usedToday = usageResult.rows[0].total;

    if (key.tier === 'free' && usedToday >= key.daily_limit) {
      return failure(
        res,
        429,
        `Batas penggunaan harian tercapai (${key.daily_limit} request/hari untuk tier free). Upgrade ke tier Pro untuk akses unlimited.`
      );
    }

    req.apiKey = key;
    req.usedToday = usedToday;

    // Update last_used_at (fire and forget, tidak menghambat response)
    pool.query('UPDATE api_keys SET last_used_at = NOW() WHERE id = $1', [key.id]).catch(() => {});

    next();
  } catch (err) {
    console.error('Error validasi API key:', err);
    return failure(res, 500, 'Terjadi kesalahan saat memvalidasi API Key.');
  }
}

/**
 * Middleware untuk mencatat log penggunaan setelah response dikirim.
 * Dipasang setelah route handler selesai memproses request.
 */
function logApiUsage(req, res, next) {
  res.on('finish', () => {
    if (req.apiKey) {
      pool
        .query(
          `INSERT INTO api_usage_logs (api_key_id, endpoint, method, status_code) VALUES ($1,$2,$3,$4)`,
          [req.apiKey.id, req.originalUrl, req.method, res.statusCode]
        )
        .catch((err) => console.error('Gagal mencatat log penggunaan API:', err.message));
    }
  });
  next();
}

module.exports = { authenticateApiKey, logApiUsage };
