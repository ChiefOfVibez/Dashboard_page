import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, Target, PieChart, AlertTriangle } from "lucide-react";
import { EquityChart } from "@/components/charts/equity-chart";
import { AllocationChart } from "@/components/charts/allocation-chart";
import { BenchmarkChart } from "@/components/charts/benchmark-chart";
import { TradeHistoryTable } from "@/components/trading/trade-history-table";

export default function Performance() {
  const { data: portfolios } = useQuery({
    queryKey: ["/api/portfolios"]
  });

  const { data: equityHistory } = useQuery({
    queryKey: ["/api/portfolios/portfolio-live/equity-history"]
  });

  const livePortfolio = Array.isArray(portfolios) ? portfolios.find((p: any) => !p.isPaper) : undefined;
  const balance = parseFloat(livePortfolio?.balance || "0");
  const equity = parseFloat(livePortfolio?.equity || "0");
  const unrealizedPnl = parseFloat(livePortfolio?.unrealizedPnl || "0");
  const totalPnl = equity - 20000; // Assuming starting balance was 20k
  const roi = ((totalPnl / 20000) * 100).toFixed(1);

  return (
    <main className="max-w-7xl mx-auto px-6 py-6 space-y-6" data-testid="performance-page">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="stats-grid">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total P&L</p>
                <p className={`text-2xl font-bold font-mono ${totalPnl >= 0 ? 'profit' : 'loss'}`} data-testid="text-total-pnl">
                  {totalPnl >= 0 ? '+' : ''}${totalPnl.toFixed(2)}
                </p>
              </div>
              <div className="w-8 h-8 bg-profit/20 rounded-lg flex items-center justify-center">
                <ArrowUp className="text-profit" size={16} />
              </div>
            </div>
            <p className="text-sm profit mt-1" data-testid="text-roi">+{roi}% ROI</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Win Rate</p>
                <p className="text-2xl font-bold font-mono" data-testid="text-win-rate">68.4%</p>
              </div>
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <Target className="text-primary" size={16} />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-1">87/127 trades</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Open Positions</p>
                <p className="text-2xl font-bold font-mono" data-testid="text-open-positions">3</p>
              </div>
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                <PieChart className="text-accent-foreground" size={16} />
              </div>
            </div>
            <p className="text-sm profit mt-1" data-testid="text-unrealized-pnl">+${unrealizedPnl.toFixed(2)} unrealized</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Risk Exposure</p>
                <p className="text-2xl font-bold font-mono" data-testid="text-risk-exposure">$1,247</p>
              </div>
              <div className="w-8 h-8 bg-destructive/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="text-destructive" size={16} />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-1">5.0% of balance</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <EquityChart data={Array.isArray(equityHistory) ? equityHistory : []} />
        </div>
        
        {/* Portfolio Allocation */}
        <AllocationChart />
      </div>

      {/* Performance Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trading Statistics */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Trading Statistics</h3>
            <div className="grid grid-cols-2 gap-4" data-testid="trading-stats">
              <div>
                <p className="text-muted-foreground text-sm">Total Trades</p>
                <p className="text-xl font-bold font-mono">127</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Avg Win</p>
                <p className="text-xl font-bold profit font-mono">+$184.32</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Avg Loss</p>
                <p className="text-xl font-bold loss font-mono">-$89.45</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Profit Factor</p>
                <p className="text-xl font-bold font-mono">2.06</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Long Trades</p>
                <p className="text-xl font-bold font-mono">74 (58.3%)</p>
                <p className="text-sm profit">71.6% Win Rate</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Short Trades</p>
                <p className="text-xl font-bold font-mono">53 (41.7%)</p>
                <p className="text-sm profit">64.2% Win Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* P&L by Trading Pair */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">P&L by Trading Pair</h3>
            <div className="space-y-3" data-testid="pnl-by-pair">
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-bold">BTC</div>
                  <span className="font-medium">BTC-USDT</span>
                </div>
                <div className="text-right">
                  <p className="font-mono profit">+$2,847.92</p>
                  <p className="text-xs text-muted-foreground">42 trades</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">ETH</div>
                  <span className="font-medium">ETH-USDT</span>
                </div>
                <div className="text-right">
                  <p className="font-mono profit">+$1,456.23</p>
                  <p className="text-xs text-muted-foreground">31 trades</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold">SOL</div>
                  <span className="font-medium">SOL-USDT</span>
                </div>
                <div className="text-right">
                  <p className="font-mono profit">+$892.15</p>
                  <p className="text-xs text-muted-foreground">28 trades</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">DOGE</div>
                  <span className="font-medium">DOGE-USDT</span>
                </div>
                <div className="text-right">
                  <p className="font-mono loss">-$303.85</p>
                  <p className="text-xs text-muted-foreground">26 trades</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance vs Market Benchmark */}
      <BenchmarkChart />

      {/* Trade History Table */}
      <TradeHistoryTable />
    </main>
  );
}
