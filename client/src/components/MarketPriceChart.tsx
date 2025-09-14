import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Minus, IndianRupee } from "lucide-react";

interface MarketPrice {
  crop: string;
  currentPrice: number;
  previousPrice: number;
  trend: "up" | "down" | "stable";
  change: number;
  market: string;
  unit: string;
}

interface PriceHistory {
  date: string;
  price: number;
}

interface MarketPriceChartProps {
  prices: MarketPrice[];
  priceHistory: PriceHistory[];
  selectedCrop: string;
  onCropSelect?: (crop: string) => void;
}

export default function MarketPriceChart({ 
  prices, 
  priceHistory, 
  selectedCrop,
  onCropSelect 
}: MarketPriceChartProps) {
  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "down": return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return "text-green-600";
      case "down": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getTrendVariant = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return "default" as const;
      case "down": return "destructive" as const;
      default: return "secondary" as const;
    }
  };

  const selectedCropData = prices.find(p => p.crop === selectedCrop) || prices[0];

  return (
    <Card data-testid="card-market-prices">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <IndianRupee className="w-5 h-5 text-primary" />
          Market Prices & Trends
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Current Prices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {prices.map((price, index) => (
            <div 
              key={index}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedCrop === price.crop 
                  ? 'bg-primary/10 border-primary' 
                  : 'hover:bg-muted/50'
              }`}
              onClick={() => onCropSelect?.(price.crop)}
              data-testid={`price-tile-${price.crop.toLowerCase()}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm">{price.crop}</span>
                <Badge variant={getTrendVariant(price.trend)} className="text-xs">
                  {getTrendIcon(price.trend)}
                  <span className="ml-1">
                    {Math.abs(price.change)}%
                  </span>
                </Badge>
              </div>
              <div className="text-lg font-bold" data-testid={`price-value-${price.crop.toLowerCase()}`}>
                ₹{price.currentPrice.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">
                {price.unit} • {price.market}
              </div>
              <div className={`text-xs ${getTrendColor(price.trend)}`}>
                {price.trend === "up" ? "+" : ""}
                ₹{(price.currentPrice - price.previousPrice).toLocaleString()} from yesterday
              </div>
            </div>
          ))}
        </div>

        {/* Price Chart */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-muted-foreground">
            Price Trend - {selectedCropData.crop}
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Price']}
                  labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Summary */}
        <div className="p-3 rounded-lg bg-muted/30">
          <h4 className="text-sm font-semibold mb-2">Market Summary</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Avg. Price Today:</span>
              <span className="ml-2 font-medium" data-testid="value-avg-price">
                ₹{Math.round(prices.reduce((sum, p) => sum + p.currentPrice, 0) / prices.length).toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Market Trend:</span>
              <span className={`ml-2 font-medium ${getTrendColor(selectedCropData.trend)}`}>
                {selectedCropData.trend === "up" ? "Bullish" : 
                 selectedCropData.trend === "down" ? "Bearish" : "Stable"}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}