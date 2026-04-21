import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'zellyn-secret-key-2026';

export function generateToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Token tidak ditemukan' });
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Token tidak valid' });
  }
}

export function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Akses ditolak' });
  next();
}

export function sellerOnly(req, res, next) {
  if (req.user.role !== 'seller') return res.status(403).json({ error: 'Akses ditolak' });
  next();
}
