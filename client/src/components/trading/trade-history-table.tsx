import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Download, ArrowUpDown } from "lucide-react";

export function TradeHistoryTable() {
  const [strategyFilter, setStrategyFilter] = useState("all");
  const [pairFilter, setPairFilter] = useState("all");
  
  const { data: trades, isLoading } = useQuery({
    queryKey: ["/api/portfolios/portfolio-live/trades"]
  });

  const filteredTrades = Array.isArray(trades) ? trades.filter((trade: any) => {
    if (strategyFilter !== "all" && trade.strategy !== strategyFilter) return false;
    if (pairFilter !== "all" && !trade.symbol.includes(pairFilter)) return false;
    return trade.status === "CLOSED";
  }) : [];

  const handleExport = () => {
    // TODO: Implement CSV export
    console.log("Exporting trade history...");
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-secondary rounded w-1/4"></div>
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-8 bg-secondary rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="trade-history-container">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Trade History</h3>
          <div className="flex items-center space-x-4" data-testid="trade-filters">
            <Select value={strategyFilter} onValueChange={setStrategyFilter}>
              <SelectTrigger className="w-40" data-testid="select-strategy">
                <SelectValue placeholder="All Strategies" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Strategies</SelectItem>
                <SelectItem value="Market">Market</SelectItem>
                <SelectItem value="Limit">Limit</SelectItem>
                <SelectItem value="Scalp">Scalp</SelectItem>
                <SelectItem value="Bounce">Bounce</SelectItem>
                <SelectItem value="Break and Retest">Break and Retest</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={pairFilter} onValueChange={setPairFilter}>
              <SelectTrigger className="w-32" data-testid="select-pair">
                <SelectValue placeholder="All Pairs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pairs</SelectItem>
                <SelectItem value="BTC">BTC-USDT</SelectItem>
                <SelectItem value="ETH">ETH-USDT</SelectItem>
                <SelectItem value="SOL">SOL-USDT</SelectItem>
                <SelectItem value="DOGE">DOGE-USDT</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              data-testid="button-export-csv"
            >
              <Download className="mr-2" size={14} />
              Export CSV
            </Button>
          </div>
        </div>
        
        <div className="table-scroll" data-testid="trade-history-table">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="pb-3 text-muted-foreground font-medium">
                  Contract <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Type <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Order Value <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  P&L <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Result <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Risk:Reward <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Strategy <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Leverage <ArrowUpDown className="inline ml-1" size={12} />
                </th>
                <th className="pb-3 text-muted-foreground font-medium">
                  Fees <ArrowUpDown className="inline ml-1" size={12} />
                </th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {filteredTrades.map((trade: any) => {
                const pnl = parseFloat(trade.pnl);
                const isWin = pnl > 0;
                
                return (
                  <tr key={trade.id} className="border-b border-border/50" data-testid={`trade-row-${trade.id}`}>
                    <td className="py-3">{trade.symbol}</td>
                    <td className="py-3">
                      <Badge 
                        variant={trade.side === "LONG" ? "default" : "destructive"}
                        className="text-xs"
                      >
                        CLOSE {trade.side}
                      </Badge>
                    </td>
                    <td className="py-3">${parseFloat(trade.orderValue).toLocaleString()}</td>
                    <td className={`py-3 ${pnl >= 0 ? 'profit' : 'loss'}`}>
                      {pnl >= 0 ? '+' : ''}${Math.abs(pnl).toFixed(2)}
                    </td>
                    <td className={`py-3 ${isWin ? 'profit' : 'loss'}`}>
                      {isWin ? "WIN" : "LOSS"}
                    </td>
                    <td className="py-3">{trade.riskReward || "N/A"}</td>
                    <td className="py-3">{trade.strategy}</td>
                    <td className="py-3">{trade.leverage}x</td>
                    <td className="py-3">${parseFloat(trade.fees).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
