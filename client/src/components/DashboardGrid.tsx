import { useState } from "react";
import FeatureTile from "./FeatureTile";
import {
  Leaf,
  CloudRain,
  TrendingUp,
  AlertTriangle,
  Wheat,
  Calendar,
  Search,
  Users,
  Bot,
  Truck,
  Award,
  Settings
} from "lucide-react";

interface DashboardGridProps {
  onFeatureClick?: (feature: string) => void;
}

export default function DashboardGrid({ onFeatureClick }: DashboardGridProps) {
  // todo: remove mock functionality
  const [alerts] = useState({
    weather: 2,
    soil: 1,
    market: 3
  });

  const features = [
    {
      icon: Leaf,
      title: "Soil Health Analysis",
      description: "Monitor soil pH, nutrients, and moisture levels with IoT sensors",
      status: "active" as const,
      badge: alerts.soil > 0 ? `${alerts.soil} Alert` : undefined,
      key: "soil-health"
    },
    {
      icon: Wheat,
      title: "Crop Recommendations",
      description: "AI-powered crop suggestions with yield and profit forecasts",
      status: "active" as const,
      badge: "3 New",
      key: "crop-recommendations"
    },
    {
      icon: TrendingUp,
      title: "Market & Price Trends",
      description: "Live mandi prices and demand forecasting analytics",
      status: "normal" as const,
      badge: alerts.market > 0 ? `${alerts.market} Updates` : undefined,
      key: "market-prices"
    },
    {
      icon: CloudRain,
      title: "Weather & Alerts",
      description: "Location-based weather monitoring and farming alerts",
      status: alerts.weather > 0 ? "warning" as const : "normal" as const,
      badge: alerts.weather > 0 ? `${alerts.weather} Alerts` : undefined,
      key: "weather-alerts"
    },
    {
      icon: AlertTriangle,
      title: "Emergency Alerts",
      description: "SMS/voice alerts for floods, drought, and pest outbreaks",
      status: "normal" as const,
      key: "emergency-alerts"
    },
    {
      icon: Calendar,
      title: "Crop Calendar",
      description: "Personalized sowing, irrigation, and harvest reminders",
      status: "normal" as const,
      badge: "5 Due",
      key: "crop-calendar"
    },
    {
      icon: Search,
      title: "Disease Detection",
      description: "AI diagnosis with treatment advice via image upload",
      status: "active" as const,
      key: "disease-detection"
    },
    {
      icon: Truck,
      title: "Digital Twin Simulation",
      description: "Compare crop outcomes and farming strategies visually",
      status: "normal" as const,
      key: "digital-twin"
    },
    {
      icon: Award,
      title: "Blockchain Traceability",
      description: "Premium pricing for sustainable and traceable produce",
      status: "normal" as const,
      key: "blockchain-trace"
    },
    {
      icon: Settings,
      title: "Loans & Subsidies",
      description: "Government schemes and agri-fintech guidance",
      status: "normal" as const,
      key: "loans-subsidies"
    },
    {
      icon: Users,
      title: "Community Forum",
      description: "Peer-to-peer farmer learning and collaboration",
      status: "active" as const,
      badge: "12 New",
      key: "community-forum"
    },
    {
      icon: Bot,
      title: "AI Assistant",
      description: "Multilingual conversational interface for all queries",
      status: "active" as const,
      badge: "Online",
      key: "ai-assistant"
    }
  ];

  const handleFeatureClick = (key: string) => {
    onFeatureClick?.(key);
    console.log(`Feature clicked: ${key}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {features.map((feature) => (
        <FeatureTile
          key={feature.key}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
          status={feature.status}
          badge={feature.badge}
          onClick={() => handleFeatureClick(feature.key)}
          testId={`tile-${feature.key}`}
        />
      ))}
    </div>
  );
}