import { useState, useEffect } from 'react';
import { Users, ShieldCheck, TrendingUp, ShoppingBag, Clock } from 'lucide-react';
import { api, formatPrice } from '../../api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.getAdminStats().then(setStats).catch(() => {}); }, []);
  if (!stats) return <p style={{ color: 'var(--text-muted)' }}>Memuat...</p>;

  const cards = [
    { label: 'Total Seller', value: stats.totalSellers, icon: <ShieldCheck size={20} color="var(--green)" /> },
    { label: 'Total Buyer', value: stats.totalBuyers, icon: <Users size={20} color="var(--accent-light)" /> },
    { label: 'GMV', value: formatPrice(stats.gmv), icon: <TrendingUp size={20} color="var(--gold)" /> },
    { label: 'Total Pesanan', value: stats.totalOrders, icon: <ShoppingBag size={20} color="var(--purple-light)" /> },
  ];

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Admin Dashboard</h2>
      <div className="stat-cards">{cards.map((s, i) => (
        <div key={i} className="stat-card"><div className="flex-between"><span className="label">{s.label}</span>{s.icon}</div><div className="value">{s.value}</div></div>
      ))}</div>
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={20} color="var(--gold)" /> Verifikasi Menunggu: <strong style={{ color: 'var(--gold)' }}>{stats.pendingVerification}</strong></h3>
        <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>SLA: Maks 2 hari kerja</p>
      </div>
    </div>
  );
}
