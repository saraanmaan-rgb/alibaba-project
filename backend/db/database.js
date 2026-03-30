const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.resolve(__dirname, 'ecommerce.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    db.serialize(() => {
      // Create Users table
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        role TEXT
      )`);

      // Create Categories table
      db.run(`CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE
      )`);

      // Create Products table
      db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        price REAL,
        category TEXT,
        image_url TEXT,
        stock INTEGER,
        FOREIGN KEY (category) REFERENCES categories(name)
      )`);

      // Seed initial admin user
      const adminPassword = bcrypt.hashSync('admin123', 10);
      db.run(`INSERT OR IGNORE INTO users (username, password, role) VALUES ('admin', ?, 'admin')`, [adminPassword]);

      // Seed categories
      const categories = ['Electronics', 'Clothing', 'Home', 'Sports'];
      const stmt = db.prepare(`INSERT OR IGNORE INTO categories (name) VALUES (?)`);
      categories.forEach(cat => stmt.run(cat));
      stmt.finalize();

      // Check if products exist, seed if empty
      db.get("SELECT COUNT(*) as count FROM products", [], (err, row) => {
         if(row && row.count === 0) {
            const seedProducts = [
                ['Wireless Headphones', 'High quality sound with noise cancellation.', 120.99, 'Electronics', '/images/headphones.png', 50],
                ['Cotton T-Shirt', 'Comfortable 100% cotton t-shirt.', 15.50, 'Clothing', '/images/tshirt.png', 200],
                ['GoPro Action Camera', 'Premium black sports action camera.', 299.00, 'Electronics', '/images/camera.png', 30],
                ['Silver Smartwatch', 'Premium silver smartwatch with black band.', 189.99, 'Electronics', '/images/watch.png', 100],
                ['Canvas Backpack', 'Modern minimal sleek blue canvas backpack.', 79.00, 'Sports', '/images/backpack.png', 20],
                ['Office Chair', 'Ergonomic chair with lumbar support.', 150.00, 'Home', 'https://picsum.photos/seed/p6/400/400', 15]
            ];
            const pStmt = db.prepare(`INSERT INTO products (name, description, price, category, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)`);
            seedProducts.forEach(p => pStmt.run(p));
            pStmt.finalize();
         }
      });

    });
  }
});

module.exports = db;
