const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const apiKeyRoutes = require('./routes/apiKeyRoutes');
const dataRoutes = require('./routes/dataRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');
const { success } = require('./utils/response');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Root & health check
app.get('/', (req, res) => {
  return success(res, 200, 'Selamat datang di Resep Nusantara API 🍛', {
    docs: '/api/v1/docs',
    version: '1.0.0',
  });
});

app.get('/health', (req, res) => {
  return success(res, 200, 'Server berjalan normal.', { uptime: process.uptime() });
});

// Dokumentasi ringkas endpoint
app.get('/api/v1/docs', (req, res) => {
  return success(res, 200, 'Dokumentasi Resep Nusantara API', {
    authentication: {
      register: 'POST /api/v1/auth/register',
      login: 'POST /api/v1/auth/login',
      profile: 'GET /api/v1/auth/profile (Bearer JWT)',
    },
    api_key_management: {
      create: 'POST /api/v1/keys (Bearer JWT)',
      list: 'GET /api/v1/keys (Bearer JWT)',
      revoke: 'DELETE /api/v1/keys/:id (Bearer JWT)',
      usage: 'GET /api/v1/keys/:id/usage (Bearer JWT)',
    },
    data_endpoints: {
      note: 'Semua endpoint di bawah wajib menyertakan header x-api-key',
      recipes: 'GET /api/v1/data/recipes?page=1&limit=10&category=&region=&difficulty=&is_spicy=&search=',
      recipe_detail: 'GET /api/v1/data/recipes/:id',
      random_recipe: 'GET /api/v1/data/recipes/random',
      categories: 'GET /api/v1/data/categories',
      regions: 'GET /api/v1/data/regions',
    },
  });
});

// Routes utama
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/keys', apiKeyRoutes);
app.use('/api/v1/data', dataRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
