import React from "react";
import { ArrowLeftRight, Droplets, BarChart3, Code2, Settings, RefreshCw, Wallet } from "lucide-react";

export function Header({ activeTab, setActiveTab, walletState, onConnectMetaMask, onResetSandbox, onOpenSettings }) {
  return (
    <header className="header-container">
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <a href="#" className="brand-logo">
          <div style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #059669 0%, #d97706 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff"
          }}>
            <ArrowLeftRight size={20} />
          </div>
          <span>Aether<span className="brand-gradient">Swap</span></span>
        </a>

        <nav className="nav-links">
          <button
            className={`nav-button ${activeTab === 'swap' ? 'active' : ''}`}
            onClick={() => setActiveTab('swap')}
          >
            <ArrowLeftRight size={15} /> Swap
          </button>
          <button
            className={`nav-button ${activeTab === 'liquidity' ? 'active' : ''}`}
            onClick={() => setActiveTab('liquidity')}
          >
            <Droplets size={15} /> Pools & Liquidity
          </button>
          <button
            className={`nav-button ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={15} /> Analytics
          </button>
          <button
            className={`nav-button ${activeTab === 'contract' ? 'active' : ''}`}
            onClick={() => setActiveTab('contract')}
          >
            <Code2 size={15} /> Solidity Contract
          </button>
        </nav>
      </div>

      <div className="header-right">
        <button
          onClick={onResetSandbox}
          className="icon-btn"
          title="Reset Sandbox State"
        >
          <RefreshCw size={16} />
        </button>

        <button
          onClick={onOpenSettings}
          className="icon-btn"
          title="Slippage Settings"
        >
          <Settings size={16} />
        </button>

        <div className="network-badge">
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#059669" }}></span>
          {walletState.mode === 'sandbox' ? 'Virtual Sandbox' : 'MetaMask'}
        </div>

        <button onClick={onConnectMetaMask} className="wallet-btn">
          <Wallet size={15} color="#059669" />
          <span>{walletState.address.slice(0, 6)}...{walletState.address.slice(-4)}</span>
        </button>
      </div>
    </header>
  );
}
