// components/ReportModal.tsx
import { useState } from 'react';

interface ReportData {
  headline: string;
  score: number;
  scoreChange: number;
  topWins: string[];
  topIssues: string[];
  advisorStar: string;
  advisorConcern: string;
  locationStar: string;
  locationConcern: string;
  recommendations: string[];
  urgentEscalations: string[];
}

interface Props {
  onClose: () => void;
  contextData: object;
}

export default function ReportModal({ onClose, contextData }: Props) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ReportData | null>(null);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context: contextData }),
      });
      const data = await res.json();
      setReport(data);
      setGenerated(true);
    } catch {
      setReport(null);
    }
    setLoading(false);
  };

  const printReport = () => window.print();

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18, width: '100%', maxWidth: 760, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: '#0D1829', zIndex: 1 }}>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, background: 'linear-gradient(135deg, #1E6FE8, #00C2E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Monthly Executive Report
            </div>
            <div style={{ fontSize: 11, color: '#4b5563', fontFamily: 'JetBrains Mono, monospace', marginTop: 3 }}>
              Current month vs last 3 months · AI-generated
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {generated && (
              <button onClick={printReport} style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '7px 14px', fontSize: 12, cursor: 'pointer' }}>
                ⬇ Download PDF
              </button>
            )}
            <button onClick={onClose} style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '7px 14px', fontSize: 12, cursor: 'pointer' }}>
              ✕ Close
            </button>
          </div>
        </div>

        <div style={{ padding: '24px 28px' }}>
          {!generated && !loading && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Generate AI Monthly Report</div>
              <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 28, lineHeight: 1.6 }}>
                Compares current month performance vs last 3 months.<br/>
                Includes advisor highlights, location rankings, escalations & recommendations.<br/>
                Built for MD / CEO / GM review.
              </div>
              <button onClick={generate} style={{ background: 'linear-gradient(135deg, #1E6FE8, #0D5BC9)', color: 'white', border: 'none', borderRadius: 12, padding: '14px 32px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Syne, sans-serif', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                ✦ Generate Report with AI
              </button>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ width: 40, height: 40, border: '3px solid rgba(255,255,255,0.1)', borderTopColor: '#1E6FE8', borderRadius: '50%', margin: '0 auto 20px', animation: 'spin 1s linear infinite' }} />
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, color: '#9ca3af' }}>AI analyzing 6 months of data...</div>
            </div>
          )}

          {report && !loading && (
            <div className="fade-in">
              {/* Headline */}
              <div style={{ background: 'rgba(30,111,232,0.08)', border: '1px solid rgba(30,111,232,0.2)', borderRadius: 12, padding: '16px 20px', marginBottom: 20 }}>
                <div style={{ fontSize: 10, color: '#60a5fa', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Executive Summary</div>
                <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.6 }}>{report.headline}</div>
              </div>

              {/* Score */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
                <div style={{ background: '#132038', borderRadius: 12, padding: '16px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 38, color: report.score >= 70 ? '#22c55e' : report.score >= 50 ? '#f5a623' : '#ef4444' }}>{report.score}</div>
                  <div style={{ fontSize: 11, color: '#4b5563' }}>Reputation Score</div>
                  <div style={{ fontSize: 11, color: report.scoreChange >= 0 ? '#4ade80' : '#f87171', marginTop: 3, fontFamily: 'JetBrains Mono, monospace' }}>{report.scoreChange >= 0 ? '+' : ''}{report.scoreChange} vs avg</div>
                </div>
                <div style={{ background: '#132038', borderRadius: 12, padding: '14px' }}>
                  <div style={{ fontSize: 10, color: '#4ade80', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', marginBottom: 8 }}>⭐ Star Advisor</div>
                  <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.advisorStar}</div>
                </div>
                <div style={{ background: '#132038', borderRadius: 12, padding: '14px' }}>
                  <div style={{ fontSize: 10, color: '#f87171', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', marginBottom: 8 }}>⚠ Needs Coaching</div>
                  <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.advisorConcern}</div>
                </div>
              </div>

              {/* Wins + Issues */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#4ade80', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>✓ Top Wins This Month</div>
                  {report.topWins?.map((win, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 13, lineHeight: 1.5, color: '#d1d5db' }}>
                      <span style={{ color: '#22c55e', flexShrink: 0 }}>●</span> {win}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#f87171', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>✗ Top Issues</div>
                  {report.topIssues?.map((issue, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 13, lineHeight: 1.5, color: '#d1d5db' }}>
                      <span style={{ color: '#ef4444', flexShrink: 0 }}>●</span> {issue}
                    </div>
                  ))}
                </div>
              </div>

              {/* Locations */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                <div style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 10, padding: '12px 16px' }}>
                  <div style={{ fontSize: 10, color: '#4ade80', fontFamily: 'JetBrains Mono, monospace', marginBottom: 5 }}>🏆 TOP LOCATION</div>
                  <div style={{ fontSize: 13 }}>{report.locationStar}</div>
                </div>
                <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 10, padding: '12px 16px' }}>
                  <div style={{ fontSize: 10, color: '#f87171', fontFamily: 'JetBrains Mono, monospace', marginBottom: 5 }}>⚠ NEEDS ATTENTION</div>
                  <div style={{ fontSize: 13 }}>{report.locationConcern}</div>
                </div>
              </div>

              {/* Urgent escalations */}
              {report.urgentEscalations?.length > 0 && (
                <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, padding: '14px 16px', marginBottom: 20 }}>
                  <div style={{ fontSize: 10, color: '#f87171', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>🚨 Urgent Escalations</div>
                  {report.urgentEscalations.map((e, i) => (
                    <div key={i} style={{ fontSize: 13, color: '#fca5a5', marginBottom: 6, display: 'flex', gap: 6 }}>
                      <span>→</span> {e}
                    </div>
                  ))}
                </div>
              )}

              {/* Recommendations */}
              <div style={{ background: 'rgba(30,111,232,0.06)', border: '1px solid rgba(30,111,232,0.15)', borderRadius: 10, padding: '14px 16px' }}>
                <div style={{ fontSize: 10, color: '#60a5fa', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>✦ MD Action Recommendations</div>
                {report.recommendations?.map((rec, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 13, color: '#bfdbfe', lineHeight: 1.5 }}>
                    <span style={{ color: '#3b82f6', flexShrink: 0 }}>{i + 1}.</span> {rec}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
