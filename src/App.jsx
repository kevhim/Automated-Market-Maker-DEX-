import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Header } from "./components/Header";
import { SwapCard } from "./components/SwapCard";
import { LiquidityPanel } from "./components/LiquidityPanel";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";
import { SolidityCodeViewer } from "./components/SolidityCodeViewer";
import { SettingsModal } from "./components/SettingsModal";
import { web3Service } from "./services/web3Service";

/**
 * @file App.jsx
 * @description Main application container for AetherSwap AMM DEX Platform.
 * Features Emerald & Amber Gold light design theme, constant product swaps, LP management, and analytics.
 */
export function App() {
  const [activeTab, setActiveTab] = useState("swap"); // 'swap' | 'liquidity' | 'analytics' | 'contract'
  const [walletState, setWalletState] = useState({
    mode: "sandbox",
    address: web3Service.userAddress,
    balances: web3Service.balances
  });

  const [pools, setPools] = useState(web3Service.pools);
  const [slippageTolerance, setSlippageTolerance] = useState(0.5);
  const [deadlineMinutes, setDeadlineMinutes] = useState(20);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const refreshState = useCallback(() => {
    setPools({ ...web3Service.pools });
    setWalletState({
      mode: web3Service.mode,
      address: web3Service.userAddress,
      balances: { ...web3Service.balances }
    });
  }, []);

  const handleConnectMetaMask = async () => {
    try {
      const res = await web3Service.connectMetaMask();
      refreshState();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleResetSandbox = () => {
    web3Service.resetSandboxData();
    refreshState();
  };

  const swapHandlers = useMemo(() => ({
    calculateOutput: (inSym, outSym, amtIn) => web3Service.calculateSwapOutput(inSym, outSym, amtIn),
    execute: async (inSym, outSym, amtIn, slippage) => {
      const res = await web3Service.executeSwap(inSym, outSym, amtIn, slippage);
      refreshState();
      return res;
    }
  }), [refreshState]);

  const handleAddLiquidity = async (poolKey, amt0, amt1) => {
    const res = await web3Service.addLiquidity(poolKey, amt0, amt1);
    refreshState();
    return res;
  };

  const handleRemoveLiquidity = async (poolKey, pct) => {
    const res = await web3Service.removeLiquidity(poolKey, pct);
    refreshState();
    return res;
  };

  return (
    <div className="app-container">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        walletState={walletState}
        onConnectMetaMask={handleConnectMetaMask}
        onResetSandbox={handleResetSandbox}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main style={{ marginTop: "1.5rem" }}>
        {activeTab === 'swap' && (
          <SwapCard
            balances={walletState.balances}
            onSwap={swapHandlers}
            slippageTolerance={slippageTolerance}
          />
        )}

        {activeTab === 'liquidity' && (
          <LiquidityPanel
            pools={pools}
            balances={walletState.balances}
            onAddLiquidity={handleAddLiquidity}
            onRemoveLiquidity={handleRemoveLiquidity}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard pools={pools} />
        )}

        {activeTab === 'contract' && (
          <SolidityCodeViewer />
        )}
      </main>

      {isSettingsOpen && (
        <SettingsModal
          onClose={() => setIsSettingsOpen(false)}
          slippageTolerance={slippageTolerance}
          setSlippageTolerance={setSlippageTolerance}
          deadlineMinutes={deadlineMinutes}
          setDeadlineMinutes={setDeadlineMinutes}
        />
      )}
    </div>
  );
}
