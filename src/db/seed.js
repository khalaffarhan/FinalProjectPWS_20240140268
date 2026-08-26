const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { categories, regions, ingredients } = require('./seedData');
const { recipes } = require('./recipesData');

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function generateApiKey() {
  return 'rn_' + crypto.randomBytes(24).toString('hex');
}

async function seed() {
  const client = await pool.connect();
  try {
    console.log('🌱 Mulai seeding database...');

    // 1. Kategori
    const categoryMap = {};
    for (const cat of categories) {
      const res = await client.query(
        `INSERT INTO categories (name, description) VALUES ($1, $2)
         ON CONFLICT (name) DO UPDATE SET description = EXCLUDED.description
         RETURNING id, name`,
        [cat.name, cat.description]
      );
      categoryMap[cat.name] = res.rows[0].id;
    }
    console.log(`✅ ${categories.length} kategori dimasukkan.`);

    // 2. Regions
    const regionMap = {};
    for (const r of regions) {
      const res = await client.query(
        `INSERT INTO regions (name, island) VALUES ($1, $2)
         ON CONFLICT (name) DO UPDATE SET island = EXCLUDED.island
         RETURNING id, name`,
        [r.name, r.island]
      );
      regionMap[r.name] = res.rows[0].id;
    }
    console.log(`✅ ${regions.length} daerah dimasukkan.`);

    // 3. Ingredients master
    const ingredientMap = {};
    for (const ing of ingredients) {
      const res = await client.query(
        `INSERT INTO ingredients (name) VALUES ($1)
         ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
         RETURNING id, name`,
        [ing]
      );
      ingredientMap[ing] = res.rows[0].id;
    }
    console.log(`✅ ${ingredients.length} bahan master dimasukkan.`);

    // 4. Recipes + recipe_ingredients
    let count = 0;
    for (const r of recipes) {
      const slug = slugify(r.name);
      const categoryId = categoryMap[r.category] || null;
      const regionId = regionMap[r.region] || null;

      const recipeRes = await client.query(
        `INSERT INTO recipes
          (name, slug, category_id, region_id, description, difficulty, cook_time_minutes, serving_size, is_spicy, steps, image_url)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         ON CONFLICT (slug) DO UPDATE SET description = EXCLUDED.description
         RETURNING id`,
        [
          r.name, slug, categoryId, regionId, r.description, r.difficulty,
          r.cook_time_minutes, r.serving_size, r.is_spicy, r.steps, null,
        ]
      );
      const recipeId = recipeRes.rows[0].id;

      for (const [ingName, qty, unit] of r.ingredients) {
        const ingredientId = ingredientMap[ingName];
        if (!ingredientId) continue;
        await client.query(
          `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (recipe_id, ingredient_id) DO NOTHING`,
          [recipeId, ingredientId, qty, unit]
        );
      }
      count++;
    }
    console.log(`✅ ${count} resep beserta bahan-bahannya dimasukkan.`);

    // 5. Demo user + API key (untuk testing setelah deploy)
    const demoEmail = 'demo@resepnusantara.dev';
    const existingUser = await client.query('SELECT id FROM users WHERE email = $1', [demoEmail]);
    let demoUserId;
    if (existingUser.rows.length === 0) {
      const passwordHash = await bcrypt.hash('demo12345', 10);
      const userRes = await client.query(
        `INSERT INTO users (full_name, email, password_hash, role) VALUES ($1,$2,$3,$4) RETURNING id`,
        ['Demo User', demoEmail, passwordHash, 'user']
      );
      demoUserId = userRes.rows[0].id;
    } else {
      demoUserId = existingUser.rows[0].id;
    }

    const existingKey = await client.query('SELECT id FROM api_keys WHERE user_id = $1', [demoUserId]);
    if (existingKey.rows.length === 0) {
      const apiKey = generateApiKey();
      await client.query(
        `INSERT INTO api_keys (user_id, key_value, label, tier, daily_limit) VALUES ($1,$2,$3,$4,$5)`,
        [demoUserId, apiKey, 'Demo Key', 'free', 100]
      );
      console.log(`✅ Demo user dibuat: ${demoEmail} / password: demo12345`);
      console.log(`✅ Demo API Key: ${apiKey}`);
    } else {
      console.log('ℹ️ Demo user & API key sudah ada sebelumnya.');
    }

    console.log('🎉 Seeding selesai!');
  } catch (err) {
    console.error('❌ Seeding gagal:', err);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
