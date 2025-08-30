import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface SentimentData {
  symbol: string;
  sentiment: "bullish" | "bearish" | "neutral";
  percentage: number;
  volume: string;
}

const mockSentimentData: SentimentData[] = [
  { symbol: "BTC", sentiment: "bullish", percentage: 73, volume: "$2.4B" },
  { symbol: "ETH", sentiment: "bullish", percentage: 67, volume: "$1.8B" },
  { symbol: "SOL", sentiment: "neutral", percentage: 52, volume: "$890M" },
  { symbol: "DOGE", sentiment: "bearish", percentage: 34, volume: "$450M" },
  { symbol: "ADA", sentiment: "neutral", percentage: 48, volume: "$320M" },
];

export function MarketSentiment() {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp size={14} className="text-green-500" />;
      case "bearish":
        return <TrendingDown size={14} className="text-red-500" />;
      default:
        return <Minus size={14} className="text-yellow-500" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return "text-green-500";
      case "bearish":
        return "text-red-500";
      default:
        return "text-yellow-500";
    }
  };

  return (
    <Card data-testid="market-sentiment">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Market Sentiment</h3>
        
        <div className="space-y-3">
          {mockSentimentData.map((item) => (
            <div key={item.symbol} className="flex items-center justify-between" data-testid={`sentiment-${item.symbol}`}>
              <div className="flex items-center space-x-3">
                <span className="font-mono font-semibold w-12">{item.symbol}</span>
                {getSentimentIcon(item.sentiment)}
                <span className={`text-sm font-medium ${getSentimentColor(item.sentiment)}`}>
                  {item.sentiment.toUpperCase()}
                </span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <span className={`font-mono ${getSentimentColor(item.sentiment)}`}>
                  {item.percentage}%
                </span>
                <span className="text-muted-foreground">{item.volume}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Overall Market</span>
            <Badge variant="secondary" className="text-green-600 bg-green-100 dark:bg-green-900/20">
              <TrendingUp size={12} className="mr-1" />
              Bullish 64%
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}