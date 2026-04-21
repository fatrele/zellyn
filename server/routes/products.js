import { Router } from 'express';
import db from '../db.js';
import { authMiddleware, sellerOnly } from '../middleware/auth.js';

const router = Router();

// Get all products (public)
router.get('/', (req, res) => {
  const { cat, q, sort, bpom, halal, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
  let sql = `SELECT p.*, s.store_name as seller_name, s.status as seller_status,
    (SELECT AVG(r.rating) FROM reviews r WHERE r.product_id = p.id) as avg_rating,
    (SELECT COUNT(*) FROM reviews r WHERE r.product_id = p.id) as review_count
    FROM products p JOIN sellers s ON p.seller_id = s.id WHERE p.status = 'active'`;
  const params = [];
  if (cat) { sql += ' AND p.category = ?'; params.push(cat); }
  if (q) { sql += ' AND p.name LIKE ?'; params.push(`%${q}%`); }
  if (bpom === '1') { sql += " AND p.bpom_number IS NOT NULL AND p.bpom_number != ''"; }
  if (halal === '1') { sql += ' AND p.halal = 1'; }
  if (minPrice) { sql += ' AND p.price >= ?'; params.push(parseInt(minPrice)); }
  if (maxPrice) { sql += ' AND p.price <= ?'; params.push(parseInt(maxPrice)); }

  if (sort === 'price_low') sql += ' ORDER BY p.price ASC';
  else if (sort === 'price_high') sql += ' ORDER BY p.price DESC';
  else if (sort === 'newest') sql += ' ORDER BY p.created_at DESC';
  else if (sort === 'rating') sql += ' ORDER BY avg_rating DESC';
  else sql += ' ORDER BY p.sold DESC';

  const offset = (parseInt(page) - 1) * parseInt(limit);
  const countSql = sql.replace(/SELECT.*FROM/, 'SELECT COUNT(*) as total FROM');
  const total = db.prepare(countSql).get(...params)?.total || 0;
  sql += ' LIMIT ? OFFSET ?';
  params.push(parseInt(limit), offset);
  const products = db.prepare(sql).all(...params);
  res.json({ products, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
});

// Get single product (public)
router.get('/:id', (req, res) => {
  const product = db.prepare(`SELECT p.*, s.store_name as seller_name, s.status as seller_status, s.id as sid,
    (SELECT AVG(r.rating) FROM reviews r WHERE r.product_id = p.id) as avg_rating,
    (SELECT COUNT(*) FROM reviews r WHERE r.product_id = p.id) as review_count
    FROM products p JOIN sellers s ON p.seller_id = s.id WHERE p.id = ?`).get(req.params.id);
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  const reviews = db.prepare('SELECT r.*, u.name as user_name FROM reviews r JOIN users u ON r.user_id = u.id WHERE r.product_id = ? ORDER BY r.created_at DESC').all(req.params.id);
  const images = db.prepare('SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order').all(req.params.id);
  res.json({ product, reviews, images });
});

// Create product (seller only)
router.post('/', authMiddleware, sellerOnly, (req, res) => {
  try {
    const seller = db.prepare('SELECT * FROM sellers WHERE user_id = ? AND status = ?').get(req.user.id, 'approved');
    if (!seller) return res.status(403).json({ error: 'Toko belum terverifikasi' });
    const { name, category, price, original_price, description, ingredients, bpom_number, halal, image } = req.body;
    if (!name || !category || !price || !bpom_number) return res.status(400).json({ error: 'Field wajib tidak lengkap' });
    const result = db.prepare('INSERT INTO products (seller_id, name, category, price, original_price, description, ingredients, bpom_number, halal, image, status) VALUES (?,?,?,?,?,?,?,?,?,?,?)').run(seller.id, name, category, price, original_price || null, description, ingredients, bpom_number, halal ? 1 : 0, image || null, 'pending');
    res.json({ id: result.lastInsertRowid, message: 'Produk ditambahkan, menunggu verifikasi BPOM' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update product (seller only)
router.put('/:id', authMiddleware, sellerOnly, (req, res) => {
  const seller = db.prepare('SELECT * FROM sellers WHERE user_id = ?').get(req.user.id);
  const product = db.prepare('SELECT * FROM products WHERE id = ? AND seller_id = ?').get(req.params.id, seller?.id);
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  const { name, category, price, original_price, description, ingredients, bpom_number, halal, image } = req.body;
  db.prepare('UPDATE products SET name=?, category=?, price=?, original_price=?, description=?, ingredients=?, bpom_number=?, halal=?, image=? WHERE id=?').run(name, category, price, original_price || null, description, ingredients, bpom_number, halal ? 1 : 0, image || null, req.params.id);
  res.json({ message: 'Produk diupdate' });
});

// Delete product (seller only)
router.delete('/:id', authMiddleware, sellerOnly, (req, res) => {
  const seller = db.prepare('SELECT * FROM sellers WHERE user_id = ?').get(req.user.id);
  const result = db.prepare('DELETE FROM products WHERE id = ? AND seller_id = ?').run(req.params.id, seller?.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  res.json({ message: 'Produk dihapus' });
});

// Add review
router.post('/:id/reviews', authMiddleware, (req, res) => {
  const { rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating harus 1-5' });
  db.prepare('INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)').run(req.params.id, req.user.id, rating, comment || null);
  res.json({ message: 'Review ditambahkan' });
});

// Get categories with count
router.get('/meta/categories', (req, res) => {
  const cats = db.prepare("SELECT category, COUNT(*) as count FROM products WHERE status = 'active' GROUP BY category ORDER BY count DESC").all();
  res.json(cats);
});

export default router;
