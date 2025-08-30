import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const portfolios = pgTable("portfolios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  isPaper: boolean("is_paper").notNull().default(false),
  balance: decimal("balance", { precision: 20, scale: 8 }).notNull().default("0"),
  equity: decimal("equity", { precision: 20, scale: 8 }).notNull().default("0"),
  unrealizedPnl: decimal("unrealized_pnl", { precision: 20, scale: 8 }).notNull().default("0"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const trades = pgTable("trades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  portfolioId: varchar("portfolio_id").notNull().references(() => portfolios.id),
  symbol: text("symbol").notNull(), // e.g., "BTC-USDT"
  side: text("side").notNull(), // "LONG" | "SHORT"
  type: text("type").notNull(), // "MARKET" | "LIMIT" | "STOP"
  status: text("status").notNull(), // "OPEN" | "CLOSED"
  orderValue: decimal("order_value", { precision: 20, scale: 8 }).notNull(),
  entryPrice: decimal("entry_price", { precision: 20, scale: 8 }).notNull(),
  exitPrice: decimal("exit_price", { precision: 20, scale: 8 }),
  quantity: decimal("quantity", { precision: 20, scale: 8 }).notNull(),
  leverage: integer("leverage").notNull().default(1),
  pnl: decimal("pnl", { precision: 20, scale: 8 }).default("0"),
  fees: decimal("fees", { precision: 20, scale: 8 }).notNull().default("0"),
  riskReward: decimal("risk_reward", { precision: 10, scale: 2 }),
  strategy: text("strategy"), // "Market", "Scalp", "Bounce", "Break and Retest"
  journalTags: text("journal_tags").array(),
  notes: text("notes"),
  initialMargin: decimal("initial_margin", { precision: 20, scale: 8 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const equityHistory = pgTable("equity_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  portfolioId: varchar("portfolio_id").notNull().references(() => portfolios.id),
  equity: decimal("equity", { precision: 20, scale: 8 }).notNull(),
  dailyPnl: decimal("daily_pnl", { precision: 20, scale: 8 }).notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const marketData = pgTable("market_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: text("symbol").notNull(),
  price: decimal("price", { precision: 20, scale: 8 }).notNull(),
  change24h: decimal("change_24h", { precision: 10, scale: 4 }).notNull(),
  volume24h: decimal("volume_24h", { precision: 20, scale: 8 }).notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertPortfolioSchema = createInsertSchema(portfolios).omit({ id: true, createdAt: true, updatedAt: true });
export const insertTradeSchema = createInsertSchema(trades).omit({ id: true, createdAt: true, updatedAt: true });
export const insertEquityHistorySchema = createInsertSchema(equityHistory).omit({ id: true, timestamp: true });
export const insertMarketDataSchema = createInsertSchema(marketData).omit({ id: true, timestamp: true });

// Types
export type User = typeof users.$inferSelect;
export type Portfolio = typeof portfolios.$inferSelect;
export type Trade = typeof trades.$inferSelect;
export type EquityHistory = typeof equityHistory.$inferSelect;
export type MarketData = typeof marketData.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type InsertEquityHistory = z.infer<typeof insertEquityHistorySchema>;
export type InsertMarketData = z.infer<typeof insertMarketDataSchema>;
