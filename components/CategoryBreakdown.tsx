// components/CategoryBreakdown.tsx
import { MonthData, POSITIVE_CATEGORIES, NEGATIVE_CATEGORIES } from '@/lib/data';

interface Props {
  data: MonthData;
  buId?: string;
}

export default function CategoryBreakdown({ data, buId }: Props) {
  const posCats = buId && buId !== 'all'
    ? POSITIVE_CATEGORIES.filter(c => c.bUs.includes(buId))
    : POSITIVE_CATEGORIES;
  const negCats = buId && buId !== 'all'
    ? NEGATIVE_CATEGORIES.filter(c => c.bUs.includes(buId))
    : NEGATIVE_CATEGORIES;

  const topPos = [...posCats]
    .map(c => ({ ...c, count: data.positiveBreakdown[c.id] || 0 }))
    .sort((a, b) => b.count - a.count).slice(0, 6);

  const topNeg = [...negCats]
    .map(c => ({ ...c, count: data.negativeBreakdown[c.id] || 0 }))
    .sort((a, b) => b.count - a.count).slice(0, 6);

  const maxPos = Math.max(...topPos.map(c => c.count), 1);
  const maxNeg = Math.max(...topNeg.map(c => c.count), 1);

  return (
    <div style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#4b5563' }}>◫</span> Review Category Breakdown
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ fontSize: 10, background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 20, padding: '2px 10px' }}>+{data.positive} positive</span>
          <span style={{ fontSize: 10, background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 20, padding: '2px 10px' }}>−{data.negative} negative</span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {/* Positive */}
        <div style={{ padding: '16px 18px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 11, color: '#4ade80', textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span>✓</span> Positive Mentions
          </div>
          {topPos.map((cat, i) => (
            <div key={cat.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: '#d1d5db' }}>{cat.label}</span>
                <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: '#4ade80' }}>{cat.count}</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(cat.count / maxPos) * 100}%`, background: 'linear-gradient(90deg, #16a34a, #22c55e)', borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
        {/* Negative */}
        <div style={{ padding: '16px 18px' }}>
          <div style={{ fontSize: 11, color: '#f87171', textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span>✗</span> Negative Mentions
          </div>
          {topNeg.map((cat, i) => (
            <div key={cat.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: '#d1d5db' }}>{cat.label}</span>
                <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: '#f87171' }}>{cat.count}</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(cat.count / maxNeg) * 100}%`, background: 'linear-gradient(90deg, #b91c1c, #ef4444)', borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
