import WeatherWidget from '../WeatherWidget';

export default function WeatherWidgetExample() {
  const mockData = {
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
      { type: "Heat Wave", message: "High temperatures expected", severity: "medium" as const },
      { type: "Wind Alert", message: "Strong winds may affect crops", severity: "low" as const }
    ]
  };

  return (
    <div className="p-4 max-w-md">
      <WeatherWidget 
        location="Punjab, India" 
        data={mockData}
      />
    </div>
  );
}