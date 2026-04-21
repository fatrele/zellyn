import { useState, useEffect } from 'react';
import { Search, Ban, CheckCircle } from 'lucide-react';
import { api } from '../../api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); api.getUsers(roleFilter, search).then(data => { setUsers(data); setLoading(false); }).catch(() => setLoading(false)); };
  useEffect(load, [roleFilter]);

  const handleSearch = (e) => { e.preventDefault(); load(); };
  const toggleBan = async (id) => { await api.toggleBanUser(id); load(); };

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Manajemen User</h2>
      <div className="flex-between" style={{ marginBottom: 16 }}>
        <form onSubmit={handleSearch} style={{ position: 'relative', width: 300 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input" placeholder="Cari user..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
        </form>
        <div className="flex-gap">
          {[['','Semua'],['buyer','Buyer'],['seller','Seller']].map(([k,l]) => (
            <button key={k} className={`btn btn-sm ${roleFilter===k?'btn-primary':'btn-secondary'}`} onClick={()=>setRoleFilter(k)}>{l}</button>
          ))}
        </div>
      </div>
      {loading ? <p style={{ color: 'var(--text-muted)' }}>Memuat...</p> : (
        <div className="card"><div className="table-wrap"><table>
          <thead><tr><th>User</th><th>Role</th><th>Joined</th><th>Aksi</th></tr></thead>
          <tbody>{users.map(u => (
            <tr key={u.id}>
              <td><div style={{ fontWeight: 500 }}>{u.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.email}</div></td>
              <td><span className="badge" style={{ background: u.role==='seller'?'rgba(168,85,247,0.15)':u.role==='admin'?'rgba(245,200,66,0.15)':'rgba(232,67,147,0.15)', color: u.role==='seller'?'var(--purple-light)':u.role==='admin'?'var(--gold)':'var(--accent-light)' }}>{u.role}</span></td>
              <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(u.created_at).toLocaleDateString('id-ID')}</td>
              <td>{u.role !== 'admin' && <button className="btn btn-sm btn-danger" onClick={() => toggleBan(u.id)}><Ban size={14} /></button>}</td>
            </tr>
          ))}</tbody>
        </table></div></div>
      )}
    </div>
  );
}
