import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { format } from "date-fns";

interface EquityChartProps {
  data: any[];
}

const timeframeButtons = [
  { label: "1W", value: "1w" },
  { label: "1M", value: "1m" },
  { label: "3M", value: "3m" },
  { label: "6M", value: "6m" },
  { label: "1Y", value: "1y" },
  { label: "All", value: "all" },
  { label: "Custom", value: "custom" }
];

export function EquityChart({ data }: EquityChartProps) {
  const [chartType, setChartType] = useState<"equity" | "pnl">("equity");
  const [timeframe, setTimeframe] = useState("1w");
  const [dateRange, setDateRange] = useState<{from: Date | undefined, to: Date | undefined}>({from: undefined, to: undefined});
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Process data for charts
  const chartData = data?.map((item: any, index: number) => ({
    date: new Date(item.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    equity: parseFloat(item.equity),
    pnl: parseFloat(item.dailyPnl),
    index
  })).slice(-30) || []; // Show last 30 days

  return (
    <Card data-testid="equity-chart-container">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold">Portfolio Performance</h3>
            <div className="flex space-x-1" data-testid="chart-type-toggle">
              <Button
                variant={chartType === "equity" ? "default" : "ghost"}
                size="sm"
                onClick={() => setChartType("equity")}
                data-testid="button-equity-chart"
              >
                Equity
              </Button>
              <Button
                variant={chartType === "pnl" ? "default" : "ghost"}
                size="sm"
                onClick={() => setChartType("pnl")}
                data-testid="button-pnl-chart"
              >
                Daily P&L
              </Button>
            </div>
          </div>
          
          {/* Timeframe Selection */}
          <div className="flex space-x-1" data-testid="timeframe-buttons">
            {timeframeButtons.map((tf) => (
              tf.value === "custom" ? (
                <Popover key={tf.value} open={showDatePicker} onOpenChange={setShowDatePicker}>
                  <PopoverTrigger asChild>
                    <Button
                      variant={timeframe === "custom" ? "default" : "ghost"}
                      size="sm"
                      className="text-xs"
                      data-testid="button-timeframe-custom"
                    >
                      <CalendarIcon className="mr-1" size={12} />
                      Custom
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                      mode="range"
                      selected={dateRange}
                      onSelect={(range) => {
                        setDateRange(range || {from: undefined, to: undefined});
                        if (range?.from && range?.to) {
                          setTimeframe("custom");
                          setShowDatePicker(false);
                        }
                      }}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              ) : (
                <Button
                  key={tf.value}
                  variant={timeframe === tf.value ? "default" : "ghost"}
                  size="sm"
                  className="text-xs"
                  onClick={() => setTimeframe(tf.value)}
                  data-testid={`button-timeframe-${tf.value}`}
                >
                  {tf.label}
                </Button>
              )
            ))}
          </div>
        </div>
        
        <div className="h-96" data-testid="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "equity" ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 20%)" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(240 5% 65%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(240 5% 65%)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(240 10% 12%)",
                    border: "1px solid hsl(240 10% 20%)",
                    borderRadius: "8px",
                    color: "hsl(0 0% 98%)"
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "Equity"]}
                />
                <Line 
                  type="monotone" 
                  dataKey="equity" 
                  stroke="hsl(142 71% 45%)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "hsl(142 71% 45%)" }}
                />
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 20%)" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(240 5% 65%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(240 5% 65%)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value.toFixed(0)}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(240 10% 12%)",
                    border: "1px solid hsl(240 10% 20%)",
                    borderRadius: "8px",
                    color: "hsl(0 0% 98%)"
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "Daily P&L"]}
                />
                <Bar 
                  dataKey="pnl" 
                  radius={[2, 2, 0, 0]}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.pnl >= 0 ? "hsl(142 71% 45%)" : "hsl(0 84% 60%)"} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
