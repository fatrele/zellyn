import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api';

const categories = ['Skincare', 'Makeup', 'Haircare', 'Bodycare', 'Fragrance', 'Tools', 'Supplement'];

export default function SellerAddProductPage() {
  const [form, setForm] = useState({ name: '', category: '', price: '', original_price: '', description: '', ingredients: '', bpom_number: '', halal: false, image: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const nav = useNavigate();
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await api.createProduct({ ...form, price: parseInt(form.price), original_price: form.original_price ? parseInt(form.original_price) : null });
      nav('/seller/products');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Tambah Produk Baru</h2>
      {error && <div style={{ padding: 12, background: 'rgba(231,76,60,0.15)', color: 'var(--red)', borderRadius: 8, marginBottom: 16 }}>{error}</div>}
      <form onSubmit={handleSubmit} className="card">
        <div className="grid-2">
          <div className="form-group"><label>Nama Produk *</label><input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} required /></div>
          <div className="form-group"><label>Kategori *</label><select className="form-input" value={form.category} onChange={e => set('category', e.target.value)} required><option value="">Pilih</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
        </div>
        <div className="grid-2">
          <div className="form-group"><label>Harga (Rp) *</label><input className="form-input" type="number" value={form.price} onChange={e => set('price', e.target.value)} required /></div>
          <div className="form-group"><label>Harga Coret</label><input className="form-input" type="number" value={form.original_price} onChange={e => set('original_price', e.target.value)} /></div>
        </div>
        <div className="form-group"><label>Nomor BPOM * (Wajib)</label><input className="form-input" value={form.bpom_number} onChange={e => set('bpom_number', e.target.value)} required style={{ borderColor: 'var(--accent)' }} /></div>
        <div className="form-group"><label>URL Gambar Produk</label><input className="form-input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://..." /></div>
        <div className="form-group"><label>Deskripsi *</label><textarea className="form-input" value={form.description} onChange={e => set('description', e.target.value)} required /></div>
        <div className="form-group"><label>Ingredients</label><textarea className="form-input" value={form.ingredients} onChange={e => set('ingredients', e.target.value)} /></div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, cursor: 'pointer' }}><input type="checkbox" checked={form.halal} onChange={e => set('halal', e.target.checked)} style={{ accentColor: 'var(--accent)' }} /> Produk Halal</label>
        <div style={{ padding: 16, background: 'rgba(232,67,147,0.08)', borderRadius: 'var(--radius-sm)', marginBottom: 20, fontSize: '0.85rem', color: 'var(--accent-light)' }}>⚠️ Nomor BPOM wajib. Tim Zellyn akan memverifikasi via cekbpom.pom.go.id sebelum produk tayang.</div>
        <div className="flex-between">
          <button type="button" className="btn btn-secondary" onClick={() => nav('/seller/products')}>Batal</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan Produk'}</button>
        </div>
      </form>
    </div>
  );
}
