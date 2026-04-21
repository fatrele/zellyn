import { Router } from 'express';
import db from '../db.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = Router();

// Dashboard stats
router.get('/stats', authMiddleware, adminOnly, (req, res) => {
  const totalSellers = db.prepare('SELECT COUNT(*) as count FROM sellers').get().count;
  const totalBuyers = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'buyer'").get().count;
  const pendingVerification = db.prepare("SELECT COUNT(*) as count FROM sellers WHERE status IN ('pending','in_review')").get().count;
  const totalProducts = db.prepare("SELECT COUNT(*) as count FROM products WHERE status = 'active'").get().count;
  const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
  const gmv = db.prepare("SELECT SUM(total) as total FROM orders WHERE status != 'cancelled'").get().total || 0;
  res.json({ totalSellers, totalBuyers, pendingVerification, totalProducts, totalOrders, gmv });
});

// Verification queue
router.get('/verification', authMiddleware, adminOnly, (req, res) => {
  const { status } = req.query;
  let sql = `SELECT s.*, u.name as owner_name, u.email as owner_email, u.phone as owner_phone FROM sellers s JOIN users u ON s.user_id = u.id`;
  const params = [];
  if (status) { sql += ' WHERE s.status = ?'; params.push(status); }
  sql += ' ORDER BY s.created_at DESC';
  const sellers = db.prepare(sql).all(...params);
  sellers.forEach(s => {
    s.docs = db.prepare('SELECT * FROM seller_documents WHERE seller_id = ?').all(s.id);
    s.logs = db.prepare('SELECT vl.*, u.name as admin_name FROM verification_logs vl JOIN users u ON vl.admin_id = u.id WHERE vl.seller_id = ? ORDER BY vl.created_at DESC').all(s.id);
  });
  res.json(sellers);
});

// Approve seller
router.put('/verification/:id/approve', authMiddleware, adminOnly, (req, res) => {
  const { notes } = req.body;
  const seller = db.prepare('SELECT * FROM sellers WHERE id = ?').get(req.params.id);
  if (!seller) return res.status(404).json({ error: 'Seller tidak ditemukan' });
  db.prepare('UPDATE sellers SET status = ?, verified_at = CURRENT_TIMESTAMP WHERE id = ?').run('approved', req.params.id);
  db.prepare('INSERT INTO verification_logs (seller_id, admin_id, action, notes) VALUES (?,?,?,?)').run(req.params.id, req.user.id, 'approved', notes || 'Dokumen lengkap dan valid');
  res.json({ message: 'Seller disetujui' });
});

// Reject seller
router.put('/verification/:id/reject', authMiddleware, adminOnly, (req, res) => {
  const { notes } = req.body;
  if (!notes) return res.status(400).json({ error: 'Alasan penolakan wajib diisi' });
  db.prepare('UPDATE sellers SET status = ?, rejection_reason = ? WHERE id = ?').run('rejected', notes, req.params.id);
  db.prepare('INSERT INTO verification_logs (seller_id, admin_id, action, notes) VALUES (?,?,?,?)').run(req.params.id, req.user.id, 'rejected', notes);
  res.json({ message: 'Seller ditolak' });
});

// Request more info
router.put('/verification/:id/need-info', authMiddleware, adminOnly, (req, res) => {
  const { notes } = req.body;
  db.prepare('UPDATE sellers SET status = ? WHERE id = ?').run('need_info', req.params.id);
  db.prepare('INSERT INTO verification_logs (seller_id, admin_id, action, notes) VALUES (?,?,?,?)').run(req.params.id, req.user.id, 'need_info', notes || 'Butuh informasi tambahan');
  res.json({ message: 'Status diubah ke Need Info' });
});

// Approve product BPOM
router.put('/products/:id/approve', authMiddleware, adminOnly, (req, res) => {
  db.prepare("UPDATE products SET status = 'active' WHERE id = ?").run(req.params.id);
  res.json({ message: 'Produk disetujui' });
});

// Reject product
router.put('/products/:id/reject', authMiddleware, adminOnly, (req, res) => {
  db.prepare("UPDATE products SET status = 'rejected' WHERE id = ?").run(req.params.id);
  res.json({ message: 'Produk ditolak' });
});

// Get all users
router.get('/users', authMiddleware, adminOnly, (req, res) => {
  const { role, q } = req.query;
  let sql = 'SELECT id, name, email, phone, role, created_at FROM users WHERE 1=1';
  const params = [];
  if (role) { sql += ' AND role = ?'; params.push(role); }
  if (q) { sql += ' AND (name LIKE ? OR email LIKE ?)'; params.push(`%${q}%`, `%${q}%`); }
  sql += ' ORDER BY created_at DESC';
  const users = db.prepare(sql).all(...params);
  res.json(users);
});

// Ban/unban user
router.put('/users/:id/toggle-ban', authMiddleware, adminOnly, (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'User tidak ditemukan' });
  if (user.role === 'admin') return res.status(403).json({ error: 'Tidak bisa ban admin' });
  if (user.role === 'seller') {
    const seller = db.prepare('SELECT * FROM sellers WHERE user_id = ?').get(user.id);
    if (seller) {
      const newStatus = seller.status === 'suspended' ? 'approved' : 'suspended';
      db.prepare('UPDATE sellers SET status = ? WHERE id = ?').run(newStatus, seller.id);
    }
  }
  res.json({ message: 'Status user diubah' });
});

export default router;
