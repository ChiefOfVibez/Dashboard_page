import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function OpenPositions() {
  const { data: trades, isLoading } = useQuery({
    queryKey: ["/api/portfolios/portfolio-live/trades"]
  });

  const { data: marketData } = useQuery({
    queryKey: ["/api/market-data"]
  });

  const openTrades = Array.isArray(trades) ? trades.filter((trade: any) => trade.status === "OPEN") : [];

  const calculateUnrealizedPnl = (trade: any) => {
    const market = Array.isArray(marketData) ? marketData.find((m: any) => m.symbol === trade.symbol.replace("-SWAP", "")) : undefined;
    if (!market) return { pnl: 0, roe: 0 };
    
    const currentPrice = parseFloat(market.price);
    const entryPrice = parseFloat(trade.entryPrice);
    const quantity = parseFloat(trade.quantity);
    
    let pnl = 0;
    if (trade.side === "LONG") {
      pnl = (currentPrice - entryPrice) * quantity;
    } else {
      pnl = (entryPrice - currentPrice) * quantity;
    }
    
    const roe = (pnl / parseFloat(trade.orderValue)) * 100;
    return { pnl, roe };
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-secondary rounded w-1/4"></div>
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-secondary rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="open-positions-container">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Open Positions</h3>
        <div className="overflow-x-auto" data-testid="open-positions-table">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="pb-3 text-muted-foreground font-medium">Symbol</th>
                <th className="pb-3 text-muted-foreground font-medium">Side</th>
                <th className="pb-3 text-muted-foreground font-medium">Size</th>
                <th className="pb-3 text-muted-foreground font-medium">Entry Price</th>
                <th className="pb-3 text-muted-foreground font-medium">Mark Price</th>
                <th className="pb-3 text-muted-foreground font-medium">Unrealized PnL</th>
                <th className="pb-3 text-muted-foreground font-medium">ROE%</th>
                <th className="pb-3 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {openTrades.map((trade: any) => {
                const { pnl, roe } = calculateUnrealizedPnl(trade);
                const market = Array.isArray(marketData) ? marketData.find((m: any) => m.symbol === trade.symbol.replace("-SWAP", "")) : undefined;
                
                return (
                  <tr key={trade.id} className="border-b border-border/50" data-testid={`position-row-${trade.id}`}>
                    <td className="py-3">{trade.symbol}</td>
                    <td className="py-3">
                      <Badge variant={trade.side === "LONG" ? "default" : "destructive"}>
                        {trade.side}
                      </Badge>
                    </td>
                    <td className="py-3">{trade.quantity} {trade.symbol.split('-')[0]}</td>
                    <td className="py-3">${parseFloat(trade.entryPrice).toLocaleString()}</td>
                    <td className="py-3">${market ? parseFloat(market.price).toLocaleString() : "Loading..."}</td>
                    <td className={`py-3 ${pnl >= 0 ? 'profit' : 'loss'}`}>
                      {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                    </td>
                    <td className={`py-3 ${roe >= 0 ? 'profit' : 'loss'}`}>
                      {roe >= 0 ? '+' : ''}{roe.toFixed(2)}%
                    </td>
                    <td className="py-3">
                      <Button 
                        size="sm" 
                        variant="destructive"
                        data-testid={`button-close-${trade.id}`}
                      >
                        Close
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {openTrades.length === 0 && (
            <div className="text-center py-8 text-muted-foreground" data-testid="no-open-positions">
              No open positions
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
