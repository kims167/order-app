-- PRD 12.2.8 기준 스키마

CREATE TABLE IF NOT EXISTS menus (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  price       INTEGER NOT NULL CHECK (price >= 0),
  image_url   VARCHAR(500),
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS options (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(50) NOT NULL,
  extra_price INTEGER NOT NULL DEFAULT 0 CHECK (extra_price >= 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS menu_options (
  menu_id    INTEGER NOT NULL REFERENCES menus(id) ON DELETE CASCADE,
  option_id  INTEGER NOT NULL REFERENCES options(id) ON DELETE CASCADE,
  PRIMARY KEY (menu_id, option_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id           SERIAL PRIMARY KEY,
  ordered_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status       VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_id     INTEGER NOT NULL REFERENCES menus(id),
  menu_name   VARCHAR(100) NOT NULL,
  quantity    INTEGER NOT NULL CHECK (quantity > 0),
  unit_price  INTEGER NOT NULL CHECK (unit_price >= 0),
  line_total  INTEGER NOT NULL CHECK (line_total >= 0)
);

CREATE TABLE IF NOT EXISTS order_item_options (
  id             SERIAL PRIMARY KEY,
  order_item_id  INTEGER NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
  option_id      INTEGER REFERENCES options(id),
  option_name    VARCHAR(50) NOT NULL,
  extra_price    INTEGER NOT NULL DEFAULT 0
);
