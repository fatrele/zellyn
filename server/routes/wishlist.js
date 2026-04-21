import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Get wishlist
router.get('/', authMiddleware, (req, res) => {
  const items = db.prepare(`SELECT w.id, w.product_id, p.name, p.price, p.original_price, p.image, p.bpom_number, p.halal, p.sold,
    (SELECT AVG(r.rating) FROM reviews r WHERE r.product_id = p.id) as avg_rating
    FROM wishlist w JOIN products p ON w.product_id = p.id WHERE w.user_id = ?`).all(req.user.id);
  res.json(items);
});

// Toggle wishlist
router.post('/toggle', authMiddleware, (req, res) => {
  const { product_id } = req.body;
  const existing = db.prepare('SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?').get(req.user.id, product_id);
  if (existing) {
    db.prepare('DELETE FROM wishlist WHERE id = ?').run(existing.id);
    res.json({ added: false, message: 'Dihapus dari wishlist' });
  } else {
    db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(req.user.id, product_id);
    res.json({ added: true, message: 'Ditambahkan ke wishlist' });
  }
});

export default router;
