import React from "react";
import { TrendingUp, DollarSign, Activity, Layers, ArrowUpRight } from "lucide-react";

export function AnalyticsDashboard({ pools }) {
  const totalTvlUsd = Object.values(pools).reduce((acc, p) => acc + p.tvlUsd, 0);
  const totalVolume24hUsd = Object.values(pools).reduce((acc, p) => acc + p.volume24hUsd, 0);
  const totalFees24hUsd = totalVolume24hUsd * 0.003;

  return (
    <div>
      {/* 4-Card Overview Metric Bar */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Total Value Locked (TVL)</span>
            <DollarSign size={16} color="#059669" />
          </div>
          <div className="stat-value">${totalTvlUsd.toLocaleString()}</div>
          <span className="badge-green" style={{ marginTop: "0.4rem", display: "inline-block" }}>
            +4.2% 24h
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">24h Trading Volume</span>
            <TrendingUp size={16} color="#d97706" />
          </div>
          <div className="stat-value">${totalVolume24hUsd.toLocaleString()}</div>
          <span className="badge-gold" style={{ marginTop: "0.4rem", display: "inline-block" }}>
            High Activity
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">24h Fees Distributed to LPs</span>
            <Activity size={16} color="#059669" />
          </div>
          <div className="stat-value">${totalFees24hUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          <span className="badge-green" style={{ marginTop: "0.4rem", display: "inline-block" }}>
            0.3% Protocol Rate
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Active Liquidity Pools</span>
            <Layers size={16} color="#0284c7" />
          </div>
          <div className="stat-value">{Object.keys(pools).length} Pairs</div>
          <span style={{ fontSize: "0.725rem", color: "var(--text-muted)", marginTop: "0.4rem", display: "inline-block" }}>
            Constant Product (x*y=k)
          </span>
        </div>
      </div>

      {/* 24h Volume Trend Chart (Custom Lightweight SVG) */}
      <div className="panel-card" style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem" }}>24h Protocol Trading Volume Trend</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Simulated hourly volume activity across all pools</p>
          </div>
          <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--primary-brand)", fontFamily: "var(--font-mono)" }}>
            Peak: $425,000 / hr
          </div>
        </div>

        <div style={{ height: "160px", width: "100%", position: "relative" }}>
          <svg viewBox="0 0 800 160" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            <defs>
              <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 130 Q 100 80, 200 110 T 400 60 T 600 40 T 800 20 L 800 160 L 0 160 Z"
              fill="url(#emeraldGradient)"
            />
            <path
              d="M 0 130 Q 100 80, 200 110 T 400 60 T 600 40 T 800 20"
              fill="none"
              stroke="#059669"
              strokeWidth="3"
            />
            {/* Glowing dots */}
            <circle cx="200" cy="110" r="5" fill="#059669" />
            <circle cx="400" cy="60" r="5" fill="#059669" />
            <circle cx="600" cy="40" r="5" fill="#d97706" />
            <circle cx="800" cy="20" r="6" fill="#059669" />
          </svg>
        </div>
      </div>

      {/* Pools Table */}
      <div className="panel-card">
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", marginBottom: "1rem" }}>
          Top Liquidity Pairs
        </h3>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.875rem" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-muted)", fontSize: "0.775rem" }}>
              <th style={{ padding: "0.6rem 0" }}>PAIR</th>
              <th style={{ padding: "0.6rem 0" }}>TVL</th>
              <th style={{ padding: "0.6rem 0" }}>24H VOLUME</th>
              <th style={{ padding: "0.6rem 0" }}>24H FEES</th>
              <th style={{ padding: "0.6rem 0" }}>APR</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(pools).map((p) => (
              <tr key={p.id} style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "0.85rem 0", fontWeight: "700", color: "var(--text-primary)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span>{p.token0}/{p.token1}</span>
                    <ArrowUpRight size={14} color="#059669" />
                  </div>
                </td>
                <td style={{ fontFamily: "var(--font-mono)" }}>${p.tvlUsd.toLocaleString()}</td>
                <td style={{ fontFamily: "var(--font-mono)" }}>${p.volume24hUsd.toLocaleString()}</td>
                <td style={{ fontFamily: "var(--font-mono)", color: "var(--accent-gold)" }}>
                  ${(p.volume24hUsd * 0.003).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </td>
                <td>
                  <span className="badge-green">{p.apr}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
