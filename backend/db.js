const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./ecom.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER,
      name TEXT,
      price REAL,
      qty INTEGER
    )
  `);
});

module.exports = db;
