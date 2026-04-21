import { useState } from 'react';
import { quizQuestions, products } from '../data/mockData';
import ProductCard from '../components/ProductCard';

export default function BeautyQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const handleSelect = (qId, opt) => {
    setAnswers({ ...answers, [qId]: opt });
    if (step < quizQuestions.length - 1) setTimeout(() => setStep(step + 1), 300);
    else setTimeout(() => setDone(true), 300);
  };

  const recommended = products.filter(p => p.category === 'Skincare').slice(0, 4);

  if (done) return (
    <div className="page container fade-in">
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h1 style={{ marginBottom: 8 }}>Hasil Beauty Quiz ✨</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>Berdasarkan jawabanmu, berikut produk yang kami rekomendasikan:</p>
        <div className="card" style={{ maxWidth: 400, margin: '24px auto', textAlign: 'left' }}>
          <h4 style={{ marginBottom: 8 }}>Profil Kulitmu:</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Jenis kulit: <strong>Kombinasi</strong></p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Concern utama: <strong>Pori-pori & minyak berlebih</strong></p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Sensitivitas: <strong>Sedang</strong></p>
        </div>
      </div>
      <h2 style={{ marginBottom: 20 }}>Produk Rekomendasi Untukmu 💕</h2>
      <div className="grid-4">{recommended.map(p => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );

  const q = quizQuestions[step];

  return (
    <div className="page fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h1 style={{ marginBottom: 8 }}>Beauty Quiz 💄</h1>
        <p style={{ color: 'var(--text-muted)' }}>Temukan produk yang tepat untuk kulitmu</p>
      </div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          {quizQuestions.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? 'var(--accent)' : 'var(--border)', transition: 'var(--transition)' }} />
          ))}
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}>Pertanyaan {step + 1} dari {quizQuestions.length}</p>
        <h2 style={{ marginBottom: 24, fontSize: '1.3rem' }}>{q.question}</h2>
        {q.options.map((opt, i) => (
          <div key={i} className={`quiz-option ${answers[q.id] === opt ? 'selected' : ''}`} onClick={() => handleSelect(q.id, opt)}>
            {opt}
          </div>
        ))}
      </div>
      {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>← Sebelumnya</button>}
    </div>
  );
}
