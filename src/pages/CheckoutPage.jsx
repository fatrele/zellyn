import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { api, formatPrice } from '../api';

export default function CheckoutPage() {
  const { cart, cartTotal, loadCart } = useApp();
  const nav = useNavigate();
  const [payment, setPayment] = useState('');
  const [shipping, setShipping] = useState('reguler');
  const [address, setAddress] = useState({ recipient_name: '', recipient_phone: '', address: '', city: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shippingCost = shipping === 'express' ? 25000 : shipping === 'sameday' ? 40000 : 0;
  const total = cartTotal + shippingCost + 1000;

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!payment) { setError('Pilih metode pembayaran'); return; }
    setLoading(true);
    try {
      const result = await api.createOrder({ ...address, shipping_method: shipping, payment_method: payment });
      await loadCart();
      nav('/order-success?id=' + result.order_id);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  if (cart.length === 0) { nav('/cart'); return null; }

  return (
    <div className="page container fade-in">
      <h1 style={{ marginBottom: 24 }}>Checkout</h1>
      {error && <div style={{ padding: 12, background: 'rgba(231,76,60,0.15)', color: 'var(--red)', borderRadius: 8, marginBottom: 16 }}>{error}</div>}
      <form onSubmit={handleOrder}>
        <div className="checkout-grid">
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 16 }}>📍 Alamat Pengiriman</h3>
              <div className="grid-2">
                <div className="form-group"><label>Nama Penerima</label><input className="form-input" required value={address.recipient_name} onChange={e => setAddress({...address, recipient_name: e.target.value})} /></div>
                <div className="form-group"><label>No. HP</label><input className="form-input" required value={address.recipient_phone} onChange={e => setAddress({...address, recipient_phone: e.target.value})} /></div>
              </div>
              <div className="form-group"><label>Alamat Lengkap</label><textarea className="form-input" required value={address.address} onChange={e => setAddress({...address, address: e.target.value})} /></div>
              <div className="form-group"><label>Kota</label><input className="form-input" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} /></div>
            </div>
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 16 }}>🚚 Metode Pengiriman</h3>
              {[['reguler','Reguler (3-5 hari)','Gratis'],['express','Express (1-2 hari)','Rp 25.000'],['sameday','Same Day','Rp 40.000']].map(([v,l,c]) => (
                <div key={v} className={`payment-option ${shipping===v?'selected':''}`} onClick={()=>setShipping(v)}>
                  <input type="radio" name="ship" checked={shipping===v} readOnly /><span style={{flex:1}}>{l}</span><span style={{fontWeight:600}}>{c}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>💳 Metode Pembayaran</h3>
              {[['bank','Transfer Bank'],['ewallet','E-Wallet (GoPay, OVO, Dana)'],['cc','Kartu Kredit/Debit'],['cod','COD'],['paylater','PayLater']].map(([v,l]) => (
                <div key={v} className={`payment-option ${payment===v?'selected':''}`} onClick={()=>setPayment(v)}>
                  <input type="radio" name="pay" checked={payment===v} readOnly /><span>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="cart-summary">
              <h3>Ringkasan Pesanan</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 10, marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                  <img src={item.image} alt="" style={{ width: 50, height: 50, borderRadius: 6, objectFit: 'cover' }} />
                  <div style={{ flex: 1, fontSize: '0.85rem' }}><div>{item.name}</div><div style={{ color: 'var(--text-muted)' }}>x{item.qty}</div></div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{formatPrice(item.price * item.qty)}</div>
                </div>
              ))}
              <div className="cart-summary-row"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="cart-summary-row"><span>Ongkir</span><span>{shippingCost===0?<span style={{color:'var(--green)'}}>Gratis</span>:formatPrice(shippingCost)}</span></div>
              <div className="cart-summary-row"><span>Biaya Layanan</span><span>{formatPrice(1000)}</span></div>
              <div className="cart-summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
              <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 20 }} disabled={!payment || loading}>{loading ? 'Memproses...' : 'Bayar Sekarang'}</button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
