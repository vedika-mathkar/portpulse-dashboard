import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Cell, ReferenceLine, Tooltip } from 'recharts';

const WEEKS = ['W1','W2','W3','W4','W5','W6','W7','W8'];

function getCellClass(value, target) {
  if (value === 0) return 'demand-red';
  const pct = value / target;
  if (pct >= 0.9) return 'demand-green';
  if (pct >= 0.5) return 'demand-amber';
  return 'demand-red';
}

function getBarColor(value, target) {
  if (value === 0) return 'var(--red)';
  const pct = value / target;
  if (pct >= 0.9) return 'var(--green)';
  if (pct >= 0.5) return 'var(--amber)';
  return 'var(--red)';
}

function getTracking(avg, target) {
  const pct = avg / target;
  if (pct >= 0.9) return { label: '✓ On Target', cls: 'tracking-green' };
  if (pct >= 0.5) return { label: '⚠ Below Target', cls: 'tracking-amber' };
  return { label: '✗ At Risk', cls: 'tracking-red' };
}

export default function DetailPanel({ item, onClose }) {
  const avg = (item.weekly_demand.reduce((a, b) => a + b, 0) / 8).toFixed(1);
  const zeroWeeks = item.weekly_demand.filter(v => v === 0).length;
  const tracking = getTracking(parseFloat(avg), item.target);

  const chartData = WEEKS.map((w, i) => ({ week: w, value: item.weekly_demand[i] }));

  return (
    <div className="detail-panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">{item.item}</div>
          <div className="panel-sub">{item.category} · {item.region}</div>
        </div>
        <button className="panel-close" onClick={onClose} aria-label="Close panel">×</button>
      </div>

      <div className="panel-body">
        {/* Tracking badge */}
        <div>
          <div className="panel-section-label">Overall Tracking</div>
          <span className={`tracking-badge ${tracking.cls}`}>{tracking.label}</span>
        </div>

        {/* Key stats */}
        <div>
          <div className="panel-section-label">Key Metrics</div>
          <div className="panel-stat">
            <span className="panel-stat-label">Target / Week</span>
            <span className="panel-stat-value">{item.target}</span>
          </div>
          <div className="panel-stat">
            <span className="panel-stat-label">Avg Weekly Demand</span>
            <span className="panel-stat-value">{avg}</span>
          </div>
          <div className="panel-stat">
            <span className="panel-stat-label">Zero-Demand Weeks</span>
            <span className="panel-stat-value" style={{ color: zeroWeeks > 0 ? 'var(--red)' : 'var(--green)' }}>
              {zeroWeeks}
            </span>
          </div>
          <div className="panel-stat">
            <span className="panel-stat-label">Status</span>
            <span className={`badge badge-${item.status}`}>{item.status}</span>
          </div>
        </div>

        {/* Sparkline chart */}
        <div>
          <div className="panel-section-label">Demand Trend</div>
          <div className="panel-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                  contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border2)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 12 }}
                  labelStyle={{ color: 'var(--text2)' }}
                  itemStyle={{ color: 'var(--text)' }}
                />
                <ReferenceLine y={item.target} stroke="rgba(91,124,250,0.5)" strokeDasharray="4 3" />
                <Bar dataKey="value" radius={[3, 3, 0, 0]}>
                  {chartData.map((entry, i) => (
                    <Cell key={i} fill={getBarColor(entry.value, item.target)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly breakdown grid */}
        <div>
          <div className="panel-section-label">Weekly Breakdown</div>
          <div className="weekly-mini-grid">
            {WEEKS.map((w, i) => (
              <div className="mini-cell" key={w}>
                <div className="mini-cell-week">{w}</div>
                <div className={`mini-cell-value ${getCellClass(item.weekly_demand[i], item.target)}`}>
                  {item.weekly_demand[i]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
