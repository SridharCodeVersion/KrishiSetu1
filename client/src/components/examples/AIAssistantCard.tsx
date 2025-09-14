import AIAssistantCard from '../AIAssistantCard';

export default function AIAssistantCardExample() {
  return (
    <div className="p-4 max-w-md">
      <AIAssistantCard 
        onSendMessage={(message) => console.log("Message sent:", message)}
      />
    </div>
  );
}