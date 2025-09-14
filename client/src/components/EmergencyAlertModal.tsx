
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock,
  X,
  Send,
  Mic,
  Camera
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

interface EmergencyAlertModalProps {
  open: boolean;
  onClose: () => void;
}

const emergencyContacts = [
  { name: "Agricultural Helpline", number: "1800-180-1551", type: "primary" },
  { name: "District Collector", number: "+91-98765-43210", type: "government" },
  { name: "Veterinary Services", number: "+91-98765-43211", type: "veterinary" },
  { name: "Police Emergency", number: "100", type: "emergency" },
  { name: "Fire Service", number: "101", type: "emergency" },
  { name: "Medical Emergency", number: "108", type: "emergency" }
];

const emergencyTypes = [
  { id: "crop-disease", label: "Crop Disease Outbreak", icon: "🦠", severity: "high" },
  { id: "weather-damage", label: "Weather Damage", icon: "⛈️", severity: "high" },
  { id: "pest-attack", label: "Severe Pest Attack", icon: "🐛", severity: "medium" },
  { id: "equipment-failure", label: "Equipment Failure", icon: "⚙️", severity: "low" },
  { id: "water-shortage", label: "Water Shortage", icon: "💧", severity: "medium" },
  { id: "livestock-emergency", label: "Livestock Emergency", icon: "🐄", severity: "high" }
];

export default function EmergencyAlertModal({ open, onClose }: EmergencyAlertModalProps) {
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);
  const [emergencyMessage, setEmergencyMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmergencySelect = (emergencyId: string) => {
    setSelectedEmergency(emergencyId);
    const emergency = emergencyTypes.find(e => e.id === emergencyId);
    if (emergency) {
      setEmergencyMessage(`Emergency Alert: ${emergency.label}\n\nLocation: Current GPS Location\nTime: ${new Date().toLocaleString()}\n\nDescription: `);
    }
  };

  const handleSubmitAlert = async () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      // Reset form
      setSelectedEmergency(null);
      setEmergencyMessage("");
    }, 2000);
  };

  const handleCall = (number: string) => {
    window.open(`tel:${number}`);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "default";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.1, 1, 1.1, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
            >
              <AlertTriangle className="w-6 h-6" />
            </motion.div>
            Emergency Alert System
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Emergency Type Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Select Emergency Type</h3>
            <div className="grid grid-cols-2 gap-3">
              {emergencyTypes.map((emergency) => (
                <motion.div
                  key={emergency.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className={`cursor-pointer transition-colors ${
                      selectedEmergency === emergency.id 
                        ? "ring-2 ring-destructive bg-destructive/5" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => handleEmergencySelect(emergency.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{emergency.icon}</span>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{emergency.label}</div>
                          <Badge 
                            variant={getSeverityColor(emergency.severity) as any}
                            className="text-xs mt-1"
                          >
                            {emergency.severity} priority
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Emergency Description */}
          {selectedEmergency && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <h3 className="text-lg font-semibold">Describe the Emergency</h3>
              <Textarea
                placeholder="Provide detailed information about the emergency..."
                value={emergencyMessage}
                onChange={(e) => setEmergencyMessage(e.target.value)}
                rows={6}
                className="resize-none"
              />
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Camera className="w-4 h-4" />
                  Add Photo
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Mic className="w-4 h-4" />
                  Voice Note
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <MapPin className="w-4 h-4" />
                  Share Location
                </Button>
              </div>

              <Button 
                onClick={handleSubmitAlert}
                disabled={isSubmitting || !emergencyMessage.trim()}
                className="w-full gap-2"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                    />
                    Sending Alert...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Emergency Alert
                  </>
                )}
              </Button>
            </motion.div>
          )}

          {/* Emergency Contacts */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Emergency Contacts</h3>
            <div className="space-y-2">
              {emergencyContacts.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium">{contact.name}</div>
                            <div className="text-sm text-muted-foreground">{contact.number}</div>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleCall(contact.number)}
                          variant={contact.type === "emergency" ? "destructive" : "default"}
                        >
                          Call Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recent Alerts */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Recent Community Alerts</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {[
                { time: "2 hours ago", message: "Heavy rainfall warning for next 24 hours", location: "Pune District" },
                { time: "5 hours ago", message: "Pest outbreak reported in cotton fields", location: "Aurangabad District" },
                { time: "1 day ago", message: "Water shortage alert issued", location: "Nashik District" }
              ].map((alert, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm">{alert.message}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {alert.time}
                      <MapPin className="w-3 h-3 ml-2" />
                      {alert.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
