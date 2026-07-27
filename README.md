# 🔀 AetherSwap - Automated Market Maker (AMM) & DEX Protocol

![License](https://img.shields.io/badge/License-MIT-emerald.svg)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue.svg)
![React 19](https://img.shields.io/badge/React-19-cyan.svg)
![Vitest](https://img.shields.io/badge/Tests-7%20Passed-success)
![Vulnerability Audit](https://img.shields.io/badge/Audit-0%20Vulnerabilities-emerald)

**AetherSwap** is a decentralized exchange (DEX) and **Automated Market Maker (AMM)** protocol built on Ethereum Virtual Machine (EVM) standards using the **Constant Product Invariant Formula ($x \cdot y = k$)**. It enables trustless token swaps, automated liquidity provision, LP token minting, and dynamic protocol fee distribution (0.3%).

---

## 🌟 Technical Highlights & Core Mechanisms

- **Constant Product Curve Engine ($x \cdot y = k$)**: Algorithmic liquidity pricing ensuring continuous automated trading liquidity without centralized order books.
- **Protocol Fee Accrual (0.3%)**: Automatically retains 30 bps per trade to reward Liquidity Providers (LPs) proportionally to pool shares.
- **Slippage & Front-Running Safeguards**: Custom slippage tolerance settings (0.1%, 0.5%, 1.0%) with minimum output verification (`amountOutMin`).
- **LP Token Proof-of-Liquidity**: Mints ERC-20 compliant Liquidity Provider tokens representing proportional ownership of underlying pool reserves.
- **Standalone Offline Sandbox**: Includes a client-side execution engine allowing local token swaps, liquidity minting/burning, and interactive analytics without external network dependency.
- **Solid Emerald & Amber Light Theme**: Solid Emerald (`#059669`) and Amber Gold (`#D97706`) color palette designed for high contrast and readability.

---

## 🏗️ Architecture & Component Flow

```mermaid
graph TD
    User([Trader / Liquidity Provider]) -->|Web3 Interface| Web3Service[Web3 Engine Service]
    Web3Service -->|EVM Method Call| SmartContract[CPAMM.sol]
    
    subgraph SmartContract [EVM Smart Contract Layer]
        ReentrancyGuard[Reentrancy Guard Lock]
        ConstantProduct[Constant Product Engine x*y=k]
        LPTokenEngine[LP Token Minting & Burning]
    end
    
    SmartContract -->|Swap / Mint / Burn Event| FrontendUI[Solid Light Web App]
```

---

## 🛠️ Smart Contract Architecture (`CPAMM.sol`)

- `swap(address tokenIn, uint256 amountIn, uint256 amountOutMin, uint256 deadline)`: Swaps exact input tokens for output tokens with fee deduction and slippage verification.
- `addLiquidity(uint256 amount0, uint256 amount1)`: Deposits paired ERC-20 token reserves into the liquidity pool and mints LP tokens.
- `removeLiquidity(uint256 shares)`: Burns LP tokens and returns underlying reserve assets to the provider.
- `getAmountOut(uint256 amountIn, uint256 reserveIn, uint256 reserveOut)`: Pure view function calculating expected swap output given pool reserves.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### 1. Clone & Install Dependencies
```bash
git clone git@github.com:kevhim/Automated-Market-Maker-DEX-.git
cd 03-amm-dex
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Run Automated Unit Test Suite
```bash
npm test
```

### 4. Build Production Distribution
```bash
npm run build
```

---

## 🛡️ Security Audit Summary

AetherSwap was audited against SWC (Smart Contract Weakness Classification) standards. Complete threat analysis matrix is available in [`SECURITY.md`](./SECURITY.md).

- **SWC-107 (Reentrancy)**: Guarded via nonReentrant state modifiers.
- **SWC-114 (Front-Running / Slippage)**: Protected via deadline parameters & minimum output constraints.
- **Dependencies**: 0 vulnerabilities found via `npm audit`.

---

## 📄 License
Distributed under the **MIT License**. See `LICENSE` for details.
