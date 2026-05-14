// pages/index.tsx
import { useState, useMemo } from 'react';
import Head from 'next/head';
import Sidebar from '@/components/Sidebar';
import MetricCard from '@/components/MetricCard';
import SentimentTrendChart from '@/components/SentimentTrendChart';
import AdvisorLeaderboard from '@/components/AdvisorLeaderboard';
import CategoryBreakdown from '@/components/CategoryBreakdown';
import LocationGrid from '@/components/LocationGrid';
import AIQueryBox from '@/components/AIQueryBox';
import ReportModal from '@/components/ReportModal';
import { ALL_DATA, LOCATIONS, BUSINESS_UNITS, aggregateMonths, getAllAdvisors, MONTHS } from '@/lib/data';

export default function Home() {
  const [activeLocation, setActiveLocation] = useState<string>('all');
  const [activeBU, setActiveBU] = useState<string>('all');
  const [activeView, setActiveView] = useState('overview');
  const [showReport, setShowReport] = useState(false);

  const filteredData = useMemo(() => {
    return ALL_DATA.filter(d =>
      (activeLocation === 'all' || d.locationId === activeLocation) &&
      (activeBU === 'all' || d.buId === activeBU)
    );
  }, [activeLocation, activeBU]);

  const months = useMemo(() => aggregateMonths(filteredData), [filteredData]);
  const current = months[months.length - 1];
  const prev = months[months.length - 2];
  const advisors = useMemo(() => getAllAdvisors(activeLocation, activeBU), [activeLocation, activeBU]);

  const positivePct = current.totalReviews > 0 ? Math.round((current.positive / current.totalReviews) * 100) : 0;
  const prevPosPct = prev.totalReviews > 0 ? Math.round((prev.positive / prev.totalReviews) * 100) : 0;

  const locationName = activeLocation === 'all' ? 'All Locations' : LOCATIONS.find(l => l.id === activeLocation)?.name;
  const buName = activeBU === 'all' ? 'All Divisions' : BUSINESS_UNITS.find(b => b.id === activeBU)?.name;

  const contextData = {
    location: locationName,
    businessUnit: buName,
    currentMonth: current,
    allMonths: months,
    advisors: advisors.slice(0, 20),
    positivePct,
  };

  const escalations = advisors.filter(a => a.positivePct < 35 && a.mentions > 5);

  return (
    <>
      <Head>
        <title>ReputationEye AI | Dealer Intelligence</title>
        <meta name="description" content="AI-powered Google review intelligence for car dealerships" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ display: 'flex', height: '100vh', background: '#04080F' }}>
        <Sidebar
          activeLocation={activeLocation}
          activeBU={activeBU}
          activeView={activeView}
          onLocationChange={setActiveLocation}
          onBUChange={setActiveBU}
          onViewChange={setActiveView}
        />

        {/* Main */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          {/* Topbar */}
          <div style={{
            position: 'sticky', top: 0, zIndex: 10,
            background: 'rgba(4,8,15,0.9)', backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            padding: '0 28px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
          }}>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15 }}>
                {locationName} · {buName}
              </div>
              <div style={{ fontSize: 11, color: '#4b5563', fontFamily: 'JetBrains Mono, monospace', marginTop: 1 }}>
                {current.totalReviews} reviews · {MONTHS[MONTHS.length - 1]} 2025
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {/* View tabs */}
              {['overview', 'locations', 'advisors', 'trends'].map(v => (
                <button key={v} onClick={() => setActiveView(v)}
                  style={{
                    padding: '6px 14px', borderRadius: 8, fontSize: 12,
                    background: activeView === v ? 'rgba(30,111,232,0.15)' : 'rgba(255,255,255,0.04)',
                    color: activeView === v ? '#60a5fa' : '#6b7280',
                    border: activeView === v ? '1px solid rgba(30,111,232,0.3)' : '1px solid rgba(255,255,255,0.06)',
                    cursor: 'pointer', textTransform: 'capitalize'
                  }}>
                  {v}
                </button>
              ))}
              <button onClick={() => setShowReport(true)}
                style={{ background: 'linear-gradient(135deg, #1E6FE8, #00C2E0)', color: 'white', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Syne, sans-serif', display: 'flex', alignItems: 'center', gap: 5 }}>
                ✦ Generate Report
              </button>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: '24px 28px', flex: 1 }}>

            {/* ── OVERVIEW ── */}
            {activeView === 'overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {/* Metric cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
                  <MetricCard label="Total Reviews" value={current.totalReviews} color="#1E6FE8"
                    delta={`${current.totalReviews > prev.totalReviews ? '+' : ''}${current.totalReviews - prev.totalReviews} vs last month`}
                    deltaPositive={current.totalReviews >= prev.totalReviews} sub={`${MONTHS[MONTHS.length - 1]} 2025`} />
                  <MetricCard label="Avg Rating" value={`${current.avgRating} ★`} color="#F5A623"
                    delta={`${current.avgRating >= prev.avgRating ? '+' : ''}${(current.avgRating - prev.avgRating).toFixed(1)} MoM`}
                    deltaPositive={current.avgRating >= prev.avgRating} />
                  <MetricCard label="Positive Sentiment" value={`${positivePct}%`} color="#22C55E"
                    delta={`${positivePct >= prevPosPct ? '+' : ''}${positivePct - prevPosPct}% vs last month`}
                    deltaPositive={positivePct >= prevPosPct} sub={`${current.positive} of ${current.totalReviews} reviews`} />
                  <MetricCard label="Complaints" value={current.negative} color="#EF4444"
                    delta={`${current.negative > prev.negative ? '+' : ''}${current.negative - prev.negative} vs last month`}
                    deltaPositive={current.negative <= prev.negative} sub="Negative reviews" />
                </div>

                {/* BU breakdown strip */}
                {activeBU === 'all' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                    {BUSINESS_UNITS.map(bu => {
                      const buData = ALL_DATA.filter(d => (activeLocation === 'all' || d.locationId === activeLocation) && d.buId === bu.id);
                      const buMonths = aggregateMonths(buData);
                      const buCurr = buMonths[buMonths.length - 1];
                      const buPct = buCurr.totalReviews > 0 ? Math.round((buCurr.positive / buCurr.totalReviews) * 100) : 0;
                      return (
                        <div key={bu.id} onClick={() => setActiveBU(bu.id)}
                          style={{ background: '#0D1829', border: `1px solid ${bu.color}25`, borderRadius: 12, padding: '12px 16px', cursor: 'pointer', transition: 'all 0.15s' }}
                          onMouseEnter={e => (e.currentTarget.style.borderColor = `${bu.color}60`)}
                          onMouseLeave={e => (e.currentTarget.style.borderColor = `${bu.color}25`)}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <span style={{ fontSize: 18 }}>{bu.icon}</span>
                            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13 }}>{bu.name}</span>
                          </div>
                          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 26, color: bu.color }}>{buPct}%</div>
                          <div style={{ fontSize: 11, color: '#4b5563', marginTop: 2 }}>{buCurr.totalReviews} reviews · {buCurr.avgRating}★</div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Trend + Category */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <SentimentTrendChart months={months} />
                  <CategoryBreakdown data={current} buId={activeBU} />
                </div>

                {/* Advisors + AI */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <AdvisorLeaderboard advisors={advisors} filterBU={activeBU} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {/* Escalations */}
                    {escalations.length > 0 && (
                      <div style={{ background: '#0D1829', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 14, overflow: 'hidden' }}>
                        <div style={{ padding: '12px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13 }}>🚨 Escalation Alerts</div>
                          <span style={{ fontSize: 10, background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 20, padding: '2px 10px', fontFamily: 'JetBrains Mono, monospace' }}>{escalations.length} active</span>
                        </div>
                        <div style={{ padding: '12px 16px' }}>
                          {escalations.slice(0, 3).map((a, i) => (
                            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: 'rgba(239,68,68,0.06)', borderRadius: 8, borderLeft: '3px solid #ef4444', marginBottom: 8 }}>
                              <span style={{ fontSize: 18 }}>⚠</span>
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.name} — {a.positivePct}% positive</div>
                                <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>{a.mentions} mentions · {a.role} · {LOCATIONS.find(l => l.id === a.locationId)?.name}</div>
                                <div style={{ fontSize: 11, color: '#f87171', marginTop: 3 }}>{a.tags.join(' · ')}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <AIQueryBox contextData={contextData} />
                  </div>
                </div>
              </div>
            )}

            {/* ── LOCATIONS ── */}
            {activeView === 'locations' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <LocationGrid activeBU={activeBU} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <SentimentTrendChart months={months} />
                  <AIQueryBox contextData={contextData} />
                </div>
              </div>
            )}

            {/* ── ADVISORS ── */}
            {activeView === 'advisors' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Sales Advisor Rankings</div>
                    <AdvisorLeaderboard advisors={advisors.filter(a => ['arena', 'nexa'].includes(a.buId))} title="Sales Advisors" />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Service Advisor Rankings</div>
                    <AdvisorLeaderboard advisors={advisors.filter(a => ['service', 'truevalue'].includes(a.buId))} title="Service Advisors" />
                  </div>
                </div>
                <AIQueryBox contextData={contextData} />
              </div>
            )}

            {/* ── TRENDS ── */}
            {activeView === 'trends' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <SentimentTrendChart months={months} />
                <CategoryBreakdown data={current} buId={activeBU} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  {months.map((m, i) => (
                    <div key={m.month} style={{ background: '#0D1829', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '14px 16px' }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                        {m.month} 2025
                        {i === months.length - 1 && <span style={{ fontSize: 10, background: 'rgba(30,111,232,0.15)', color: '#60a5fa', border: '1px solid rgba(30,111,232,0.3)', borderRadius: 20, padding: '2px 8px' }}>Current</span>}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#1E6FE8', fontFamily: 'Syne, sans-serif' }}>{m.totalReviews}</div><div style={{ fontSize: 10, color: '#4b5563' }}>Reviews</div></div>
                        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#F5A623', fontFamily: 'Syne, sans-serif' }}>{m.avgRating}★</div><div style={{ fontSize: 10, color: '#4b5563' }}>Rating</div></div>
                        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#22c55e', fontFamily: 'Syne, sans-serif' }}>{m.positive}</div><div style={{ fontSize: 10, color: '#4b5563' }}>Positive</div></div>
                        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#ef4444', fontFamily: 'Syne, sans-serif' }}>{m.negative}</div><div style={{ fontSize: 10, color: '#4b5563' }}>Negative</div></div>
                      </div>
                      <div style={{ marginTop: 10, height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${m.totalReviews > 0 ? Math.round((m.positive / m.totalReviews) * 100) : 0}%`, background: 'linear-gradient(90deg, #16a34a, #22c55e)', borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <AIQueryBox contextData={contextData} />
              </div>
            )}

            {/* ── ESCALATIONS ── */}
            {activeView === 'escalations' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#f87171' }}>🚨 Active Escalations</div>
                {advisors.filter(a => a.positivePct < 40).sort((a, b) => a.positivePct - b.positivePct).map((a, i) => (
                  <div key={i} style={{ background: '#0D1829', border: `1px solid ${a.positivePct < 30 ? 'rgba(239,68,68,0.3)' : 'rgba(245,166,35,0.25)'}`, borderRadius: 12, padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(239,68,68,0.15)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                      {a.name.split(' ').map(w => w[0]).join('').slice(0,2)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{a.name}</div>
                      <div style={{ fontSize: 12, color: '#6b7280', display: 'flex', gap: 12 }}>
                        <span>{a.role}</span>
                        <span>{LOCATIONS.find(l => l.id === a.locationId)?.name}</span>
                        <span>{a.mentions} mentions</span>
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        {a.tags.map(t => (
                          <span key={t} style={{ fontSize: 11, padding: '2px 9px', borderRadius: 20, background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 30, color: '#ef4444' }}>{a.positivePct}%</div>
                      <div style={{ fontSize: 11, color: '#4b5563' }}>positive</div>
                      <div style={{ fontSize: 11, color: a.trend >= 0 ? '#4ade80' : '#f87171', marginTop: 3 }}>{a.trend >= 0 ? `+${a.trend}%` : `${a.trend}%`} MoM</div>
                    </div>
                  </div>
                ))}
                <AIQueryBox contextData={contextData} />
              </div>
            )}

          </div>
        </div>
      </div>

      {showReport && (
        <ReportModal
          onClose={() => setShowReport(false)}
          contextData={contextData}
        />
      )}
    </>
  );
}
