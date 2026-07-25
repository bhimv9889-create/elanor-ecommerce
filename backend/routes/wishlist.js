const express = require("express");
const { getDb } = require("../lib/db");
const { requireAuth } = require("../lib/auth");
const { getProductBySlug } = require("../lib/products");

const router = express.Router();

router.get("/", requireAuth, (req, res) => {
  const db = getDb();
  const rows = db
    .prepare("SELECT product_slug FROM wishlist_items WHERE user_id = ? ORDER BY added_at DESC")
    .all(req.user.id);

  const products = rows.map((row) => getProductBySlug(row.product_slug)).filter(Boolean);
  res.json({ products });
});

router.post("/", requireAuth, (req, res) => {
  const slug = String(req.body?.slug || "").trim();
  if (!slug) return res.status(400).json({ error: "Product slug is required." });
  if (!getProductBySlug(slug)) return res.status(404).json({ error: "Product not found." });

  const db = getDb();
  db.prepare("INSERT OR IGNORE INTO wishlist_items (user_id, product_slug) VALUES (?, ?)").run(
    req.user.id,
    slug
  );
  res.status(201).json({ added: true });
});

router.delete("/:slug", requireAuth, (req, res) => {
  const db = getDb();
  db.prepare("DELETE FROM wishlist_items WHERE user_id = ? AND product_slug = ?").run(
    req.user.id,
    req.params.slug
  );
  res.json({ removed: true });
});

module.exports = router;
