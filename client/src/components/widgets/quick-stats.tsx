import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Target, Activity } from "lucide-react";

export function QuickStats() {
  const stats = [
    {
      label: "Total Volume",
      value: "$2.8B",
      change: "+12.5%",
      icon: DollarSign,
      isPositive: true
    },
    {
      label: "Active Traders",
      value: "147K",
      change: "+5.2%",
      icon: Activity,
      isPositive: true
    },
    {
      label: "Win Rate",
      value: "68.4%",
      change: "-2.1%",
      icon: Target,
      isPositive: false
    }
  ];

  return (
    <Card data-testid="quick-stats">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Market Overview</h3>
        
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between" data-testid={`stat-${index}`}>
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-secondary">
                  <stat.icon size={16} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-semibold font-mono">{stat.value}</p>
                </div>
              </div>
              
              <Badge 
                variant={stat.isPositive ? "default" : "destructive"}
                className="font-mono text-xs"
              >
                {stat.isPositive ? (
                  <TrendingUp size={10} className="mr-1" />
                ) : (
                  <TrendingDown size={10} className="mr-1" />
                )}
                {stat.change}
              </Badge>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Last Updated</span>
            <span className="font-mono">2 min ago</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}