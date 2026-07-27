import React, { useState } from "react";
import { Plus, Minus, Droplet, PieChart, Coins } from "lucide-react";

export function LiquidityPanel({ pools, balances, onAddLiquidity, onRemoveLiquidity }) {
  const [selectedPoolKey, setSelectedPoolKey] = useState("ETH-USDC");
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'add' | 'remove'
  const [amount0, setAmount0] = useState("1.0");
  const [amount1, setAmount1] = useState("3250.0");
  const [removePct, setRemovePct] = useState(50);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedPool = pools[selectedPoolKey];

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onAddLiquidity(selectedPoolKey, amount0, amount1);
      alert(`Liquidity added! LP Tokens minted to your wallet.`);
      setActiveTab("overview");
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await onRemoveLiquidity(selectedPoolKey, removePct);
      alert(`Liquidity removed! Returned ${res.amount0.toFixed(4)} ${selectedPool.token0} and ${res.amount1.toFixed(4)} ${selectedPool.token1}.`);
      setActiveTab("overview");
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: "880px", margin: "0 auto" }}>
      {/* Segmented Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", color: "var(--text-primary)" }}>
            Liquidity Pools
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Provide liquidity to earn 0.3% protocol trading fees proportional to your pool share.
          </p>
        </div>

        <div className="nav-links">
          <button
            className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <PieChart size={14} /> Pool Overview
          </button>
          <button
            className={`nav-button ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <Plus size={14} /> Add Liquidity
          </button>
          <button
            className={`nav-button ${activeTab === 'remove' ? 'active' : ''}`}
            onClick={() => setActiveTab('remove')}
          >
            <Minus size={14} /> Remove Liquidity
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
          {Object.values(pools).map((pool) => {
            const userLpSharePct = pool.totalSupply > 0 ? ((pool.userLpShares || 0) / pool.totalSupply) * 100 : 0;

            return (
              <div key={pool.id} className="panel-card" style={{ padding: "1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      background: "var(--primary-brand-light)",
                      color: "var(--primary-brand)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "0.95rem"
                    }}>
                      <Droplet size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                        {pool.token0} / {pool.token1} Pool
                      </h3>
                      <span className="badge-green" style={{ fontSize: "0.725rem", marginTop: "0.2rem", display: "inline-block" }}>
                        0.3% Fee Rate • APR {pool.apr}%
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>TVL</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: "700", color: "var(--text-primary)" }}>
                        ${pool.tvlUsd.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>24h Volume</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: "700", color: "var(--text-primary)" }}>
                        ${pool.volume24hUsd.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>My LP Position</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: "700", color: "var(--primary-brand)" }}>
                        {userLpSharePct.toFixed(2)}% Share
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedPoolKey(pool.id);
                        setActiveTab('add');
                      }}
                      className="btn-secondary"
                      style={{ padding: "0.45rem 0.85rem" }}
                    >
                      Deposit
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'add' && (
        <div className="panel-card swap-box" style={{ maxWidth: "520px" }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", marginBottom: "1rem" }}>
            Add Liquidity to {selectedPool.token0}-{selectedPool.token1}
          </h3>

          <form onSubmit={handleAddSubmit}>
            <div className="token-input-box">
              <div className="token-input-header">
                <span>{selectedPool.token0} Deposit Amount</span>
                <span>Balance: {balances[selectedPool.token0] || 0} {selectedPool.token0}</span>
              </div>
              <div className="token-input-row">
                <input
                  type="number"
                  step="any"
                  value={amount0}
                  onChange={(e) => setAmount0(e.target.value)}
                  className="token-amount-input"
                  required
                />
                <span style={{ fontWeight: "700", fontFamily: "var(--font-heading)" }}>{selectedPool.token0}</span>
              </div>
            </div>

            <div className="token-input-box">
              <div className="token-input-header">
                <span>{selectedPool.token1} Deposit Amount</span>
                <span>Balance: {balances[selectedPool.token1] || 0} {selectedPool.token1}</span>
              </div>
              <div className="token-input-row">
                <input
                  type="number"
                  step="any"
                  value={amount1}
                  onChange={(e) => setAmount1(e.target.value)}
                  className="token-amount-input"
                  required
                />
                <span style={{ fontWeight: "700", fontFamily: "var(--font-heading)" }}>{selectedPool.token1}</span>
              </div>
            </div>

            <div className="price-details-box">
              <div className="price-detail-row">
                <span>Current Pool Reserves</span>
                <span style={{ fontFamily: "var(--font-mono)" }}>
                  {selectedPool.reserve0.toFixed(2)} {selectedPool.token0} + {selectedPool.reserve1.toFixed(2)} {selectedPool.token1}
                </span>
              </div>
              <div className="price-detail-row">
                <span>Estimated LP Tokens Minted</span>
                <span style={{ fontFamily: "var(--font-mono)", color: "var(--primary-brand)", fontWeight: "700" }}>
                  +{Math.sqrt(parseFloat(amount0 || 0) * parseFloat(amount1 || 0)).toFixed(2)} LP
                </span>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Minting LP Tokens..." : "Supply Liquidity On-Chain"}
            </button>
          </form>
        </div>
      )}

      {activeTab === 'remove' && (
        <div className="panel-card swap-box" style={{ maxWidth: "520px" }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", marginBottom: "1rem" }}>
            Remove Liquidity from {selectedPool.token0}-{selectedPool.token1}
          </h3>

          <form onSubmit={handleRemoveSubmit}>
            <div style={{ background: "var(--bg-subtle)", padding: "1.25rem", borderRadius: "14px", marginBottom: "1.25rem", border: "1px solid var(--border-color)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>Amount to Remove</span>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: "800", fontSize: "1.2rem", color: "var(--primary-brand)" }}>
                  {removePct}%
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={removePct}
                onChange={(e) => setRemovePct(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "var(--primary-brand)" }}
              />
            </div>

            <div className="price-details-box">
              <div className="price-detail-row">
                <span>You Will Receive {selectedPool.token0}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: "700" }}>
                  +{((selectedPool.reserve0 * (selectedPool.userLpShares || 0) * (removePct / 100)) / (selectedPool.totalSupply || 1)).toFixed(4)} {selectedPool.token0}
                </span>
              </div>
              <div className="price-detail-row">
                <span>You Will Receive {selectedPool.token1}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: "700" }}>
                  +{((selectedPool.reserve1 * (selectedPool.userLpShares || 0) * (removePct / 100)) / (selectedPool.totalSupply || 1)).toFixed(4)} {selectedPool.token1}
                </span>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={isSubmitting || (selectedPool.userLpShares || 0) <= 0}>
              {isSubmitting ? "Burning LP Tokens..." : "Burn LP Tokens & Withdraw"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
