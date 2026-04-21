import { Router } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';
import { generateToken, authMiddleware } from '../middleware/auth.js';

const router = Router();

// Register
router.post('/register', (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Semua field wajib diisi' });
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) return res.status(400).json({ error: 'Email sudah terdaftar' });
    const hash = bcrypt.hashSync(password, 10);
    const result = db.prepare('INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)').run(name, email, phone || null, hash, 'buyer');
    const user = { id: result.lastInsertRowid, name, email, role: 'buyer' };
    res.json({ user, token: generateToken(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) return res.status(401).json({ error: 'Email atau password salah' });
    if (!bcrypt.compareSync(password, user.password_hash)) return res.status(401).json({ error: 'Email atau password salah' });
    const userData = { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone };
    res.json({ user: userData, token: generateToken(userData) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
router.get('/me', authMiddleware, (req, res) => {
  const user = db.prepare('SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User tidak ditemukan' });
  let seller = null;
  if (user.role === 'seller') {
    seller = db.prepare('SELECT * FROM sellers WHERE user_id = ?').get(user.id);
  }
  res.json({ user, seller });
});

export default router;
