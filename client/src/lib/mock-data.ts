// Mock data for crypto trading dashboard
// This provides realistic trading scenarios and market data

export const mockTradingPairs = [
  "BTC-USDT",
  "ETH-USDT", 
  "SOL-USDT",
  "DOGE-USDT",
  "ADA-USDT",
  "MATIC-USDT",
  "LINK-USDT",
  "DOT-USDT"
];

export const mockStrategies = [
  "Market",
  "Limit", 
  "Scalp",
  "Bounce",
  "Break and Retest",
  "Momentum",
  "Mean Reversion",
  "Breakout"
];

export const mockJournalTags = [
  "scalp",
  "fomo", 
  "patience",
  "revenge",
  "discipline",
  "overtrading",
  "perfect-entry",
  "news-event",
  "technical-analysis",
  "support-resistance"
];

// Generate realistic price movements
export function generatePriceHistory(startPrice: number, days: number, volatility: number = 0.02) {
  const prices = [];
  let currentPrice = startPrice;
  
  for (let i = 0; i < days; i++) {
    const randomChange = (Math.random() - 0.5) * volatility * 2;
    const trendChange = Math.sin(i * 0.02) * 0.001; // Subtle trend
    currentPrice *= (1 + randomChange + trendChange);
    
    prices.push({
      timestamp: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000),
      price: currentPrice,
      volume: Math.random() * 1000000 + 500000
    });
  }
  
  return prices;
}

// Generate realistic equity curve data
export function generateEquityCurve(startingBalance: number, days: number) {
  const data = [];
  let currentEquity = startingBalance;
  let previousEquity = startingBalance;
  
  for (let i = 0; i < days; i++) {
    // Simulate trading performance with some winning and losing streaks
    const winRate = 0.65; // 65% win rate
    const avgWin = 0.025; // 2.5% average win
    const avgLoss = -0.015; // 1.5% average loss
    
    const isWin = Math.random() < winRate;
    const changePercent = isWin ? 
      (Math.random() * avgWin * 2) : 
      (Math.random() * avgLoss * 2);
    
    // Add some volatility
    const volatility = (Math.random() - 0.5) * 0.01;
    currentEquity *= (1 + changePercent + volatility);
    
    const dailyPnl = currentEquity - previousEquity;
    
    data.push({
      timestamp: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000),
      equity: currentEquity,
      dailyPnl: dailyPnl
    });
    
    previousEquity = currentEquity;
  }
  
  return data;
}

// Calculate portfolio allocation based on trade history
export function calculatePortfolioAllocation(trades: any[]) {
  const allocation: { [key: string]: number } = {};
  let totalValue = 0;
  
  // Calculate current positions value
  trades.filter(t => t.status === "OPEN").forEach(trade => {
    const symbol = trade.symbol.split('-')[0];
    const value = parseFloat(trade.orderValue);
    allocation[symbol] = (allocation[symbol] || 0) + value;
    totalValue += value;
  });
  
  // Convert to percentages
  const percentages = Object.entries(allocation).map(([symbol, value]) => ({
    name: symbol,
    value: (value / totalValue) * 100,
    color: getSymbolColor(symbol)
  }));
  
  return percentages;
}

// Get consistent colors for trading symbols
export function getSymbolColor(symbol: string): string {
  const colors: { [key: string]: string } = {
    'BTC': '#f59e0b', // Yellow/Orange
    'ETH': '#3b82f6', // Blue  
    'SOL': '#8b5cf6', // Purple
    'DOGE': '#f97316', // Orange
    'ADA': '#06b6d4', // Cyan
    'MATIC': '#8b5cf6', // Purple
    'LINK': '#0ea5e9', // Sky blue
    'DOT': '#ec4899', // Pink
  };
  
  return colors[symbol] || '#10b981'; // Default green
}

// Generate realistic market data with price movements
export function generateMarketData() {
  const baseData = [
    { symbol: "BTC-USDT", price: 43247.82, change24h: 2.34 },
    { symbol: "ETH-USDT", price: 2387.45, change24h: 1.89 },
    { symbol: "SOL-USDT", price: 104.23, change24h: -0.67 },
    { symbol: "DOGE-USDT", price: 0.08247, change24h: 5.42 },
    { symbol: "ADA-USDT", price: 0.4521, change24h: -1.23 },
    { symbol: "MATIC-USDT", price: 0.8934, change24h: 3.45 },
    { symbol: "LINK-USDT", price: 15.67, change24h: 0.87 },
    { symbol: "DOT-USDT", price: 6.234, change24h: -2.11 }
  ];
  
  return baseData.map(data => ({
    ...data,
    volume24h: (Math.random() * 500000000 + 100000000).toString(),
    timestamp: new Date()
  }));
}

// Calculate trading statistics from trade history
export function calculateTradingStats(trades: any[]) {
  const closedTrades = trades.filter(t => t.status === "CLOSED");
  const winningTrades = closedTrades.filter(t => parseFloat(t.pnl) > 0);
  const losingTrades = closedTrades.filter(t => parseFloat(t.pnl) <= 0);
  
  const totalTrades = closedTrades.length;
  const winRate = totalTrades > 0 ? (winningTrades.length / totalTrades) * 100 : 0;
  
  const totalPnl = closedTrades.reduce((sum, trade) => sum + parseFloat(trade.pnl), 0);
  const totalWins = winningTrades.reduce((sum, trade) => sum + parseFloat(trade.pnl), 0);
  const totalLosses = Math.abs(losingTrades.reduce((sum, trade) => sum + parseFloat(trade.pnl), 0));
  
  const avgWin = winningTrades.length > 0 ? totalWins / winningTrades.length : 0;
  const avgLoss = losingTrades.length > 0 ? totalLosses / losingTrades.length : 0;
  
  const profitFactor = totalLosses > 0 ? totalWins / totalLosses : totalWins > 0 ? Infinity : 0;
  
  // Calculate long vs short performance
  const longTrades = closedTrades.filter(t => t.side === "LONG");
  const shortTrades = closedTrades.filter(t => t.side === "SHORT");
  
  const longWinRate = longTrades.length > 0 ? 
    (longTrades.filter(t => parseFloat(t.pnl) > 0).length / longTrades.length) * 100 : 0;
  const shortWinRate = shortTrades.length > 0 ? 
    (shortTrades.filter(t => parseFloat(t.pnl) > 0).length / shortTrades.length) * 100 : 0;
  
  return {
    totalTrades,
    winRate: winRate.toFixed(1),
    totalPnl: totalPnl.toFixed(2),
    avgWin: avgWin.toFixed(2),
    avgLoss: avgLoss.toFixed(2),
    profitFactor: profitFactor.toFixed(2),
    longTrades: {
      count: longTrades.length,
      percentage: totalTrades > 0 ? ((longTrades.length / totalTrades) * 100).toFixed(1) : "0",
      winRate: longWinRate.toFixed(1)
    },
    shortTrades: {
      count: shortTrades.length,
      percentage: totalTrades > 0 ? ((shortTrades.length / totalTrades) * 100).toFixed(1) : "0", 
      winRate: shortWinRate.toFixed(1)
    }
  };
}

// Calculate P&L by trading pair
export function calculatePnlByPair(trades: any[]) {
  const pairStats: { [key: string]: { pnl: number, trades: number } } = {};
  
  trades.filter(t => t.status === "CLOSED").forEach(trade => {
    const pair = trade.symbol.replace("-SWAP", "");
    const pnl = parseFloat(trade.pnl);
    
    if (!pairStats[pair]) {
      pairStats[pair] = { pnl: 0, trades: 0 };
    }
    
    pairStats[pair].pnl += pnl;
    pairStats[pair].trades += 1;
  });
  
  return Object.entries(pairStats)
    .map(([pair, stats]) => ({
      pair,
      pnl: stats.pnl.toFixed(2),
      trades: stats.trades,
      symbol: pair.split('-')[0]
    }))
    .sort((a, b) => parseFloat(b.pnl) - parseFloat(a.pnl));
}

// Risk management calculations
export function calculateRiskMetrics(trades: any[], portfolioValue: number) {
  const openTrades = trades.filter(t => t.status === "OPEN");
  
  const totalExposure = openTrades.reduce((sum, trade) => {
    return sum + parseFloat(trade.orderValue) * trade.leverage;
  }, 0);
  
  const riskPercentage = portfolioValue > 0 ? (totalExposure / portfolioValue) * 100 : 0;
  
  const maxDrawdown = calculateMaxDrawdown(trades);
  const sharpeRatio = calculateSharpeRatio(trades);
  
  return {
    totalExposure: totalExposure.toFixed(2),
    riskPercentage: riskPercentage.toFixed(1),
    maxDrawdown: maxDrawdown.toFixed(2),
    sharpeRatio: sharpeRatio.toFixed(2),
    openPositions: openTrades.length
  };
}

function calculateMaxDrawdown(trades: any[]): number {
  // Simplified max drawdown calculation
  const pnlHistory = trades
    .filter(t => t.status === "CLOSED")
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .map(t => parseFloat(t.pnl));
  
  let peak = 0;
  let maxDrawdown = 0;
  let runningTotal = 0;
  
  for (const pnl of pnlHistory) {
    runningTotal += pnl;
    peak = Math.max(peak, runningTotal);
    const drawdown = peak - runningTotal;
    maxDrawdown = Math.max(maxDrawdown, drawdown);
  }
  
  return maxDrawdown;
}

function calculateSharpeRatio(trades: any[]): number {
  const returns = trades
    .filter(t => t.status === "CLOSED")
    .map(t => parseFloat(t.pnl));
  
  if (returns.length === 0) return 0;
  
  const avgReturn = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
  const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);
  
  return stdDev > 0 ? avgReturn / stdDev : 0;
}

// Generate benchmark comparison data
export function generateBenchmarkData() {
  return [
    { month: "Jan", portfolio: 0, btc: 0 },
    { month: "Feb", portfolio: 7.5, btc: 4.2 },
    { month: "Mar", portfolio: -1.0, btc: -3.1 },
    { month: "Apr", portfolio: 11.5, btc: 8.7 },
    { month: "May", portfolio: 15.5, btc: 12.3 },
    { month: "Jun", portfolio: 21.0, btc: 16.8 },
    { month: "Jul", portfolio: 24.5, btc: 18.7 }
  ];
}

// Fear & Greed Index simulation
export function getFearGreedIndex(): { value: number, label: string, color: string } {
  const value = Math.floor(Math.random() * 100);
  
  let label = "";
  let color = "";
  
  if (value <= 25) {
    label = "Extreme Fear";
    color = "#dc2626";
  } else if (value <= 45) {
    label = "Fear"; 
    color = "#ea580c";
  } else if (value <= 55) {
    label = "Neutral";
    color = "#facc15";
  } else if (value <= 75) {
    label = "Greed";
    color = "#16a34a";
  } else {
    label = "Extreme Greed";
    color = "#15803d";
  }
  
  return { value, label, color };
}
