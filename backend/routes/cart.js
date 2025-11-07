const express = require('express');
const router = express.Router();
const db = require('../db');
const products = require('../data/products.json');

// GET /api/cart
router.get('/', (req, res) => {
  db.all("SELECT * FROM cart", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const total = rows.reduce((sum, item) => sum + item.price * item.qty, 0);
    res.json({ items: rows, total });
  });
});

// POST /api/cart
router.post('/', (req, res) => {
  const { productId, qty } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: "Product not found" });

  db.run(
    "INSERT INTO cart (productId, name, price, qty) VALUES (?, ?, ?, ?)",
    [product.id, product.name, product.price, qty],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, ...product, qty });
    }
  );
});

// DELETE /api/cart/:id
router.delete('/:id', (req, res) => {
  db.run("DELETE FROM cart WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
