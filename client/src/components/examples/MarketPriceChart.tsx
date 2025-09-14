import MarketPriceChart from '../MarketPriceChart';

export default function MarketPriceChartExample() {
  const mockPrices = [
    { crop: "Wheat", currentPrice: 2100, previousPrice: 2050, trend: "up" as const, change: 2.4, market: "Delhi Mandi", unit: "per quintal" },
    { crop: "Rice", currentPrice: 1850, previousPrice: 1900, trend: "down" as const, change: -2.6, market: "Punjab Mandi", unit: "per quintal" },
    { crop: "Cotton", currentPrice: 5200, previousPrice: 5200, trend: "stable" as const, change: 0, market: "Gujarat Mandi", unit: "per quintal" }
  ];

  const mockHistory = [
    { date: "2024-01-15", price: 2000 },
    { date: "2024-01-16", price: 2020 },
    { date: "2024-01-17", price: 2050 },
    { date: "2024-01-18", price: 2080 },
    { date: "2024-01-19", price: 2100 }
  ];

  return (
    <div className="p-4">
      <MarketPriceChart 
        prices={mockPrices}
        priceHistory={mockHistory}
        selectedCrop="Wheat"
        onCropSelect={(crop) => console.log("Selected crop:", crop)}
      />
    </div>
  );
}