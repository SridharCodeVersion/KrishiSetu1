import CropCalendarCard from '../CropCalendarCard';

export default function CropCalendarCardExample() {
  const mockEvents = [
    {
      id: "1",
      type: "sowing" as const,
      crop: "Wheat",
      title: "Sow wheat seeds",
      date: "2024-01-22",
      completed: false,
      urgent: true,
      description: "Plant HD-2967 variety in the north field, ensure proper spacing"
    },
    {
      id: "2",
      type: "irrigation" as const,
      crop: "Rice",
      title: "First irrigation",
      date: "2024-01-20",
      completed: true,
      urgent: false,
      description: "Apply first irrigation to rice crop, check water levels"
    },
    {
      id: "3",
      type: "fertilizer" as const,
      crop: "Cotton",
      title: "Apply NPK fertilizer",
      date: "2024-01-25",
      completed: false,
      urgent: false,
      description: "Apply balanced NPK fertilizer to cotton fields"
    }
  ];

  return (
    <div className="p-4 max-w-md">
      <CropCalendarCard 
        events={mockEvents}
        onMarkComplete={(id) => console.log("Marked complete:", id)}
      />
    </div>
  );
}