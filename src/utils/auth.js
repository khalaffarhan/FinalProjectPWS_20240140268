const jwt = require('jsonwebtoken');
const crypto = require('crypto');

function generateToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

function generateApiKey() {
  return 'rn_' + crypto.randomBytes(24).toString('hex');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

module.exports = { generateToken, verifyToken, generateApiKey, slugify };
