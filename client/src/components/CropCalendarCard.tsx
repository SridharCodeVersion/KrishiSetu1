import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Droplets, Sprout, Scissors } from "lucide-react";
import { useState } from "react";

interface CalendarEvent {
  id: string;
  type: "sowing" | "irrigation" | "fertilizer" | "pesticide" | "harvest";
  crop: string;
  title: string;
  date: string;
  completed: boolean;
  urgent: boolean;
  description: string;
}

interface CropCalendarCardProps {
  events: CalendarEvent[];
  onMarkComplete?: (eventId: string) => void;
}

export default function CropCalendarCard({ events, onMarkComplete }: CropCalendarCardProps) {
  const [filter, setFilter] = useState<"all" | "pending" | "urgent">("all");

  const getEventIcon = (type: string) => {
    switch (type) {
      case "sowing": return <Sprout className="w-4 h-4" />;
      case "irrigation": return <Droplets className="w-4 h-4" />;
      case "harvest": return <Scissors className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "sowing": return "text-green-600";
      case "irrigation": return "text-blue-600";
      case "fertilizer": return "text-yellow-600";
      case "pesticide": return "text-purple-600";
      case "harvest": return "text-orange-600";
      default: return "text-muted-foreground";
    }
  };

  const filteredEvents = events.filter(event => {
    if (filter === "pending") return !event.completed;
    if (filter === "urgent") return event.urgent && !event.completed;
    return true;
  });

  const handleMarkComplete = (eventId: string) => {
    onMarkComplete?.(eventId);
    console.log(`Marked event ${eventId} as complete`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 0) return `In ${diffDays} days`;
    return `${Math.abs(diffDays)} days ago`;
  };

  return (
    <Card data-testid="card-crop-calendar">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="w-5 h-5 text-primary" />
          Crop Calendar
        </CardTitle>
        
        <div className="flex gap-2 pt-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
            data-testid="filter-all"
          >
            All ({events.length})
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("pending")}
            data-testid="filter-pending"
          >
            Pending ({events.filter(e => !e.completed).length})
          </Button>
          <Button
            variant={filter === "urgent" ? "destructive" : "outline"}
            size="sm"
            onClick={() => setFilter("urgent")}
            data-testid="filter-urgent"
          >
            Urgent ({events.filter(e => e.urgent && !e.completed).length})
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className={`p-3 rounded-lg border transition-colors ${
                event.completed 
                  ? 'bg-muted/30 opacity-60' 
                  : event.urgent 
                    ? 'bg-destructive/5 border-destructive/20' 
                    : 'hover:bg-muted/50'
              }`}
              data-testid={`event-${event.id}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={getEventColor(event.type)}>
                      {getEventIcon(event.type)}
                    </div>
                    <span className="font-medium text-sm" data-testid={`event-title-${event.id}`}>
                      {event.title}
                    </span>
                    <Badge 
                      variant="outline" 
                      className="text-xs"
                      data-testid={`event-crop-${event.id}`}
                    >
                      {event.crop}
                    </Badge>
                    {event.urgent && !event.completed && (
                      <Badge variant="destructive" className="text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2" data-testid={`event-description-${event.id}`}>
                    {event.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span data-testid={`event-date-${event.id}`}>
                      {formatDate(event.date)}
                    </span>
                    <span className="capitalize">{event.type.replace('_', ' ')}</span>
                  </div>
                </div>
                
                {!event.completed && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleMarkComplete(event.id)}
                    data-testid={`button-complete-${event.id}`}
                  >
                    Mark Done
                  </Button>
                )}
                
                {event.completed && (
                  <Badge variant="default" className="text-xs">
                    Completed
                  </Badge>
                )}
              </div>
            </div>
          ))}
          
          {filteredEvents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No {filter !== "all" ? filter : ""} events found</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}