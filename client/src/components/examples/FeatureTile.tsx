import FeatureTile from '../FeatureTile';
import { Wheat, Cloud, TrendingUp } from 'lucide-react';

export default function FeatureTileExample() {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      <FeatureTile
        icon={Wheat}
        title="Crop Recommendations"
        description="AI-powered crop suggestions based on soil and weather conditions"
        status="active"
        badge="3 New"
        testId="crop-recommendations"
        onClick={() => console.log("Crop recommendations clicked")}
      />
      <FeatureTile
        icon={Cloud}
        title="Weather Alerts"
        description="Real-time weather monitoring and farming alerts"
        status="warning"
        badge="Alert"
        testId="weather-alerts"
        onClick={() => console.log("Weather alerts clicked")}
      />
      <FeatureTile
        icon={TrendingUp}
        title="Market Prices"
        description="Live market prices and trend analysis for your crops"
        testId="market-prices"
        onClick={() => console.log("Market prices clicked")}
      />
    </div>
  );
}