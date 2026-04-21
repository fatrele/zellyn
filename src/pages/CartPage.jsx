import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../api';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, cartTotal, user } = useApp();

  if (!user) return <div className="page container fade-in" style={{ textAlign: 'center', paddingTop: 80 }}><h2>Silakan login dulu</h2><Link to="/login" className="btn btn-primary" style={{ marginTop: 16 }}>Masuk</Link></div>;

  if (cart.length === 0) return (
    <div className="page container fade-in" style={{ textAlign: 'center', paddingTop: 80 }}>
      <p style={{ fontSize: '3rem', marginBottom: 16 }}>🛒</p>
      <h2>Keranjang Kosong</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Yuk mulai belanja produk beauty favoritmu!</p>
      <Link to="/products" className="btn btn-primary">Mulai Belanja</Link>
    </div>
  );

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 24 }}>Keranjang Belanja</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
        <div>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image || 'https://picsum.photos/100'} alt={item.name} />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <div className="seller">{item.seller_name}</div>
                <div className="price">{formatPrice(item.price)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                  <div className="qty-control" style={{ marginBottom: 0 }}>
                    <button onClick={() => updateCartQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateCartQty(item.id, item.qty + 1)}><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'transparent', color: 'var(--red)', padding: 8 }}><Trash2 size={18} /></button>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: 'var(--accent-light)', fontFamily: 'var(--font-main)', whiteSpace: 'nowrap' }}>{formatPrice(item.price * item.qty)}</div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Ringkasan Belanja</h3>
          <div className="cart-summary-row"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
          <div className="cart-summary-row"><span>Ongkos Kirim</span><span style={{ color: 'var(--green)' }}>Gratis</span></div>
          <div className="cart-summary-row"><span>Biaya Layanan</span><span>{formatPrice(1000)}</span></div>
          <div className="cart-summary-total"><span>Total</span><span>{formatPrice(cartTotal + 1000)}</span></div>
          <Link to="/checkout" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 20 }}>Checkout</Link>
        </div>
      </div>
    </div>
  );
}
