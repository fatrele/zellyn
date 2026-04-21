import { useParams } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { orders, products, sellers, formatPrice } from '../data/mockData';

export default function OrderDetailPage() {
  const { id } = useParams();
  const order = orders.find(o => o.id === id);
  if (!order) return <div className="page container"><h2>Pesanan tidak ditemukan</h2></div>;
  const seller = sellers.find(s => s.id === order.sellerId);
  const steps = [
    { label: 'Pesanan Dibuat', icon: <Clock size={14} />, done: true, date: order.date },
    { label: 'Diproses Seller', icon: <Package size={14} />, done: order.status !== 'processing' || true, date: order.date },
    { label: 'Dikirim', icon: <Truck size={14} />, done: ['shipped','delivered'].includes(order.status), date: order.status !== 'processing' ? '2026-04-19' : null },
    { label: 'Selesai', icon: <CheckCircle size={14} />, done: order.status === 'delivered', date: order.status === 'delivered' ? '2026-04-20' : null },
  ];

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 8 }}>Detail Pesanan</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>{order.id}</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 16 }}>Status Pesanan</h3>
            <div className="timeline">
              {steps.map((s, i) => (
                <div key={i} className="timeline-item">
                  <div className={`timeline-dot ${s.done ? 'done' : 'waiting'}`}>{s.icon}</div>
                  <div><div style={{ fontWeight: 600 }}>{s.label}</div>{s.date && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.date}</div>}</div>
                </div>
              ))}
            </div>
            {order.tracking && <div style={{ padding: 12, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem' }}>No. Resi: <strong>{order.tracking}</strong></div>}
          </div>
          <div className="card">
            <h3 style={{ marginBottom: 16 }}>Produk</h3>
            {order.items.map((item, i) => { const p = products.find(pr => pr.id === item.productId); if (!p) return null; return (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                <img src={p.image} alt={p.name} style={{ width: 70, height: 70, borderRadius: 8, objectFit: 'cover' }} />
                <div style={{ flex: 1 }}><div style={{ fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>x{item.qty}</div></div>
                <div style={{ fontWeight: 700, color: 'var(--accent-light)' }}>{formatPrice(p.price * item.qty)}</div>
              </div>
            ); })}
          </div>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h4 style={{ marginBottom: 12 }}>Info Pengiriman</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{order.address}</p>
          </div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h4 style={{ marginBottom: 12 }}>Seller</h4>
            <p style={{ fontSize: '0.9rem' }}>{seller?.name || '-'}</p>
          </div>
          <div className="cart-summary">
            <h4>Ringkasan</h4>
            <div className="cart-summary-row"><span>Subtotal</span><span>{formatPrice(order.total - 1000)}</span></div>
            <div className="cart-summary-row"><span>Biaya Layanan</span><span>{formatPrice(1000)}</span></div>
            <div className="cart-summary-total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
