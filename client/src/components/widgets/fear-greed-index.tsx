import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FearGreedIndexProps {
  value?: number;
  label?: string;
  color?: string;
}

export function FearGreedIndex({ value: initialValue = 67, label: initialLabel = "Greed", color: initialColor = "#16a34a" }: FearGreedIndexProps) {
  const [value, setValue] = useState(initialValue);
  const [label, setLabel] = useState(initialLabel);
  const [color, setColor] = useState(initialColor);
  
  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newValue = Math.floor(Math.random() * 40) + 40; // 40-80 range
      setValue(newValue);
      
      if (newValue <= 25) {
        setLabel("Extreme Fear");
        setColor("#dc2626");
      } else if (newValue <= 45) {
        setLabel("Fear");
        setColor("#ea580c");
      } else if (newValue <= 55) {
        setLabel("Neutral");
        setColor("#facc15");
      } else if (newValue <= 75) {
        setLabel("Greed");
        setColor("#16a34a");
      } else {
        setLabel("Extreme Greed");
        setColor("#15803d");
      }
    }, 5000); // Update every 5 seconds
    
    return () => clearInterval(interval);
  }, []);
  // Calculate the needle position (0-180 degrees for half circle)
  const needleAngle = (value / 100) * 180;
  
  return (
    <Card data-testid="fear-greed-index">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-center">Fear & Greed Index</h3>
        
        {/* Gauge Container */}
        <div className="relative flex justify-center items-center mb-4">
          <div className="relative w-48 h-24">
            {/* Background semicircle */}
            <svg className="w-48 h-24" viewBox="0 0 200 100">
              {/* Gradient definitions */}
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="25%" stopColor="#ea580c" />
                  <stop offset="50%" stopColor="#facc15" />
                  <stop offset="75%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
              </defs>
              
              {/* Main arc */}
              <path
                d="M 20 80 A 80 80 0 0 1 180 80"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              
              {/* Tick marks */}
              {[0, 25, 50, 75, 100].map((tick) => {
                const angle = (tick / 100) * 180;
                const radian = (angle - 90) * (Math.PI / 180);
                const x1 = 100 + 70 * Math.cos(radian);
                const y1 = 80 + 70 * Math.sin(radian);
                const x2 = 100 + 60 * Math.cos(radian);
                const y2 = 80 + 60 * Math.sin(radian);
                
                return (
                  <line
                    key={tick}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="hsl(0 0% 40%)"
                    strokeWidth="2"
                  />
                );
              })}
              
              {/* Needle */}
              <g transform={`rotate(${needleAngle - 90} 100 80)`}>
                <line
                  x1="100"
                  y1="80"
                  x2="100"
                  y2="25"
                  stroke={color}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle
                  cx="100"
                  cy="80"
                  r="4"
                  fill={color}
                />
              </g>
            </svg>
            
            {/* Center value display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
              <div className="text-3xl font-bold font-mono" style={{ color }} data-testid="fear-greed-value">
                {value}
              </div>
              <Badge 
                variant="secondary" 
                className="mt-1"
                style={{ backgroundColor: `${color}20`, color }}
                data-testid="fear-greed-label"
              >
                {label}
              </Badge>
            </div>
          </div>
        </div>
        
        {/* Scale labels */}
        <div className="flex justify-between text-xs text-muted-foreground px-2">
          <span>Extreme Fear</span>
          <span>Neutral</span>
          <span>Extreme Greed</span>
        </div>
        
        {/* Description */}
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p>Market sentiment indicator based on volatility, volume, and social signals</p>
        </div>
      </CardContent>
    </Card>
  );
}