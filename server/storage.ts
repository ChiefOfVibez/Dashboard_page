import { 
  type User, 
  type InsertUser, 
  type Portfolio, 
  type InsertPortfolio,
  type Trade,
  type InsertTrade,
  type EquityHistory,
  type InsertEquityHistory,
  type MarketData,
  type InsertMarketData
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Portfolio methods
  getPortfolio(id: string): Promise<Portfolio | undefined>;
  getPortfoliosByUserId(userId: string): Promise<Portfolio[]>;
  createPortfolio(portfolio: InsertPortfolio): Promise<Portfolio>;
  updatePortfolio(id: string, updates: Partial<Portfolio>): Promise<Portfolio>;
  
  // Trade methods
  getTrade(id: string): Promise<Trade | undefined>;
  getTradesByPortfolioId(portfolioId: string): Promise<Trade[]>;
  createTrade(trade: InsertTrade): Promise<Trade>;
  updateTrade(id: string, updates: Partial<Trade>): Promise<Trade>;
  
  // Equity history methods
  getEquityHistory(portfolioId: string): Promise<EquityHistory[]>;
  createEquityHistory(equity: InsertEquityHistory): Promise<EquityHistory>;
  
  // Market data methods
  getLatestMarketData(): Promise<MarketData[]>;
  createMarketData(data: InsertMarketData): Promise<MarketData>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private portfolios: Map<string, Portfolio>;
  private trades: Map<string, Trade>;
  private equityHistory: Map<string, EquityHistory>;
  private marketData: Map<string, MarketData>;
  private mockDataEnabled: boolean = true;

  constructor() {
    this.users = new Map();
    this.portfolios = new Map();
    this.trades = new Map();
    this.equityHistory = new Map();
    this.marketData = new Map();
    this.seedData();
  }

  setMockDataEnabled(enabled: boolean) {
    this.mockDataEnabled = enabled;
    if (enabled) {
      this.seedData();
    } else {
      this.trades.clear();
      this.equityHistory.clear();
    }
  }

  private seedData() {
    // Create a default user
    const defaultUser: User = {
      id: "user-1",
      username: "trader",
      password: "password123"
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create portfolios
    const livePortfolio: Portfolio = {
      id: "portfolio-live",
      userId: defaultUser.id,
      isPaper: false,
      balance: "24892.45",
      equity: "25179.77",
      unrealizedPnl: "287.32",
      createdAt: new Date("2024-01-01"),
      updatedAt: new Date()
    };

    const paperPortfolio: Portfolio = {
      id: "portfolio-paper",
      userId: defaultUser.id,
      isPaper: true,
      balance: "1000.00",
      equity: "1000.00",
      unrealizedPnl: "0",
      createdAt: new Date("2024-01-01"),
      updatedAt: new Date()
    };

    this.portfolios.set(livePortfolio.id, livePortfolio);
    this.portfolios.set(paperPortfolio.id, paperPortfolio);

    // Seed market data
    const marketPairs = [
      { symbol: "BTC-USDT", price: "43247.82", change24h: "2.34", volume24h: "1250000000" },
      { symbol: "ETH-USDT", price: "2387.45", change24h: "1.89", volume24h: "890000000" },
      { symbol: "SOL-USDT", price: "104.23", change24h: "-0.67", volume24h: "340000000" },
      { symbol: "DOGE-USDT", price: "0.08247", change24h: "5.42", volume24h: "180000000" },
      { symbol: "ADA-USDT", price: "0.4521", change24h: "-1.23", volume24h: "280000000" },
      { symbol: "MATIC-USDT", price: "0.8934", change24h: "3.45", volume24h: "190000000" },
      { symbol: "LINK-USDT", price: "15.67", change24h: "0.87", volume24h: "150000000" },
      { symbol: "DOT-USDT", price: "6.234", change24h: "-2.11", volume24h: "120000000" }
    ];

    marketPairs.forEach(data => {
      const market: MarketData = {
        id: randomUUID(),
        symbol: data.symbol,
        price: data.price,
        change24h: data.change24h,
        volume24h: data.volume24h,
        timestamp: new Date()
      };
      this.marketData.set(market.id, market);
    });

    // Generate comprehensive trade data
    this.seedTrades();
    this.seedEquityHistory();
  }

  private seedTrades() {
    if (!this.mockDataEnabled) return;

    const strategies = ["market", "cross", "bounce", "break& retest", "pong"];
    const symbols = ["BTC-USDT-SWAP", "ETH-USDT-SWAP", "SOL-USDC-SWAP", "DOGE-USDT-SWAP", "ADA-USDT-SWAP", "MATIC-USDT-SWAP", "LINK-USDT-SWAP", "DOT-USDT-SWAP"];
    const journalTagsPool = ["scalp", "fomo", "patience", "revenge", "discipline", "overtrading", "perfect-entry", "news-event", "technical-analysis", "support-resistance", "breakout", "pullback", "dip-buy", "momentum", "mean-reversion"];
    const sides = ["LONG", "SHORT"];
    const types = ["MARKET", "LIMIT", "STOP"];
    
    // Generate 100 trades
    for (let i = 0; i < 100; i++) {
      const isOpen = i < 3; // First 3 trades are open positions
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const side = sides[Math.floor(Math.random() * sides.length)];
      const strategy = strategies[Math.floor(Math.random() * strategies.length)];
      const leverage = [1, 5, 10, 20, 50][Math.floor(Math.random() * 5)];
      
      // Generate random journal tags (0-4 tags per trade)
      const numTags = Math.floor(Math.random() * 5);
      const tradeTags = [];
      for (let j = 0; j < numTags; j++) {
        const tag = journalTagsPool[Math.floor(Math.random() * journalTagsPool.length)];
        if (!tradeTags.includes(tag)) {
          tradeTags.push(tag);
        }
      }
      
      const orderValue = (Math.random() * 50000 + 1000).toFixed(2);
      const entryPrice = (Math.random() * 50000 + 100).toFixed(2);
      const quantity = (parseFloat(orderValue) / parseFloat(entryPrice)).toFixed(4);
      
      let exitPrice = null;
      let pnl = "0";
      let riskReward = null;
      
      if (!isOpen) {
        // Closed position - calculate realistic P&L
        const priceChange = (Math.random() - 0.5) * 0.1; // ±10% price change
        exitPrice = (parseFloat(entryPrice) * (1 + priceChange)).toFixed(2);
        
        const pnlAmount = side === "LONG" 
          ? (parseFloat(exitPrice) - parseFloat(entryPrice)) * parseFloat(quantity)
          : (parseFloat(entryPrice) - parseFloat(exitPrice)) * parseFloat(quantity);
        
        pnl = pnlAmount.toFixed(2);
        riskReward = (Math.random() * 5 + 0.5).toFixed(2);
      }
      
      const fees = (parseFloat(orderValue) * 0.001).toFixed(2); // 0.1% fee
      const initialMargin = (parseFloat(orderValue) / leverage).toFixed(2);
      
      const trade: Trade = {
        id: `trade-${i + 1}`,
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol,
        side,
        type: types[Math.floor(Math.random() * types.length)],
        status: isOpen ? "OPEN" : "CLOSED",
        orderValue,
        entryPrice,
        exitPrice,
        quantity,
        leverage,
        pnl,
        fees,
        riskReward,
        strategy,
        journalTags: tradeTags,
        notes: null,
        initialMargin,
        createdAt: new Date(Date.now() - (100 - i) * 24 * 60 * 60 * 1000), // Spread over 100 days
        updatedAt: new Date(Date.now() - (100 - i) * 24 * 60 * 60 * 1000)
      };
      
      this.trades.set(trade.id, trade);
    }
  }

  private seedEquityHistory() {
    const portfolioId = "portfolio-live";
    const startDate = new Date("2024-01-01");
    const days = 180;
    
    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      // Generate realistic equity curve with some volatility
      const baseEquity = 20000;
      const growth = (i / days) * 0.25; // 25% growth over period
      const volatility = (Math.sin(i * 0.1) + Math.random() - 0.5) * 0.02;
      const equity = baseEquity * (1 + growth + volatility);
      
      const dailyPnl = i === 0 ? 0 : equity - (baseEquity * (1 + ((i-1) / days) * 0.25));
      
      const equityRecord: EquityHistory = {
        id: randomUUID(),
        portfolioId,
        equity: equity.toFixed(2),
        dailyPnl: dailyPnl.toFixed(2),
        timestamp: date
      };
      
      this.equityHistory.set(equityRecord.id, equityRecord);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Portfolio methods
  async getPortfolio(id: string): Promise<Portfolio | undefined> {
    return this.portfolios.get(id);
  }

  async getPortfoliosByUserId(userId: string): Promise<Portfolio[]> {
    return Array.from(this.portfolios.values()).filter(p => p.userId === userId);
  }

  async createPortfolio(portfolio: InsertPortfolio): Promise<Portfolio> {
    const id = randomUUID();
    const newPortfolio: Portfolio = { 
      ...portfolio, 
      id, 
      createdAt: new Date(), 
      updatedAt: new Date(),
      isPaper: portfolio.isPaper ?? false,
      balance: portfolio.balance ?? "0",
      equity: portfolio.equity ?? "0",
      unrealizedPnl: portfolio.unrealizedPnl ?? "0"
    };
    this.portfolios.set(id, newPortfolio);
    return newPortfolio;
  }

  async updatePortfolio(id: string, updates: Partial<Portfolio>): Promise<Portfolio> {
    const portfolio = this.portfolios.get(id);
    if (!portfolio) throw new Error("Portfolio not found");
    
    const updated = { ...portfolio, ...updates, updatedAt: new Date() };
    this.portfolios.set(id, updated);
    return updated;
  }

  async resetPaperPortfolio(userId: string): Promise<Portfolio> {
    const paperPortfolio = Array.from(this.portfolios.values()).find(p => p.userId === userId && p.isPaper);
    if (!paperPortfolio) throw new Error("Paper portfolio not found");
    
    const reset = await this.updatePortfolio(paperPortfolio.id, {
      balance: "1000.00",
      equity: "1000.00",
      unrealizedPnl: "0"
    });
    
    // Clear paper trades
    const paperTrades = Array.from(this.trades.values()).filter(t => t.portfolioId === paperPortfolio.id);
    paperTrades.forEach(trade => this.trades.delete(trade.id));
    
    return reset;
  }

  // Trade methods
  async getTrade(id: string): Promise<Trade | undefined> {
    return this.trades.get(id);
  }

  async getTradesByPortfolioId(portfolioId: string): Promise<Trade[]> {
    return Array.from(this.trades.values()).filter(t => t.portfolioId === portfolioId);
  }

  async createTrade(trade: InsertTrade): Promise<Trade> {
    const id = randomUUID();
    const newTrade: Trade = { 
      ...trade, 
      id, 
      createdAt: new Date(), 
      updatedAt: new Date(),
      exitPrice: trade.exitPrice ?? null,
      pnl: trade.pnl ?? "0",
      riskReward: trade.riskReward ?? null,
      strategy: trade.strategy ?? null,
      journalTags: trade.journalTags ?? [],
      notes: trade.notes ?? null,
      leverage: trade.leverage ?? 1,
      initialMargin: trade.initialMargin ?? "0"
    };
    this.trades.set(id, newTrade);
    return newTrade;
  }

  async updateTrade(id: string, updates: Partial<Trade>): Promise<Trade> {
    const trade = this.trades.get(id);
    if (!trade) throw new Error("Trade not found");
    
    const updated = { ...trade, ...updates, updatedAt: new Date() };
    this.trades.set(id, updated);
    return updated;
  }

  // Equity history methods
  async getEquityHistory(portfolioId: string): Promise<EquityHistory[]> {
    return Array.from(this.equityHistory.values())
      .filter(e => e.portfolioId === portfolioId)
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  async createEquityHistory(equity: InsertEquityHistory): Promise<EquityHistory> {
    const id = randomUUID();
    const newEquity: EquityHistory = { 
      ...equity, 
      id, 
      timestamp: new Date() 
    };
    this.equityHistory.set(id, newEquity);
    return newEquity;
  }

  // Market data methods
  async getLatestMarketData(): Promise<MarketData[]> {
    const latest = new Map<string, MarketData>();
    
    Array.from(this.marketData.values()).forEach(data => {
      const existing = latest.get(data.symbol);
      if (!existing || data.timestamp > existing.timestamp) {
        latest.set(data.symbol, data);
      }
    });
    
    return Array.from(latest.values());
  }

  async createMarketData(data: InsertMarketData): Promise<MarketData> {
    const id = randomUUID();
    const newData: MarketData = { 
      ...data, 
      id, 
      timestamp: new Date() 
    };
    this.marketData.set(id, newData);
    return newData;
  }
}

export const storage = new MemStorage();