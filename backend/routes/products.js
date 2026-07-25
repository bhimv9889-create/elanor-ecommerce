const express = require("express");
const {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  searchProducts,
} = require("../lib/products");

const router = express.Router();

router.get("/", (req, res) => {
  const { category, q } = req.query;

  let results;
  if (q) {
    results = searchProducts(q);
  } else if (category) {
    results = getProductsByCategory(category);
  } else {
    results = getAllProducts();
  }

  res.json({ products: results, count: results.length });
});

router.get("/:slug", (req, res) => {
  const product = getProductBySlug(req.params.slug);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json({ product });
});

module.exports = router;
