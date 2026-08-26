const express = require('express');
const router = express.Router();
const { authenticateJWT } = require('../middlewares/jwtAuth');
const {
  createApiKey,
  listApiKeys,
  revokeApiKey,
  getUsageStats,
} = require('../controllers/apiKeyController');

router.use(authenticateJWT); // semua route di bawah ini wajib login JWT

router.post('/', createApiKey);
router.get('/', listApiKeys);
router.delete('/:id', revokeApiKey);
router.get('/:id/usage', getUsageStats);

module.exports = router;
