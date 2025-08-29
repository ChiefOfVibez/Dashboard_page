import { useQuery } from "@tanstack/react-query";

export function useTradingData(portfolioId: string = "portfolio-live") {
  const portfoliosQuery = useQuery({
    queryKey: ["/api/portfolios"]
  });

  const tradesQuery = useQuery({
    queryKey: ["/api/portfolios", portfolioId, "trades"]
  });

  const equityHistoryQuery = useQuery({
    queryKey: ["/api/portfolios", portfolioId, "equity-history"]
  });

  const marketDataQuery = useQuery({
    queryKey: ["/api/market-data"]
  });

  const unrealizedPnlQuery = useQuery({
    queryKey: ["/api/portfolios", portfolioId, "unrealized-pnl"]
  });

  return {
    portfolios: portfoliosQuery.data,
    trades: tradesQuery.data,
    equityHistory: equityHistoryQuery.data,
    marketData: marketDataQuery.data,
    unrealizedPnl: unrealizedPnlQuery.data,
    isLoading: portfoliosQuery.isLoading || tradesQuery.isLoading || equityHistoryQuery.isLoading || marketDataQuery.isLoading
  };
}
