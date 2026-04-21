import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <div className="page container fade-in" style={{ textAlign: 'center', paddingTop: 80 }}>
      <CheckCircle size={80} color="var(--green)" style={{ marginBottom: 24 }} />
      <h1 style={{ marginBottom: 12 }}>Pesanan Berhasil! 🎉</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 16px', fontSize: '1.1rem' }}>Terima kasih telah berbelanja di Zellyn. Pesananmu sedang diproses oleh seller.</p>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>No. Pesanan: <strong>ZLN-{Date.now().toString().slice(-8)}</strong></p>
      <div className="flex-center" style={{ gap: 16 }}>
        <Link to="/orders" className="btn btn-primary">Lihat Pesanan</Link>
        <Link to="/products" className="btn btn-secondary">Lanjut Belanja</Link>
      </div>
    </div>
  );
}
