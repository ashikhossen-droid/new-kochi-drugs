-- Cloudflare D1 Schema for নিউ কচি ড্রাগস্ সেন্টার (New Kochi Drugs Centre)
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  district TEXT NOT NULL,
  address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  online_trx_id TEXT DEFAULT '',
  online_sender_number TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  items_json TEXT NOT NULL,
  subtotal REAL NOT NULL DEFAULT 0,
  delivery_fee REAL NOT NULL DEFAULT 0,
  is_free_delivery INTEGER NOT NULL DEFAULT 0,
  grand_total REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  status_code TEXT NOT NULL,
  prescription_name TEXT DEFAULT '',
  prescription_data TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

CREATE TABLE IF NOT EXISTS custom_products (
  id TEXT PRIMARY KEY,
  data_json TEXT NOT NULL,
  is_deleted INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS medicines_catalog (
  id TEXT PRIMARY KEY,
  brand_name TEXT NOT NULL,
  generic_name TEXT DEFAULT '',
  manufacturer TEXT DEFAULT '',
  category TEXT DEFAULT '',
  form TEXT DEFAULT '',
  price_per_piece REAL NOT NULL DEFAULT 0,
  price_per_strip REAL NOT NULL DEFAULT 0,
  discount_percent INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  image_url TEXT DEFAULT '',
  data_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_catalog_category ON medicines_catalog(category);
