import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api, formatPrice } from '../api';

const statusMap = { processing: { label: 'Diproses', cls: 'badge-pending' }, confirmed: { label: 'Dikonfirmasi', cls: 'badge-bpom' }, shipped: { label: 'Dikirim', cls: 'badge-bpom' }, delivered: { label: 'Selesai', cls: 'badge-approved' }, cancelled: { label: 'Dibatalkan', cls: 'badge-rejected' } };

export default function OrdersPage() {
  const [tab, setTab] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getOrders(tab).then(data => { setOrders(data); setLoading(false); }).catch(() => setLoading(false));
  }, [tab]);

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 24 }}>Pesanan Saya</h1>
      <div className="tabs">
        {[['','Semua'],['processing','Diproses'],['shipped','Dikirim'],['delivered','Selesai']].map(([k,l]) => (
          <button key={k} className={`tab ${tab===k?'active':''}`} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      {loading ? <p style={{ color: 'var(--text-muted)', padding: 40 }}>Memuat...</p> : orders.map(order => (
        <Link to={`/order/${order.id}`} key={order.id} className="order-card" style={{ display: 'block', color: 'inherit' }}>
          <div className="order-header">
            <div><strong>{order.id}</strong><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(order.created_at).toLocaleDateString('id-ID')}</div></div>
            <span className={`badge ${statusMap[order.status]?.cls}`}>{statusMap[order.status]?.label}</span>
          </div>
          <div className="order-items">
            {order.items?.map((item, i) => <img key={i} src={item.image} alt={item.name} />)}
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.items?.length || 0} produk</div>
              <div style={{ fontWeight: 700, color: 'var(--accent-light)', fontFamily: 'var(--font-main)' }}>{formatPrice(order.total)}</div>
            </div>
          </div>
        </Link>
      ))}
      {!loading && orders.length === 0 && <p style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Tidak ada pesanan.</p>}
    </div>
  );
}
