import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export function MarketOverview() {
  const { data: marketData, isLoading } = useQuery({
    queryKey: ["/api/market-data"]
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-secondary rounded w-1/3 mb-4"></div>
            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 bg-secondary rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="market-overview-container">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Market Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="market-data-grid">
          {Array.isArray(marketData) && marketData.map((market: any) => {
            const change = parseFloat(market.change24h);
            const isPositive = change >= 0;
            
            return (
              <div 
                key={market.symbol}
                className="p-4 bg-secondary rounded-lg" 
                data-testid={`market-card-${market.symbol.replace('-', '')}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{market.symbol}</span>
                  <span className={`text-xs ${isPositive ? 'profit' : 'loss'}`}>
                    {isPositive ? '+' : ''}{change.toFixed(2)}%
                  </span>
                </div>
                <p className="text-lg font-mono mt-1" data-testid={`price-${market.symbol.replace('-', '')}`}>
                  ${parseFloat(market.price).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
