import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Camera } from 'lucide-react';

export default function SellerRegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ storeName: '', type: '', name: '', phone: '', address: '' });
  const nav = useNavigate();
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const steps = [{ n: 1, l: 'Data Bisnis' }, { n: 2, l: 'Dokumen' }, { n: 3, l: 'Verifikasi' }, { n: 4, l: 'Selesai' }];

  return (
    <div className="page container fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 8 }}>Daftar Seller Zellyn</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: 32 }}>Verifikasi hanya 2 hari kerja. Tanpa biaya pendaftaran!</p>
      <div className="steps">
        {steps.map((s, i) => (
          <div key={s.n} className="flex-center" style={{ gap: 0 }}>
            <div className={`step ${step >= s.n ? (step > s.n ? 'done' : 'active') : ''}`}>
              <div className="step-num">{step > s.n ? '✓' : s.n}</div>
              <span className="step-label">{s.l}</span>
            </div>
            {i < steps.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>
      <div className="card">
        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: 20 }}>Data Bisnis</h3>
            <div className="form-group"><label>Nama Toko</label><input className="form-input" placeholder="Nama toko Anda" value={form.storeName} onChange={e => set('storeName', e.target.value)} /></div>
            <div className="form-group"><label>Tipe Seller</label>
              <select className="form-input" value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="">Pilih Tipe</option><option value="brand">Brand Owner / Produsen</option><option value="distributor">Distributor Resmi</option><option value="reseller">Reseller</option>
              </select>
            </div>
            <div className="form-group"><label>Nama Penanggung Jawab</label><input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} /></div>
            <div className="form-group"><label>No. HP</label><input className="form-input" value={form.phone} onChange={e => set('phone', e.target.value)} /></div>
            <div className="form-group"><label>Alamat Bisnis</label><textarea className="form-input" value={form.address} onChange={e => set('address', e.target.value)} /></div>
            <button className="btn btn-primary btn-block" onClick={() => setStep(2)}>Selanjutnya →</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <h3 style={{ marginBottom: 20 }}>Upload Dokumen</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.9rem' }}>Upload dokumen berikut untuk verifikasi. Pastikan foto jelas dan valid.</p>
            {['KTP Pemilik', 'NPWP', 'Selfie dengan KTP', 'NIB / SIUP', 'Izin Produksi BPOM (jika Brand)'].map((doc, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: 8, border: '1px dashed var(--border)' }}>
                {i === 2 ? <Camera size={20} color="var(--accent-light)" /> : <FileText size={20} color="var(--accent-light)" />}
                <span style={{ flex: 1 }}>{doc}</span>
                <label className="btn btn-sm btn-secondary" style={{ cursor: 'pointer' }}><Upload size={14} /> Upload<input type="file" hidden /></label>
              </div>
            ))}
            <div className="flex-between" style={{ marginTop: 20 }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>← Kembali</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Selanjutnya →</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ marginBottom: 20 }}>Biaya Verifikasi</h3>
            <div style={{ padding: 24, background: 'var(--bg-secondary)', borderRadius: 'var(--radius)', marginBottom: 20 }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>Biaya verifikasi (simbolis)</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'var(--font-main)', color: 'var(--accent-light)' }}>Rp 1.000</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 8 }}>Untuk validasi metode pembayaran aktif. Bukan biaya pendaftaran.</p>
            </div>
            <div className="flex-center" style={{ gap: 12 }}>
              <button className="btn btn-secondary" onClick={() => setStep(2)}>← Kembali</button>
              <button className="btn btn-primary btn-lg" onClick={() => setStep(4)}>Bayar & Kirim Pengajuan</button>
            </div>
          </div>
        )}
        {step === 4 && (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
            <h2 style={{ marginBottom: 12 }}>Pengajuan Terkirim!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>Tim Zellyn akan mereview dokumen Anda dalam waktu <strong>2 hari kerja</strong>.</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '0.9rem' }}>Anda akan menerima notifikasi email & push saat status verifikasi berubah.</p>
            <button className="btn btn-primary" onClick={() => nav('/seller/verification')}>Cek Status Verifikasi</button>
          </div>
        )}
      </div>
    </div>
  );
}
