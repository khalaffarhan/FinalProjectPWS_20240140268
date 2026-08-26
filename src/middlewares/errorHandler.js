const { failure } = require('../utils/response');

function notFoundHandler(req, res) {
  return failure(res, 404, `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`);
}

function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err);
  return failure(res, 500, 'Terjadi kesalahan pada server.', process.env.NODE_ENV === 'development' ? err.message : undefined);
}

module.exports = { notFoundHandler, errorHandler };
