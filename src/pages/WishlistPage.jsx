import { useApp } from '../context/AppContext';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

export default function WishlistPage() {
  const { wishlist } = useApp();
  const items = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 24 }}>Wishlist ❤️</h1>
      {items.length > 0 ? (
        <div className="grid-4">{items.map(p => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '3rem', marginBottom: 16 }}>💝</p>
          <h3>Wishlist masih kosong</h3>
          <p style={{ marginBottom: 20 }}>Simpan produk favoritmu di sini!</p>
          <Link to="/products" className="btn btn-primary">Jelajahi Produk</Link>
        </div>
      )}
    </div>
  );
}
