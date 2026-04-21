import { useState, useEffect } from 'react';
import { TrendingUp, ShoppingBag, Star, Package } from 'lucide-react';
import { api, formatPrice } from '../../api';

export default function SellerDashboardPage() {
  const [profile, setProfile] = useState(null);
  useEffect(() => { api.getSellerProfile().then(setProfile).catch(() => {}); }, []);
  if (!profile) return <p style={{ color: 'var(--text-muted)' }}>Memuat...</p>;

  const { stats } = profile;
  const cards = [
    { label: 'Total Penjualan', value: formatPrice(stats.totalRevenue), icon: <TrendingUp size={20} color="var(--green)" /> },
    { label: 'Total Terjual', value: stats.totalSold, icon: <ShoppingBag size={20} color="var(--accent-light)" /> },
    { label: 'Total Produk', value: stats.productCount, icon: <Package size={20} color="var(--purple-light)" /> },
    { label: 'Status', value: profile.seller.status === 'approved' ? '✅ Terverifikasi' : profile.seller.status, icon: <Star size={20} color="var(--gold)" /> },
  ];

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Dashboard — {profile.seller.store_name}</h2>
      <div className="stat-cards">{cards.map((s, i) => (
        <div key={i} className="stat-card"><div className="flex-between"><span className="label">{s.label}</span>{s.icon}</div><div className="value">{s.value}</div></div>
      ))}</div>
    </div>
  );
}
