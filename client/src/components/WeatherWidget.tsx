import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Eye,
  Droplets,
  Thermometer,
  AlertTriangle,
  CloudSun,
  Snowflake,
  Zap
} from "lucide-react";
import { translate } from "../i18n";

interface WeatherWidgetProps {
  currentLanguage?: string;
  currentLocation?: { state: string; district: string; village: string };
}

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
  }>;
  alerts: Array<{
    type: string;
    message: string;
    severity: "low" | "medium" | "high";
  }>;
}

const getWeatherIconEmoji = (condition: string) => {
  const iconMap: { [key: string]: string } = {
    'sunny': '☀️',
    'cloudy': '☁️',
    'rainy': '🌧️',
    'partly-cloudy': '⛅',
    'stormy': '⛈️'
  };
  return iconMap[condition.toLowerCase()] || '🌤️'; // Default to a general sunny emoji
};

export default function WeatherWidget({ currentLanguage = "en", currentLocation = { state: "Maharashtra", district: "Pune", village: "Khandala" } }: WeatherWidgetProps) {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    visibility: 8,
    location: `${currentLocation.village}, ${currentLocation.district}`,
    forecast: [
      { day: "Today", high: 28, low: 18, condition: "Partly Cloudy" },
      { day: "Tomorrow", high: 30, low: 19, condition: "Sunny" },
      { day: "Wed", high: 26, low: 16, condition: "Rainy" },
      { day: "Thu", high: 29, low: 20, condition: "Cloudy" }
    ],
    alerts: [
      {
        type: "Heavy Rain",
        message: "Heavy rainfall expected in next 24 hours",
        severity: "medium"
      }
    ]
  });

  const WeatherIcon = getWeatherIconEmoji(weatherData.condition);
  const t = (key: string) => translate(key, currentLanguage);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "default";
    }
  };

  // Mock fetching weather data based on location and language
  useEffect(() => {
    const fetchWeatherData = async () => {
      // In a real application, you would fetch data from an API
      // For now, we'll use the mock data and update it based on location
      setWeatherData(prevData => ({
        ...prevData,
        location: `${currentLocation.village}, ${currentLocation.district}`,
        // Simulate data changes based on location (e.g., different temperatures for different regions)
        temperature: currentLocation.district === "Mumbai" ? 30 : 28,
        condition: currentLocation.district === "Mumbai" ? "Cloudy" : "Partly Cloudy",
        forecast: currentLocation.district === "Mumbai"
          ? [
              { day: "Today", high: 32, low: 25, condition: "Cloudy" },
              { day: "Tomorrow", high: 31, low: 24, condition: "Rainy" },
              { day: "Wed", high: 29, low: 22, condition: "Partly Cloudy" },
              { day: "Thu", high: 33, low: 26, condition: "Sunny" }
            ]
          : [
              { day: "Today", high: 28, low: 18, condition: "Partly Cloudy" },
              { day: "Tomorrow", high: 30, low: 19, condition: "Sunny" },
              { day: "Wed", high: 26, low: 16, condition: "Rainy" },
              { day: "Thu", high: 29, low: 20, condition: "Cloudy" }
            ],
        alerts: currentLocation.district === "Mumbai"
          ? [
              {
                type: "High Humidity",
                message: "High humidity levels expected.",
                severity: "medium"
              }
            ]
          : [
              {
                type: "Heavy Rain",
                message: "Heavy rainfall expected in next 24 hours",
                severity: "medium"
              }
            ]
      }));
    };

    fetchWeatherData();
  }, [currentLocation, currentLanguage]);


  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {WeatherIcon}
            {t("Current Weather")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">{weatherData.temperature}°C</div>
              <div className="text-muted-foreground">{weatherData.condition}</div>
              <div className="text-sm text-muted-foreground">{weatherData.location}</div>
            </div>
            <div className="text-5xl">{WeatherIcon}</div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-500" />
              <div>
                <div className="text-sm font-medium">{weatherData.humidity}%</div>
                <div className="text-xs text-muted-foreground">{t("Humidity")}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-gray-500" />
              <div>
                <div className="text-sm font-medium">{weatherData.windSpeed} km/h</div>
                <div className="text-xs text-muted-foreground">{t("Wind Speed")}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-500" />
              <div>
                <div className="text-sm font-medium">{weatherData.visibility} km</div>
                <div className="text-xs text-muted-foreground">{t("Visibility")}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      {weatherData.alerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              {t("Weather Alerts")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weatherData.alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted">
                  <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{alert.type}</span>
                      <Badge variant={getSeverityColor(alert.severity) as any}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 4-Day Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>{t("5-Day Forecast")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            {weatherData.forecast.map((forecast, index) => {
              return (
                <div key={index} className="text-center p-3 rounded-lg bg-muted">
                  <div className="text-sm font-medium mb-2">{forecast.day}</div>
                  <div className="w-12 h-12 flex items-center justify-center">
                    {getWeatherIconEmoji(forecast.condition)}
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{forecast.condition}</div>
                  <div className="text-sm">
                    <span className="font-medium">{forecast.high}°</span>
                    <span className="text-muted-foreground">/{forecast.low}°</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Farming Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>{t("Weather-Based Farming Tips")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium">{t("Good conditions for irrigation")}</p>
                <p className="text-xs text-muted-foreground">{t("Current humidity levels are ideal for watering crops")}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950">
              <div className="w-2 h-2 rounded-full bg-amber-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium">{t("Prepare for rain")}</p>
                <p className="text-xs text-muted-foreground">{t("Heavy rain expected - ensure proper drainage")}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button className="w-full mt-4" variant="outline">
        {t("View Detailed Weather")}
      </Button>
    </div>
  );
}