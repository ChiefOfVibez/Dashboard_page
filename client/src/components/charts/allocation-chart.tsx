import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const allocationData = [
  { name: "BTC", value: 45.2, color: "#f59e0b" },
  { name: "ETH", value: 28.7, color: "#3b82f6" },
  { name: "SOL", value: 15.3, color: "#8b5cf6" },
  { name: "Others", value: 10.8, color: "#10b981" }
];

export function AllocationChart() {
  return (
    <Card data-testid="allocation-chart-container">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Portfolio Allocation</h3>
        <div className="h-48 mb-4" data-testid="allocation-chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-2" data-testid="allocation-legend">
          {allocationData.map((item) => (
            <div key={item.name} className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-mono">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
