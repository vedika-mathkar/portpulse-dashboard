import React, { useEffect, useState } from 'react';
import './HomePage.css';

const FEATURES = [
  {
    icon: '⬛',
    title: 'Interactive Demand Grid',
    desc: "Visualise all 10 product lines across 8 weeks with colour-coded cells — green, amber, or red — against each item's target.",
  },
  {
    icon: '⇅',
    title: 'Filter & Sort',
    desc: 'Filter by category or status, sort by any weekly column. The summary row always reflects exactly whats visible.',
  },
  {
    icon: '◈',
    title: 'Detail Panel + Chart',
    desc: 'Click any row to open a side panel with avg demand, zero-week count, tracking status, and a live bar chart.',
  },
  {
    icon: '+',
    title: 'Add New Items',
    desc: 'Add items via a validated modal form. New rows are immediately filterable, sortable, and persisted to localStorage.',
  },
];

const STATS = [
  { value: '10', label: 'Product Lines' },
  { value: '8', label: 'Weeks Tracked' },
  { value: '5', label: 'Categories' },
  { value: '4', label: 'Regions' },
];

export default function HomePage({ onEnter }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`home-page ${visible ? 'home-visible' : ''}`}>
      {/* Ambient background grid */}
      <div className="home-bg-grid" aria-hidden="true" />
      <div className="home-bg-glow" aria-hidden="true" />

      {/* Nav */}
      <nav className="home-nav">
        <div className="home-nav-logo">
          <div className="home-logo-mark">PP</div>
          <span className="home-logo-text">PortPulse</span>
        </div>
        <button className="home-nav-cta" onClick={onEnter}>
          Open Dashboard →
        </button>
      </nav>

      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-badge">Terra Insight Pvt. Ltd.</div>
        <h1 className="home-hero-title">
          Weekly Demand<br />
          <span className="home-hero-accent">Planning Grid</span>
        </h1>
        <p className="home-hero-sub">
          A lightweight interactive dashboard for operations teams to track,
          filter, and analyse weekly demand across product categories and regions.
        </p>
        <div className="home-hero-actions">
          <button className="home-btn-primary" onClick={onEnter}>
            Open Dashboard
            <span className="home-btn-arrow">→</span>
          </button>
        </div>

        {/* Stats strip */}
        <div className="home-stats">
          {STATS.map(s => (
            <div className="home-stat" key={s.label}>
              <span className="home-stat-value">{s.value}</span>
              <span className="home-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="home-features">
        <p className="home-features-eyebrow">What's inside</p>
        <div className="home-feature-grid">
          {FEATURES.map((f, i) => (
            <div className="home-feature-card" key={i} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <div className="home-feature-icon">{f.icon}</div>
              <h3 className="home-feature-title">{f.title}</h3>
              <p className="home-feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="home-bottom-cta">
        <div className="home-cta-box">
          <h2 className="home-cta-title">Ready to explore?</h2>
          <p className="home-cta-sub">Jump straight into the demand grid — no login required.</p>
          <button className="home-btn-primary" onClick={onEnter}>
            Launch Dashboard
            <span className="home-btn-arrow">→</span>
          </button>
        </div>
      </section>

      <footer className="home-footer">
        <span>PortPulse · Terra Insight Pvt. Ltd. · May 2026</span>
        <span className="home-footer-dot">·</span>
        <span>Intern Evaluation Test — Confidential</span>
      </footer>
    </div>
  );
}
