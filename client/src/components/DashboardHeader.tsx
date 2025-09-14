
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Menu, 
  Bell, 
  Globe, 
  Sun, 
  Moon, 
  ChevronDown,
  AlertTriangle,
  MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "./ThemeProvider";
import LocationSelector from "./LocationSelector";
import krishiSetuIcon from "@assets/generated_images/Agricultural_dashboard_icon_2f2b551d.png";

interface Location {
  state: string;
  district: string;
  village: string;
}

interface DashboardHeaderProps {
  onMenuToggle: () => void;
  onEmergencyAlert: () => void;
  currentLocation: Location;
  onLocationChange: (location: Location) => void;
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
}

const languages = [
  { code: "EN", name: "English", flag: "🇺🇸", nativeName: "English" },
  { code: "HI", name: "Hindi", flag: "🇮🇳", nativeName: "हिंदी" },
  { code: "MR", name: "Marathi", flag: "🇮🇳", nativeName: "मराठी" },
  { code: "GU", name: "Gujarati", flag: "🇮🇳", nativeName: "ગુજરાતી" },
  { code: "TA", name: "Tamil", flag: "🇮🇳", nativeName: "தமிழ்" },
];

const translations = {
  EN: {
    "Smart Farming Assistant": "Smart Farming Assistant",
    "Notifications": "Notifications",
    "No new notifications": "No new notifications"
  },
  HI: {
    "Smart Farming Assistant": "स्मार्ट कृषि सहायक",
    "Notifications": "सूचनाएं",
    "No new notifications": "कोई नई सूचना नहीं"
  },
  MR: {
    "Smart Farming Assistant": "स्मार्ट शेती सहाय्यक",
    "Notifications": "सूचना",
    "No new notifications": "कोणत्याही नवीन सूचना नाहीत"
  },
  GU: {
    "Smart Farming Assistant": "સ્માર્ટ ખેતી સહાયક",
    "Notifications": "સૂચનાઓ",
    "No new notifications": "કોઈ નવી સૂચનાઓ નથી"
  },
  TA: {
    "Smart Farming Assistant": "ஸ்மார்ட் விவசாய உதவியாளர்",
    "Notifications": "அறிவிப்புகள்",
    "No new notifications": "புதிய அறிவிப்புகள் இல்லை"
  }
};

export default function DashboardHeader({ 
  onMenuToggle, 
  onEmergencyAlert, 
  currentLocation, 
  onLocationChange,
  currentLanguage,
  onLanguageChange
}: DashboardHeaderProps) {
  const { theme, setTheme } = useTheme();
  const [notifications] = useState([
    { id: 1, message: "Soil test results ready", type: "info" },
    { id: 2, message: "Heavy rain alert for tomorrow", type: "warning" },
    { id: 3, message: "New government scheme available", type: "success" }
  ]);

  const t = (key: string) => {
    return translations[currentLanguage as keyof typeof translations]?.[key] || key;
  };

  const handleLanguageChange = (langCode: string) => {
    onLanguageChange(langCode);
    console.log("Language changed to:", langCode);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="flex h-16 items-center justify-between px-4">
        {/* Left Side - Logo and Menu */}
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onMenuToggle}
            className="md:hidden"
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <img 
              src={krishiSetuIcon} 
              alt="KRISHI-SETU" 
              className="w-8 h-8 rounded-lg"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
                KRISHI-SETU
              </h1>
              <p className="text-xs text-muted-foreground">{t("Smart Farming Assistant")}</p>
            </div>
          </div>
        </div>

        {/* Center - Location Selector */}
        <div className="hidden md:block">
          <LocationSelector 
            currentLocation={currentLocation}
            onLocationChange={onLocationChange}
          />
        </div>

        {/* Right Side - Actions */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{currentLang?.flag}</span>
                <span className="text-sm">{currentLanguage}</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={currentLanguage === lang.code ? "bg-accent" : ""}
                >
                  <span className="mr-2">{lang.flag}</span>
                  <div className="flex flex-col">
                    <span className="font-medium">{lang.nativeName}</span>
                    <span className="text-xs text-muted-foreground">{lang.name}</span>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                  >
                    {notifications.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-3 border-b">
                <h4 className="font-semibold">{t("Notifications")}</h4>
              </div>
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <DropdownMenuItem key={notification.id} className="flex-col items-start p-3">
                    <div className="flex items-center gap-2 w-full">
                      <div className={`w-2 h-2 rounded-full ${
                        notification.type === "warning" ? "bg-amber-500" :
                        notification.type === "success" ? "bg-green-500" : "bg-blue-500"
                      }`} />
                      <span className="text-sm">{notification.message}</span>
                    </div>
                    <span className="text-xs text-muted-foreground ml-4">Just now</span>
                  </DropdownMenuItem>
                ))
              ) : (
                <div className="p-6 text-center text-muted-foreground">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">{t("No new notifications")}</p>
                </div>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Emergency Alert */}
          <Button 
            variant="destructive" 
            size="icon"
            onClick={onEmergencyAlert}
            className="relative"
          >
            <AlertTriangle className="w-5 h-5" />
            <motion.div
              className="absolute inset-0 rounded-md bg-destructive"
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
            />
          </Button>

          {/* Theme Toggle */}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === "dark" ? 180 : 0 }}
              transition={{ duration: 0.5 }}
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </motion.div>
          </Button>
        </div>
      </div>

      {/* Mobile Location Selector */}
      <div className="md:hidden px-4 pb-3">
        <LocationSelector 
          currentLocation={currentLocation}
          onLocationChange={onLocationChange}
        />
      </div>
    </motion.header>
  );
}
