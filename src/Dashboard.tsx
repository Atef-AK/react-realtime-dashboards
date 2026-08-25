import React from 'react';
import { useTicks } from './useTicks';

function Sparkline({ data }: { data: number[] }) {
  const w = 240, h = 60;
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1 || 1)) * w},${h - ((v - min) / (max - min || 1)) * h}`)
    .join(' ');
  return (
    <svg width={w} height={h} style={{ background: '#0f172a', borderRadius: 8 }}>
      <polyline points={pts} fill="none" stroke="#38bdf8" strokeWidth={2} />
    </svg>
  );
}

export function Dashboard() {
  const { ticks, connected } = useTicks();
  const last = ticks[ticks.length - 1];
  const prices = ticks.map((t) => t.price);

  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 720, margin: '40px auto', color: '#0f172a' }}>
      <h1>Real-Time Dashboard</h1>
      <p style={{ color: connected ? '#16a34a' : '#dc2626' }}>
        {connected ? '● live' : '○ disconnected'}
      </p>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{last ? `$${last.price}` : '—'}</div>
          <div style={{ color: '#64748b' }}>DEMO {last ? `· vol ${last.volume}` : ''}</div>
        </div>
        <Sparkline data={prices} />
      </div>
      <table style={{ width: '100%', marginTop: 24, borderCollapse: 'collapse' }}>
        <thead><tr><th style={{ textAlign: 'left' }}>Time</th><th style={{ textAlign: 'left' }}>Price</th><th style={{ textAlign: 'left' }}>Volume</th></tr></thead>
        <tbody>
          {ticks.slice(-8).reverse().map((t) => (
            <tr key={t.t}>
              <td>{new Date(t.t).toLocaleTimeString()}</td>
              <td>${t.price}</td>
              <td>{t.volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
