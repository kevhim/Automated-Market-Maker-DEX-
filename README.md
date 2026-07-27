# 🌿 AetherSwap: Automated Market Maker (AMM) & Decentralized Exchange

**Intern ID**: `CITS7292`

AetherSwap is an EVM-compatible **Automated Market Maker (AMM)** and decentralized exchange (DEX) built using the Constant Product Formula ($x \cdot y = k$). It allows seamless token swapping, automated liquidity provisioning, and LP token yield generation with 0.3% protocol fee accrual.

---

## 🌟 Key Technical Features

1. **Constant Product Formula ($x \cdot y = k$)**: Guarantees continuous liquidity across price curves with price impact calculation.
2. **0.3% Protocol Trading Fee**: Automatically retained in pool reserves to reward Liquidity Providers (LPs).
3. **Slippage Tolerance & Front-Running Protection**: Custom slippage settings (0.1%, 0.5%, 1.0%) with minimum output guarantees (`amountOutMin`).
4. **Reentrancy Protection**: Custom `nonReentrant` state locks guarding all token swaps and liquidity operations.
5. **Emerald & Amber Gold Light Design System**: Ultra-clean Warm Stone (`#FAFAF9`) background, Emerald (`#059669`) primary CTAs, and Amber Gold (`#D97706`) fee badges.

---

## 🏗️ Architecture & Component Flow

```mermaid
graph TD
    User([Trader / Liquidity Provider]) -->|MetaMask / Virtual Sandbox| Web3Service[Web3 Provider Service]
    Web3Service -->|EVM Method Call| SmartContract[CPAMM.sol]
    
    subgraph SmartContract [EVM Smart Contract Layer]
        ReentrancyGuard[Reentrancy Guard Lock]
        ConstantProduct[Constant Product Engine x*y=k]
        LPTokenEngine[LP Token Minting & Burning]
    end
    
    SmartContract -->|Swap / Mint / Burn Event| FrontendUI[Emerald & Amber Gold Web Interface]
```

---

## 🛠️ Smart Contract Specifications (`contracts/CPAMM.sol`)

### Primary Functions:
- `swap(tokenIn, amountIn, amountOutMin, deadline)`: Swaps exact input token for output token with 0.3% fee deduction and slippage check.
- `addLiquidity(amount0, amount1)`: Mints proportional LP tokens based on pool reserve ratios.
- `removeLiquidity(shares)`: Burns LP tokens and returns proportional reserve assets to user.

---

## 💻 Local Setup & Development

### 1. Installation
```bash
git clone git@github.com:kevhim/Automated-Market-Maker-DEX-.git
cd 03-amm-dex
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5174](http://localhost:5174) in your browser.

### 3. Execute Automated Unit Tests
```bash
npm test
```
Runs Vitest unit tests verifying constant product logic, slippage checks, LP token minting, and reentrancy protection.

### 4. Build for Production
```bash
npm run build
```

---

## 📊 Verification Checklist

- [x] **Smart Contract Logic Verified**: Constant Product formula ($x \cdot y = k$) & fee accrual tested.
- [x] **Security Audit Completed**: Documented in `SECURITY.md` with 0 npm vulnerabilities.
- [x] **Emerald Light Theme**: Distinct Light Theme styling with 0 dark mode remnants.
- [x] **Full DEX Functionality**: Token swapping, liquidity deposit/withdrawal, analytics chart, and contract viewer.
