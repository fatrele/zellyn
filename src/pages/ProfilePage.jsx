import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { User, MapPin, Package, Heart, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useApp();

  if (!user) return (
    <div className="page container fade-in" style={{ textAlign: 'center', paddingTop: 80 }}>
      <h2>Silakan login terlebih dahulu</h2>
      <Link to="/login" className="btn btn-primary" style={{ marginTop: 16 }}>Masuk</Link>
    </div>
  );

  return (
    <div className="page container fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>
      <div className="card" style={{ textAlign: 'center', marginBottom: 24, padding: 40 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '2rem', color: '#fff', fontWeight: 700 }}>{user.name.charAt(0)}</div>
        <h2>{user.name}</h2>
        <p style={{ color: 'var(--text-muted)' }}>{user.email}</p>
        <span className="badge badge-verified" style={{ marginTop: 8 }}>{user.role === 'admin' ? '👑 Admin' : user.role === 'seller' ? '🏪 Seller' : '🛒 Buyer'}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Link to="/orders" className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Package size={20} color="var(--accent-light)" /> Pesanan Saya</Link>
        <Link to="/wishlist" className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Heart size={20} color="var(--accent-light)" /> Wishlist</Link>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}><MapPin size={20} color="var(--accent-light)" /> Alamat Tersimpan</div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}><User size={20} color="var(--accent-light)" /> Edit Profil</div>
        {user.role === 'seller' && <Link to="/seller/dashboard" className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>🏪 Dashboard Seller</Link>}
        {user.role === 'admin' && <Link to="/admin/dashboard" className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>👑 Dashboard Admin</Link>}
        <button onClick={logout} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--red)', textAlign: 'left', width: '100%' }}><LogOut size={20} /> Logout</button>
      </div>
    </div>
  );
}
