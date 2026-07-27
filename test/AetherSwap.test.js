import { describe, it, expect, beforeEach } from "vitest";

// Mock JavaScript Implementation of CPAMM Contract Logic for Vitest Testing
class VitestCPAMM {
  constructor(res0, res1) {
    this.reserve0 = res0;
    this.reserve1 = res1;
    this.totalSupply = Math.sqrt(res0 * res1);
    this.lpBalances = { "0xCreator": this.totalSupply };
    this.reentrancyLocked = false;
  }

  getAmountOut(amountIn, isToken0) {
    if (amountIn <= 0) throw new Error("InvalidAmount");
    const reserveIn = isToken0 ? this.reserve0 : this.reserve1;
    const reserveOut = isToken0 ? this.reserve1 : this.reserve0;
    const amountInWithFee = amountIn * 997;
    const numerator = reserveOut * amountInWithFee;
    const denominator = reserveIn * 1000 + amountInWithFee;
    return numerator / denominator;
  }

  swap(amountIn, isToken0, amountOutMin) {
    if (this.reentrancyLocked) throw new Error("ReentrancyGuardTriggered");
    this.reentrancyLocked = true;
    try {
      const amountOut = this.getAmountOut(amountIn, isToken0);
      if (amountOut < amountOutMin) {
        throw new Error("InsufficientOutput");
      }

      if (isToken0) {
        this.reserve0 += amountIn;
        this.reserve1 -= amountOut;
      } else {
        this.reserve1 += amountIn;
        this.reserve0 -= amountOut;
      }
      return amountOut;
    } finally {
      this.reentrancyLocked = false;
    }
  }

  addLiquidity(amount0, amount1, userAddress) {
    if (amount0 <= 0 || amount1 <= 0) throw new Error("InvalidAmount");
    let shares = 0;
    if (this.totalSupply === 0) {
      shares = Math.sqrt(amount0 * amount1);
    } else {
      shares = Math.min(
        (amount0 * this.totalSupply) / this.reserve0,
        (amount1 * this.totalSupply) / this.reserve1
      );
    }
    if (shares <= 0) throw new Error("ZeroShares");
    this.totalSupply += shares;
    this.lpBalances[userAddress] = (this.lpBalances[userAddress] || 0) + shares;
    this.reserve0 += amount0;
    this.reserve1 += amount1;
    return shares;
  }

  removeLiquidity(shares, userAddress) {
    const userShares = this.lpBalances[userAddress] || 0;
    if (shares <= 0 || userShares < shares) throw new Error("InvalidAmount");
    const amount0 = (shares * this.reserve0) / this.totalSupply;
    const amount1 = (shares * this.reserve1) / this.totalSupply;
    this.totalSupply -= shares;
    this.lpBalances[userAddress] -= shares;
    this.reserve0 -= amount0;
    this.reserve1 -= amount1;
    return { amount0, amount1 };
  }
}

describe("AetherSwap AMM Smart Contract Logic", () => {
  let dex;

  beforeEach(() => {
    // Initial Pool: 100 ETH / 325,000 USDC (Spot Price = $3,250 / ETH)
    dex = new VitestCPAMM(100, 325000);
  });

  it("should initialize reserves and initial LP token supply", () => {
    expect(dex.reserve0).toBe(100);
    expect(dex.reserve1).toBe(325000);
    expect(dex.totalSupply).toBeCloseTo(5700.87, 1);
  });

  it("should calculate exact swap output with 0.3% fee", () => {
    // Swapping 1 ETH for USDC
    const expectedUsdc = dex.getAmountOut(1, true);
    expect(expectedUsdc).toBeGreaterThan(3100);
    expect(expectedUsdc).toBeLessThan(3250); // Less than spot due to price impact & fee
  });

  it("should execute valid swap and preserve constant product invariant growth", () => {
    const kBefore = dex.reserve0 * dex.reserve1;
    const amountOut = dex.swap(2, true, 3000); // Swap 2 ETH with min 3000 USDC
    const kAfter = dex.reserve0 * dex.reserve1;
    
    expect(amountOut).toBeGreaterThan(6000);
    expect(kAfter).toBeGreaterThan(kBefore); // k increases slightly due to 0.3% fee retention!
  });

  it("should revert swap if output is below minimum slippage tolerance", () => {
    expect(() => {
      // Demanding 4,000 USDC for 1 ETH will fail slippage check
      dex.swap(1, true, 4000);
    }).toThrow("InsufficientOutput");
  });

  it("should mint LP tokens proportionally when liquidity is added", () => {
    const initialLp = dex.totalSupply;
    // Add 10 ETH and 32,500 USDC (10% liquidity increase)
    const newShares = dex.addLiquidity(10, 32500, "0xUserA");
    expect(newShares).toBeCloseTo(initialLp * 0.1, 1);
    expect(dex.lpBalances["0xUserA"]).toBe(newShares);
    expect(dex.reserve0).toBe(110);
    expect(dex.reserve1).toBe(357500);
  });

  it("should burn LP tokens and return proportional reserve assets", () => {
    const shares = dex.addLiquidity(10, 32500, "0xUserB");
    const { amount0, amount1 } = dex.removeLiquidity(shares, "0xUserB");
    
    expect(amount0).toBeCloseTo(10, 2);
    expect(amount1).toBeCloseTo(32500, 2);
    expect(dex.lpBalances["0xUserB"]).toBe(0);
  });

  it("should block reentrancy attack recursions", () => {
    dex.reentrancyLocked = true;
    expect(() => {
      dex.swap(1, true, 100);
    }).toThrow("ReentrancyGuardTriggered");
  });
});
