import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function OrderForm() {
  const [orderSide, setOrderSide] = useState<"buy" | "sell">("buy");
  const [pair, setPair] = useState("BTC-USDT");
  const [orderType, setOrderType] = useState("market");
  const [amount, setAmount] = useState("");
  const [leverage, setLeverage] = useState(1);

  const leverageOptions = [1, 5, 10, 20];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement order placement
    console.log("Placing order:", { orderSide, pair, orderType, amount, leverage });
  };

  return (
    <Card data-testid="order-form-container">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Place Order</h3>
        <form onSubmit={handleSubmit} className="space-y-4" data-testid="order-form">
          <div className="flex space-x-2">
            <Button
              type="button"
              variant={orderSide === "buy" ? "default" : "outline"}
              className={`flex-1 ${orderSide === "buy" ? 'bg-profit hover:bg-profit/90' : ''}`}
              onClick={() => setOrderSide("buy")}
              data-testid="button-buy"
            >
              Buy
            </Button>
            <Button
              type="button"
              variant={orderSide === "sell" ? "destructive" : "outline"}
              className="flex-1"
              onClick={() => setOrderSide("sell")}
              data-testid="button-sell"
            >
              Sell
            </Button>
          </div>
          
          <div>
            <Label htmlFor="pair">Trading Pair</Label>
            <Select value={pair} onValueChange={setPair}>
              <SelectTrigger data-testid="select-pair">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BTC-USDT">BTC-USDT</SelectItem>
                <SelectItem value="ETH-USDT">ETH-USDT</SelectItem>
                <SelectItem value="SOL-USDT">SOL-USDT</SelectItem>
                <SelectItem value="DOGE-USDT">DOGE-USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="orderType">Order Type</Label>
            <Select value={orderType} onValueChange={setOrderType}>
              <SelectTrigger data-testid="select-order-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="market">Market</SelectItem>
                <SelectItem value="limit">Limit</SelectItem>
                <SelectItem value="stop">Stop</SelectItem>
                <SelectItem value="stop-limit">Stop Limit</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="amount">Amount (USDT)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="font-mono"
              data-testid="input-amount"
            />
          </div>
          
          <div>
            <Label>Leverage</Label>
            <div className="flex space-x-2" data-testid="leverage-buttons">
              {leverageOptions.map((lev) => (
                <Button
                  key={lev}
                  type="button"
                  variant={leverage === lev ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLeverage(lev)}
                  data-testid={`button-leverage-${lev}`}
                >
                  {lev}x
                </Button>
              ))}
            </div>
          </div>
          
          <Button 
            type="submit"
            className={`w-full ${orderSide === 'buy' ? 'bg-profit hover:bg-profit/90' : 'bg-destructive hover:bg-destructive/90'}`}
            data-testid="button-place-order"
          >
            Place {orderSide === "buy" ? "Buy" : "Sell"} Order
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
