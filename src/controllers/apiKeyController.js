const pool = require('../config/db');
const { generateApiKey } = require('../utils/auth');
const { success, failure } = require('../utils/response');

async function createApiKey(req, res) {
  try {
    const { label } = req.body;
    const userId = req.user.id;

    // Batasi maksimal 5 API key aktif per user agar wajar
    const countResult = await pool.query(
      'SELECT COUNT(*)::int AS total FROM api_keys WHERE user_id = $1 AND is_active = TRUE',
      [userId]
    );
    if (countResult.rows[0].total >= 5) {
      return failure(res, 400, 'Batas maksimal 5 API Key aktif telah tercapai. Nonaktifkan salah satu terlebih dahulu.');
    }

    const keyValue = generateApiKey();
    const result = await pool.query(
      `INSERT INTO api_keys (user_id, key_value, label, tier, daily_limit)
       VALUES ($1, $2, $3, 'free', 100)
       RETURNING id, key_value, label, tier, daily_limit, is_active, created_at`,
      [userId, keyValue, label || 'My API Key']
    );

    return success(res, 201, 'API Key berhasil dibuat. Simpan key ini baik-baik.', result.rows[0]);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal membuat API Key.');
  }
}

async function listApiKeys(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, key_value, label, tier, daily_limit, is_active, created_at, last_used_at
       FROM api_keys WHERE user_id = $1 ORDER BY created_at DESC`,
      [req.user.id]
    );
    return success(res, 200, 'Daftar API Key berhasil diambil.', result.rows);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil daftar API Key.');
  }
}

async function revokeApiKey(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE api_keys SET is_active = FALSE WHERE id = $1 AND user_id = $2 RETURNING id`,
      [id, req.user.id]
    );
    if (result.rows.length === 0) {
      return failure(res, 404, 'API Key tidak ditemukan atau bukan milik Anda.');
    }
    return success(res, 200, 'API Key berhasil dinonaktifkan.');
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal menonaktifkan API Key.');
  }
}

async function getUsageStats(req, res) {
  try {
    const { id } = req.params;

    const keyCheck = await pool.query('SELECT id, daily_limit, tier FROM api_keys WHERE id = $1 AND user_id = $2', [
      id,
      req.user.id,
    ]);
    if (keyCheck.rows.length === 0) {
      return failure(res, 404, 'API Key tidak ditemukan atau bukan milik Anda.');
    }

    const usageToday = await pool.query(
      `SELECT COUNT(*)::int AS total FROM api_usage_logs WHERE api_key_id = $1 AND requested_at >= CURRENT_DATE`,
      [id]
    );

    const recentLogs = await pool.query(
      `SELECT endpoint, method, status_code, requested_at
       FROM api_usage_logs WHERE api_key_id = $1
       ORDER BY requested_at DESC LIMIT 20`,
      [id]
    );

    return success(res, 200, 'Statistik penggunaan berhasil diambil.', {
      tier: keyCheck.rows[0].tier,
      daily_limit: keyCheck.rows[0].daily_limit,
      used_today: usageToday.rows[0].total,
      recent_logs: recentLogs.rows,
    });
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil statistik penggunaan.');
  }
}

module.exports = { createApiKey, listApiKeys, revokeApiKey, getUsageStats };
