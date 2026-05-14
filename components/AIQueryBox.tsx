// components/AIQueryBox.tsx
import { useState } from 'react';

interface Props {
  contextData: object;
}

const QUICK_QUESTIONS = [
  'Which location needs urgent attention?',
  'Top complaint category this month?',
  'Which advisor should get an award?',
  'What is causing service rating drop?',
  'Sales vs Service sentiment comparison?',
];

export default function AIQueryBox({ contextData }: Props) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async (q?: string) => {
    const query = q || question;
    if (!query.trim()) return;
    setLoading(true);
    setAnswer('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, context: contextData }),
      });
      const data = await res.json();
      setAnswer(data.text || 'No response.');
    } catch {
      setAnswer('Error connecting to AI. Check ANTHROPIC_API_KEY in environment variables.');
    }
    setLoading(false);
  };

  return (
    <div style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#00C2E0' }}>✦</span> Ask ReputationEye AI
        </div>
        <span style={{ fontSize: 10, background: 'rgba(0,194,224,0.1)', color: '#22d3ee', border: '1px solid rgba(0,194,224,0.2)', borderRadius: 20, padding: '2px 10px', marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace' }}>GPT-powered</span>
      </div>
      <div style={{ padding: '14px 18px' }}>
        {/* Quick questions */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {QUICK_QUESTIONS.map(q => (
            <button key={q} onClick={() => { setQuestion(q); ask(q); }}
              style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.04)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = 'rgba(30,111,232,0.15)'; (e.target as HTMLButtonElement).style.color = '#60a5fa'; }}
              onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'; (e.target as HTMLButtonElement).style.color = '#9ca3af'; }}>
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && ask()}
            placeholder="Ask anything about your dealership reviews, advisors, or locations..."
            style={{ flex: 1, background: '#132038', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 14px', color: '#f0ede8', fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif' }}
          />
          <button onClick={() => ask()} disabled={loading}
            style={{ background: 'linear-gradient(135deg, #1E6FE8, #0D5BC9)', color: 'white', border: 'none', borderRadius: 10, padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.5 : 1, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
            {loading ? <span style={{ display: 'inline-block', width: 14, height: 14, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> : '✦'}
            {loading ? 'Analyzing...' : 'Ask AI'}
          </button>
        </div>

        {/* Answer */}
        {(answer || loading) && (
          <div style={{ marginTop: 12, background: 'rgba(0,194,224,0.05)', border: '1px solid rgba(0,194,224,0.15)', borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontSize: 10, color: '#22d3ee', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>✦ ReputationEye AI</div>
            {loading
              ? <div style={{ fontSize: 13, color: '#6b7280' }}>Analyzing review data<span className="typing-cursor" /></div>
              : <div style={{ fontSize: 13, color: '#d1d5db', lineHeight: 1.7 }}>{answer}</div>
            }
          </div>
        )}
      </div>
    </div>
  );
}
