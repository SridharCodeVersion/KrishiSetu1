import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import SlidingHeroSection from "./SlidingHeroSection";
import GamefiedAboutSection from "./GamefiedAboutSection";
import FloatingAIChat from "./FloatingAIChat";
import DetailedFeatureView from "./DetailedFeatureView";
import EmergencyAlertModal from "./EmergencyAlertModal";
import LocationSelector from "./LocationSelector";
import { translate } from "../i18n";


export default function Dashboard() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({
    state: "Maharashtra",
    district: "Pune",
    village: "Hadapsar"
  });
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [locationBasedData, setLocationBasedData] = useState({
    weatherData: null,
    marketPrices: null,
    forumPosts: [],
    alerts: []
  });

  // Effect to refresh data when location changes
  useEffect(() => {
    const refreshLocationData = async () => {
      // Simulate API calls for location-based data
      console.log("Refreshing data for location:", currentLocation);

      // Mock location-based data
      const mockWeatherData = {
        temperature: Math.floor(Math.random() * 15) + 20,
        condition: ['sunny', 'cloudy', 'rainy'][Math.floor(Math.random() * 3)],
        humidity: Math.floor(Math.random() * 30) + 40,
        windSpeed: Math.floor(Math.random() * 10) + 5,
        location: `${currentLocation.village}, ${currentLocation.district}`
      };

      const mockForumPosts = [
        {
          id: "1",
          author: `Farmer from ${currentLocation.district}`,
          title: translate("Best irrigation techniques for wheat in winter", currentLanguage),
          content: translate("I've been experimenting with drip irrigation for my wheat crop and seeing great results.", currentLanguage),
          category: "crop-tips",
          likes: Math.floor(Math.random() * 20),
          replies: Math.floor(Math.random() * 10),
          timeAgo: "2 hours ago",
          trending: true,
          location: `${currentLocation.village}, ${currentLocation.district}, ${currentLocation.state}`,
          chatMessages: []
        },
        {
          id: "2",
          author: `Local Expert from ${currentLocation.state}`,
          title: translate("Weather alerts for this region", currentLanguage),
          content: translate("Expected rainfall in the next 3 days. Prepare your crops accordingly.", currentLanguage),
          category: "weather",
          likes: Math.floor(Math.random() * 15),
          replies: Math.floor(Math.random() * 8),
          timeAgo: "5 hours ago",
          location: `${currentLocation.district}, ${currentLocation.state}`,
          chatMessages: []
        }
      ];

      setLocationBasedData({
        weatherData: mockWeatherData,
        marketPrices: null,
        forumPosts: mockForumPosts,
        alerts: []
      });
    };

    refreshLocationData();
  }, [currentLocation, currentLanguage]);

  const handleFeatureClick = (feature: string) => {
    setSelectedFeature(feature);
    console.log(`Feature clicked: ${feature}`);
  };

  const handleBackToDashboard = () => {
    setSelectedFeature(null);
  };

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleEmergencyAlert = () => {
    setShowEmergencyAlert(true);
  };

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language);
    console.log(`Language changed to:`, language);
  };

  const handleLocationChange = (location: any) => {
    setCurrentLocation(location);
    console.log("Location changed:", location);
  };


  if (selectedFeature) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader
          onMenuToggle={handleSidebarToggle}
          onEmergencyAlert={handleEmergencyAlert}
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
        />
        <DetailedFeatureView
          feature={selectedFeature}
          onBack={handleBackToDashboard}
          currentLanguage={currentLanguage}
          currentLocation={currentLocation}
          locationBasedData={locationBasedData}
        />
        <FloatingAIChat currentLanguage={currentLanguage} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        onFeatureClick={handleFeatureClick}
        currentLocation={currentLocation}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <DashboardHeader
          onMenuToggle={handleSidebarToggle}
          onEmergencyAlert={handleEmergencyAlert}
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
        />

        {/* Hero Section with Sliding Tiles */}
        <SlidingHeroSection onFeatureClick={handleFeatureClick} />

        {/* Gamified About Section */}
        <GamefiedAboutSection onFeatureClick={handleFeatureClick} />
      </div>

      {/* Floating AI Chat */}
      <FloatingAIChat currentLanguage={currentLanguage} />

      {/* Emergency Alert Modal */}
      <EmergencyAlertModal
        open={showEmergencyAlert}
        onClose={() => setShowEmergencyAlert(false)}
      />
    </div>
  );
}