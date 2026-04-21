import { Link } from 'react-router-dom';
import { ShieldCheck, Star, ArrowRight, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api, formatPrice } from '../api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts('sort=popular&limit=8').then(data => {
      setProducts(data.products);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const categories = [
    { name: 'Skincare', icon: '🧴' }, { name: 'Makeup', icon: '💄' }, { name: 'Haircare', icon: '💇‍♀️' },
    { name: 'Bodycare', icon: '🧼' }, { name: 'Fragrance', icon: '🌸' }, { name: 'Tools', icon: '🪮' }, { name: 'Supplement', icon: '💊' },
  ];

  return (
    <div className="fade-in">
      <section className="hero">
        <div className="container">
          <h1>Beauty You Can Trust ✨</h1>
          <p>Marketplace kecantikan pertama dengan semua seller terverifikasi dan produk ber-BPOM. Belanja aman, cantik pasti.</p>
          <div className="flex-center" style={{ gap: 16 }}>
            <Link to="/products" className="btn btn-primary btn-lg"><Sparkles size={20} /> Mulai Belanja</Link>
            <Link to="/beauty-quiz" className="btn btn-outline btn-lg">Beauty Quiz</Link>
          </div>
          <div className="flex-center" style={{ gap: 32, marginTop: 40 }}>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-main)' }}>100%</div><div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Seller Terverifikasi</div></div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-main)' }}>BPOM</div><div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Produk Terdaftar</div></div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-main)' }}>2 Hari</div><div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>SLA Verifikasi</div></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-header"><h2>Kategori Produk</h2><Link to="/products">Lihat Semua <ArrowRight size={16} style={{verticalAlign:'middle'}} /></Link></div>
        <div className="cat-grid">
          {categories.map(c => (
            <Link to={`/products?cat=${c.name}`} key={c.name} className="cat-item">
              <span className="cat-icon">{c.icon}</span>
              <span className="cat-name">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-header"><h2>🔥 Produk Trending</h2><Link to="/products">Lihat Semua <ArrowRight size={16} style={{verticalAlign:'middle'}} /></Link></div>
        {loading ? <p style={{ color: 'var(--text-muted)' }}>Memuat produk...</p> : (
          <div className="grid-4">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>
        )}
      </section>

      <section className="section container">
        <div className="card-glass" style={{ textAlign: 'center', padding: 60, background: 'radial-gradient(ellipse at center, rgba(232,67,147,0.1), transparent 70%)' }}>
          <h2 style={{ marginBottom: 12 }}>Mulai Berjualan di Zellyn</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>Daftarkan tokomu dan jangkau jutaan pecinta beauty. Proses verifikasi hanya 2 hari kerja!</p>
          <Link to="/seller/register" className="btn btn-primary btn-lg">Daftar Seller Sekarang</Link>
        </div>
      </section>
    </div>
  );
}
