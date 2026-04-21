import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Get cart
router.get('/', authMiddleware, (req, res) => {
  const items = db.prepare(`SELECT c.*, p.name, p.price, p.image, p.seller_id, s.store_name as seller_name
    FROM cart_items c JOIN products p ON c.product_id = p.id JOIN sellers s ON p.seller_id = s.id
    WHERE c.user_id = ?`).all(req.user.id);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json({ items, total });
});

// Add to cart
router.post('/', authMiddleware, (req, res) => {
  const { product_id, qty = 1 } = req.body;
  const product = db.prepare("SELECT * FROM products WHERE id = ? AND status = 'active'").get(product_id);
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  const existing = db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?').get(req.user.id, product_id);
  if (existing) {
    db.prepare('UPDATE cart_items SET qty = qty + ? WHERE id = ?').run(qty, existing.id);
  } else {
    db.prepare('INSERT INTO cart_items (user_id, product_id, qty) VALUES (?, ?, ?)').run(req.user.id, product_id, qty);
  }
  res.json({ message: 'Ditambahkan ke keranjang' });
});

// Update cart qty
router.put('/:id', authMiddleware, (req, res) => {
  const { qty } = req.body;
  if (qty <= 0) {
    db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  } else {
    db.prepare('UPDATE cart_items SET qty = ? WHERE id = ? AND user_id = ?').run(qty, req.params.id, req.user.id);
  }
  res.json({ message: 'Keranjang diupdate' });
});

// Remove from cart
router.delete('/:id', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  res.json({ message: 'Item dihapus dari keranjang' });
});

// Clear cart
router.delete('/', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);
  res.json({ message: 'Keranjang dikosongkan' });
});

export default router;
