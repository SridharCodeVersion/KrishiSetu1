
import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

interface Location {
  state: string;
  district: string;
  village: string;
}

interface LocationSelectorProps {
  currentLocation: Location;
  onLocationChange: (location: Location) => void;
}

const locationData = {
  "Maharashtra": {
    "Pune": ["Hadapsar", "Kothrud", "Aundh", "Baner", "Wakad"],
    "Mumbai": ["Andheri", "Bandra", "Colaba", "Dadar", "Borivali"],
    "Nashik": ["Nashik Road", "Panchavati", "Gangapur", "Satpur", "Adgaon"]
  },
  "Karnataka": {
    "Bangalore": ["Whitefield", "Koramangala", "HSR Layout", "Indiranagar", "Jayanagar"],
    "Mysore": ["Mysore City", "Srirangapatna", "Hunsur", "Piriyapatna", "Nanjangud"]
  },
  "Gujarat": {
    "Ahmedabad": ["Satellite", "Vastrapur", "Bopal", "Gota", "Chandkheda"],
    "Surat": ["Adajan", "Vesu", "Citylight", "Rander", "Udhna"]
  },
  "Tamil Nadu": {
    "Chennai": ["Anna Nagar", "T. Nagar", "Adyar", "Velachery", "Tambaram"],
    "Coimbatore": ["RS Puram", "Gandhipuram", "Saibaba Colony", "Peelamedu", "Singanallur"]
  }
};

export default function LocationSelector({ currentLocation, onLocationChange }: LocationSelectorProps) {
  const handleLocationSelect = (state: string, district: string, village: string) => {
    onLocationChange({ state, district, village });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <MapPin className="w-4 h-4" />
          <span className="hidden sm:inline">
            {currentLocation.village}, {currentLocation.district}
          </span>
          <span className="sm:hidden">
            {currentLocation.village}
          </span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {Object.entries(locationData).map(([state, districts]) => (
          <DropdownMenuSub key={state}>
            <DropdownMenuSubTrigger>{state}</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {Object.entries(districts).map(([district, villages]) => (
                <DropdownMenuSub key={district}>
                  <DropdownMenuSubTrigger>{district}</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    {villages.map((village) => (
                      <DropdownMenuItem
                        key={village}
                        onClick={() => handleLocationSelect(state, district, village)}
                        className={
                          currentLocation.state === state &&
                          currentLocation.district === district &&
                          currentLocation.village === village
                            ? "bg-accent"
                            : ""
                        }
                      >
                        {village}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
