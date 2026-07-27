// AetherSwap Web3 & Constant Product AMM Engine
import { ethers } from "ethers";

export const SUPPORTED_TOKENS = [
  { symbol: "ETH", name: "Ethereum", icon: "💎", decimals: 18, priceUsd: 3250.00 },
  { symbol: "USDC", name: "USD Coin", icon: "💵", decimals: 6, priceUsd: 1.00 },
  { symbol: "AETH", name: "Aether Token", icon: "🌿", decimals: 18, priceUsd: 145.50 },
  { symbol: "WBTC", name: "Wrapped Bitcoin", icon: "₿", decimals: 8, priceUsd: 94200.00 }
];

const INITIAL_POOLS = {
  "ETH-USDC": {
    id: "ETH-USDC",
    token0: "ETH",
    token1: "USDC",
    reserve0: 100.0,
    reserve1: 325000.0,
    totalSupply: 5700.87,
    feeRate: 0.003, // 0.3%
    userLpShares: 570.08, // 10% share
    volume24hUsd: 1420500,
    tvlUsd: 650000,
    apr: 18.4
  },
  "ETH-AETH": {
    id: "ETH-AETH",
    token0: "ETH",
    token1: "AETH",
    reserve0: 200.0,
    reserve1: 4467.35,
    totalSupply: 945.2,
    feeRate: 0.003,
    userLpShares: 0,
    volume24hUsd: 890300,
    tvlUsd: 1300000,
    apr: 24.1
  },
  "WBTC-ETH": {
    id: "WBTC-ETH",
    token0: "WBTC",
    token1: "ETH",
    reserve0: 10.0,
    reserve1: 289.84,
    totalSupply: 53.8,
    feeRate: 0.003,
    userLpShares: 0,
    volume24hUsd: 2150000,
    tvlUsd: 1884000,
    apr: 14.8
  }
};

class Web3AMMEngine {
  constructor() {
    this.mode = "sandbox";
    this.userAddress = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
    this.balances = {
      ETH: 15.45,
      USDC: 8500.0,
      AETH: 250.0,
      WBTC: 0.25
    };

    const savedPools = localStorage.getItem("aetherswap_pools");
    if (savedPools) {
      try {
        this.pools = JSON.parse(savedPools);
      } catch {
        this.pools = JSON.parse(JSON.stringify(INITIAL_POOLS));
      }
    } else {
      this.pools = JSON.parse(JSON.stringify(INITIAL_POOLS));
    }
  }

  savePoolState() {
    localStorage.setItem("aetherswap_pools", JSON.stringify(this.pools));
  }

  getPoolKey(tokenA, tokenB) {
    if ((tokenA === "ETH" && tokenB === "USDC") || (tokenA === "USDC" && tokenB === "ETH")) return "ETH-USDC";
    if ((tokenA === "ETH" && tokenB === "AETH") || (tokenA === "AETH" && tokenB === "ETH")) return "ETH-AETH";
    if ((tokenA === "WBTC" && tokenB === "ETH") || (tokenA === "ETH" && tokenB === "WBTC")) return "WBTC-ETH";
    return "ETH-USDC"; // Default fallback pool
  }

  calculateSwapOutput(tokenInSymbol, tokenOutSymbol, amountInStr) {
    const amountIn = parseFloat(amountInStr || "0");
    if (amountIn <= 0) return { amountOut: 0, priceImpact: 0, spotPrice: 0, minReceived: 0 };

    const poolKey = this.getPoolKey(tokenInSymbol, tokenOutSymbol);
    const pool = this.pools[poolKey];

    const isToken0 = tokenInSymbol === pool.token0;
    const reserveIn = isToken0 ? pool.reserve0 : pool.reserve1;
    const reserveOut = isToken0 ? pool.reserve1 : pool.reserve0;

    // Constant Product formula with 0.3% fee: amountInWithFee = amountIn * 997
    const amountInWithFee = amountIn * 997;
    const numerator = reserveOut * amountInWithFee;
    const denominator = reserveIn * 1000 + amountInWithFee;
    const amountOut = numerator / denominator;

    // Spot Price calculation (reserveOut / reserveIn)
    const initialSpotPrice = reserveOut / reserveIn;
    const effectivePrice = amountOut / amountIn;
    const priceImpact = Math.max(0, ((initialSpotPrice - effectivePrice) / initialSpotPrice) * 100);

    return {
      amountOut,
      priceImpact,
      spotPrice: initialSpotPrice,
      poolKey
    };
  }

  async executeSwap(tokenInSymbol, tokenOutSymbol, amountInStr, slippageTolerancePct = 0.5) {
    const amountIn = parseFloat(amountInStr);
    if (amountIn <= 0) throw new Error("Invalid swap amount");
    if ((this.balances[tokenInSymbol] || 0) < amountIn) {
      throw new Error(`Insufficient ${tokenInSymbol} balance`);
    }

    const { amountOut, priceImpact, poolKey } = this.calculateSwapOutput(tokenInSymbol, tokenOutSymbol, amountInStr);
    const minAmountOut = amountOut * (1 - slippageTolerancePct / 100);

    if (amountOut < minAmountOut) {
      throw new Error("Price impact exceeds slippage tolerance");
    }

    // Execute reserves update
    const pool = this.pools[poolKey];
    const isToken0 = tokenInSymbol === pool.token0;

    if (isToken0) {
      pool.reserve0 += amountIn;
      pool.reserve1 -= amountOut;
    } else {
      pool.reserve1 += amountIn;
      pool.reserve0 -= amountOut;
    }

    // Update User Balances
    this.balances[tokenInSymbol] -= amountIn;
    this.balances[tokenOutSymbol] = (this.balances[tokenOutSymbol] || 0) + amountOut;

    this.savePoolState();
    return { amountOut, priceImpact };
  }

  async addLiquidity(poolKey, amount0Str, amount1Str) {
    const amount0 = parseFloat(amount0Str);
    const amount1 = parseFloat(amount1Str);
    if (amount0 <= 0 || amount1 <= 0) throw new Error("Invalid liquidity amounts");

    const pool = this.pools[poolKey];
    if (this.balances[pool.token0] < amount0 || this.balances[pool.token1] < amount1) {
      throw new Error("Insufficient token balance to add liquidity");
    }

    let shares = 0;
    if (pool.totalSupply === 0) {
      shares = Math.sqrt(amount0 * amount1);
    } else {
      shares = Math.min(
        (amount0 * pool.totalSupply) / pool.reserve0,
        (amount1 * pool.totalSupply) / pool.reserve1
      );
    }

    pool.reserve0 += amount0;
    pool.reserve1 += amount1;
    pool.totalSupply += shares;
    pool.userLpShares = (pool.userLpShares || 0) + shares;

    this.balances[pool.token0] -= amount0;
    this.balances[pool.token1] -= amount1;

    this.savePoolState();
    return shares;
  }

  async removeLiquidity(poolKey, sharesPct) {
    const pool = this.pools[poolKey];
    const userShares = pool.userLpShares || 0;
    if (userShares <= 0) throw new Error("No LP shares to remove");

    const sharesToRemove = (userShares * sharesPct) / 100;
    const amount0 = (sharesToRemove * pool.reserve0) / pool.totalSupply;
    const amount1 = (sharesToRemove * pool.reserve1) / pool.totalSupply;

    pool.reserve0 -= amount0;
    pool.reserve1 -= amount1;
    pool.totalSupply -= sharesToRemove;
    pool.userLpShares -= sharesToRemove;

    this.balances[pool.token0] += amount0;
    this.balances[pool.token1] += amount1;

    this.savePoolState();
    return { amount0, amount1 };
  }

  async connectMetaMask() {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      this.mode = "metamask";
      this.userAddress = accounts[0];
      return { address: accounts[0], mode: "metamask" };
    } else {
      throw new Error("MetaMask extension not detected");
    }
  }

  resetSandboxData() {
    localStorage.removeItem("aetherswap_pools");
    this.pools = JSON.parse(JSON.stringify(INITIAL_POOLS));
    this.balances = { ETH: 15.45, USDC: 8500.0, AETH: 250.0, WBTC: 0.25 };
  }
}

export const web3Service = new Web3AMMEngine();
