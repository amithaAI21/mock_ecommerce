const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
  const { cartItems, name, email } = req.body;
  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const receipt = {
    customer: { name, email },
    total,
    timestamp: new Date().toISOString(),
  };

  // clear cart after checkout
  db.run("DELETE FROM cart");

  res.json({ message: "Checkout successful!", receipt });
});

module.exports = router;
