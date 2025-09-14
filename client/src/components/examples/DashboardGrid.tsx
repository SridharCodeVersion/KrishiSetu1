import DashboardGrid from '../DashboardGrid';

export default function DashboardGridExample() {
  return (
    <div className="bg-background min-h-screen">
      <DashboardGrid onFeatureClick={(feature) => console.log("Feature clicked:", feature)} />
    </div>
  );
}