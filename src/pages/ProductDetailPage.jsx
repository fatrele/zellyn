import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Heart, ShoppingCart, Minus, Plus, Truck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api, formatPrice } from '../api';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist, user } = useApp();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getProduct(id).then(data => {
      setProduct(data.product);
      setReviews(data.reviews);
      setLoading(false);
      api.getProducts(`cat=${data.product.category}&limit=4`).then(r => {
        setRelated(r.products.filter(p => p.id !== parseInt(id)));
      });
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page container"><p>Memuat...</p></div>;
  if (!product) return <div className="page container"><h2>Produk tidak ditemukan</h2></div>;

  const liked = isInWishlist(product.id);
  const handleAdd = async () => {
    if (!user) { window.location.href = '/login'; return; }
    await addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="page container fade-in">
      <div className="product-detail">
        <div className="product-gallery">
          <img src={product.image || 'https://picsum.photos/seed/default/400/400'} alt={product.name} className="product-main-img" />
        </div>
        <div className="product-info">
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {product.bpom_number && <span className="badge badge-bpom"><ShieldCheck size={12} /> BPOM: {product.bpom_number}</span>}
            {product.halal === 1 && <span className="badge badge-halal">✓ Halal</span>}
          </div>
          <h1>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '12px 0' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={18} fill="#f5c842" color="#f5c842" /> <strong>{Number(product.avg_rating || 0).toFixed(1)}</strong> ({product.review_count || 0})</span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span style={{ color: 'var(--text-muted)' }}>{(product.sold || 0).toLocaleString()} terjual</span>
          </div>
          <div className="price">
            {formatPrice(product.price)}
            {product.original_price && <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: 12 }}>{formatPrice(product.original_price)}</span>}
            {product.original_price && <span className="badge" style={{ background: 'rgba(232,67,147,0.15)', color: 'var(--accent-light)', marginLeft: 8 }}>{Math.round((1 - product.price / product.original_price) * 100)}% OFF</span>}
          </div>
          <p className="desc">{product.description}</p>
          {product.ingredients && <div style={{ marginBottom: 16 }}><strong style={{ fontSize: '0.9rem' }}>Ingredients:</strong><p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>{product.ingredients}</p></div>}
          {product.seller_name && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>{product.seller_name.charAt(0)}</div>
              <div><div style={{ fontWeight: 600 }}>{product.seller_name}</div>{product.seller_status === 'approved' && <span className="badge badge-verified"><ShieldCheck size={10} /> Terverifikasi</span>}</div>
            </div>
          )}
          <div className="qty-control">
            <span style={{ fontSize: '0.9rem', marginRight: 8 }}>Jumlah:</span>
            <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}><Plus size={16} /></button>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={handleAdd}>
              <ShoppingCart size={20} /> {added ? '✓ Ditambahkan!' : 'Tambah ke Keranjang'}
            </button>
            {user && <button className="btn btn-secondary btn-lg" onClick={() => toggleWishlist(product.id)}>
              <Heart size={20} fill={liked ? '#e84393' : 'none'} color={liked ? '#e84393' : 'currentColor'} />
            </button>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, padding: 12, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)' }}><Truck size={16} /> Estimasi pengiriman: 2-4 hari kerja</div>
        </div>
      </div>

      <section style={{ marginTop: 40 }}>
        <h2 style={{ marginBottom: 20 }}>Ulasan Pembeli ({reviews.length})</h2>
        {reviews.length > 0 ? reviews.map(r => (
          <div key={r.id} className="review">
            <div className="review-header">
              <div className="review-avatar">{(r.user_name || 'U').charAt(0)}</div>
              <div><div style={{ fontWeight: 600 }}>{r.user_name}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(r.created_at).toLocaleDateString('id-ID')}</div></div>
            </div>
            <div className="stars" style={{ marginBottom: 8 }}>{Array(r.rating).fill(0).map((_, i) => <Star key={i} size={14} fill="#f5c842" color="#f5c842" />)}</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{r.comment}</p>
          </div>
        )) : <p style={{ color: 'var(--text-muted)' }}>Belum ada ulasan.</p>}
      </section>

      {related.length > 0 && <section style={{ marginTop: 40 }}><h2 style={{ marginBottom: 20 }}>Produk Terkait</h2><div className="grid-4">{related.map(p => <ProductCard key={p.id} product={p} />)}</div></section>}
    </div>
  );
}
