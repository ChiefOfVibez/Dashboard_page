import { Card, CardContent } from "@/components/ui/card";
import { OrderForm } from "@/components/trading/order-form";
import { MarketOverview } from "@/components/trading/market-overview";
import { OpenPositions } from "@/components/trading/open-positions";

export default function Trading() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-6 space-y-6" data-testid="trading-page">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Entry */}
        <OrderForm />
        
        {/* Market Data */}
        <div className="lg:col-span-2">
          <MarketOverview />
        </div>
      </div>
      
      {/* Open Positions */}
      <OpenPositions />
    </main>
  );
}
