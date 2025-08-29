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

  constructor() {
    this.users = new Map();
    this.portfolios = new Map();
    this.trades = new Map();
    this.equityHistory = new Map();
    this.marketData = new Map();
    this.seedData();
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
      balance: "50000.00",
      equity: "50000.00",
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
      { symbol: "DOGE-USDT", price: "0.08247", change24h: "5.42", volume24h: "180000000" }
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

    // Seed some sample trades for the live portfolio
    this.seedTrades();
    this.seedEquityHistory();
  }

  private seedTrades() {
    const sampleTrades: Trade[] = [
      {
        id: "trade-1",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "BTC-USDT-SWAP",
        side: "LONG",
        type: "MARKET",
        status: "CLOSED",
        orderValue: "13921.39",
        entryPrice: "42847.32",
        exitPrice: "43247.82",
        quantity: "0.324",
        leverage: 14,
        pnl: "-888.69",
        fees: "994.39",
        riskReward: "1.37",
        strategy: "Market",
        journalTags: [],
        notes: "",
        createdAt: new Date("2024-07-15"),
        updatedAt: new Date("2024-07-15")
      },
      {
        id: "trade-2",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "ETH-USDT-SWAP",
        side: "SHORT",
        type: "LIMIT",
        status: "CLOSED",
        orderValue: "17294.04",
        entryPrice: "2421.67",
        exitPrice: "2387.45",
        quantity: "7.24",
        leverage: 17,
        pnl: "-203.50",
        fees: "1017.30",
        riskReward: "2.90",
        strategy: "Limit",
        journalTags: ["scalp"],
        notes: "",
        createdAt: new Date("2024-07-14"),
        updatedAt: new Date("2024-07-14")
      },
      {
        id: "trade-3",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "SOL-USDC-SWAP",
        side: "LONG",
        type: "MARKET",
        status: "CLOSED",
        orderValue: "770.08",
        entryPrice: "107.89",
        exitPrice: "104.23",
        quantity: "7.14",
        leverage: 39,
        pnl: "21.15",
        fees: "19.74",
        riskReward: "4.81",
        strategy: "Bounce",
        journalTags: ["fomo", "patience"],
        notes: "",
        createdAt: new Date("2024-07-13"),
        updatedAt: new Date("2024-07-13")
      },
      {
        id: "trade-4",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "DOGE-USDT-SWAP",
        side: "SHORT",
        type: "LIMIT",
        status: "CLOSED",
        orderValue: "1201.29",
        entryPrice: "0.09247",
        exitPrice: "0.08247",
        quantity: "12989",
        leverage: 4,
        pnl: "18.20",
        fees: "300.32",
        riskReward: "2.92",
        strategy: "Break and Retest",
        journalTags: ["revenge"],
        notes: "",
        createdAt: new Date("2024-07-12"),
        updatedAt: new Date("2024-07-12")
      },
      // Open positions
      {
        id: "trade-open-1",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "BTC-USDT",
        side: "LONG",
        type: "MARKET",
        status: "OPEN",
        orderValue: "1003.47",
        entryPrice: "42847.32",
        exitPrice: null,
        quantity: "0.0234",
        leverage: 1,
        pnl: "0",
        fees: "5.02",
        riskReward: null,
        strategy: "Market",
        journalTags: [],
        notes: "",
        createdAt: new Date("2024-07-16"),
        updatedAt: new Date("2024-07-16")
      },
      {
        id: "trade-open-2",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "ETH-USDT",
        side: "SHORT",
        type: "LIMIT",
        status: "OPEN",
        orderValue: "2039.27",
        entryPrice: "2421.67",
        exitPrice: null,
        quantity: "0.842",
        leverage: 1,
        pnl: "0",
        fees: "10.20",
        riskReward: null,
        strategy: "Limit",
        journalTags: ["scalp"],
        notes: "",
        createdAt: new Date("2024-07-16"),
        updatedAt: new Date("2024-07-16")
      },
      {
        id: "trade-open-3",
        userId: "user-1",
        portfolioId: "portfolio-live",
        symbol: "SOL-USDT",
        side: "LONG",
        type: "MARKET",
        status: "OPEN",
        orderValue: "1042.95",
        entryPrice: "107.89",
        exitPrice: null,
        quantity: "9.67",
        leverage: 1,
        pnl: "0",
        fees: "5.21",
        riskReward: null,
        strategy: "Bounce",
        journalTags: ["patience"],
        notes: "",
        createdAt: new Date("2024-07-16"),
        updatedAt: new Date("2024-07-16")
      }
    ];

    sampleTrades.forEach(trade => {
      this.trades.set(trade.id, trade);
    });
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
      leverage: trade.leverage ?? 1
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
