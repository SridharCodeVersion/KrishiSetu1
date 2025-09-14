import DiseaseDetectionCard from '../DiseaseDetectionCard';

export default function DiseaseDetectionCardExample() {
  return (
    <div className="p-4 max-w-md">
      <DiseaseDetectionCard 
        onImageUpload={(file) => console.log("Image uploaded:", file.name)}
      />
    </div>
  );
}