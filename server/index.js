import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/orders.js';
import sellerRoutes from './routes/sellers.js';
import adminRoutes from './routes/admin.js';
import wishlistRoutes from './routes/wishlist.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = join(__dirname, 'uploads');
if (!existsSync(uploadsDir)) mkdirSync(uploadsDir, { recursive: true });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/sellers', sellerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/wishlist', wishlistRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'Zellyn API', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`\n🌸 Zellyn API Server running at http://localhost:${PORT}`);
  console.log(`📦 API Endpoints:`);
  console.log(`   POST /api/auth/register`);
  console.log(`   POST /api/auth/login`);
  console.log(`   GET  /api/products`);
  console.log(`   GET  /api/products/:id`);
  console.log(`   GET  /api/cart`);
  console.log(`   POST /api/orders`);
  console.log(`   POST /api/sellers/register`);
  console.log(`   GET  /api/admin/stats`);
  console.log(`   GET  /api/admin/verification\n`);
  console.log(`👤 Demo Accounts:`);
  console.log(`   Admin:  admin@zellyn.com / admin123`);
  console.log(`   Seller: seller@zellyn.com / seller123`);
  console.log(`   Buyer:  anisa@zellyn.com / buyer123\n`);
});
