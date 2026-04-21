import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { api, formatPrice } from '../../api';

export default function SellerProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { api.getSellerProducts().then(setProducts).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('Yakin hapus produk ini?')) return;
    await api.deleteProduct(id);
    load();
  };

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Memuat...</p>;

  return (
    <div className="fade-in">
      <div className="flex-between" style={{ marginBottom: 20 }}>
        <h2>Produk Saya ({products.length})</h2>
        <Link to="/seller/add-product" className="btn btn-primary btn-sm"><Plus size={16} /> Tambah Produk</Link>
      </div>
      <div className="card"><div className="table-wrap"><table>
        <thead><tr><th>Produk</th><th>Harga</th><th>BPOM</th><th>Status</th><th>Terjual</th><th>Aksi</th></tr></thead>
        <tbody>{products.map(p => (
          <tr key={p.id}>
            <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src={p.image || 'https://picsum.photos/44'} alt="" style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover' }} />
              <div><div style={{ fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.category}</div></div>
            </td>
            <td>{formatPrice(p.price)}</td>
            <td>{p.bpom_number ? <span className="badge badge-bpom">✓</span> : '—'}</td>
            <td><span className={`badge ${p.status==='active'?'badge-approved':p.status==='pending'?'badge-pending':'badge-rejected'}`}>{p.status}</span></td>
            <td>{p.sold}</td>
            <td><div className="flex-gap"><button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}><Trash2 size={14} /></button></div></td>
          </tr>
        ))}</tbody>
      </table></div></div>
    </div>
  );
}
