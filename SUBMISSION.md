# 🎓 Project Submission Package: AetherSwap AMM DEX

**Project Name**: AetherSwap - Automated Market Maker & Decentralized Exchange  
**Intern ID**: `CITS7292`  
**Portfolio Slot**: Project 2 / DeFi Financial Engine  
**Author**: Yash Sharma  
**Date**: July 27, 2026  
**GitHub Repository**: `git@github.com:kevhim/Automated-Market-Maker-DEX-.git`  
**Status**: 100% Built, Verified & Pushed to GitHub  

---

## 📌 Executive Summary
AetherSwap is a full-featured Decentralized Exchange (DEX) implementing the Uniswap V2 Constant Product Market Maker algorithm ($x \cdot y = k$). It features automated liquidity pool management, LP token minting/burning, real-time price impact calculations, 0.3% protocol fee retention, and a vibrant **Emerald & Amber Gold Light Design System**.

---

## 🏆 Deliverables Included in this Submission

| File / Folder | Purpose & Highlight |
| :--- | :--- |
| **`contracts/CPAMM.sol`** | EVM Constant Product AMM contract with `ReentrancyGuard`, 0.3% fee logic, and custom gas errors. |
| **`contracts/ERC20Token.sol`** | ERC-20 Mock Token contract implementation. |
| **`src/services/web3Service.js`** | Web3 DEX Engine with simulated pools, slippage protection, and MetaMask bridge. |
| **`src/components/SwapCard.jsx`** | Token swapping interface with price impact calculation and max shortcut. |
| **`src/components/LiquidityPanel.jsx`** | Pool management interface for adding/removing liquidity positions. |
| **`src/components/AnalyticsDashboard.jsx`** | Protocol TVL, 24h Volume SVG chart, and top trading pairs table. |
| **`src/components/SolidityCodeViewer.jsx`** | Interactive smart contract inspector with SWC security tags. |
| **`src/index.css` & `src/App.jsx`** | Emerald (`#059669`) & Amber Gold (`#D97706`) Light Theme design system. |
| **`SECURITY.md`** | Comprehensive SWC smart contract audit and web cybersecurity assessment. |
| **`test/AetherSwap.test.js`** | Vitest unit tests verifying $x \cdot y = k$ invariant, LP minting, and slippage protection. |

---

## 🧪 Automated Test Results

```
 RUN  v3.2.7 C:/Users/Yash Sharma/Desktop/intern_projects/03-amm-dex

 ✓ test/AetherSwap.test.js (7 tests) 8ms

 Test Files  1 passed (1)
      Tests  7 passed (7)
```

1. **Initial Pool Verification**: Correctly calculates initial reserves and LP supply.
2. **Swap Output Precision**: Verifies exact token output with 0.3% fee deduction.
3. **Constant Product Invariant**: Confirms $k$ increases slightly due to protocol fee retention.
4. **Slippage Protection**: Reverts transactions exceeding specified price impact limits.
5. **Liquidity Addition**: Mints proportional LP tokens ($s = \sqrt{x \cdot y}$).
6. **Liquidity Removal**: Burns LP tokens and returns exact proportional reserve assets.
7. **Reentrancy Security**: Blocks malicious call recursions via state lock.
