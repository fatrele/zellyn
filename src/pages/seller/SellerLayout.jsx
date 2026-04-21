import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, DollarSign, Plus } from 'lucide-react';

export default function SellerLayout() {
  const loc = useLocation();
  const menu = [
    { to: '/seller/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { to: '/seller/products', icon: <Package size={18} />, label: 'Produk' },
    { to: '/seller/orders', icon: <ShoppingBag size={18} />, label: 'Pesanan' },
    { to: '/seller/finance', icon: <DollarSign size={18} />, label: 'Keuangan' },
  ];

  return (
    <div className="page container">
      <div className="dashboard-layout">
        <div className="sidebar">
          <div style={{ padding: '0 24px 20px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
            <h3 style={{ fontSize: '1.1rem' }}>🏪 Seller Center</h3>
          </div>
          <div className="sidebar-menu">
            {menu.map(m => (
              <Link key={m.to} to={m.to} className={loc.pathname === m.to ? 'active' : ''}>{m.icon} {m.label}</Link>
            ))}
          </div>
          <div style={{ padding: '16px 24px' }}>
            <Link to="/seller/add-product" className="btn btn-primary btn-block btn-sm"><Plus size={16} /> Tambah Produk</Link>
          </div>
        </div>
        <div><Outlet /></div>
      </div>
    </div>
  );
}
