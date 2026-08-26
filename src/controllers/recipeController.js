const pool = require('../config/db');
const { success, failure } = require('../utils/response');

// GET /api/v1/recipes — daftar resep dengan filter, search, pagination
async function getAllRecipes(req, res) {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      region,
      difficulty,
      is_spicy,
      search,
    } = req.query;

    const pageNum = Math.max(parseInt(page) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit) || 10, 1), 50); // maksimal 50 per halaman
    const offset = (pageNum - 1) * limitNum;

    const conditions = [];
    const values = [];
    let idx = 1;

    if (category) {
      conditions.push(`c.name ILIKE $${idx++}`);
      values.push(category);
    }
    if (region) {
      conditions.push(`r.name ILIKE $${idx++}`);
      values.push(region);
    }
    if (difficulty) {
      conditions.push(`recipes.difficulty = $${idx++}`);
      values.push(difficulty);
    }
    if (is_spicy !== undefined) {
      conditions.push(`recipes.is_spicy = $${idx++}`);
      values.push(is_spicy === 'true');
    }
    if (search) {
      conditions.push(`recipes.name ILIKE $${idx++}`);
      values.push(`%${search}%`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const dataQuery = `
      SELECT recipes.id, recipes.name, recipes.slug, c.name AS category, r.name AS region,
             recipes.difficulty, recipes.cook_time_minutes, recipes.serving_size, recipes.is_spicy,
             recipes.description
      FROM recipes
      LEFT JOIN categories c ON recipes.category_id = c.id
      LEFT JOIN regions r ON recipes.region_id = r.id
      ${whereClause}
      ORDER BY recipes.id ASC
      LIMIT $${idx++} OFFSET $${idx++}
    `;
    values.push(limitNum, offset);

    const countQuery = `
      SELECT COUNT(*)::int AS total
      FROM recipes
      LEFT JOIN categories c ON recipes.category_id = c.id
      LEFT JOIN regions r ON recipes.region_id = r.id
      ${whereClause}
    `;

    const [dataResult, countResult] = await Promise.all([
      pool.query(dataQuery, values),
      pool.query(countQuery, values.slice(0, values.length - 2)),
    ]);

    const total = countResult.rows[0].total;

    return success(res, 200, 'Daftar resep berhasil diambil.', dataResult.rows, {
      page: pageNum,
      limit: limitNum,
      total,
      total_pages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil daftar resep.');
  }
}

// GET /api/v1/recipes/:id — detail resep lengkap dengan bahan-bahan
async function getRecipeById(req, res) {
  try {
    const { id } = req.params;

    const recipeResult = await pool.query(
      `SELECT recipes.id, recipes.name, recipes.slug, c.name AS category, r.name AS region, r.island,
              recipes.description, recipes.difficulty, recipes.cook_time_minutes, recipes.serving_size,
              recipes.is_spicy, recipes.steps, recipes.created_at
       FROM recipes
       LEFT JOIN categories c ON recipes.category_id = c.id
       LEFT JOIN regions r ON recipes.region_id = r.id
       WHERE recipes.id = $1`,
      [id]
    );

    if (recipeResult.rows.length === 0) {
      return failure(res, 404, 'Resep tidak ditemukan.');
    }

    const ingredientsResult = await pool.query(
      `SELECT i.name, ri.quantity, ri.unit
       FROM recipe_ingredients ri
       JOIN ingredients i ON ri.ingredient_id = i.id
       WHERE ri.recipe_id = $1
       ORDER BY i.name ASC`,
      [id]
    );

    const recipe = recipeResult.rows[0];
    recipe.ingredients = ingredientsResult.rows;

    return success(res, 200, 'Detail resep berhasil diambil.', recipe);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil detail resep.');
  }
}

// GET /api/v1/categories
async function getAllCategories(req, res) {
  try {
    const result = await pool.query('SELECT id, name, description FROM categories ORDER BY name ASC');
    return success(res, 200, 'Daftar kategori berhasil diambil.', result.rows);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil daftar kategori.');
  }
}

// GET /api/v1/regions
async function getAllRegions(req, res) {
  try {
    const result = await pool.query('SELECT id, name, island FROM regions ORDER BY name ASC');
    return success(res, 200, 'Daftar daerah berhasil diambil.', result.rows);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil daftar daerah.');
  }
}

// GET /api/v1/recipes/random — resep acak (fitur tambahan)
async function getRandomRecipe(req, res) {
  try {
    const result = await pool.query(
      `SELECT recipes.id, recipes.name, c.name AS category, r.name AS region, recipes.description
       FROM recipes
       LEFT JOIN categories c ON recipes.category_id = c.id
       LEFT JOIN regions r ON recipes.region_id = r.id
       ORDER BY RANDOM() LIMIT 1`
    );
    return success(res, 200, 'Resep acak berhasil diambil.', result.rows[0]);
  } catch (err) {
    console.error(err);
    return failure(res, 500, 'Gagal mengambil resep acak.');
  }
}

module.exports = {
  getAllRecipes,
  getRecipeById,
  getAllCategories,
  getAllRegions,
  getRandomRecipe,
};
