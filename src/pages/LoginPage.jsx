import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const nav = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, pass);
      if (user.role === 'admin') nav('/admin/dashboard');
      else if (user.role === 'seller') nav('/seller/dashboard');
      else nav('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h1>Masuk</h1>
        <p className="subtitle">Selamat datang kembali di Zellyn ✨</p>
        {error && <div style={{ padding: 12, background: 'rgba(231,76,60,0.15)', color: 'var(--red)', borderRadius: 'var(--radius-sm)', marginBottom: 16, fontSize: '0.9rem' }}>{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input className="form-input" type="email" placeholder="nama@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-input" type="password" placeholder="Masukkan password" value={pass} onChange={e => setPass(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>{loading ? 'Memproses...' : 'Masuk'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Belum punya akun? <Link to="/register">Daftar Sekarang</Link>
        </p>
        <div style={{ marginTop: 20, padding: 16, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <strong>Demo Login:</strong><br/>
          Admin: admin@zellyn.com / admin123<br/>
          Seller: seller@zellyn.com / seller123<br/>
          Buyer: anisa@zellyn.com / buyer123
        </div>
      </div>
    </div>
  );
}
