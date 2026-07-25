// lib/db.js
// Lightweight SQLite layer (better-sqlite3) used for products + orders.
// This gives the project a real, file-based database (elanor.db) rather than
// an in-memory mock, while staying dependency-light and easy to deploy.

const path = require("path");
const Database = require("better-sqlite3");

const DB_PATH = path.join(__dirname, "..", "elanor.db");

let db;

function getDb() {
  if (db) return db;
  db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  init(db);
  return db;
}

function init(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      weight TEXT,
      form TEXT,
      rating REAL,
      review_count INTEGER,
      tagline TEXT,
      short_description TEXT,
      description TEXT,
      benefits TEXT,       -- JSON array
      usage TEXT,
      ingredients TEXT,
      tags TEXT            -- JSON array
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      address_line1 TEXT NOT NULL,
      address_line2 TEXT,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      pincode TEXT NOT NULL,
      items TEXT NOT NULL,      -- JSON array of {slug, name, price, qty}
      subtotal INTEGER NOT NULL,
      shipping INTEGER NOT NULL,
      total INTEGER NOT NULL,
      payment_method TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'placed',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS wishlist_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      product_slug TEXT NOT NULL,
      added_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, product_slug)
    );
  `);

  migrateOrdersTable(db);
  migrateUsersTable(db);
}

// The orders table above only gets its columns from CREATE TABLE on a brand
// new database — elanor.db already exists with seeded data, so a plain
// CREATE TABLE IF NOT EXISTS won't retroactively add user_id. Migrate it here.
function migrateOrdersTable(db) {
  const cols = db.prepare("PRAGMA table_info(orders)").all();
  if (!cols.some((c) => c.name === "user_id")) {
    db.exec("ALTER TABLE orders ADD COLUMN user_id INTEGER REFERENCES users(id)");
  }
}

// Same idea for users.phone — added after the users table already existed.
// SQLite can't add a UNIQUE column via ALTER TABLE, so the column is added
// plain and uniqueness is enforced with a separate partial unique index
// (partial so existing/legacy rows with no phone don't collide on NULL).
function migrateUsersTable(db) {
  const cols = db.prepare("PRAGMA table_info(users)").all();
  if (!cols.some((c) => c.name === "phone")) {
    db.exec("ALTER TABLE users ADD COLUMN phone TEXT");
  }
  db.exec(
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone ON users(phone) WHERE phone IS NOT NULL"
  );
}

module.exports = { getDb, DB_PATH };
