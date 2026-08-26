const { verifyToken } = require('../utils/auth');
const { failure } = require('../utils/response');

/**
 * Middleware untuk memverifikasi JWT pada endpoint yang membutuhkan login
 * (mis. manajemen API key, profil user). Token dikirim via header:
 * Authorization: Bearer <token>
 */
function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return failure(res, 401, 'Token autentikasi tidak ditemukan. Sertakan header Authorization: Bearer <token>.');
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return failure(res, 401, 'Token telah kedaluwarsa. Silakan login kembali.');
    }
    return failure(res, 401, 'Token tidak valid.');
  }
}

module.exports = { authenticateJWT };
