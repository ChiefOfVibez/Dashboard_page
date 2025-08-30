import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertTradeSchema, insertPortfolioSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const DEFAULT_USER_ID = "user-1";

  // Get portfolios
  app.get("/api/portfolios", async (req, res) => {
    try {
      const portfolios = await storage.getPortfoliosByUserId(DEFAULT_USER_ID);
      res.json(portfolios);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolios" });
    }
  });

  // Update portfolio
  app.patch("/api/portfolios/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const portfolio = await storage.updatePortfolio(id, updates);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to update portfolio" });
    }
  });

  // Get trades for a portfolio
  app.get("/api/portfolios/:id/trades", async (req, res) => {
    try {
      const { id } = req.params;
      const trades = await storage.getTradesByPortfolioId(id);
      res.json(trades);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trades" });
    }
  });

  // Create a new trade
  app.post("/api/trades", async (req, res) => {
    try {
      const tradeData = insertTradeSchema.parse(req.body);
      const trade = await storage.createTrade(tradeData);
      res.json(trade);
    } catch (error) {
      res.status(400).json({ error: "Invalid trade data" });
    }
  });

  // Update trade (close position)
  app.patch("/api/trades/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const trade = await storage.updateTrade(id, updates);
      res.json(trade);
    } catch (error) {
      res.status(500).json({ error: "Failed to update trade" });
    }
  });

  // Get equity history
  app.get("/api/portfolios/:id/equity-history", async (req, res) => {
    try {
      const { id } = req.params;
      const history = await storage.getEquityHistory(id);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch equity history" });
    }
  });

  // Get market data
  app.get("/api/market-data", async (req, res) => {
    try {
      const data = await storage.getLatestMarketData();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch market data" });
    }
  });

  // Calculate unrealized P&L for open positions
  app.get("/api/portfolios/:id/unrealized-pnl", async (req, res) => {
    try {
      const { id } = req.params;
      const trades = await storage.getTradesByPortfolioId(id);
      const marketData = await storage.getLatestMarketData();
      
      const openTrades = trades.filter(t => t.status === "OPEN");
      let totalUnrealizedPnl = 0;
      
      for (const trade of openTrades) {
        const market = marketData.find(m => m.symbol === trade.symbol.replace("-SWAP", ""));
        if (market) {
          const currentPrice = parseFloat(market.price);
          const entryPrice = parseFloat(trade.entryPrice);
          const quantity = parseFloat(trade.quantity);
          
          let pnl = 0;
          if (trade.side === "LONG") {
            pnl = (currentPrice - entryPrice) * quantity;
          } else {
            pnl = (entryPrice - currentPrice) * quantity;
          }
          
          totalUnrealizedPnl += pnl;
        }
      }
      
      res.json({ unrealizedPnl: totalUnrealizedPnl.toFixed(2) });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate unrealized P&L" });
    }
  });

  // Reset paper portfolio
  app.post("/api/portfolios/reset-paper", async (req, res) => {
    try {
      const portfolio = await storage.resetPaperPortfolio(DEFAULT_USER_ID);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to reset paper portfolio" });
    }
  });

  // Toggle mock data
  app.post("/api/settings/mock-data", async (req, res) => {
    try {
      const { enabled } = req.body;
      storage.setMockDataEnabled(enabled);
      res.json({ success: true, mockDataEnabled: enabled });
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle mock data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
