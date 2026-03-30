const express = require('express');
const router = express.Router();
const db = require('../db/database');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('./auth');

// Middleware to protect admin routes
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token missing' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// GET /api/products
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let sql = 'SELECT * FROM products';
  let params = [];
  let conditions = [];

  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }
  
  if (search) {
    conditions.push('name LIKE ?');
    params.push(`%${search}%`);
  }

  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(rows);
  });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (!row) return res.status(404).json({ message: 'Product not found' });
    res.json(row);
  });
});

// Admin Routes

// POST /api/products
router.post('/', authenticateAdmin, (req, res) => {
  const { name, description, price, category, image_url, stock } = req.body;
  if (!name || !price) {
     return res.status(400).json({ message: 'Name and price are required' });
  }
  
  const sql = `INSERT INTO products (name, description, price, category, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)`;
  db.run(sql, [name, description, price, category, image_url, stock], function(err) {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ id: this.lastID, ...req.body });
  });
});

// PUT /api/products/:id
router.put('/:id', authenticateAdmin, (req, res) => {
  const { name, description, price, category, image_url, stock } = req.body;
  const sql = `UPDATE products SET name = ?, description = ?, price = ?, category = ?, image_url = ?, stock = ? WHERE id = ?`;
  db.run(sql, [name, description, price, category, image_url, stock, req.params.id], function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Product not found' });
    res.json({ id: req.params.id, ...req.body });
  });
});

// DELETE /api/products/:id
router.delete('/:id', authenticateAdmin, (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully', id: req.params.id });
  });
});

module.exports = router;
