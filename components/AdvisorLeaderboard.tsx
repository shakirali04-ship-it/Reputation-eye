// components/AdvisorLeaderboard.tsx
import { AdvisorData, BUSINESS_UNITS } from '@/lib/data';

interface Props {
  advisors: AdvisorData[];
  title?: string;
  filterBU?: string;
}

const BU_COLORS: Record<string, string> = {
  arena: '#1E6FE8', nexa: '#8B5CF6', service: '#F97316', truevalue: '#22C55E'
};

const INITIALS = (name: string) => name.split(' ').map(w => w[0]).join('').slice(0, 2);

export default function AdvisorLeaderboard({ advisors, title = 'Advisor Sentiment Leaderboard', filterBU }: Props) {
  const filtered = filterBU && filterBU !== 'all' ? advisors.filter(a => a.buId === filterBU) : advisors;
  const sorted = [...filtered].sort((a, b) => b.positivePct - a.positivePct).slice(0, 10);

  return (
    <div style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#4b5563' }}>◉</span> {title}
        </div>
        <span style={{ fontSize: 10, background: 'rgba(168,85,247,0.12)', color: '#c084fc', border: '1px solid rgba(168,85,247,0.25)', borderRadius: 20, padding: '2px 10px', fontFamily: 'JetBrains Mono, monospace' }}>AI-extracted</span>
      </div>
      <div style={{ padding: '12px 16px' }}>
        {sorted.map((advisor, i) => {
          const color = BU_COLORS[advisor.buId] || '#1E6FE8';
          const bu = BUSINESS_UNITS.find(b => b.id === advisor.buId);
          const isTop = i === 0;
          const isConcern = advisor.positivePct < 40;
          return (
            <div key={`${advisor.name}-${advisor.locationId}`}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: i < sorted.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div style={{ width: 20, fontSize: 10, color: '#4b5563', fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', flexShrink: 0 }}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
              </div>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: `${color}20`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, fontFamily: 'Syne, sans-serif', flexShrink: 0 }}>
                {INITIALS(advisor.name)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'flex', alignItems: 'center', gap: 5 }}>
                  {advisor.name}
                  {isTop && <span style={{ fontSize: 9, background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 10, padding: '1px 6px' }}>TOP</span>}
                  {isConcern && <span style={{ fontSize: 9, background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 10, padding: '1px 6px' }}>NEEDS COACHING</span>}
                </div>
                <div style={{ fontSize: 10, color: '#4b5563', marginTop: 1, display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ color }}>{bu?.icon} {bu?.name}</span>
                  <span>· {advisor.mentions} mentions</span>
                  {advisor.trend !== 0 && (
                    <span style={{ color: advisor.trend > 0 ? '#4ade80' : '#f87171' }}>
                      {advisor.trend > 0 ? `+${advisor.trend}%` : `${advisor.trend}%`} MoM
                    </span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                <div style={{ width: 90, height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${advisor.positivePct}%`, background: advisor.positivePct > 70 ? '#22c55e' : advisor.positivePct > 45 ? '#f5a623' : '#ef4444', borderRadius: 3, transition: 'width 0.5s' }} />
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: advisor.positivePct > 70 ? '#4ade80' : advisor.positivePct > 45 ? '#fbbf24' : '#f87171', fontWeight: 600 }}>
                  {advisor.positivePct}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
