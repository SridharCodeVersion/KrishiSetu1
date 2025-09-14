import SoilHealthCard from '../SoilHealthCard';

export default function SoilHealthCardExample() {
  const mockData = {
    ph: 6.8,
    moisture: 65,
    nitrogen: 78,
    phosphorus: 45,
    potassium: 82,
    organicMatter: 3.2
  };

  return (
    <div className="p-4 max-w-md">
      <SoilHealthCard 
        fieldName="North Field" 
        data={mockData}
      />
    </div>
  );
}