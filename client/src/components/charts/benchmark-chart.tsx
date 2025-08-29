import { Card, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const benchmarkData = [
  { month: "Jan", portfolio: 0, btc: 0 },
  { month: "Feb", portfolio: 7.5, btc: 4.2 },
  { month: "Mar", portfolio: -1.0, btc: -3.1 },
  { month: "Apr", portfolio: 11.5, btc: 8.7 },
  { month: "May", portfolio: 15.5, btc: 12.3 },
  { month: "Jun", portfolio: 21.0, btc: 16.8 },
  { month: "Jul", portfolio: 24.5, btc: 18.7 }
];

export function BenchmarkChart() {
  return (
    <Card data-testid="benchmark-chart-container">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Performance vs Market Benchmark</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4" data-testid="benchmark-stats">
            <div>
              <p className="text-muted-foreground text-sm">Your Portfolio</p>
              <p className="text-2xl font-bold profit font-mono">+24.5%</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">BTC (Benchmark)</p>
              <p className="text-2xl font-bold profit font-mono">+18.7%</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Outperformance</p>
              <p className="text-2xl font-bold profit font-mono">+5.8%</p>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <div className="h-48" data-testid="benchmark-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={benchmarkData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 20%)" />
                  <XAxis 
                    dataKey="month" 
                    stroke="hsl(240 5% 65%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(240 5% 65%)"
                    fontSize={12}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "hsl(240 10% 12%)",
                      border: "1px solid hsl(240 10% 20%)",
                      borderRadius: "8px",
                      color: "hsl(0 0% 98%)"
                    }}
                    formatter={(value: number, name: string) => [
                      `${value.toFixed(1)}%`, 
                      name === "portfolio" ? "Your Portfolio" : "BTC Benchmark"
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="portfolio" 
                    stroke="hsl(142 71% 45%)"
                    strokeWidth={2}
                    dot={false}
                    name="portfolio"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="btc" 
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                    name="btc"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
