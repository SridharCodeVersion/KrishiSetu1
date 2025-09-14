import DashboardHeader from '../DashboardHeader';
import ThemeProvider from '../ThemeProvider';

export default function DashboardHeaderExample() {
  return (
    <ThemeProvider>
      <DashboardHeader onMenuToggle={() => console.log("Menu toggled")} />
    </ThemeProvider>
  );
}