
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Leaf,
  Wheat,
  TrendingUp,
  CloudRain,
  Camera,
  CreditCard
} from "lucide-react";

interface SlidingHeroSectionProps {
  onFeatureClick: (feature: string) => void;
}

const heroFeatures = [
  {
    icon: Leaf,
    title: "Soil Health Analysis",
    description: "Real-time soil monitoring with IoT sensors",
    key: "soil-health",
    metric: "pH 6.8",
    status: "Optimal",
    color: "text-green-500",
    bgColor: "bg-green-500/10"
  },
  {
    icon: Wheat,
    title: "Smart Crop Recommendations",
    description: "AI-powered crop selection for maximum yield",
    key: "crop-recommendations",
    metric: "85% Accuracy",
    status: "High Profit",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10"
  },
  {
    icon: TrendingUp,
    title: "Market Price Trends",
    description: "Live market data and price forecasting",
    key: "market-prices",
    metric: "₹2,850/q",
    status: "Rising",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10"
  },
  {
    icon: CloudRain,
    title: "Weather & Pest Alerts",
    description: "Personalized alerts for your location",
    key: "weather-alerts",
    metric: "28°C",
    status: "Rain Expected",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10"
  },
  {
    icon: Camera,
    title: "Disease Detection",
    description: "AI-powered crop disease identification",
    key: "disease-detection",
    metric: "98% Accuracy",
    status: "Healthy Crop",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10"
  },
  {
    icon: CreditCard,
    title: "Loans & Subsidies",
    description: "Government schemes and financial assistance",
    key: "loans-advisor",
    metric: "12 Schemes",
    status: "Available",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10"
  }
];

export default function SlidingHeroSection({ onFeatureClick }: SlidingHeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPlaying || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroFeatures.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, isPaused]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroFeatures.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heroFeatures.length) % heroFeatures.length);
  };

  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  const currentFeature = heroFeatures[currentIndex];

  return (
    <div className="relative px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent"
          >
            Welcome to KRISHI-SETU
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Empowering farmers with AI-driven insights for sustainable agriculture
          </motion.p>
        </div>

        {/* Main Sliding Tile */}
        <div className="relative">
          <motion.div
            className="relative h-80 rounded-xl overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Card 
                  className={`h-full cursor-pointer transition-all duration-300 hover:shadow-2xl ${currentFeature.bgColor} border-2 border-primary/20`}
                  onClick={() => onFeatureClick(currentFeature.key)}
                >
                  <CardContent className="h-full flex items-center p-8">
                    <div className="flex items-center w-full">
                      {/* Icon Section */}
                      <div className={`w-24 h-24 rounded-full ${currentFeature.bgColor} border-2 border-primary/30 flex items-center justify-center mr-8`}>
                        <currentFeature.icon className={`w-12 h-12 ${currentFeature.color}`} />
                      </div>

                      {/* Content Section */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <h2 className="text-3xl font-bold">{currentFeature.title}</h2>
                          <Badge variant="secondary" className={currentFeature.color}>
                            {currentFeature.status}
                          </Badge>
                        </div>
                        <p className="text-lg text-muted-foreground mb-6">
                          {currentFeature.description}
                        </p>
                        <div className="flex items-center gap-6">
                          <div>
                            <div className="text-sm text-muted-foreground">Current Status</div>
                            <div className={`text-2xl font-bold ${currentFeature.color}`}>
                              {currentFeature.metric}
                            </div>
                          </div>
                          <Button 
                            size="lg"
                            className="bg-primary hover:bg-primary/90"
                            onClick={(e) => {
                              e.stopPropagation();
                              onFeatureClick(currentFeature.key);
                            }}
                          >
                            Explore Feature
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToPrevious}
              className="bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToNext}
              className="bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Autoplay Control */}
          <div className="absolute bottom-4 right-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleAutoplay}
              className="bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center mt-6 gap-2">
          {heroFeatures.map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-primary' : 'bg-muted'
              }`}
              onClick={() => setCurrentIndex(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Feature Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
          {heroFeatures.map((feature, index) => (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  index === currentIndex ? 'ring-2 ring-primary' : ''
                } ${feature.bgColor}`}
                onClick={() => {
                  setCurrentIndex(index);
                  onFeatureClick(feature.key);
                }}
              >
                <CardContent className="p-4 text-center">
                  <feature.icon className={`w-8 h-8 mx-auto mb-2 ${feature.color}`} />
                  <div className="text-sm font-medium mb-1">{feature.title}</div>
                  <div className={`text-xs font-bold ${feature.color}`}>{feature.metric}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
