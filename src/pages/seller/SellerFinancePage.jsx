import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Download } from 'lucide-react';
import { api, formatPrice } from '../../api';

export default function SellerFinancePage() {
  const [data, setData] = useState(null);
  useEffect(() => { api.getSellerFinance().then(setData).catch(() => {}); }, []);
  if (!data) return <p style={{ color: 'var(--text-muted)' }}>Memuat...</p>;

  return (
    <div className="fade-in">
      <div className="flex-between" style={{ marginBottom: 20 }}><h2>Keuangan</h2></div>
      <div className="stat-cards">
        <div className="stat-card"><div className="flex-between"><span className="label">Total Pendapatan</span><TrendingUp size={20} color="var(--green)" /></div><div className="value" style={{ color: 'var(--green)' }}>{formatPrice(data.totalRevenue)}</div></div>
        <div className="stat-card"><div className="flex-between"><span className="label">Komisi Zellyn</span><DollarSign size={20} color="var(--text-muted)" /></div><div className="value">{formatPrice(data.transactions.length * 1000)}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Rp 1.000 × {data.transactions.length} transaksi</div></div>
      </div>
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 16 }}>Riwayat Transaksi</h3>
        {data.transactions.length > 0 ? (
          <div className="table-wrap"><table>
            <thead><tr><th>No. Pesanan</th><th>Tanggal</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>{data.transactions.map(t => (
              <tr key={t.id}>
                <td style={{ fontSize: '0.85rem' }}>{t.id}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(t.date).toLocaleDateString('id-ID')}</td>
                <td style={{ fontWeight: 600, color: 'var(--green)' }}>{formatPrice(t.total)}</td>
                <td><span className={`badge ${t.status==='delivered'?'badge-approved':'badge-pending'}`}>{t.status}</span></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p style={{ color: 'var(--text-muted)' }}>Belum ada transaksi.</p>}
      </div>
    </div>
  );
}
