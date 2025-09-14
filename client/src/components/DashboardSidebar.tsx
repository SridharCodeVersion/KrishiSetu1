
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Trophy,
  ChevronRight,
  Edit,
  User,
  Star,
  MapPin,
  Phone,
  Mail,
  Settings
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import krishiSetuIcon from "@assets/generated_images/Agricultural_dashboard_icon_2f2b551d.png";

interface Location {
  state: string;
  district: string;
  village: string;
}

interface FarmerProfile {
  name: string;
  farmSize: string;
  primaryCrop: string;
  experience: string;
  phone: string;
  email: string;
  avatar?: string;
}

interface DashboardSidebarProps {
  collapsed: boolean;
  onFeatureClick: (feature: string) => void;
  currentLocation: Location;
  currentLanguage: string;
}

const features = [
  {
    icon: Leaf,
    title: "Soil Health Analysis",
    key: "soil-health",
    status: "active" as const,
    badge: "2 Alerts",
    progress: 85,
    color: "bg-green-500",
    description: "Monitor soil nutrients and pH levels"
  },
  {
    icon: Wheat,
    title: "Crop Recommendations",
    key: "crop-recommendations", 
    status: "active" as const,
    badge: "3 New",
    progress: 92,
    color: "bg-amber-500",
    description: "AI-powered crop suggestions"
  },
  {
    icon: TrendingUp,
    title: "Market & Price Trends",
    key: "market-prices",
    status: "normal" as const,
    badge: "Updated",
    progress: 78,
    color: "bg-blue-500",
    description: "Live market prices and trends"
  },
  {
    icon: CloudRain,
    title: "Weather & Pest Alerts",
    key: "weather-alerts",
    status: "warning" as const,
    badge: "1 Alert",
    progress: 65,
    color: "bg-cyan-500",
    description: "Weather forecasts and pest warnings"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Alerts",
    key: "emergency-alerts",
    status: "normal" as const,
    progress: 100,
    color: "bg-red-500",
    description: "Emergency notifications"
  },
  {
    icon: Calendar,
    title: "Crop Calendar",
    key: "crop-calendar",
    status: "normal" as const,
    badge: "3 Tasks",
    progress: 45,
    color: "bg-purple-500",
    description: "Schedule farming activities"
  },
  {
    icon: Camera,
    title: "Disease Detection",
    key: "disease-detection",
    status: "normal" as const,
    progress: 88,
    color: "bg-orange-500",
    description: "AI disease identification"
  },
  {
    icon: GitBranch,
    title: "Digital Twin Simulation",
    key: "digital-twin",
    status: "normal" as const,
    progress: 30,
    color: "bg-indigo-500",
    description: "Virtual farm modeling"
  },
  {
    icon: Shield,
    title: "Blockchain Traceability",
    key: "blockchain-traceability",
    status: "normal" as const,
    progress: 70,
    color: "bg-violet-500",
    description: "Secure crop tracking"
  },
  {
    icon: CreditCard,
    title: "Loans & Subsidy Advisor",
    key: "loans-advisor",
    status: "normal" as const,
    badge: "2 Schemes",
    progress: 55,
    color: "bg-emerald-500",
    description: "Financial assistance finder"
  },
  {
    icon: Users,
    title: "Community Forum",
    key: "community-forum",
    status: "normal" as const,
    badge: "5 New",
    progress: 90,
    color: "bg-pink-500",
    description: "Connect with farmers"
  },
  {
    icon: Bot,
    title: "AI Assistant",
    key: "ai-assistant",
    status: "active" as const,
    progress: 95,
    color: "bg-teal-500",
    description: "24/7 farming support"
  },
  {
    icon: Trophy,
    title: "Gamification & Rewards",
    key: "gamification",
    status: "normal" as const,
    badge: "Level 5",
    progress: 75,
    color: "bg-yellow-500",
    description: "Earn points and achievements"
  }
];

// Translation object
const translations = {
  EN: {
    "Soil Health Analysis": "Soil Health Analysis",
    "Crop Recommendations": "Crop Recommendations",
    "Market & Price Trends": "Market & Price Trends",
    "Weather & Pest Alerts": "Weather & Pest Alerts",
    "Emergency Alerts": "Emergency Alerts",
    "Crop Calendar": "Crop Calendar",
    "Disease Detection": "Disease Detection",
    "Digital Twin Simulation": "Digital Twin Simulation",
    "Blockchain Traceability": "Blockchain Traceability",
    "Loans & Subsidy Advisor": "Loans & Subsidy Advisor",
    "Community Forum": "Community Forum",
    "AI Assistant": "AI Assistant",
    "Gamification & Rewards": "Gamification & Rewards",
    "Current Location": "Current Location",
    "Farmer Level": "Farmer Level",
    "Edit Profile": "Edit Profile"
  },
  HI: {
    "Soil Health Analysis": "मिट्टी स्वास्थ्य विश्लेषण",
    "Crop Recommendations": "फसल सुझाव",
    "Market & Price Trends": "बाजार और मूल्य रुझान",
    "Weather & Pest Alerts": "मौसम और कीट चेतावनी",
    "Emergency Alerts": "आपातकालीन चेतावनी",
    "Crop Calendar": "फसल कैलेंडर",
    "Disease Detection": "रोग पहचान",
    "Digital Twin Simulation": "डिजिटल ट्विन सिमुलेशन",
    "Blockchain Traceability": "ब्लॉकचेन ट्रैसेबिलिटी",
    "Loans & Subsidy Advisor": "ऋण और सब्सिडी सलाहकार",
    "Community Forum": "सामुदायिक मंच",
    "AI Assistant": "AI सहायक",
    "Gamification & Rewards": "गेमिफिकेशन और पुरस्कार",
    "Current Location": "वर्तमान स्थान",
    "Farmer Level": "किसान स्तर",
    "Edit Profile": "प्रोफाइल संपादित करें"
  },
  MR: {
    "Soil Health Analysis": "माती आरोग्य विश्लेषण",
    "Crop Recommendations": "पीक शिफारशी",
    "Market & Price Trends": "बाजार आणि किंमत ट्रेंड",
    "Weather & Pest Alerts": "हवामान आणि कीड इशारे",
    "Emergency Alerts": "आपत्कालीन इशारे",
    "Crop Calendar": "पीक कॅलेंडर",
    "Disease Detection": "रोग ओळख",
    "Digital Twin Simulation": "डिजिटल ट्विन सिम्युलेशन",
    "Blockchain Traceability": "ब्लॉकचेन ट्रेसेबिलिटी",
    "Loans & Subsidy Advisor": "कर्ज आणि सबसिडी सल्लागार",
    "Community Forum": "समुदायिक मंच",
    "AI Assistant": "AI सहाय्यक",
    "Gamification & Rewards": "गेमिफिकेशन आणि बक्षिसे",
    "Current Location": "सध्याचे स्थान",
    "Farmer Level": "शेतकरी स्तर",
    "Edit Profile": "प्रोफाइल संपादित करा"
  },
  GU: {
    "Soil Health Analysis": "માટીની તંદુરસ્તી વિશ્લેષણ",
    "Crop Recommendations": "પાક ભલામણો",
    "Market & Price Trends": "બજાર અને કિંમત વલણો",
    "Weather & Pest Alerts": "હવામાન અને જીવાત ચેતવણીઓ",
    "Emergency Alerts": "કટોકટીની ચેતવણીઓ",
    "Crop Calendar": "પાક કેલેન્ડર",
    "Disease Detection": "રોગ શોધ",
    "Digital Twin Simulation": "ડિજિટલ ટ્વીન સિમ્યુલેશન",
    "Blockchain Traceability": "બ્લોકચેન ટ્રેસેબિલિટી",
    "Loans & Subsidy Advisor": "લોન અને સબસિડી સલાહકાર",
    "Community Forum": "સમુદાયિક મંચ",
    "AI Assistant": "AI સહાયક",
    "Gamification & Rewards": "ગેમિફિકેશન અને પુરસ્કારો",
    "Current Location": "વર્તમાન સ્થાન",
    "Farmer Level": "ખેડૂત સ્તર",
    "Edit Profile": "પ્રોફાઇલ સંપાદિત કરો"
  },
  TA: {
    "Soil Health Analysis": "மண் ஆரோக்கிய பகுப்பாய்வு",
    "Crop Recommendations": "பயிர் பரிந்துரைகள்",
    "Market & Price Trends": "சந்தை மற்றும் விலை போக்குகள்",
    "Weather & Pest Alerts": "வானிலை மற்றும் பூச்சி எச்சரிக்கைகள்",
    "Emergency Alerts": "அவசர எச்சரிக்கைகள்",
    "Crop Calendar": "பயிர் நாட்காட்டி",
    "Disease Detection": "நோய் கண்டறிதல்",
    "Digital Twin Simulation": "டிஜிட்டல் ட்வின் சிமுலேஷன்",
    "Blockchain Traceability": "பிளாக்செயின் தடமறிதல்",
    "Loans & Subsidy Advisor": "கடன் மற்றும் மானியம் ஆலோசகர்",
    "Community Forum": "சமூக மன்றம்",
    "AI Assistant": "AI உதவியாளர்",
    "Gamification & Rewards": "கேமிஃபிகேஷன் மற்றும் வெகுமதிகள்",
    "Current Location": "தற்போதைய இடம்",
    "Farmer Level": "விவசாயி நிலை",
    "Edit Profile": "சுயவிவரத்தைத் திருத்தவும்"
  }
};

export default function DashboardSidebar({ collapsed, onFeatureClick, currentLocation, currentLanguage }: DashboardSidebarProps) {
  const [farmerLevel] = useState(5);
  const [farmerXP] = useState(2450);
  const [nextLevelXP] = useState(3000);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [farmerProfile, setFarmerProfile] = useState<FarmerProfile>({
    name: "Rajesh Kumar",
    farmSize: "5 acres",
    primaryCrop: "Wheat",
    experience: "8 years",
    phone: "+91 9876543210",
    email: "rajesh.farmer@gmail.com"
  });

  const t = (key: string) => {
    return translations[currentLanguage as keyof typeof translations]?.[key] || key;
  };

  const handleProfileUpdate = (updatedProfile: FarmerProfile) => {
    setFarmerProfile(updatedProfile);
    setProfileDialogOpen(false);
  };

  const SidebarItem = ({ feature }: { feature: typeof features[0] }) => {
    const content = (
      <motion.div
        whileHover={{ scale: collapsed ? 1 : 1.02, x: collapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        className="relative"
      >
        <Button
          variant="ghost"
          className={`w-full justify-start h-auto p-3 ${
            collapsed ? 'px-2' : 'px-4'
          } hover:bg-primary/10 group relative overflow-hidden`}
          onClick={() => onFeatureClick(feature.key)}
        >
          {/* Background gradient on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
            initial={false}
          />
          
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'w-full'} relative z-10`}>
            {/* Icon with colored background */}
            <div className={`w-8 h-8 rounded-lg ${feature.color} flex items-center justify-center mr-3 shadow-sm`}>
              <feature.icon className="w-4 h-4 text-white" />
            </div>
            
            {!collapsed && (
              <>
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm">{t(feature.title)}</div>
                  <div className="text-xs text-muted-foreground mb-1">{feature.description}</div>
                  <div className="w-full">
                    <Progress value={feature.progress} className="h-1" />
                  </div>
                </div>
                
                <div className="flex flex-col items-end ml-2">
                  {feature.badge && (
                    <Badge variant={feature.status === 'warning' ? 'destructive' : 'secondary'} 
                           className="text-xs mb-1">
                      {feature.badge}
                    </Badge>
                  )}
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </>
            )}
          </div>
        </Button>
      </motion.div>
    );

    if (collapsed) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            {content}
          </TooltipTrigger>
          <TooltipContent side="right" className="ml-2">
            <p>{t(feature.title)}</p>
            {feature.badge && <p className="text-xs text-muted-foreground">{feature.badge}</p>}
          </TooltipContent>
        </Tooltip>
      );
    }

    return content;
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-gradient-to-b from-card to-card/80 border-r border-border z-40 overflow-hidden shadow-lg"
    >
      <div className="flex flex-col h-full">
        {/* Logo Section */}
        <div className={`p-4 border-b border-border bg-gradient-to-r from-primary/10 to-green-600/10 ${collapsed ? 'px-3' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-green-600 rounded-lg flex items-center justify-center shadow-md">
              <img 
                src={krishiSetuIcon} 
                alt="KRISHI-SETU Logo" 
                className="w-6 h-6"
              />
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">KRISHI-SETU</h1>
                <p className="text-xs text-muted-foreground">Smart Agriculture Platform</p>
              </div>
            )}
          </div>
        </div>

        {/* Farmer Profile Section */}
        <div className={`p-4 border-b border-border ${collapsed ? 'px-3' : ''}`}>
          <Dialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" className={`w-full ${collapsed ? 'p-2' : 'p-3'} hover:bg-primary/5`}>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarImage src={farmerProfile.avatar} />
                    <AvatarFallback className="bg-gradient-to-r from-primary to-green-600 text-white font-semibold">
                      {farmerProfile.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {!collapsed && (
                    <div className="flex-1 text-left">
                      <div className="text-sm font-medium">{farmerProfile.name}</div>
                      <div className="text-xs text-muted-foreground">{farmerProfile.primaryCrop} Farmer</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">{t("Farmer Level")} {farmerLevel}</span>
                      </div>
                    </div>
                  )}
                  {!collapsed && <Edit className="w-4 h-4 text-muted-foreground" />}
                </div>
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("Edit Profile")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={farmerProfile.name}
                    onChange={(e) => setFarmerProfile({...farmerProfile, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="farmSize">Farm Size</Label>
                  <Input
                    id="farmSize"
                    value={farmerProfile.farmSize}
                    onChange={(e) => setFarmerProfile({...farmerProfile, farmSize: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="primaryCrop">Primary Crop</Label>
                  <Input
                    id="primaryCrop"
                    value={farmerProfile.primaryCrop}
                    onChange={(e) => setFarmerProfile({...farmerProfile, primaryCrop: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Experience</Label>
                  <Input
                    id="experience"
                    value={farmerProfile.experience}
                    onChange={(e) => setFarmerProfile({...farmerProfile, experience: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={farmerProfile.phone}
                    onChange={(e) => setFarmerProfile({...farmerProfile, phone: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={farmerProfile.email}
                    onChange={(e) => setFarmerProfile({...farmerProfile, email: e.target.value})}
                  />
                </div>
                <Button onClick={() => handleProfileUpdate(farmerProfile)} className="w-full">
                  Save Changes
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {!collapsed && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">Progress to Level {farmerLevel + 1}</span>
                <span className="text-xs font-medium">{farmerXP}/{nextLevelXP} XP</span>
              </div>
              <Progress value={(farmerXP / nextLevelXP) * 100} className="h-2" />
            </div>
          )}
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-2">
          <div className="space-y-1 px-2">
            {features.map((feature) => (
              <SidebarItem key={feature.key} feature={feature} />
            ))}
          </div>
        </div>

        {/* Location Info */}
        {!collapsed && (
          <div className="p-4 border-t border-border bg-muted/20">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <div className="text-xs text-muted-foreground">{t("Current Location")}</div>
            </div>
            <div className="text-sm font-medium">{currentLocation.village}</div>
            <div className="text-xs text-muted-foreground">{currentLocation.district}, {currentLocation.state}</div>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
