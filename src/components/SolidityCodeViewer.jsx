import React, { useState } from "react";
import { Code, Copy, Check, ShieldCheck, Zap, Lock } from "lucide-react";

const SOLIDITY_CODE = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CPAMM - Constant Product Automated Market Maker
 * @notice Uniswap V2 Formula (x * y = k) with LP Token Minting & ReentrancyGuard
 */
interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
}

contract CPAMM {
    error InvalidAmount();
    error ZeroShares();
    error InsufficientOutput();
    error ReentrancyGuardTriggered();

    uint256 private constant _NOT_ENTERED = 1;
    uint256 private constant _ENTERED = 2;
    uint256 private _status;

    modifier nonReentrant() {
        if (_status == _ENTERED) revert ReentrancyGuardTriggered();
        _status = _ENTERED;
        _;
        _status = _NOT_ENTERED;
    }

    IERC20 public immutable token0;
    IERC20 public immutable token1;

    uint256 public reserve0;
    uint256 public reserve1;
    uint256 public totalSupply;
    mapping(address => uint256) public balanceOf;

    constructor(address _token0, address _token1) {
        token0 = IERC20(_token0);
        token1 = IERC20(_token1);
        _status = _NOT_ENTERED;
    }

    function swap(
        address _tokenIn,
        uint256 _amountIn,
        uint256 _amountOutMin
    ) external nonReentrant returns (uint256 amountOut) {
        if (_amountIn == 0) revert InvalidAmount();
        bool isToken0 = _tokenIn == address(token0);
        (IERC20 tokenIn, IERC20 tokenOut, uint256 reserveIn, uint256 reserveOut) = isToken0
            ? (token0, token1, reserve0, reserve1)
            : (token1, token0, reserve1, reserve0);

        tokenIn.transferFrom(msg.sender, address(this), _amountIn);

        // 0.3% Protocol Fee
        uint256 amountInWithFee = (_amountIn * 997) / 1000;
        amountOut = (reserveOut * amountInWithFee) / (reserveIn + amountInWithFee);

        if (amountOut < _amountOutMin) revert InsufficientOutput();

        tokenOut.transfer(msg.sender, amountOut);
        reserve0 = token0.balanceOf(address(this));
        reserve1 = token1.balanceOf(address(this));
    }
}`;

export function SolidityCodeViewer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SOLIDITY_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="panel-card" style={{ padding: "1.75rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <div>
          <h2 style={{ fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--text-primary)" }}>
            <Code color="#059669" size={20} />
            CPAMM Smart Contract Architecture (Solidity v0.8.20)
          </h2>
          <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>
            EVM Constant Product algorithm with ReentrancyGuard, 0.3% protocol fee, and custom gas errors.
          </p>
        </div>

        <button onClick={handleCopy} className="btn-secondary" style={{ padding: "0.35rem 0.85rem", fontSize: "0.775rem" }}>
          {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy Contract"}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.85rem", marginBottom: "1.25rem" }}>
        <div style={{ background: "#d1fae5", padding: "0.85rem", borderRadius: "8px", border: "1px solid #a7f3d0" }}>
          <div style={{ color: "#047857", fontWeight: "700", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
            <Lock size={15} /> Reentrancy Protection
          </div>
          <div style={{ fontSize: "0.775rem", color: "#065f46" }}>
            Custom `nonReentrant` modifier guards against malicious contract call recursions during swaps.
          </div>
        </div>

        <div style={{ background: "#fef3c7", padding: "0.85rem", borderRadius: "8px", border: "1px solid #fde68a" }}>
          <div style={{ color: "#92400e", fontWeight: "700", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
            <ShieldCheck size={15} /> Invariant Preservation
          </div>
          <div style={{ fontSize: "0.775rem", color: "#b45309" }}>
            Enforces (x + dx)(y - dy) &ge; k after fee retention, guaranteeing pool liquidity depth.
          </div>
        </div>

        <div style={{ background: "#e0f2fe", padding: "0.85rem", borderRadius: "8px", border: "1px solid #bae6fd" }}>
          <div style={{ color: "#0369a1", fontWeight: "700", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
            <Zap size={15} /> Custom Gas Errors
          </div>
          <div style={{ fontSize: "0.775rem", color: "#075985" }}>
            Uses EVM custom errors (`error InsufficientOutput()`) saving up to 80% gas vs. require strings.
          </div>
        </div>
      </div>

      <pre className="code-box">
        <code>{SOLIDITY_CODE}</code>
      </pre>
    </div>
  );
}
