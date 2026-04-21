import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Eye, FileText, Info } from 'lucide-react';
import { api } from '../../api';

const statusMap = { pending: { l: 'Pending', c: 'badge-pending' }, in_review: { l: 'In Review', c: 'badge-bpom' }, need_info: { l: 'Butuh Info', c: 'badge-pending' }, approved: { l: 'Approved', c: 'badge-approved' }, rejected: { l: 'Rejected', c: 'badge-rejected' }, suspended: { l: 'Suspended', c: 'badge-rejected' } };

export default function AdminVerificationPage() {
  const [queue, setQueue] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); api.getVerificationQueue(filter).then(data => { setQueue(data); setLoading(false); }).catch(() => setLoading(false)); };
  useEffect(load, [filter]);

  const handleApprove = async (id) => { await api.approveSeller(id, notes); setNotes(''); load(); setSelected(null); };
  const handleReject = async (id) => { if (!notes) { alert('Alasan penolakan wajib diisi'); return; } await api.rejectSeller(id, notes); setNotes(''); load(); setSelected(null); };
  const handleNeedInfo = async (id) => { await api.needInfoSeller(id, notes); setNotes(''); load(); setSelected(null); };

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: 20 }}>Verifikasi Seller</h2>
      <div className="tabs" style={{ marginBottom: 20 }}>
        {[['','Semua'],['pending','Pending'],['in_review','In Review'],['need_info','Butuh Info'],['approved','Approved'],['rejected','Rejected']].map(([k,l]) => (
          <button key={k} className={`tab ${filter===k?'active':''}`} onClick={()=>setFilter(k)}>{l}</button>
        ))}
      </div>
      {loading ? <p style={{ color: 'var(--text-muted)' }}>Memuat...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: 20 }}>
          <div className="card">
            <div className="table-wrap"><table>
              <thead><tr><th>Seller</th><th>Tipe</th><th>Tanggal</th><th>Dokumen</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>{queue.map(v => (
                <tr key={v.id}>
                  <td><div style={{ fontWeight: 500 }}>{v.store_name}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{v.owner_email}</div></td>
                  <td style={{ fontSize: '0.85rem' }}>{v.type}</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(v.created_at).toLocaleDateString('id-ID')}</td>
                  <td>{v.docs?.length || 0} file</td>
                  <td><span className={`badge ${statusMap[v.status]?.c}`}>{statusMap[v.status]?.l}</span></td>
                  <td><div className="flex-gap">
                    <button className="btn btn-sm btn-secondary" onClick={()=>setSelected(v)}><Eye size={14} /></button>
                    {['pending','in_review','need_info'].includes(v.status) && <>
                      <button className="btn btn-sm btn-success" onClick={()=>handleApprove(v.id)}><CheckCircle size={14} /></button>
                      <button className="btn btn-sm btn-danger" onClick={()=>handleReject(v.id)}><XCircle size={14} /></button>
                    </>}
                  </div></td>
                </tr>
              ))}</tbody>
            </table></div>
          </div>
          {selected && (
            <div className="card">
              <div className="flex-between" style={{ marginBottom: 16 }}><h3>{selected.store_name}</h3><button className="btn btn-sm btn-secondary" onClick={()=>setSelected(null)}>✕</button></div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 4 }}>Pemilik: <strong style={{color:'var(--text-primary)'}}>{selected.owner_name}</strong></div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 4 }}>Email: {selected.owner_email}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 12 }}>Tipe: {selected.type}</div>
              <h4 style={{ marginBottom: 8, fontSize: '0.9rem' }}>Dokumen ({selected.docs?.length || 0}):</h4>
              {selected.docs?.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: 4, fontSize: '0.85rem' }}>
                  <FileText size={14} color="var(--accent-light)" /><span style={{flex:1}}>{d.doc_type}</span><span className={`badge ${statusMap[d.status]?.c || 'badge-pending'}`}>{d.status}</span>
                </div>
              ))}
              {selected.logs?.length > 0 && <><h4 style={{ margin: '16px 0 8px', fontSize: '0.9rem' }}>Audit Trail:</h4>
              {selected.logs.map((l, i) => (
                <div key={i} style={{ fontSize: '0.8rem', padding: '6px 0', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}><strong>{l.action}</strong> oleh {l.admin_name} — {l.notes}</div>
              ))}</>}
              <div className="form-group" style={{ marginTop: 16 }}><label>Catatan</label><textarea className="form-input" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Tulis catatan..." rows={3} /></div>
              {['pending','in_review','need_info'].includes(selected.status) && (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-success btn-sm" style={{flex:1}} onClick={()=>handleApprove(selected.id)}>✓ Approve</button>
                  <button className="btn btn-secondary btn-sm" style={{flex:1}} onClick={()=>handleNeedInfo(selected.id)}><Info size={14} /> Need Info</button>
                  <button className="btn btn-danger btn-sm" style={{flex:1}} onClick={()=>handleReject(selected.id)}>✕ Reject</button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
