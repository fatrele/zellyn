import { ShieldCheck, Clock, FileSearch, CheckCircle } from 'lucide-react';

export default function SellerVerificationStatusPage() {
  const status = 'in_review'; // Demo status
  const steps = [
    { key: 'pending', label: 'Dokumen Diterima', icon: <FileSearch size={14} />, date: '19 Apr 2026, 10:30' },
    { key: 'in_review', label: 'Sedang Direview', icon: <Clock size={14} />, date: '20 Apr 2026, 09:00' },
    { key: 'approved', label: 'Verifikasi Selesai', icon: <CheckCircle size={14} />, date: null },
  ];
  const currentIdx = steps.findIndex(s => s.key === status);

  return (
    <div className="page container fade-in" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1>Status Verifikasi</h1>
        <p style={{ color: 'var(--text-muted)' }}>SLA: Maksimal 2 hari kerja</p>
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(168,85,247,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <ShieldCheck size={40} color="var(--purple-light)" />
          </div>
          <span className="badge badge-pending" style={{ fontSize: '0.9rem', padding: '8px 20px' }}>🔍 Sedang Direview</span>
        </div>
        <div className="timeline">
          {steps.map((s, i) => (
            <div key={s.key} className="timeline-item">
              <div className={`timeline-dot ${i < currentIdx ? 'done' : i === currentIdx ? 'active' : 'waiting'}`}>{s.icon}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{s.label}</div>
                {s.date && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.date}</div>}
                {i === currentIdx && <div style={{ fontSize: '0.85rem', color: 'var(--purple-light)', marginTop: 4 }}>Tim kami sedang memverifikasi dokumen Anda...</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <h4 style={{ marginBottom: 12 }}>Dokumen yang Disubmit</h4>
        {['KTP Pemilik ✅', 'NPWP ✅', 'Selfie dengan KTP ✅', 'NIB / SIUP ✅', 'Izin BPOM ✅'].map((doc, i) => (
          <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{doc}</div>
        ))}
      </div>
    </div>
  );
}
