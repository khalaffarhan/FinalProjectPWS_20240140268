const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { generateToken } = require('../utils/auth');
const { success, failure } = require('../utils/response');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function register(req, res) {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return failure(res, 400, 'full_name, email, dan password wajib diisi.');
    }
    if (!EMAIL_REGEX.test(email)) {
      return failure(res, 400, 'Format email tidak valid.');
    }
    if (password.length < 6) {
      return failure(res, 400, 'Password minimal 6 karakter.');
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return failure(res, 409, 'Email sudah terdaftar.');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash) VALUES ($1,$2,$3)
       RETURNING id, full_name, email, role, created_at`,
      [full_name, email, passwordHash]
    );

    const user = result.rows[0];
    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    return success(res, 201, 'Registrasi berhasil.', { user, token });
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal melakukan registrasi.');
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return failure(res, 400, 'email dan password wajib diisi.');
    }

    const result = await pool.query(
      'SELECT id, full_name, email, password_hash, role FROM users WHERE email = $1',
      [email]
    );
    if (result.rows.length === 0) {
      return failure(res, 401, 'Email atau password salah.');
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return failure(res, 401, 'Email atau password salah.');
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    delete user.password_hash;

    return success(res, 200, 'Login berhasil.', { user, token });
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal melakukan login.');
  }
}

async function getProfile(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, full_name, email, role, created_at FROM users WHERE id = $1',
      [req.user.id]
    );
    if (result.rows.length === 0) {
      return failure(res, 404, 'User tidak ditemukan.');
    }
    return success(res, 200, 'Profil berhasil diambil.', result.rows[0]);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil profil.');
  }
}

module.exports = { register, login, getProfile };
