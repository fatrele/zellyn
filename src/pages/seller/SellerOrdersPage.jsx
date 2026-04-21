import { useState, useEffect } from 'react';
import { api, formatPrice } from '../../api';

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingInput, setTrackingInput] = useState({});

  useEffect(() => { api.getSellerOrders().then(setOrders).catch(() => {}).finally(() => setLoading(false)); }, []);

  const handleShip = async (orderId) => {
    const tracking = trackingInput[orderId];
    if (!tracking) { alert('Masukkan nomor resi'); return; }
    await api.shipOrder(orderId, tracking);
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'shipped', tracking_number: tracking } : o));
  };

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Memuat...</p>;

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Pesanan Masuk ({orders.length})</h2>
      <div className="card"><div className="table-wrap"><table>
        <thead><tr><th>No. Pesanan</th><th>Produk</th><th>Total</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>{orders.map(o => (
          <tr key={o.id}>
            <td><div style={{ fontWeight: 500, fontSize: '0.85rem' }}>{o.id}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(o.created_at).toLocaleDateString('id-ID')}</div></td>
            <td><div style={{ display: 'flex', gap: 4 }}>{o.items?.map((it, i) => <img key={i} src={it.image} alt="" style={{ width: 36, height: 36, borderRadius: 4, objectFit: 'cover' }} />)}</div></td>
            <td style={{ fontWeight: 600 }}>{formatPrice(o.total)}</td>
            <td><span className={`badge ${o.status==='processing'?'badge-pending':o.status==='shipped'?'badge-bpom':'badge-approved'}`}>{o.status}</span></td>
            <td>{o.status === 'processing' ? (
              <div style={{ display: 'flex', gap: 6 }}>
                <input className="form-input" placeholder="No. Resi" style={{ width: 140, padding: '6px 10px', fontSize: '0.8rem' }} value={trackingInput[o.id] || ''} onChange={e => setTrackingInput({ ...trackingInput, [o.id]: e.target.value })} />
                <button className="btn btn-sm btn-primary" onClick={() => handleShip(o.id)}>Kirim</button>
              </div>
            ) : o.tracking_number ? <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Resi: {o.tracking_number}</span> : '✓'}</td>
          </tr>
        ))}</tbody>
      </table></div></div>
    </div>
  );
}
