import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Droplets, Leaf } from "lucide-react";

interface SoilHealthData {
  ph: number;
  moisture: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter: number;
}

interface SoilHealthCardProps {
  fieldName: string;
  data: SoilHealthData;
}

export default function SoilHealthCard({ fieldName, data }: SoilHealthCardProps) {
  const getPhStatus = (ph: number) => {
    if (ph < 6.0) return { status: "Acidic", color: "destructive" as const };
    if (ph > 7.5) return { status: "Alkaline", color: "secondary" as const };
    return { status: "Optimal", color: "default" as const };
  };

  const getMoistureStatus = (moisture: number) => {
    if (moisture < 30) return { status: "Low", color: "destructive" as const };
    if (moisture > 70) return { status: "High", color: "secondary" as const };
    return { status: "Good", color: "default" as const };
  };

  const phStatus = getPhStatus(data.ph);
  const moistureStatus = getMoistureStatus(data.moisture);

  return (
    <Card data-testid="card-soil-health">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Leaf className="w-5 h-5 text-primary" />
          Soil Health - {fieldName}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* pH and Moisture */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">pH Level</span>
              <Badge variant={phStatus.color} className="text-xs">
                {phStatus.status}
              </Badge>
            </div>
            <div className="text-2xl font-bold" data-testid="value-ph">
              {data.ph.toFixed(1)}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Moisture</span>
              <Badge variant={moistureStatus.color} className="text-xs">
                {moistureStatus.status}
              </Badge>
            </div>
            <div className="text-2xl font-bold" data-testid="value-moisture">
              {data.moisture}%
            </div>
          </div>
        </div>

        {/* Nutrients */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground">Nutrient Levels</h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Nitrogen (N)</span>
              <span className="text-sm font-medium" data-testid="value-nitrogen">
                {data.nitrogen}%
              </span>
            </div>
            <Progress value={data.nitrogen} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Phosphorus (P)</span>
              <span className="text-sm font-medium" data-testid="value-phosphorus">
                {data.phosphorus}%
              </span>
            </div>
            <Progress value={data.phosphorus} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Potassium (K)</span>
              <span className="text-sm font-medium" data-testid="value-potassium">
                {data.potassium}%
              </span>
            </div>
            <Progress value={data.potassium} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Organic Matter</span>
              <span className="text-sm font-medium" data-testid="value-organic-matter">
                {data.organicMatter}%
              </span>
            </div>
            <Progress value={data.organicMatter} className="h-2" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}