
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Sparkles, Star, Award, Zap } from "lucide-react";
import {
  Leaf,
  Wheat,
  TrendingUp,
  CloudRain,
  AlertTriangle,
  Calendar,
  Camera,
  GitBranch,
  Shield,
  CreditCard,
  Users,
  Bot,
  Trophy
} from "lucide-react";

interface GamefiedAboutSectionProps {
  onFeatureClick: (feature: string) => void;
}

const gameFeatures = [
  {
    icon: Leaf,
    name: "Soil Health",
    benefit: "Optimize soil nutrition",
    status: "unlocked",
    progress: 85,
    key: "soil-health",
    xp: 250,
    level: 3
  },
  {
    icon: Wheat,
    name: "Crop AI",
    benefit: "Smart crop selection",
    status: "unlocked",
    progress: 92,
    key: "crop-recommendations",
    xp: 300,
    level: 4
  },
  {
    icon: TrendingUp,
    name: "Market Intel",
    benefit: "Price forecasting",
    status: "unlocked",
    progress: 78,
    key: "market-prices",
    xp: 200,
    level: 2
  },
  {
    icon: CloudRain,
    name: "Weather Guard",
    benefit: "Climate protection",
    status: "unlocked",
    progress: 65,
    key: "weather-alerts",
    xp: 180,
    level: 2
  },
  {
    icon: AlertTriangle,
    name: "Emergency Shield",
    benefit: "Crisis management",
    status: "unlocked",
    progress: 100,
    key: "emergency-alerts",
    xp: 400,
    level: 5
  },
  {
    icon: Calendar,
    name: "Crop Planner",
    benefit: "Perfect timing",
    status: "in_progress",
    progress: 45,
    key: "crop-calendar",
    xp: 120,
    level: 1
  },
  {
    icon: Camera,
    name: "Disease Detector",
    benefit: "Early diagnosis",
    status: "unlocked",
    progress: 88,
    key: "disease-detection",
    xp: 280,
    level: 3
  },
  {
    icon: GitBranch,
    name: "Digital Twin",
    benefit: "Scenario simulation",
    status: "locked",
    progress: 30,
    key: "digital-twin",
    xp: 80,
    level: 0
  },
  {
    icon: Shield,
    name: "Blockchain Track",
    benefit: "Premium pricing",
    status: "in_progress",
    progress: 70,
    key: "blockchain-traceability",
    xp: 150,
    level: 1
  },
  {
    icon: CreditCard,
    name: "Finance Advisor",
    benefit: "Funding guidance",
    status: "unlocked",
    progress: 55,
    key: "loans-advisor",
    xp: 160,
    level: 2
  },
  {
    icon: Users,
    name: "Community Hub",
    benefit: "Peer learning",
    status: "unlocked",
    progress: 90,
    key: "community-forum",
    xp: 320,
    level: 4
  },
  {
    icon: Bot,
    name: "AI Assistant",
    benefit: "24/7 support",
    status: "unlocked",
    progress: 95,
    key: "ai-assistant",
    xp: 350,
    level: 4
  },
  {
    icon: Trophy,
    name: "Rewards System",
    benefit: "Achievement tracking",
    status: "unlocked",
    progress: 75,
    key: "gamification",
    xp: 220,
    level: 3
  }
];

export default function GamefiedAboutSection({ onFeatureClick }: GamefiedAboutSectionProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleCardClick = (feature: typeof gameFeatures[0]) => {
    if (feature.status === "locked") {
      // Show unlock requirements
      return;
    }
    
    if (feature.status === "in_progress" && Math.random() > 0.5) {
      // Simulate feature unlock
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
    
    onFeatureClick(feature.key);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "unlocked":
        return "text-green-500";
      case "in_progress":
        return "text-amber-500";
      case "locked":
        return "text-gray-400";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "unlocked":
        return <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/30">Unlocked</Badge>;
      case "in_progress":
        return <Badge className="bg-amber-500/20 text-amber-500 hover:bg-amber-500/30">In Progress</Badge>;
      case "locked":
        return <Badge variant="secondary" className="opacity-50">Locked</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="relative px-6 py-12 bg-gradient-to-br from-background via-primary/5 to-background">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 1, 
                y: -100, 
                x: Math.random() * window.innerWidth,
                rotate: 0,
                scale: 1
              }}
              animate={{ 
                opacity: 0, 
                y: window.innerHeight + 100,
                rotate: 360,
                scale: 0
              }}
              transition={{ 
                duration: 3, 
                delay: Math.random() * 0.5,
                ease: "easeOut"
              }}
              className="absolute w-3 h-3 bg-gradient-to-r from-primary to-amber-500 rounded-full"
            />
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Gamified Agriculture Platform</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold mb-4"
          >
            About KRISHI-SETU
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
          >
            Unlock powerful agricultural features as you progress. Each tool helps you become a more successful and sustainable farmer.
          </motion.p>
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          <Card className="text-center p-6 bg-gradient-to-br from-green-500/10 to-green-600/5">
            <Star className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-500">
              {gameFeatures.filter(f => f.status === "unlocked").length}
            </div>
            <div className="text-sm text-muted-foreground">Features Unlocked</div>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/5">
            <Zap className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-amber-500">
              {gameFeatures.reduce((sum, f) => sum + f.xp, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total XP Earned</div>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/5">
            <Award className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-500">
              {Math.max(...gameFeatures.map(f => f.level))}
            </div>
            <div className="text-sm text-muted-foreground">Highest Level</div>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/5">
            <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-500">
              {Math.round(gameFeatures.reduce((sum, f) => sum + f.progress, 0) / gameFeatures.length)}%
            </div>
            <div className="text-sm text-muted-foreground">Overall Progress</div>
          </Card>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {gameFeatures.map((feature, index) => (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ 
                scale: feature.status !== "locked" ? 1.05 : 1,
                rotateY: hoveredCard === feature.key ? 10 : 0
              }}
              whileTap={{ scale: feature.status !== "locked" ? 0.95 : 1 }}
              onHoverStart={() => setHoveredCard(feature.key)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Card 
                className={`h-full cursor-pointer transition-all duration-300 ${
                  feature.status === "locked" 
                    ? "opacity-60 grayscale cursor-not-allowed" 
                    : "hover:shadow-xl"
                } ${
                  feature.status === "unlocked" 
                    ? "bg-gradient-to-br from-green-500/5 to-green-600/10 border-green-500/20" 
                    : feature.status === "in_progress"
                    ? "bg-gradient-to-br from-amber-500/5 to-amber-600/10 border-amber-500/20"
                    : "bg-muted/50"
                }`}
                onClick={() => handleCardClick(feature)}
              >
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${
                      feature.status === "unlocked" ? "bg-green-500/20" :
                      feature.status === "in_progress" ? "bg-amber-500/20" : "bg-muted"
                    } flex items-center justify-center`}>
                      <feature.icon className={`w-6 h-6 ${getStatusColor(feature.status)}`} />
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Level</div>
                      <div className={`text-lg font-bold ${getStatusColor(feature.status)}`}>
                        {feature.level}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mb-4">
                    <h3 className="font-semibold mb-1">{feature.name}</h3>
                    <p className="text-sm text-muted-foreground">{feature.benefit}</p>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">Progress</span>
                      <span className="text-xs font-medium">{feature.progress}%</span>
                    </div>
                    <Progress value={feature.progress} className="h-2" />
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    {getStatusBadge(feature.status)}
                    <div className="text-xs text-muted-foreground">
                      {feature.xp} XP
                    </div>
                  </div>

                  {/* Unlock Effect */}
                  {hoveredCard === feature.key && feature.status === "unlocked" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 to-green-500/20 rounded-lg pointer-events-none"
                    />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90"
            onClick={() => onFeatureClick("soil-health")}
          >
            Start Your Agricultural Journey
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
