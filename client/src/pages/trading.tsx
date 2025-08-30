import { FearGreedIndex } from "@/components/widgets/fear-greed-index";
import { MarketSentiment } from "@/components/widgets/market-sentiment";
import { QuickStats } from "@/components/widgets/quick-stats";

export default function Trading() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-6 space-y-6" data-testid="trading-page">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fear & Greed Index */}
        <FearGreedIndex />
        
        {/* Market Sentiment */}
        <MarketSentiment />
        
        {/* Quick Stats */}
        <QuickStats />
      </div>
      
      <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
        <h2 className="text-xl font-semibold text-muted-foreground mb-2">Trading Interface</h2>
        <p className="text-muted-foreground">Advanced trading tools and order management coming soon...</p>
      </div>
    </main>
  );
}
