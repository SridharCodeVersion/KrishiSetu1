import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Upload, Camera, AlertTriangle, CheckCircle, Leaf } from "lucide-react";
import { useState, useRef } from "react";
import diseaseImage from "@assets/generated_images/Plant_disease_detection_sample_182dda9a.png";

interface DetectionResult {
  disease: string;
  confidence: number;
  severity: "Low" | "Medium" | "High";
  treatment: string[];
  prevention: string[];
}

interface DiseaseDetectionCardProps {
  onImageUpload?: (file: File) => void;
}

export default function DiseaseDetectionCard({ onImageUpload }: DiseaseDetectionCardProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // todo: remove mock functionality
  const mockResult: DetectionResult = {
    disease: "Leaf Spot Disease",
    confidence: 87,
    severity: "Medium",
    treatment: [
      "Apply fungicide spray",
      "Remove infected leaves",
      "Improve air circulation"
    ],
    prevention: [
      "Avoid overhead watering",
      "Maintain proper spacing",
      "Regular inspection"
    ]
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
      onImageUpload?.(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setResult(mockResult);
      setIsAnalyzing(false);
      console.log("Disease analysis completed");
    }, 2000);
  };

  const handleUseSample = () => {
    setSelectedImage(diseaseImage);
    setResult(null);
    console.log("Using sample disease image");
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high": return "destructive";
      case "medium": return "secondary";
      default: return "default";
    }
  };

  return (
    <Card data-testid="card-disease-detection">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Leaf className="w-5 h-5 text-primary" />
          Disease Detection
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {!selectedImage ? (
          <div className="space-y-3">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                Upload a photo of your crop to detect diseases
              </p>
              <div className="flex gap-2 justify-center">
                <Button 
                  variant="outline" 
                  onClick={handleUploadClick}
                  data-testid="button-upload-image"
                  className="flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Upload Photo
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={handleUseSample}
                  data-testid="button-use-sample"
                >
                  Use Sample
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={selectedImage} 
                alt="Crop for analysis" 
                className="w-full h-48 object-cover rounded-lg"
                data-testid="image-uploaded"
              />
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => {
                  setSelectedImage(null);
                  setResult(null);
                }}
                className="absolute top-2 right-2"
                data-testid="button-remove-image"
              >
                Remove
              </Button>
            </div>

            {!result && !isAnalyzing && (
              <Button 
                className="w-full" 
                onClick={handleAnalyze}
                data-testid="button-analyze"
              >
                Analyze for Diseases
              </Button>
            )}

            {isAnalyzing && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
                  <span className="text-sm">Analyzing image...</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
            )}

            {result && (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-lg" data-testid="result-disease-name">
                      {result.disease}
                    </h4>
                    <Badge 
                      variant={getSeverityColor(result.severity)}
                      data-testid="result-severity"
                    >
                      {result.severity} Risk
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">
                      Confidence: <span className="font-medium" data-testid="result-confidence">
                        {result.confidence}%
                      </span>
                    </span>
                  </div>

                  <Progress value={result.confidence} className="h-2 mb-4" />

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-sm mb-2 flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" />
                        Treatment
                      </h5>
                      <ul className="space-y-1">
                        {result.treatment.map((treatment, index) => (
                          <li 
                            key={index} 
                            className="text-sm text-muted-foreground flex items-start gap-2"
                            data-testid={`treatment-${index}`}
                          >
                            <span className="text-primary font-medium">•</span>
                            {treatment}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-medium text-sm mb-2 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Prevention
                      </h5>
                      <ul className="space-y-1">
                        {result.prevention.map((prevention, index) => (
                          <li 
                            key={index} 
                            className="text-sm text-muted-foreground flex items-start gap-2"
                            data-testid={`prevention-${index}`}
                          >
                            <span className="text-green-600 font-medium">•</span>
                            {prevention}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSelectedImage(null);
                    setResult(null);
                  }}
                  data-testid="button-analyze-another"
                >
                  Analyze Another Image
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}