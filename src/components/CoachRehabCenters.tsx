import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  MapPin,
  Search,
  Phone,
  Navigation,
  Star,
  Clock,
  Filter,
  Map as MapIcon,
} from "lucide-react";

interface CoachRehabCentersProps {
  onBack: () => void;
}

interface RehabCenter {
  id: number;
  name: string;
  address: string;
  city: string;
  zipCode: string;
  phone: string;
  distance: number;
  rating: number;
  specialties: string[];
  hours: string;
  acceptsInsurance: boolean;
  hasACLProgram: boolean;
}

export function CoachRehabCenters({ onBack }: CoachRehabCentersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "acl" | "nearby">("all");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const rehabCenters: RehabCenter[] = [
    {
      id: 1,
      name: "Ochsner Sports Medicine Institute",
      address: "1514 Jefferson Highway",
      city: "New Orleans",
      zipCode: "70121",
      phone: "(504) 842-4083",
      distance: 2.3,
      rating: 4.8,
      specialties: ["ACL Reconstruction", "Sports Medicine", "Physical Therapy"],
      hours: "Mon-Fri: 7am-7pm, Sat: 8am-2pm",
      acceptsInsurance: true,
      hasACLProgram: true,
    },
    {
      id: 2,
      name: "Baton Rouge Orthopaedic Clinic",
      address: "7301 Hennessy Boulevard",
      city: "Baton Rouge",
      zipCode: "70808",
      phone: "(225) 766-0050",
      distance: 5.7,
      rating: 4.7,
      specialties: ["Orthopedic Surgery", "Sports Injuries", "Rehabilitation"],
      hours: "Mon-Fri: 8am-5pm",
      acceptsInsurance: true,
      hasACLProgram: true,
    },
    {
      id: 3,
      name: "Acadiana Sports Medicine & Orthopaedics",
      address: "4810 Ambassador Caffery Parkway",
      city: "Lafayette",
      zipCode: "70508",
      phone: "(337) 989-7890",
      distance: 8.1,
      rating: 4.9,
      specialties: ["ACL Prevention", "Sports Performance", "Injury Prevention"],
      hours: "Mon-Thu: 7am-6pm, Fri: 7am-5pm",
      acceptsInsurance: true,
      hasACLProgram: true,
    },
    {
      id: 4,
      name: "LSU Health Sports Medicine",
      address: "1501 Kings Highway",
      city: "Shreveport",
      zipCode: "71103",
      phone: "(318) 675-6190",
      distance: 12.4,
      rating: 4.6,
      specialties: ["Sports Medicine", "Rehabilitation", "Athletic Training"],
      hours: "Mon-Fri: 8am-5pm",
      acceptsInsurance: true,
      hasACLProgram: false,
    },
    {
      id: 5,
      name: "East Jefferson Sports Therapy",
      address: "4228 Houma Boulevard",
      city: "Metairie",
      zipCode: "70006",
      phone: "(504) 456-5200",
      distance: 15.2,
      rating: 4.5,
      specialties: ["Physical Therapy", "Sports Rehabilitation", "Performance Training"],
      hours: "Mon-Fri: 6am-8pm, Sat: 8am-12pm",
      acceptsInsurance: true,
      hasACLProgram: true,
    },
    {
      id: 6,
      name: "Tulane Institute of Sports Medicine",
      address: "1430 Tulane Avenue",
      city: "New Orleans",
      zipCode: "70112",
      phone: "(504) 988-5187",
      distance: 18.9,
      rating: 4.7,
      specialties: ["Sports Medicine", "Orthopedics", "Youth Athletes"],
      hours: "Mon-Fri: 8am-6pm",
      acceptsInsurance: true,
      hasACLProgram: true,
    },
  ];

  const filteredCenters = rehabCenters.filter((center) => {
    const matchesSearch =
      searchQuery === "" ||
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "acl" && center.hasACLProgram) ||
      (selectedFilter === "nearby" && center.distance < 10);

    return matchesSearch && matchesFilter;
  });

  const handleGetDirections = (center: RehabCenter) => {
    const address = encodeURIComponent(`${center.address}, ${center.city}, LA ${center.zipCode}`);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, "_blank");
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone.replace(/\D/g, "")}`;
  };

  return (
    <div
      className="h-screen flex flex-col bg-slate-50"
      style={{ maxWidth: "430px", margin: "0 auto" }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 sticky top-0 z-10 shadow-md">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="p-2 text-white hover:bg-white/20"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <div className="flex-1">
              <h2 className="text-white">Local Rehab Centers</h2>
              <p className="text-xs text-white/80">Find sports medicine facilities nearby</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name, city, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-white/20"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-200 p-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="size-4 text-slate-500 flex-shrink-0" />
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
              selectedFilter === "all"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Centers
          </button>
          <button
            onClick={() => setSelectedFilter("acl")}
            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
              selectedFilter === "acl"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            ACL Programs
          </button>
          <button
            onClick={() => setSelectedFilter("nearby")}
            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
              selectedFilter === "nearby"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Nearby (&lt; 10 mi)
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="bg-slate-100 px-4 py-2">
        <p className="text-sm text-slate-600">
          {filteredCenters.length} {filteredCenters.length === 1 ? "center" : "centers"} found
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-3">
        {filteredCenters.length === 0 ? (
          <Card className="border-2 border-slate-200">
            <CardContent className="p-8 text-center">
              <MapPin className="size-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">No centers found</p>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredCenters.map((center) => (
            <Card
              key={center.id}
              className="border-2 border-blue-200 hover:border-blue-300 transition-colors"
            >
              <CardContent className="p-4 space-y-3">
                {/* Header */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="size-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-slate-900 leading-tight">{center.name}</h3>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <Star className="size-3 text-amber-500 fill-amber-500" />
                        <span className="text-sm text-slate-700">{center.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600">
                      {center.address}, {center.city}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Navigation className="size-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{center.distance} miles away</span>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1.5">
                  {center.hasACLProgram && (
                    <Badge className="bg-teal-600 text-white text-xs">ACL Program</Badge>
                  )}
                  {center.specialties.slice(0, 2).map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                {/* Info */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="size-4 text-slate-400" />
                    <span className="text-slate-700">{center.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="size-4 text-slate-400" />
                    <span className="text-slate-600">{center.hours}</span>
                  </div>
                  {center.acceptsInsurance && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-emerald-600">✓ Accepts Insurance</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => handleGetDirections(center)}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                    size="sm"
                  >
                    <Navigation className="size-4 mr-2" />
                    Directions
                  </Button>
                  <Button
                    onClick={() => handleCall(center.phone)}
                    variant="outline"
                    className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
                    size="sm"
                  >
                    <Phone className="size-4 mr-2" />
                    Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}

        {/* Help Card */}
        <Card className="border-2 border-slate-200 bg-slate-50">
          <CardContent className="p-4">
            <h3 className="text-sm text-slate-900 mb-2">Questions to Ask When Calling</h3>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>• Do you specialize in ACL injuries and prevention?</li>
              <li>• What is your wait time for new patient appointments?</li>
              <li>• Do you accept my insurance plan?</li>
              <li>• Do you have experience with young athletes?</li>
              <li>• Do you offer return-to-sport testing?</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
