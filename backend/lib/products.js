// lib/products.js
// Data-access helpers, reading from the seeded SQLite database.
// Falls back to the raw seed data if the DB hasn't been seeded yet, so the
// site still renders in a fresh checkout/dev environment.

const { getDb } = require("./db");
const { products: seedProducts } = require("../data/products");

function rowToProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: row.price,
    weight: row.weight,
    form: row.form,
    rating: row.rating,
    reviewCount: row.review_count,
    tagline: row.tagline,
    shortDescription: row.short_description,
    description: row.description,
    benefits: JSON.parse(row.benefits || "[]"),
    usage: row.usage,
    ingredients: row.ingredients,
    tags: JSON.parse(row.tags || "[]"),
  };
}

function getAllProducts() {
  try {
    const db = getDb();
    const rows = db.prepare("SELECT * FROM products ORDER BY id ASC").all();
    if (rows.length === 0) return seedProducts;
    return rows.map(rowToProduct);
  } catch (err) {
    return seedProducts;
  }
}

function getProductBySlug(slug) {
  const all = getAllProducts();
  return all.find((p) => p.slug === slug) || null;
}

function getProductsByCategory(category) {
  const all = getAllProducts();
  if (!category || category === "all") return all;
  const normalized = category === "chai-rituals" ? "chai" : category;
  return all.filter((p) => p.category === normalized);
}

function searchProducts(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  const all = getAllProducts();
  return all.filter((p) => {
    return (
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}

module.exports = {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  searchProducts,
};
