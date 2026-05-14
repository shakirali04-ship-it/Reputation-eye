// components/Sidebar.tsx
import { useState } from 'react';
import { LOCATIONS, BUSINESS_UNITS } from '@/lib/data';

interface SidebarProps {
  activeLocation: string;
  activeBU: string;
  activeView: string;
  onLocationChange: (id: string) => void;
  onBUChange: (id: string) => void;
  onViewChange: (view: string) => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: '◈' },
  { id: 'locations', label: 'Locations', icon: '⊡' },
  { id: 'advisors', label: 'Advisors', icon: '◉' },
  { id: 'categories', label: 'Categories', icon: '◫' },
  { id: 'trends', label: '6M Trends', icon: '∿' },
  { id: 'escalations', label: 'Escalations', icon: '⚠' },
];

export default function Sidebar({ activeLocation, activeBU, activeView, onLocationChange, onBUChange, onViewChange }: SidebarProps) {
  const [locOpen, setLocOpen] = useState(true);
  const [buOpen, setBuOpen] = useState(true);

  return (
    <aside style={{ width: 228, flexShrink: 0, background: '#070D1A', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, background: 'linear-gradient(135deg, #1E6FE8, #00C2E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ReputationEye
        </div>
        <div style={{ fontSize: 10, color: '#4a5568', textTransform: 'uppercase', letterSpacing: 2, marginTop: 3, fontFamily: 'JetBrains Mono, monospace' }}>
          AI · Dealer Intelligence
        </div>
        <div style={{ marginTop: 10, background: 'rgba(30,111,232,0.1)', border: '1px solid rgba(30,111,232,0.2)', borderRadius: 6, padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} className="pulse-dot" />
          <span style={{ fontSize: 10, color: '#60a5fa', fontFamily: 'JetBrains Mono, monospace' }}>Live · 2m ago</span>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ padding: '14px 12px 8px' }}>
        <div style={{ fontSize: 9, color: '#4a5568', textTransform: 'uppercase', letterSpacing: 1.5, padding: '0 8px', marginBottom: 6, fontFamily: 'JetBrains Mono, monospace' }}>Navigation</div>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => onViewChange(item.id)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
              borderRadius: 8, border: activeView === item.id ? '1px solid rgba(30,111,232,0.3)' : '1px solid transparent',
              background: activeView === item.id ? 'rgba(30,111,232,0.12)' : 'transparent',
              color: activeView === item.id ? '#60a5fa' : '#6b7280', fontSize: 13, cursor: 'pointer',
              marginBottom: 2, textAlign: 'left', transition: 'all 0.15s'
            }}>
            <span style={{ fontSize: 14 }}>{item.icon}</span>
            {item.label}
            {item.id === 'escalations' && (
              <span style={{ marginLeft: 'auto', background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '1px 7px', fontSize: 10 }}>3</span>
            )}
          </button>
        ))}
      </div>

      {/* Location Filter */}
      <div style={{ padding: '8px 12px' }}>
        <button onClick={() => setLocOpen(!locOpen)}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 8px', background: 'none', border: 'none', color: '#4a5568', fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace' }}>
          Location Filter <span>{locOpen ? '▲' : '▼'}</span>
        </button>
        {locOpen && (
          <div>
            <button onClick={() => onLocationChange('all')}
              style={{ width: '100%', padding: '7px 10px', borderRadius: 7, border: activeLocation === 'all' ? '1px solid rgba(0,194,224,0.3)' : '1px solid transparent', background: activeLocation === 'all' ? 'rgba(0,194,224,0.1)' : 'transparent', color: activeLocation === 'all' ? '#22d3ee' : '#6b7280', fontSize: 12, cursor: 'pointer', textAlign: 'left', marginBottom: 2 }}>
              All Locations
            </button>
            {LOCATIONS.map(loc => (
              <button key={loc.id} onClick={() => onLocationChange(loc.id)}
                style={{ width: '100%', padding: '7px 10px', borderRadius: 7, border: activeLocation === loc.id ? '1px solid rgba(0,194,224,0.3)' : '1px solid transparent', background: activeLocation === loc.id ? 'rgba(0,194,224,0.1)' : 'transparent', color: activeLocation === loc.id ? '#22d3ee' : '#6b7280', fontSize: 12, cursor: 'pointer', textAlign: 'left', marginBottom: 2 }}>
                <div style={{ fontWeight: activeLocation === loc.id ? 600 : 400 }}>{loc.name}</div>
                <div style={{ fontSize: 10, opacity: 0.6, marginTop: 1 }}>{loc.city}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BU Filter */}
      <div style={{ padding: '8px 12px' }}>
        <button onClick={() => setBuOpen(!buOpen)}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 8px', background: 'none', border: 'none', color: '#4a5568', fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace' }}>
          Business Unit <span>{buOpen ? '▲' : '▼'}</span>
        </button>
        {buOpen && (
          <div>
            <button onClick={() => onBUChange('all')}
              style={{ width: '100%', padding: '7px 10px', borderRadius: 7, border: activeBU === 'all' ? '1px solid rgba(245,166,35,0.3)' : '1px solid transparent', background: activeBU === 'all' ? 'rgba(245,166,35,0.1)' : 'transparent', color: activeBU === 'all' ? '#fbbf24' : '#6b7280', fontSize: 12, cursor: 'pointer', textAlign: 'left', marginBottom: 2 }}>
              All Divisions
            </button>
            {BUSINESS_UNITS.map(bu => (
              <button key={bu.id} onClick={() => onBUChange(bu.id)}
                style={{ width: '100%', padding: '7px 10px', borderRadius: 7, border: activeBU === bu.id ? `1px solid ${bu.color}33` : '1px solid transparent', background: activeBU === bu.id ? `${bu.color}15` : 'transparent', color: activeBU === bu.id ? bu.color : '#6b7280', fontSize: 12, cursor: 'pointer', textAlign: 'left', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 7 }}>
                <span>{bu.icon}</span>{bu.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 'auto', padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 10, color: '#374151', fontFamily: 'JetBrains Mono, monospace' }}>
        Powered by BroaddCast · v2.0
      </div>
    </aside>
  );
}
