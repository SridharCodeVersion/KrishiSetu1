import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Mic, MicOff, Volume2 } from "lucide-react";
import { useState } from "react";

interface ChatMessage {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface AIAssistantCardProps {
  onSendMessage?: (message: string) => void;
}

export default function AIAssistantCard({ onSendMessage }: AIAssistantCardProps) {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    // todo: remove mock functionality
    {
      id: "1",
      type: "assistant",
      content: "Hello! I'm your AI farming assistant. Ask me about crops, weather, diseases, or any farming advice you need. नमस्ते! मैं आपका AI कृषि सहायक हूं।",
      timestamp: "10:30 AM"
    }
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    onSendMessage?.(message);

    // todo: remove mock functionality - simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getAIResponse(message),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setMessage("");
    console.log(`Sent message: ${message}`);
  };

  // todo: remove mock functionality
  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("weather")) {
      return "Based on current weather data, expect moderate temperatures with 60% humidity. Good conditions for most crops. Consider irrigation if rainfall is below 20mm this week.";
    }
    if (lowerMessage.includes("crop") || lowerMessage.includes("plant")) {
      return "For your soil conditions, I recommend wheat or rice varieties. Consider the planting window and market prices. Would you like specific variety recommendations?";
    }
    if (lowerMessage.includes("disease") || lowerMessage.includes("pest")) {
      return "I can help identify crop diseases. Upload a photo using the Disease Detection feature for accurate diagnosis and treatment recommendations.";
    }
    if (lowerMessage.includes("price") || lowerMessage.includes("market")) {
      return "Current market prices show wheat at ₹2,100/quintal with an upward trend. Check the Market Prices section for detailed analysis and forecasts.";
    }
    
    return "I understand your question about farming. Let me help you with specific advice. Could you provide more details about your crop, location, or specific concern?";
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    console.log(`Voice ${isListening ? "disabled" : "enabled"}`);
  };

  const playResponse = (messageId: string) => {
    console.log(`Playing audio for message: ${messageId}`);
  };

  return (
    <Card data-testid="card-ai-assistant">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <span className="text-lg">AI Assistant</span>
          </div>
          <Badge variant="default" className="text-xs">
            Online
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Chat Messages */}
          <div className="h-64 overflow-y-auto space-y-3 p-2 border rounded-lg bg-muted/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                data-testid={`message-${msg.id}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm" data-testid={`message-content-${msg.id}`}>
                      {msg.content}
                    </p>
                    {msg.type === "assistant" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-60 hover:opacity-100"
                        onClick={() => playResponse(msg.id)}
                        data-testid={`button-play-${msg.id}`}
                      >
                        <Volume2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  <div className="text-xs opacity-70 mt-1" data-testid={`message-time-${msg.id}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask about crops, weather, diseases... (Hindi/English)"
                className="pr-12"
                data-testid="input-message"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleVoice}
                data-testid="button-voice"
                className={`absolute right-1 top-1 h-8 w-8 ${
                  isListening ? "text-red-600" : "text-muted-foreground"
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </Button>
            </div>
            <Button 
              onClick={handleSendMessage} 
              disabled={!message.trim()}
              data-testid="button-send"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMessage("What crops should I plant this season?")}
              data-testid="button-quick-crops"
            >
              Crop Advice
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMessage("How's the weather looking for farming?")}
              data-testid="button-quick-weather"
            >
              Weather Info
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMessage("Show me market prices")}
              data-testid="button-quick-prices"
            >
              Market Prices
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}