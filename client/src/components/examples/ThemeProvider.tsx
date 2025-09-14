import ThemeProvider from '../ThemeProvider';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-4">
        <p>Theme provider wrapper - used to wrap the entire app</p>
      </div>
    </ThemeProvider>
  );
}