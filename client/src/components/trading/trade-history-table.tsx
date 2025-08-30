import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Download, ArrowUpDown, Settings, X } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface ColumnConfig {
  key: string;
  label: string;
  visible: boolean;
}

const defaultColumns: ColumnConfig[] = [
  { key: "contract", label: "Contract", visible: true },
  { key: "type", label: "Type", visible: true },
  { key: "orderValue", label: "Order Value", visible: true },
  { key: "pnl", label: "P&L", visible: true },
  { key: "result", label: "Result", visible: true },
  { key: "riskReward", label: "Risk:Reward", visible: true },
  { key: "strategy", label: "Strategy", visible: true },
  { key: "journalTags", label: "Journal Tags", visible: true },
  { key: "leverage", label: "Leverage", visible: true },
  { key: "initialMargin", label: "Initial Margin", visible: true },
  { key: "fees", label: "Fees", visible: true },
];

export function TradeHistoryTable() {
  const [strategyFilter, setStrategyFilter] = useState("all");
  const [pairFilter, setPairFilter] = useState("all");
  const [journalTagsFilter, setJournalTagsFilter] = useState("");
  const [columns, setColumns] = useState<ColumnConfig[]>(defaultColumns);
  const [mockDataEnabled, setMockDataEnabled] = useState(true);
  
  const { data: trades, isLoading } = useQuery({
    queryKey: ["/api/portfolios/portfolio-live/trades"]
  });

  const toggleMockDataMutation = useMutation({
    mutationFn: async (enabled: boolean) => {
      const response = await fetch("/api/settings/mock-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled })
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolios/portfolio-live/trades"] });
    }
  });

  const filteredTrades = Array.isArray(trades) ? trades.filter((trade: any) => {
    // Strategy filter
    if (strategyFilter !== "all" && trade.strategy !== strategyFilter) return false;
    
    // Pair filter
    if (pairFilter !== "all" && !trade.symbol.includes(pairFilter)) return false;
    
    // Journal tags filter (comma-separated search)
    if (journalTagsFilter.trim()) {
      const searchTags = journalTagsFilter.split(",").map(tag => tag.trim().toLowerCase()).filter(tag => tag);
      const tradeTags = (trade.journalTags || []).map((tag: string) => tag.toLowerCase());
      
      // Check if any of the search tags match any of the trade tags
      const hasMatchingTag = searchTags.some(searchTag => 
        tradeTags.some((tradeTag: string) => tradeTag.includes(searchTag))
      );
      
      if (!hasMatchingTag) return false;
    }
    
    return trade.status === "CLOSED";
  }) : [];

  const handleColumnToggle = (columnKey: string) => {
    setColumns(prev => prev.map(col => 
      col.key === columnKey ? { ...col, visible: !col.visible } : col
    ));
  };

  const handleExport = () => {
    const csvContent = [
      // Header
      columns.filter(col => col.visible).map(col => col.label).join(","),
      // Data rows
      ...filteredTrades.map((trade: any) => {
        const row: string[] = [];
        columns.forEach(col => {
          if (!col.visible) return;
          
          switch (col.key) {
            case "contract":
              row.push(trade.symbol);
              break;
            case "type":
              row.push(`${trade.side} ${trade.type}`);
              break;
            case "orderValue":
              row.push(parseFloat(trade.orderValue).toFixed(2));
              break;
            case "pnl":
              row.push(parseFloat(trade.pnl).toFixed(2));
              break;
            case "result":
              row.push(parseFloat(trade.pnl) >= 0 ? "WIN" : "LOSS");
              break;
            case "riskReward":
              row.push(trade.riskReward || "N/A");
              break;
            case "strategy":
              row.push(trade.strategy || "");
              break;
            case "journalTags":
              row.push((trade.journalTags || []).join(";"));
              break;
            case "leverage":
              row.push(`${trade.leverage}x`);
              break;
            case "initialMargin":
              row.push(parseFloat(trade.initialMargin || "0").toFixed(2));
              break;
            case "fees":
              row.push(parseFloat(trade.fees).toFixed(2));
              break;
          }
        });
        return row.join(",");
      })
    ].join("\\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "trade-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleMockData = () => {
    const newValue = !mockDataEnabled;
    setMockDataEnabled(newValue);
    toggleMockDataMutation.mutate(newValue);
  };

  const clearJournalTagsFilter = () => {
    setJournalTagsFilter("");
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-secondary rounded w-1/4"></div>
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-8 bg-secondary rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="trade-history-container">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Trade History</h3>
          
          <div className="flex items-center space-x-4" data-testid="trade-filters">
            {/* Mock Data Toggle */}
            <Button
              variant={mockDataEnabled ? "default" : "outline"}
              size="sm"
              onClick={handleToggleMockData}
              data-testid="button-toggle-mock-data"
            >
              {mockDataEnabled ? "Mock Data ON" : "Mock Data OFF"}
            </Button>
            
            {/* Strategy Filter */}
            <Select value={strategyFilter} onValueChange={setStrategyFilter}>
              <SelectTrigger className="w-40" data-testid="select-strategy">
                <SelectValue placeholder="All Strategies" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Strategies</SelectItem>
                <SelectItem value="market">Market</SelectItem>
                <SelectItem value="cross">Cross</SelectItem>
                <SelectItem value="bounce">Bounce</SelectItem>
                <SelectItem value="break& retest">Break & Retest</SelectItem>
                <SelectItem value="pong">Pong</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Pair Filter */}
            <Select value={pairFilter} onValueChange={setPairFilter}>
              <SelectTrigger className="w-32" data-testid="select-pair">
                <SelectValue placeholder="All Pairs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pairs</SelectItem>
                <SelectItem value="BTC">BTC-USDT</SelectItem>
                <SelectItem value="ETH">ETH-USDT</SelectItem>
                <SelectItem value="SOL">SOL-USDT</SelectItem>
                <SelectItem value="DOGE">DOGE-USDT</SelectItem>
                <SelectItem value="ADA">ADA-USDT</SelectItem>
                <SelectItem value="MATIC">MATIC-USDT</SelectItem>
                <SelectItem value="LINK">LINK-USDT</SelectItem>
                <SelectItem value="DOT">DOT-USDT</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Journal Tags Filter */}
            <div className="relative">
              <Input
                placeholder="Search tags (comma separated)"
                value={journalTagsFilter}
                onChange={(e) => setJournalTagsFilter(e.target.value)}
                className="w-60"
                data-testid="input-journal-tags"
              />
              {journalTagsFilter && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                  onClick={clearJournalTagsFilter}
                  data-testid="button-clear-tags"
                >
                  <X size={12} />
                </Button>
              )}
            </div>
            
            {/* Column Visibility */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" data-testid="button-columns">
                  <Settings className="mr-2" size={14} />
                  Columns
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64" data-testid="columns-popover">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Show/Hide Columns</h4>
                  {columns.map(column => (
                    <div key={column.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={column.key}
                        checked={column.visible}
                        onCheckedChange={() => handleColumnToggle(column.key)}
                        data-testid={`checkbox-column-${column.key}`}
                      />
                      <label
                        htmlFor={column.key}
                        className="text-sm cursor-pointer"
                      >
                        {column.label}
                      </label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            
            {/* Export Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              data-testid="button-export-csv"
            >
              <Download className="mr-2" size={14} />
              Export CSV
            </Button>
          </div>
        </div>
        
        <div className="table-scroll" data-testid="trade-history-table">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                {columns.filter(col => col.visible).map(column => (
                  <th key={column.key} className="pb-3 text-muted-foreground font-medium">
                    {column.label} <ArrowUpDown className="inline ml-1" size={12} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {filteredTrades.map((trade: any) => {
                const pnl = parseFloat(trade.pnl);
                const isWin = pnl > 0;
                
                return (
                  <tr key={trade.id} className="border-b border-border/50" data-testid={`trade-row-${trade.id}`}>
                    {columns.filter(col => col.visible).map(column => {
                      switch (column.key) {
                        case "contract":
                          return <td key={column.key} className="py-3">{trade.symbol}</td>;
                        case "type":
                          return (
                            <td key={column.key} className="py-3">
                              <Badge 
                                variant={trade.side === "LONG" ? "default" : "destructive"}
                                className="text-xs"
                              >
                                CLOSE {trade.side}
                              </Badge>
                            </td>
                          );
                        case "orderValue":
                          return <td key={column.key} className="py-3">${parseFloat(trade.orderValue).toLocaleString()}</td>;
                        case "pnl":
                          return (
                            <td key={column.key} className={`py-3 ${pnl >= 0 ? 'profit' : 'loss'}`}>
                              {pnl >= 0 ? '+' : ''}${Math.abs(pnl).toFixed(2)}
                            </td>
                          );
                        case "result":
                          return (
                            <td key={column.key} className={`py-3 ${isWin ? 'profit' : 'loss'}`}>
                              {isWin ? "WIN" : "LOSS"}
                            </td>
                          );
                        case "riskReward":
                          return <td key={column.key} className="py-3">{trade.riskReward || "N/A"}</td>;
                        case "strategy":
                          return <td key={column.key} className="py-3">{trade.strategy}</td>;
                        case "journalTags":
                          return (
                            <td key={column.key} className="py-3">
                              <div className="flex flex-wrap gap-1">
                                {(trade.journalTags || []).map((tag: string, index: number) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </td>
                          );
                        case "leverage":
                          return <td key={column.key} className="py-3">{trade.leverage}x</td>;
                        case "initialMargin":
                          return <td key={column.key} className="py-3">${parseFloat(trade.initialMargin || "0").toFixed(2)}</td>;
                        case "fees":
                          return <td key={column.key} className="py-3">${parseFloat(trade.fees).toFixed(2)}</td>;
                        default:
                          return <td key={column.key} className="py-3">-</td>;
                      }
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {filteredTrades.length === 0 && (
            <div className="text-center py-8 text-muted-foreground" data-testid="no-trades">
              {mockDataEnabled ? "No trades match your filters" : "No trades available"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}