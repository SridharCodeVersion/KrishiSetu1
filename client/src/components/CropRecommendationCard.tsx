import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Wheat, TrendingUp, Leaf, Calendar } from "lucide-react";

interface CropRecommendation {
  cropName: string;
  variety: string;
  yieldForecast: number;
  profitMargin: number;
  sustainabilityScore: number;
  plantingWindow: {
    start: string;
    end: string;
  };
  keyBenefits: string[];
  requirements: {
    water: string;
    fertilizer: string;
    care: string;
  };
}

interface CropRecommendationCardProps {
  recommendation: CropRecommendation;
  onSelect?: (crop: CropRecommendation) => void;
}

export default function CropRecommendationCard({ recommendation, onSelect }: CropRecommendationCardProps) {
  const getSustainabilityColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const handleSelect = () => {
    onSelect?.(recommendation);
    console.log(`Selected crop: ${recommendation.cropName} - ${recommendation.variety}`);
  };

  return (
    <Card data-testid={`card-crop-${recommendation.cropName.toLowerCase()}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wheat className="w-5 h-5 text-primary" />
            <div>
              <div className="text-lg">{recommendation.cropName}</div>
              <div className="text-sm text-muted-foreground font-normal">
                {recommendation.variety}
              </div>
            </div>
          </div>
          <Badge variant="outline" className="text-xs">
            Recommended
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">Yield Forecast</span>
            </div>
            <div className="text-xl font-bold" data-testid="value-yield">
              {recommendation.yieldForecast} tons/ha
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Profit Margin</span>
            </div>
            <div className="text-xl font-bold text-primary" data-testid="value-profit">
              ₹{recommendation.profitMargin.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Sustainability Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">Sustainability Score</span>
            </div>
            <span 
              className={`text-sm font-bold ${getSustainabilityColor(recommendation.sustainabilityScore)}`}
              data-testid="value-sustainability"
            >
              {recommendation.sustainabilityScore}/100
            </span>
          </div>
          <Progress value={recommendation.sustainabilityScore} className="h-2" />
        </div>

        {/* Planting Window */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Planting Window</span>
          </div>
          <Badge variant="secondary" className="text-xs" data-testid="value-planting-window">
            {recommendation.plantingWindow.start} - {recommendation.plantingWindow.end}
          </Badge>
        </div>

        {/* Key Benefits */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-muted-foreground">Key Benefits</h4>
          <div className="flex flex-wrap gap-1">
            {recommendation.keyBenefits.map((benefit, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs"
                data-testid={`benefit-${index}`}
              >
                {benefit}
              </Badge>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-muted-foreground">Requirements</h4>
          <div className="grid gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Water:</span>
              <span data-testid="value-water">{recommendation.requirements.water}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fertilizer:</span>
              <span data-testid="value-fertilizer">{recommendation.requirements.fertilizer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Care Level:</span>
              <span data-testid="value-care">{recommendation.requirements.care}</span>
            </div>
          </div>
        </div>

        <Button 
          className="w-full" 
          onClick={handleSelect}
          data-testid="button-select-crop"
        >
          Select This Crop
        </Button>
      </CardContent>
    </Card>
  );
}