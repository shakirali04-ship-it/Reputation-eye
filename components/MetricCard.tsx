// components/MetricCard.tsx
interface MetricCardProps {
  label: string;
  value: string | number;
  delta?: string;
  deltaPositive?: boolean;
  color?: string;
  sub?: string;
}

export default function MetricCard({ label, value, delta, deltaPositive, color = '#1E6FE8', sub }: MetricCardProps) {
  return (
    <div style={{
      background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14, padding: '18px 20px', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: color }} />
      <div style={{ fontSize: 10, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1.2, fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>{label}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 34, color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#4b5563', marginTop: 4 }}>{sub}</div>}
      {delta && (
        <div style={{ marginTop: 8, fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, color: deltaPositive ? '#4ade80' : '#f87171' }}>
          <span>{deltaPositive ? '↑' : '↓'}</span> {delta}
        </div>
      )}
    </div>
  );
}
