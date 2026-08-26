const express = require('express');
const router = express.Router();
const { authenticateApiKey, logApiUsage } = require('../middlewares/apiKeyAuth');
const {
  getAllRecipes,
  getRecipeById,
  getAllCategories,
  getAllRegions,
  getRandomRecipe,
} = require('../controllers/recipeController');

router.use(authenticateApiKey); // semua route di bawah ini wajib pakai API Key
router.use(logApiUsage);

router.get('/recipes/random', getRandomRecipe); // taruh sebelum /:id agar tidak konflik
router.get('/recipes/:id', getRecipeById);
router.get('/recipes', getAllRecipes);
router.get('/categories', getAllCategories);
router.get('/regions', getAllRegions);

module.exports = router;
