import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, cartCount, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState('');
  const nav = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/products?q=${encodeURIComponent(q)}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">Zellyn</Link>
        <form className="navbar-search" onSubmit={handleSearch}>
          <Search size={18} />
          <input placeholder="Cari produk beauty..." value={q} onChange={e => setQ(e.target.value)} />
        </form>
        <div className="navbar-actions">
          <Link to="/wishlist"><Heart size={20} /></Link>
          <Link to="/cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/profile"><User size={20} /> <span>{user.name}</span></Link>
              <button onClick={logout} className="btn btn-sm btn-secondary">Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">Masuk</Link>
          )}
        </div>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{background:'transparent',color:'var(--text-primary)'}}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div style={{padding:'16px',borderTop:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'12px'}}>
          <Link to="/products" onClick={()=>setMenuOpen(false)}>Produk</Link>
          <Link to="/wishlist" onClick={()=>setMenuOpen(false)}>Wishlist</Link>
          <Link to="/cart" onClick={()=>setMenuOpen(false)}>Keranjang</Link>
          <Link to="/orders" onClick={()=>setMenuOpen(false)}>Pesanan</Link>
          {!user && <Link to="/login" onClick={()=>setMenuOpen(false)}>Masuk</Link>}
        </div>
      )}
    </nav>
  );
}
