import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { api } from '../api';
import ProductCard from '../components/ProductCard';

const categories = ['Skincare', 'Makeup', 'Haircare', 'Bodycare', 'Fragrance', 'Tools', 'Supplement'];

export default function ProductListPage() {
  const [params] = useSearchParams();
  const catParam = params.get('cat') || '';
  const qParam = params.get('q') || '';
  const [cat, setCat] = useState(catParam);
  const [sort, setSort] = useState('popular');
  const [priceRange, setPriceRange] = useState('');
  const [bpomOnly, setBpomOnly] = useState(false);
  const [halalOnly, setHalalOnly] = useState(false);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const p = new URLSearchParams();
    if (cat) p.set('cat', cat);
    if (qParam) p.set('q', qParam);
    if (sort) p.set('sort', sort);
    if (bpomOnly) p.set('bpom', '1');
    if (halalOnly) p.set('halal', '1');
    if (priceRange === 'under100') { p.set('maxPrice', '99999'); }
    else if (priceRange === '100to200') { p.set('minPrice', '100000'); p.set('maxPrice', '200000'); }
    else if (priceRange === 'above200') { p.set('minPrice', '200001'); }
    p.set('limit', '50');

    api.getProducts(p.toString()).then(data => {
      setProducts(data.products);
      setTotal(data.total);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [cat, qParam, sort, bpomOnly, halalOnly, priceRange]);

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 8 }}>{cat || qParam ? `Hasil: ${cat || qParam}` : 'Semua Produk'}</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>{total} produk ditemukan</p>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24 }}>
        <div>
          <div className="card" style={{ position: 'sticky', top: 80 }}>
            <h4 style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><SlidersHorizontal size={18} /> Filter</h4>
            <div className="form-group"><label>Kategori</label>
              <select className="form-input" value={cat} onChange={e => setCat(e.target.value)}>
                <option value="">Semua Kategori</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Harga</label>
              <select className="form-input" value={priceRange} onChange={e => setPriceRange(e.target.value)}>
                <option value="">Semua Harga</option>
                <option value="under100">Di bawah Rp 100rb</option>
                <option value="100to200">Rp 100rb - 200rb</option>
                <option value="above200">Di atas Rp 200rb</option>
              </select>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem', marginBottom: 12 }}>
              <input type="checkbox" checked={bpomOnly} onChange={e => setBpomOnly(e.target.checked)} style={{ accentColor: 'var(--accent)' }} /> Hanya BPOM
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
              <input type="checkbox" checked={halalOnly} onChange={e => setHalalOnly(e.target.checked)} style={{ accentColor: 'var(--accent)' }} /> Hanya Halal
            </label>
          </div>
        </div>
        <div>
          <div className="tabs" style={{ marginBottom: 20, borderBottom: 'none' }}>
            {[['popular','Terlaris'],['newest','Terbaru'],['price_low','Harga ↑'],['price_high','Harga ↓'],['rating','Rating']].map(([s,l]) => (
              <button key={s} className={`tab ${sort===s?'active':''}`} onClick={()=>setSort(s)}>{l}</button>
            ))}
          </div>
          {loading ? <p style={{ color: 'var(--text-muted)', padding: 40 }}>Memuat produk...</p> : (
            <div className="grid-4">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          {!loading && products.length === 0 && (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '1.2rem', marginBottom: 8 }}>Tidak ada produk ditemukan 😢</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
