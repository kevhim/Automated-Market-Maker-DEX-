import React, { useState } from "react";
import { ArrowDown, AlertTriangle, Info, Zap } from "lucide-react";
import confetti from "canvas-confetti";
import { SUPPORTED_TOKENS } from "../services/web3Service";

export function SwapCard({ balances, onSwap, slippageTolerance }) {
  const [tokenIn, setTokenIn] = useState(SUPPORTED_TOKENS[0]); // ETH
  const [tokenOut, setTokenOut] = useState(SUPPORTED_TOKENS[1]); // USDC
  const [amountIn, setAmountIn] = useState("1.0");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const swapCalculation = React.useMemo(() => {
    return onSwap.calculateOutput(tokenIn.symbol, tokenOut.symbol, amountIn);
  }, [tokenIn, tokenOut, amountIn, onSwap]);

  const handleSwapDirection = () => {
    const tempToken = tokenIn;
    setTokenIn(tokenOut);
    setTokenOut(tempToken);
    setAmountIn(swapCalculation.amountOut ? swapCalculation.amountOut.toFixed(4) : "1.0");
  };

  const handleMaxClick = () => {
    const bal = balances[tokenIn.symbol] || 0;
    setAmountIn(bal.toString());
  };

  const handleSwapSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSwap.execute(tokenIn.symbol, tokenOut.symbol, amountIn, slippageTolerance);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      setAmountIn("");
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isHighImpact = swapCalculation.priceImpact > 3.0;

  return (
    <div className="panel-card swap-box">
      <div className="swap-header">
        <h2>Swap Tokens</h2>
        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
          <Zap size={14} color="#d97706" /> Constant Product Math (x * y = k)
        </span>
      </div>

      <form onSubmit={handleSwapSubmit}>
        {/* Token In Box */}
        <div className="token-input-box">
          <div className="token-input-header">
            <span>You Pay</span>
            <span>
              Balance: {(balances[tokenIn.symbol] || 0).toLocaleString()} {tokenIn.symbol}{" "}
              <button
                type="button"
                onClick={handleMaxClick}
                style={{
                  background: "var(--primary-brand-light)",
                  color: "var(--primary-brand)",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.1rem 0.35rem",
                  fontSize: "0.7rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  marginLeft: "0.3rem"
                }}
              >
                MAX
              </button>
            </span>
          </div>
          <div className="token-input-row">
            <input
              type="number"
              step="any"
              min="0.000001"
              value={amountIn}
              onChange={(e) => setAmountIn(e.target.value)}
              className="token-amount-input"
              placeholder="0.0"
              required
            />
            <select
              value={tokenIn.symbol}
              onChange={(e) => setTokenIn(SUPPORTED_TOKENS.find(t => t.symbol === e.target.value))}
              className="token-selector-btn"
            >
              {SUPPORTED_TOKENS.map((t) => (
                <option key={t.symbol} value={t.symbol}>
                  {t.icon} {t.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Direction Toggle */}
        <div className="swap-divider">
          <button
            type="button"
            onClick={handleSwapDirection}
            className="swap-direction-btn"
            title="Switch Swap Tokens"
          >
            <ArrowDown size={18} />
          </button>
        </div>

        {/* Token Out Box */}
        <div className="token-input-box">
          <div className="token-input-header">
            <span>You Receive (Estimated)</span>
            <span>Balance: {(balances[tokenOut.symbol] || 0).toLocaleString()} {tokenOut.symbol}</span>
          </div>
          <div className="token-input-row">
            <input
              type="text"
              readOnly
              value={swapCalculation.amountOut ? swapCalculation.amountOut.toFixed(4) : "0.0"}
              className="token-amount-input"
              style={{ color: "var(--primary-brand)" }}
            />
            <select
              value={tokenOut.symbol}
              onChange={(e) => setTokenOut(SUPPORTED_TOKENS.find(t => t.symbol === e.target.value))}
              className="token-selector-btn"
            >
              {SUPPORTED_TOKENS.map((t) => (
                <option key={t.symbol} value={t.symbol} disabled={t.symbol === tokenIn.symbol}>
                  {t.icon} {t.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Details */}
        <div className="price-details-box">
          <div className="price-detail-row">
            <span>Exchange Rate</span>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: "600" }}>
              1 {tokenIn.symbol} ≈ {swapCalculation.spotPrice ? swapCalculation.spotPrice.toFixed(4) : "0"} {tokenOut.symbol}
            </span>
          </div>
          <div className="price-detail-row">
            <span>Price Impact</span>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontWeight: "700",
              color: isHighImpact ? "var(--accent-red)" : "var(--primary-brand)"
            }}>
              {swapCalculation.priceImpact ? swapCalculation.priceImpact.toFixed(2) : "0.00"}%
            </span>
          </div>
          <div className="price-detail-row">
            <span>Min. Received (Slippage {slippageTolerance}%)</span>
            <span style={{ fontFamily: "var(--font-mono)" }}>
              {(swapCalculation.amountOut * (1 - slippageTolerance / 100)).toFixed(4)} {tokenOut.symbol}
            </span>
          </div>
          <div className="price-detail-row">
            <span>Protocol Fee (0.3%)</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-gold)" }}>
              {(parseFloat(amountIn || "0") * 0.003).toFixed(4)} {tokenIn.symbol}
            </span>
          </div>
        </div>

        {/* High Price Impact Alert */}
        {isHighImpact && (
          <div style={{
            background: "var(--accent-red-light)",
            border: "1px solid #fca5a5",
            borderRadius: "10px",
            padding: "0.75rem",
            marginBottom: "1rem",
            color: "#991b1b",
            fontSize: "0.8rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <AlertTriangle size={18} /> High Price Impact! Swap size is large relative to pool liquidity.
          </div>
        )}

        <button type="submit" className="btn-primary" disabled={isSubmitting || !amountIn || parseFloat(amountIn) <= 0}>
          {isSubmitting ? "Executing On-Chain..." : `Swap ${tokenIn.symbol} for ${tokenOut.symbol}`}
        </button>
      </form>
    </div>
  );
}
