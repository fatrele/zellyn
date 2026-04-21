import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Create order from cart
router.post('/', authMiddleware, (req, res) => {
  const { address, city, recipient_name, recipient_phone, shipping_method, payment_method } = req.body;
  if (!address || !payment_method) return res.status(400).json({ error: 'Alamat dan metode pembayaran wajib diisi' });

  const cartItems = db.prepare(`SELECT c.*, p.price, p.name FROM cart_items c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?`).all(req.user.id);
  if (cartItems.length === 0) return res.status(400).json({ error: 'Keranjang kosong' });

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCost = shipping_method === 'express' ? 25000 : shipping_method === 'sameday' ? 40000 : 0;
  const serviceFee = 1000;
  const total = subtotal + shippingCost + serviceFee;

  const orderId = `ZLN-${Date.now()}`;

  const insertOrder = db.prepare('INSERT INTO orders (id, user_id, total, address, city, recipient_name, recipient_phone, shipping_method, payment_method) VALUES (?,?,?,?,?,?,?,?,?)');
  insertOrder.run(orderId, req.user.id, total, address, city, recipient_name, recipient_phone, shipping_method, payment_method);

  const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, qty, price) VALUES (?,?,?,?)');
  const updateSold = db.prepare('UPDATE products SET sold = sold + ? WHERE id = ?');
  cartItems.forEach(item => {
    insertItem.run(orderId, item.product_id, item.qty, item.price);
    updateSold.run(item.qty, item.product_id);
  });

  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);
  res.json({ order_id: orderId, total, message: 'Pesanan berhasil dibuat' });
});

// Get user orders
router.get('/', authMiddleware, (req, res) => {
  const { status } = req.query;
  let sql = 'SELECT * FROM orders WHERE user_id = ?';
  const params = [req.user.id];
  if (status) { sql += ' AND status = ?'; params.push(status); }
  sql += ' ORDER BY created_at DESC';
  const orders = db.prepare(sql).all(...params);
  orders.forEach(order => {
    order.items = db.prepare(`SELECT oi.*, p.name, p.image FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?`).all(order.id);
  });
  res.json(orders);
});

// Get order detail
router.get('/:id', authMiddleware, (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!order) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
  order.items = db.prepare(`SELECT oi.*, p.name, p.image, p.category FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?`).all(order.id);
  res.json(order);
});

export default router;
