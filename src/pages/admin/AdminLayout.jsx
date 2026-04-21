import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, Users } from 'lucide-react';

export default function AdminLayout() {
  const loc = useLocation();
  const menu = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { to: '/admin/verification', icon: <ShieldCheck size={18} />, label: 'Verifikasi Seller' },
    { to: '/admin/users', icon: <Users size={18} />, label: 'Manajemen User' },
  ];

  return (
    <div className="page container">
      <div className="dashboard-layout">
        <div className="sidebar">
          <div style={{ padding: '0 24px 20px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
            <h3 style={{ fontSize: '1.1rem' }}>👑 Admin Panel</h3>
          </div>
          <div className="sidebar-menu">
            {menu.map(m => (
              <Link key={m.to} to={m.to} className={loc.pathname === m.to ? 'active' : ''}>{m.icon} {m.label}</Link>
            ))}
          </div>
        </div>
        <div><Outlet /></div>
      </div>
    </div>
  );
}
