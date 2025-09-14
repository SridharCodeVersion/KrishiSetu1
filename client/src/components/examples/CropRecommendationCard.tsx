import CropRecommendationCard from '../CropRecommendationCard';

export default function CropRecommendationCardExample() {
  const mockRecommendation = {
    cropName: "Wheat",
    variety: "HD-2967 (High Yield)",
    yieldForecast: 4.2,
    profitMargin: 25000,
    sustainabilityScore: 85,
    plantingWindow: {
      start: "Nov 15",
      end: "Dec 10"
    },
    keyBenefits: ["Drought Resistant", "High Protein", "Market Demand"],
    requirements: {
      water: "Low-Medium",
      fertilizer: "NPK 120:60:40",
      care: "Moderate"
    }
  };

  return (
    <div className="p-4 max-w-md">
      <CropRecommendationCard 
        recommendation={mockRecommendation}
        onSelect={(crop) => console.log("Selected:", crop.cropName)}
      />
    </div>
  );
}