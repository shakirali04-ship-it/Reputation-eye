// components/LocationGrid.tsx
import { LOCATIONS, BUSINESS_UNITS, ALL_DATA, aggregateMonths, MONTHS } from '@/lib/data';

interface Props {
  activeBU: string;
}

const BU_COLORS: Record<string, string> = {
  arena: '#1E6FE8', nexa: '#8B5CF6', service: '#F97316', truevalue: '#22C55E'
};

export default function LocationGrid({ activeBU }: Props) {
  return (
    <div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ color: '#4b5563' }}>⊡</span> Location-wise Performance
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
        {LOCATIONS.map(loc => {
          const locData = ALL_DATA.filter(d => d.locationId === loc.id && (activeBU === 'all' || d.buId === activeBU));
          const months = aggregateMonths(locData);
          const current = months[months.length - 1];
          const prev = months[months.length - 2];
          const positivePct = current.totalReviews > 0 ? Math.round((current.positive / current.totalReviews) * 100) : 0;
          const prevPct = prev.totalReviews > 0 ? Math.round((prev.positive / prev.totalReviews) * 100) : 0;
          const trend = positivePct - prevPct;

          const buBreakdown = activeBU === 'all'
            ? BUSINESS_UNITS.map(bu => {
                const buData = ALL_DATA.find(d => d.locationId === loc.id && d.buId === bu.id);
                const buMonths = buData ? buData.months : [];
                const curr = buMonths[buMonths.length - 1];
                return { bu, reviews: curr?.totalReviews || 0, rating: curr?.avgRating || 0 };
              })
            : [];

          return (
            <div key={loc.id} style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
              {/* Header */}
              <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15 }}>{loc.name}</div>
                  <div style={{ fontSize: 11, color: '#4b5563', marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>{loc.city}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, color: positivePct >= 70 ? '#22c55e' : positivePct >= 50 ? '#f5a623' : '#ef4444', lineHeight: 1 }}>
                    {positivePct}%
                  </div>
                  <div style={{ fontSize: 10, color: trend >= 0 ? '#4ade80' : '#f87171', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>
                    {trend >= 0 ? `+${trend}` : trend}% MoM
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ padding: '12px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#60a5fa' }}>{current.totalReviews}</div>
                  <div style={{ fontSize: 10, color: '#4b5563' }}>Reviews</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#f5a623' }}>{current.avgRating}</div>
                  <div style={{ fontSize: 10, color: '#4b5563' }}>Avg Rating</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#f87171' }}>{current.negative}</div>
                  <div style={{ fontSize: 10, color: '#4b5563' }}>Complaints</div>
                </div>
              </div>

              {/* Mini bars */}
              <div style={{ padding: '10px 18px 14px' }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  <div style={{ flex: current.positive, height: 6, background: '#22c55e', borderRadius: 3 }} />
                  <div style={{ flex: current.negative, height: 6, background: '#ef4444', borderRadius: 3 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#4b5563', fontFamily: 'JetBrains Mono, monospace' }}>
                  <span style={{ color: '#4ade80' }}>+{current.positive} positive</span>
                  <span style={{ color: '#f87171' }}>−{current.negative} negative</span>
                </div>

                {/* BU breakdown in all mode */}
                {activeBU === 'all' && (
                  <div style={{ marginTop: 10, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {buBreakdown.map(({ bu, reviews }) => (
                      <span key={bu.id} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 10, background: `${BU_COLORS[bu.id]}15`, color: BU_COLORS[bu.id], border: `1px solid ${BU_COLORS[bu.id]}30` }}>
                        {bu.icon} {reviews}r
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
