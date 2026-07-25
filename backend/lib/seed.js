// lib/seed.js
// Run with `npm run seed`. Populates elanor.db from data/products.js.

const { getDb } = require("./db");
const { products } = require("../data/products");

function seed() {
  const db = getDb();

  const insert = db.prepare(`
    INSERT INTO products
      (id, slug, name, category, price, weight, form, rating, review_count,
       tagline, short_description, description, benefits, usage, ingredients, tags)
    VALUES
      (@id, @slug, @name, @category, @price, @weight, @form, @rating, @reviewCount,
       @tagline, @shortDescription, @description, @benefits, @usage, @ingredients, @tags)
    ON CONFLICT(slug) DO UPDATE SET
      name=excluded.name, category=excluded.category, price=excluded.price,
      weight=excluded.weight, form=excluded.form, rating=excluded.rating,
      review_count=excluded.review_count, tagline=excluded.tagline,
      short_description=excluded.short_description, description=excluded.description,
      benefits=excluded.benefits, usage=excluded.usage, ingredients=excluded.ingredients,
      tags=excluded.tags;
  `);

  const insertMany = db.transaction((rows) => {
    for (const p of rows) {
      insert.run({
        ...p,
        benefits: JSON.stringify(p.benefits || []),
        tags: JSON.stringify(p.tags || []),
      });
    }
  });

  insertMany(products);
  console.log(`Seeded ${products.length} products into elanor.db`);
}

seed();
