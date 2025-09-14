import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SoilHealthCard from "./SoilHealthCard";
import WeatherWidget from "./WeatherWidget";
import CropRecommendationCard from "./CropRecommendationCard";
import MarketPriceChart from "./MarketPriceChart";
import DiseaseDetectionCard from "./DiseaseDetectionCard";
import CropCalendarCard from "./CropCalendarCard";
import CommunityForumCard from "./CommunityForumCard";
import AIAssistantCard from "./AIAssistantCard";
import { translate } from "../i18n";

interface DetailedFeatureViewProps {
  feature: string;
  onBack: () => void;
  currentLanguage: string;
  currentLocation: { state: string; district: string; village: string };
  locationBasedData: any;
}

export default function DetailedFeatureView({
  feature,
  onBack,
  currentLanguage,
  currentLocation,
  locationBasedData
}: DetailedFeatureViewProps) {
  const t = (key: string) => translate(key, currentLanguage);

  const renderFeatureContent = () => {
    switch (feature) {
      case "soil-health":
        return (
          <div className="max-w-2xl">
            <SoilHealthCard
              fieldName={t("North Field")}
              data={locationBasedData.soilHealthData || {
                ph: 6.8,
                moisture: 65,
                nitrogen: 78,
                phosphorus: 45,
                potassium: 82,
                organicMatter: 3.2
              }}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "weather-alerts":
        return (
          <div className="max-w-2xl">
            <WeatherWidget
              location={`${currentLocation.village}, ${currentLocation.district}, ${currentLocation.state}`}
              data={locationBasedData.weatherData || {
                current: {
                  temperature: 28,
                  humidity: 68,
                  windSpeed: 12,
                  condition: "sunny",
                  precipitation: 0
                },
                forecast: [
                  { date: "2024-01-20", temperature: 30, condition: "sunny", precipitation: 0 },
                  { date: "2024-01-21", temperature: 25, condition: "rainy", precipitation: 8 },
                  { date: "2024-01-22", temperature: 27, condition: "cloudy", precipitation: 2 }
                ],
                alerts: [
                  { type: "Heat Wave", message: "High temperatures expected", severity: "medium" },
                  { type: "Wind Alert", message: "Strong winds may affect crops", severity: "low" }
                ]
              }}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "crop-recommendations":
        return (
          <div className="grid lg:grid-cols-2 gap-6">
            <CropRecommendationCard
              recommendation={locationBasedData.cropRecommendations?.[0] || {
                cropName: t("Wheat"),
                variety: t("HD-2967 (High Yield)"),
                yieldForecast: 4.2,
                profitMargin: 25000,
                sustainabilityScore: 85,
                plantingWindow: { start: "Nov 15", end: "Dec 10" },
                keyBenefits: [t("Drought Resistant"), t("High Protein"), t("Market Demand")],
                requirements: {
                  water: t("Low-Medium"),
                  fertilizer: t("NPK 120:60:40"),
                  care: t("Moderate")
                }
              }}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
            <CropRecommendationCard
              recommendation={locationBasedData.cropRecommendations?.[1] || {
                cropName: t("Rice"),
                variety: t("Basmati-1121"),
                yieldForecast: 3.8,
                profitMargin: 30000,
                sustainabilityScore: 72,
                plantingWindow: { start: "Jun 15", end: "Jul 10" },
                keyBenefits: [t("Premium Quality"), t("Export Demand"), t("High Price")],
                requirements: {
                  water: t("High"),
                  fertilizer: t("NPK 100:50:50"),
                  care: t("High")
                }
              }}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "market-prices":
        return (
          <div className="max-w-4xl">
            <MarketPriceChart
              prices={locationBasedData.marketPrices || [
                { crop: t("Wheat"), currentPrice: 2100, previousPrice: 2050, trend: "up", change: 2.4, market: t("Delhi Mandi"), unit: t("per quintal") },
                { crop: t("Rice"), currentPrice: 1850, previousPrice: 1900, trend: "down", change: -2.6, market: t("Punjab Mandi"), unit: t("per quintal") },
                { crop: t("Cotton"), currentPrice: 5200, previousPrice: 5200, trend: "stable", change: 0, market: t("Gujarat Mandi"), unit: t("per quintal") }
              ]}
              priceHistory={locationBasedData.marketPriceHistory || [
                { date: "2024-01-15", price: 2000 },
                { date: "2024-01-16", price: 2020 },
                { date: "2024-01-17", price: 2050 },
                { date: "2024-01-18", price: 2080 },
                { date: "2024-01-19", price: 2100 }
              ]}
              selectedCrop={locationBasedData.selectedCrop || t("Wheat")}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "disease-detection":
        return (
          <div className="max-w-2xl">
            <DiseaseDetectionCard currentLanguage={currentLanguage} currentLocation={currentLocation} />
          </div>
        );

      case "crop-calendar":
        return (
          <div className="max-w-2xl">
            <CropCalendarCard
              events={locationBasedData.cropCalendarEvents || [
                {
                  id: "1",
                  type: "sowing",
                  crop: t("Wheat"),
                  title: t("Sow wheat seeds"),
                  date: "2024-01-22",
                  completed: false,
                  urgent: true,
                  description: t("Plant HD-2967 variety in the north field")
                },
                {
                  id: "2",
                  type: "irrigation",
                  crop: t("Rice"),
                  title: t("First irrigation"),
                  date: "2024-01-20",
                  completed: true,
                  urgent: false,
                  description: t("Apply first irrigation to rice crop")
                },
                {
                  id: "3",
                  type: "fertilizer",
                  crop: t("Cotton"),
                  title: t("Apply NPK fertilizer"),
                  date: "2024-01-25",
                  completed: false,
                  urgent: false,
                  description: t("Apply balanced NPK fertilizer")
                }
              ]}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "community-forum":
        return (
          <div className="max-w-2xl">
            <CommunityForumCard
              posts={locationBasedData.forumPosts || [
                {
                  id: "1",
                  author: "Raj Patel",
                  title: t("Best irrigation techniques for wheat in winter"),
                  content: t("I've been experimenting with drip irrigation for my wheat crop and seeing great results. The water efficiency is much better than traditional methods. Anyone else tried this?"),
                  category: "crop-tips",
                  likes: 12,
                  replies: 8,
                  timeAgo: "2 hours ago",
                  trending: true
                },
                {
                  id: "2",
                  author: "Priya Singh",
                  title: t("Pest control for cotton without chemicals"),
                  content: t("Looking for organic pest control methods for cotton. The weather this season seems to be attracting more pests than usual."),
                  category: "pest-control",
                  likes: 7,
                  replies: 5,
                  timeAgo: "5 hours ago"
                },
                {
                  id: "3",
                  author: "Kumar Das",
                  title: t("Market prices looking good for rice this season"),
                  content: t("Rice prices have been trending upward in our local market. Good time to plan the harvest and storage strategy."),
                  category: "market",
                  likes: 15,
                  replies: 12,
                  timeAgo: "1 day ago"
                }
              ]}
              onCreatePost={(post) => console.log("New post:", post)}
              onViewPost={(id) => console.log("View post:", id)}
              currentLanguage={currentLanguage}
              currentLocation={currentLocation}
            />
          </div>
        );

      case "ai-assistant":
        return (
          <div className="max-w-2xl">
            <AIAssistantCard currentLanguage={currentLanguage} currentLocation={currentLocation} />
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold mb-4">{t("Feature Coming Soon")}</h3>
            <p className="text-muted-foreground">
              {t("This feature is currently under development and will be available in a future update.")}
            </p>
          </div>
        );
    }
  };

  const getFeatureTitle = (feature: string) => {
    const titles: { [key: string]: string } = {
      "soil-health": t("Soil Health Analysis"),
      "crop-recommendations": t("Crop Recommendations"),
      "weather-alerts": t("Weather & Alerts"),
      "market-prices": t("Market & Price Trends"),
      "disease-detection": t("Disease Detection"),
      "community-forum": t("Community Forum"),
      "crop-calendar": t("Crop Calendar"),
      "ai-assistant": t("AI Assistant")
    };
    return titles[feature] || t("Feature");
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={onBack}
          data-testid="button-back-to-dashboard"
          className="flex items-center gap-2 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("Back to Dashboard")}
        </Button>
        <h2 className="text-2xl font-bold" data-testid="feature-title">
          {getFeatureTitle(feature)}
        </h2>
      </div>

      {renderFeatureContent()}
    </div>
  );
}