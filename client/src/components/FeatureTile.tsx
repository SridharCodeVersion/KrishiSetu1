import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface FeatureTileProps {
  icon: LucideIcon;
  title: string;
  description: string;
  status?: "active" | "warning" | "normal";
  badge?: string;
  onClick?: () => void;
  testId: string;
}

export default function FeatureTile({ 
  icon: Icon, 
  title, 
  description, 
  status = "normal", 
  badge,
  onClick,
  testId 
}: FeatureTileProps) {
  const getStatusColor = () => {
    switch (status) {
      case "active": return "text-primary";
      case "warning": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card 
      className="hover-elevate cursor-pointer transition-all duration-200" 
      onClick={onClick}
      data-testid={testId}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-primary/10 ${getStatusColor()}`}>
            <Icon className="w-6 h-6" />
          </div>
          {badge && (
            <Badge variant={status === "warning" ? "destructive" : "secondary"}>
              {badge}
            </Badge>
          )}
        </div>
        
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-title-${testId}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground" data-testid={`text-description-${testId}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}