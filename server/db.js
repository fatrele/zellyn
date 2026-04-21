import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { tmpdir } from 'os';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// On Vercel, use /tmp (only writable dir). Locally, use project dir.
const isVercel = process.env.VERCEL === '1';
const dbPath = isVercel ? join(tmpdir(), 'zellyn.db') : join(__dirname, 'zellyn.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'buyer' CHECK(role IN ('buyer', 'seller', 'admin')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sellers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    store_name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('brand', 'distributor', 'reseller')),
    address TEXT,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'in_review', 'need_info', 'scheduled_call', 'approved', 'rejected', 'suspended')),
    verified_at DATETIME,
    rejection_reason TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS seller_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    seller_id INTEGER NOT NULL,
    doc_type TEXT NOT NULL,
    file_path TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'verified', 'rejected')),
    notes TEXT,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id)
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    seller_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER,
    description TEXT,
    ingredients TEXT,
    bpom_number TEXT,
    halal INTEGER DEFAULT 0,
    image TEXT,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'active', 'rejected', 'inactive')),
    sold INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id)
  );

  CREATE TABLE IF NOT EXISTS product_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    image_path TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    qty INTEGER DEFAULT 1,
    UNIQUE(user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    status TEXT DEFAULT 'processing' CHECK(status IN ('processing', 'confirmed', 'shipped', 'delivered', 'cancelled')),
    total INTEGER NOT NULL,
    address TEXT,
    city TEXT,
    recipient_name TEXT,
    recipient_phone TEXT,
    shipping_method TEXT,
    payment_method TEXT,
    tracking_number TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    product_id INTEGER NOT NULL,
    qty INTEGER NOT NULL,
    price INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    UNIQUE(user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS verification_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    seller_id INTEGER NOT NULL,
    admin_id INTEGER NOT NULL,
    action TEXT NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id),
    FOREIGN KEY (admin_id) REFERENCES users(id)
  );
`);

// Seed admin user if not exists
const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@zellyn.com');
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)').run('Admin Zellyn', 'admin@zellyn.com', hash, 'admin');

  // Seed demo buyer
  const buyerHash = bcrypt.hashSync('buyer123', 10);
  const buyerResult = db.prepare('INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)').run('Anisa Rahma', 'anisa@zellyn.com', '081234567890', buyerHash, 'buyer');

  // Seed demo seller user
  const sellerHash = bcrypt.hashSync('seller123', 10);
  const sellerResult = db.prepare('INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)').run('Glow Beauty', 'seller@zellyn.com', '081234567891', sellerHash, 'seller');

  // Seed seller profile
  db.prepare('INSERT INTO sellers (user_id, store_name, type, status, verified_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)').run(sellerResult.lastInsertRowid, 'Glow Beauty Official', 'brand', 'approved');

  // Seed second seller
  const seller2Hash = bcrypt.hashSync('seller123', 10);
  const seller2Result = db.prepare('INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)').run('Aura Skincare', 'aura@zellyn.com', '081234567892', seller2Hash, 'seller');
  db.prepare('INSERT INTO sellers (user_id, store_name, type, status, verified_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)').run(seller2Result.lastInsertRowid, 'Aura Skincare', 'distributor', 'approved');

  // Seed products
  const imgBase = 'https://picsum.photos/seed';
  const seedProducts = [
    ['Hydrating Serum Niacinamide 10%', 'Skincare', 189000, 250000, 'Serum wajah dengan Niacinamide 10% dan Zinc PCA untuk menyamarkan pori-pori dan mencerahkan kulit.', 'Water, Niacinamide, Zinc PCA, Hyaluronic Acid', 'NA18210100123', 1, `${imgBase}/serum1/400/400`, 3240],
    ['Sunscreen SPF 50+ PA++++', 'Skincare', 145000, null, 'Sunscreen ringan dengan broad spectrum protection SPF 50+ PA++++.', 'Water, Ethylhexyl Methoxycinnamate, Titanium Dioxide', 'NA18210200456', 1, `${imgBase}/sunscreen/400/400`, 5670],
    ['Velvet Matte Lipstick - Rose Petal', 'Makeup', 99000, 135000, 'Lipstik velvet matte tahan hingga 12 jam. Diperkaya vitamin E.', 'Isododecane, Dimethicone, Vitamin E', 'NA18210300789', 1, `${imgBase}/lipstick/400/400`, 2100],
    ['Centella Asiatica Moisturizer', 'Skincare', 165000, 210000, 'Pelembab dengan Centella Asiatica untuk menenangkan kulit sensitif.', 'Water, Centella Asiatica Extract, Ceramide NP', 'NA18210400101', 0, `${imgBase}/moisturizer/400/400`, 4320],
    ['Hair Growth Serum with Biotin', 'Haircare', 225000, 299000, 'Serum rambut dengan Biotin dan Caffeine untuk merangsang pertumbuhan rambut.', 'Biotin, Caffeine, Argan Oil, Rosemary Extract', 'NA18210500202', 1, `${imgBase}/hairserum/400/400`, 890],
    ['Cushion Foundation - Natural Beige', 'Makeup', 199000, null, 'Cushion foundation coverage medium-to-full dengan hasil dewy. SPF 30 PA++.', 'Water, Cyclopentasiloxane, Titanium Dioxide', 'NA18210600303', 1, `${imgBase}/cushion/400/400`, 1560],
    ['Gentle Foam Cleanser', 'Skincare', 89000, 120000, 'Pembersih wajah lembut pH 5.5 cocok untuk semua jenis kulit.', 'Water, Coconut Surfactants, Aloe Vera, Tea Tree Oil', 'NA18210700404', 1, `${imgBase}/cleanser/400/400`, 7800],
    ['Retinol Night Cream 0.5%', 'Skincare', 275000, 350000, 'Krim malam dengan Retinol 0.5% untuk anti-aging.', 'Retinol, Squalane, Ceramide, Peptides', 'NA18210800505', 0, `${imgBase}/retinol/400/400`, 2340],
    ['Body Lotion Shea Butter', 'Bodycare', 79000, null, 'Losion tubuh dengan Shea Butter dan Vitamin E.', 'Shea Butter, Vitamin E, Jojoba Oil, Glycerin', 'NA18210900606', 1, `${imgBase}/bodylotion/400/400`, 3450],
    ['Eyeshadow Palette - Sunset Glow', 'Makeup', 245000, 320000, '12 warna eyeshadow matte, shimmer, dan glitter.', 'Talc, Mica, Dimethicone, Iron Oxides', 'NA18211000707', 1, `${imgBase}/eyeshadow/400/400`, 1230],
    ['AHA BHA Exfoliating Toner', 'Skincare', 155000, 199000, 'Toner eksfoliasi dengan AHA 2% dan BHA 0.5%.', 'Water, Glycolic Acid, Salicylic Acid, Niacinamide', 'NA18211100808', 1, `${imgBase}/toner/400/400`, 4560],
    ['Perfume - Midnight Rose', 'Fragrance', 350000, 450000, 'Parfum premium aroma floral oriental.', 'Alcohol Denat, Fragrance, Rosa Damascena', 'NA18211200909', 0, `${imgBase}/perfume/400/400`, 670],
  ];

  const insertProduct = db.prepare('INSERT INTO products (seller_id, name, category, price, original_price, description, ingredients, bpom_number, halal, image, status, sold) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, \'active\', ?)');
  const sellerId1 = 1;
  const sellerId2 = 2;
  seedProducts.forEach((p, i) => {
    insertProduct.run(i < 6 ? sellerId1 : sellerId2, ...p);
  });

  // Seed reviews
  const insertReview = db.prepare('INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)');
  insertReview.run(1, buyerResult.lastInsertRowid, 5, 'Serum ini luar biasa! Kulit saya jadi lebih cerah dan pori-pori mengecil setelah 2 minggu pemakaian.');
  insertReview.run(1, buyerResult.lastInsertRowid, 4, 'Teksturnya ringan, cepat meresap. Cocok untuk kulit berminyak.');
  insertReview.run(2, buyerResult.lastInsertRowid, 5, 'Sunscreen terbaik! No white cast dan ga bikin kusam.');

  // Seed pending seller for verification demo
  const pendingSellerHash = bcrypt.hashSync('seller123', 10);
  const ps1 = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)').run('Beauty Lab ID', 'beautylab@mail.com', pendingSellerHash, 'seller');
  db.prepare('INSERT INTO sellers (user_id, store_name, type, status) VALUES (?, ?, ?, ?)').run(ps1.lastInsertRowid, 'Beauty Lab ID', 'brand', 'pending');

  const ps2 = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)').run('Skincare Murah', 'skincaremurah@mail.com', pendingSellerHash, 'seller');
  db.prepare('INSERT INTO sellers (user_id, store_name, type, status) VALUES (?, ?, ?, ?)').run(ps2.lastInsertRowid, 'Skincare Murah', 'reseller', 'in_review');
}

export default db;
