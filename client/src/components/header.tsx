import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ChartLine, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AddFundsModal } from "@/components/modals/add-funds-modal";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function Header() {
  const [location] = useLocation();
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [paperBalance, setPaperBalance] = useState(50000);
  
  const isPerformancePage = location === "/" || location === "/performance";
  const isTradingPage = location === "/trading";

  return (
    <>
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50" data-testid="header">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <ChartLine className="text-primary-foreground text-sm" size={16} />
                </div>
                <h1 className="text-xl font-bold">CryptoTrade Pro</h1>
              </div>
              
              <nav className="flex space-x-1" data-testid="nav-tabs">
                <Link href="/performance">
                  <Button 
                    variant={isPerformancePage ? "default" : "ghost"}
                    size="sm"
                    className="font-medium"
                    data-testid="tab-performance"
                  >
                    Performance
                  </Button>
                </Link>
                <Link href="/trading">
                  <Button 
                    variant={isTradingPage ? "default" : "ghost"}
                    size="sm"
                    className="font-medium"
                    data-testid="tab-trading"
                  >
                    Trading
                  </Button>
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Live/Paper Toggle */}
              <div className="flex items-center space-x-3" data-testid="mode-toggle-container">
                <span className="text-sm text-muted-foreground">Paper</span>
                <Switch
                  checked={isLiveMode}
                  onCheckedChange={setIsLiveMode}
                  className="data-[state=checked]:bg-profit"
                  data-testid="switch-mode"
                />
                <span className="text-sm font-medium">Live</span>
              </div>
              
              {!isLiveMode && (
                <div className="flex items-center space-x-2">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        data-testid="button-reset-paper"
                      >
                        <RotateCcw size={14} className="mr-2" />
                        Reset
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Reset Paper Trading Account</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will reset your paper trading balance to $1,000 and clear all trading history. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            setPaperBalance(1000);
                            // TODO: Clear trading history
                          }}
                          data-testid="button-confirm-reset"
                        >
                          Reset Account
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddFunds(true)}
                    data-testid="button-add-funds"
                  >
                    Add Funds
                  </Button>
                </div>
              )}
              
              <div className="flex items-center space-x-2 text-sm" data-testid="balance-display">
                <span className="text-muted-foreground">Balance:</span>
                <span className="font-mono font-semibold" data-testid="text-balance">
                  {isLiveMode ? "$24,892.45" : `$${paperBalance.toLocaleString()}.00`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AddFundsModal 
        open={showAddFunds} 
        onOpenChange={setShowAddFunds}
      />
    </>
  );
}
