import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useApp();
  const nav = useNavigate();
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      nav('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h1>Daftar</h1>
        <p className="subtitle">Buat akun Zellyn gratis ✨</p>
        {error && <div style={{ padding: 12, background: 'rgba(231,76,60,0.15)', color: 'var(--red)', borderRadius: 'var(--radius-sm)', marginBottom: 16, fontSize: '0.9rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Nama Lengkap</label><input className="form-input" placeholder="Nama lengkap" value={form.name} onChange={e => set('name', e.target.value)} required /></div>
          <div className="form-group"><label>Email</label><input className="form-input" type="email" placeholder="nama@email.com" value={form.email} onChange={e => set('email', e.target.value)} required /></div>
          <div className="form-group"><label>No. HP</label><input className="form-input" type="tel" placeholder="08xxxxxxxxxx" value={form.phone} onChange={e => set('phone', e.target.value)} /></div>
          <div className="form-group"><label>Password</label><input className="form-input" type="password" placeholder="Min. 6 karakter" value={form.password} onChange={e => set('password', e.target.value)} required minLength={6} /></div>
          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>{loading ? 'Memproses...' : 'Daftar'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </p>
      </div>
    </div>
  );
}
