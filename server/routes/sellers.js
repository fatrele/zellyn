import { Router } from 'express';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

const router = Router();

// Register as seller
router.post('/register', authMiddleware, (req, res) => {
  try {
    const { store_name, type, address } = req.body;
    if (!store_name || !type) return res.status(400).json({ error: 'Nama toko dan tipe seller wajib diisi' });
    const existing = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
    if (existing) return res.status(400).json({ error: 'Anda sudah terdaftar sebagai seller' });
    db.prepare('UPDATE users SET role = ? WHERE id = ?').run('seller', req.user.id);
    const result = db.prepare('INSERT INTO sellers (user_id, store_name, type, address) VALUES (?,?,?,?)').run(req.user.id, store_name, type, address || null);
    res.json({ seller_id: result.lastInsertRowid, message: 'Pendaftaran seller berhasil. Silakan upload dokumen.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload document
router.post('/documents', authMiddleware, upload.single('document'), (req, res) => {
  const seller = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  if (!req.file) return res.status(400).json({ error: 'File tidak ditemukan' });
  const { doc_type } = req.body;
  db.prepare('INSERT INTO seller_documents (seller_id, doc_type, file_path) VALUES (?,?,?)').run(seller.id, doc_type || 'other', req.file.filename);
  res.json({ message: 'Dokumen berhasil diupload' });
});

// Get seller profile
router.get('/profile', authMiddleware, (req, res) => {
  const seller = db.prepare('SELECT * FROM sellers WHERE user_id = ?').get(req.user.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  const docs = db.prepare('SELECT * FROM seller_documents WHERE seller_id = ?').all(seller.id);
  const productCount = db.prepare('SELECT COUNT(*) as count FROM products WHERE seller_id = ?').get(seller.id)?.count || 0;
  const totalSold = db.prepare('SELECT SUM(sold) as total FROM products WHERE seller_id = ?').get(seller.id)?.total || 0;
  const totalRevenue = db.prepare(`SELECT SUM(oi.price * oi.qty) as total FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE p.seller_id = ?`).get(seller.id)?.total || 0;
  res.json({ seller, docs, stats: { productCount, totalSold, totalRevenue } });
});

// Get seller products
router.get('/products', authMiddleware, (req, res) => {
  const seller = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  const products = db.prepare('SELECT * FROM products WHERE seller_id = ? ORDER BY created_at DESC').all(seller.id);
  res.json(products);
});

// Get seller orders
router.get('/orders', authMiddleware, (req, res) => {
  const seller = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  const orders = db.prepare(`SELECT DISTINCT o.* FROM orders o JOIN order_items oi ON o.id = oi.order_id JOIN products p ON oi.product_id = p.id WHERE p.seller_id = ? ORDER BY o.created_at DESC`).all(seller.id);
  orders.forEach(order => {
    order.items = db.prepare(`SELECT oi.*, p.name, p.image FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ? AND p.seller_id = ?`).all(order.id, seller.id);
  });
  res.json(orders);
});

// Update order status (seller ships)
router.put('/orders/:id/ship', authMiddleware, (req, res) => {
  const { tracking_number } = req.body;
  const seller = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
  const order = db.prepare(`SELECT DISTINCT o.* FROM orders o JOIN order_items oi ON o.id = oi.order_id JOIN products p ON oi.product_id = p.id WHERE o.id = ? AND p.seller_id = ?`).get(req.params.id, seller?.id);
  if (!order) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
  db.prepare('UPDATE orders SET status = ?, tracking_number = ? WHERE id = ?').run('shipped', tracking_number, req.params.id);
  res.json({ message: 'Pesanan dikirim' });
});

// Get seller finance
router.get('/finance', authMiddleware, (req, res) => {
  const seller = db.prepare('SELECT id FROM sellers WHERE user_id = ?').get(req.user.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  const revenue = db.prepare(`SELECT SUM(oi.price * oi.qty) as total FROM order_items oi JOIN products p ON oi.product_id = p.id JOIN orders o ON oi.order_id = o.id WHERE p.seller_id = ? AND o.status != 'cancelled'`).get(seller.id);
  const transactions = db.prepare(`SELECT o.id, o.created_at as date, o.total, o.status FROM orders o JOIN order_items oi ON o.id = oi.order_id JOIN products p ON oi.product_id = p.id WHERE p.seller_id = ? GROUP BY o.id ORDER BY o.created_at DESC LIMIT 20`).all(seller.id);
  res.json({ totalRevenue: revenue?.total || 0, transactions });
});

export default router;
