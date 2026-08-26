-- =========================================================
-- SKEMA DATABASE: Resep Nusantara API (SaaS)
-- =========================================================

-- Ekstensi untuk UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================
-- 1. USERS — akun pengguna platform (autentikasi JWT)
-- =========================================================
CREATE TABLE IF NOT EXISTS users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name       VARCHAR(150) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    password_hash   VARCHAR(255) NOT NULL,
    role            VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 2. API_KEYS — kunci API milik user, dengan tier & status
-- =========================================================
CREATE TABLE IF NOT EXISTS api_keys (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    key_value       VARCHAR(64) UNIQUE NOT NULL,
    label           VARCHAR(100) DEFAULT 'Default Key',
    tier            VARCHAR(20) NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'pro')),
    daily_limit     INTEGER NOT NULL DEFAULT 100,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_used_at    TIMESTAMPTZ
);

-- =========================================================
-- 3. CATEGORIES — kategori hidangan
-- =========================================================
CREATE TABLE IF NOT EXISTS categories (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(50) UNIQUE NOT NULL,
    description     TEXT
);

-- =========================================================
-- 4. REGIONS — daerah asal resep
-- =========================================================
CREATE TABLE IF NOT EXISTS regions (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(80) UNIQUE NOT NULL,
    island          VARCHAR(50)
);

-- =========================================================
-- 5. INGREDIENTS — master data bahan makanan
-- =========================================================
CREATE TABLE IF NOT EXISTS ingredients (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) UNIQUE NOT NULL,
    unit_default    VARCHAR(20) DEFAULT 'gram'
);

-- =========================================================
-- 6. RECIPES — data resep utama (>= 50 baris)
-- =========================================================
CREATE TABLE IF NOT EXISTS recipes (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(150) NOT NULL,
    slug            VARCHAR(160) UNIQUE NOT NULL,
    category_id     INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    region_id       INTEGER REFERENCES regions(id) ON DELETE SET NULL,
    description     TEXT,
    difficulty      VARCHAR(20) CHECK (difficulty IN ('mudah', 'sedang', 'sulit')),
    cook_time_minutes INTEGER,
    serving_size    INTEGER,
    is_spicy        BOOLEAN DEFAULT FALSE,
    steps           TEXT NOT NULL, -- langkah memasak (dipisah newline)
    image_url       TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 7. RECIPE_INGREDIENTS — pivot many-to-many resep <-> bahan
-- =========================================================
CREATE TABLE IF NOT EXISTS recipe_ingredients (
    id              SERIAL PRIMARY KEY,
    recipe_id       INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id   INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
    quantity        VARCHAR(50) NOT NULL, -- contoh: "250", "2 siung"
    unit            VARCHAR(20),
    UNIQUE(recipe_id, ingredient_id)
);

-- =========================================================
-- 8. API_USAGE_LOGS — log tiap request yang menggunakan API key
-- =========================================================
CREATE TABLE IF NOT EXISTS api_usage_logs (
    id              BIGSERIAL PRIMARY KEY,
    api_key_id      UUID NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
    endpoint        VARCHAR(150) NOT NULL,
    method          VARCHAR(10) NOT NULL,
    status_code     INTEGER,
    requested_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- INDEX TAMBAHAN untuk performa query
-- =========================================================
CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes(category_id);
CREATE INDEX IF NOT EXISTS idx_recipes_region ON recipes(region_id);
CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_recipe ON recipe_ingredients(recipe_id);
CREATE INDEX IF NOT EXISTS idx_api_usage_logs_key ON api_usage_logs(api_key_id);
CREATE INDEX IF NOT EXISTS idx_api_keys_user ON api_keys(user_id);
CREATE INDEX IF NOT EXISTS idx_api_keys_value ON api_keys(key_value);
