import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  MapPin,
  Star,
  Award,
  Users,
  Phone,
  Mail,
  Navigation,
  Key,
  Activity,
  Filter,
  X,
} from "lucide-react";
import { useState, useMemo } from "react";
import { ConnectCoachSheet } from "./ConnectCoachSheet";
import { connectWithInviteCode } from "../lib/connections";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Professional {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  rating: number;
  reviews: number;
  distance: string;
  location: string;
  certified: boolean;
  athletes?: number;
  patients?: number;
  phone: string;
  email: string;
  experience: string;
  type: "coach" | "therapist";
  zipCode: string;
}

interface FindCoachProps {
  userId?: string;
  onCoachConnected?: () => void;
}

export function FindCoach({ userId, onCoachConnected }: FindCoachProps = {}) {
  const [zipCode, setZipCode] = useState("");
  const [searchRadius, setSearchRadius] = useState("10");
  const [isConnectSheetOpen, setIsConnectSheetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"coach" | "therapist">("coach");
  const [showFilters, setShowFilters] = useState(false);
  const [minRating, setMinRating] = useState<string>("0");
  const [specialtyFilter, setSpecialtyFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("distance");

  const allProfessionals: Professional[] = [
    // Coaches near Monroe, LA (71200s ZIP codes)
    {
      id: "c1",
      name: "Coach Jennifer Williams",
      initials: "JW",
      specialty: "ACL Injury Prevention & Recovery",
      rating: 4.9,
      reviews: 87,
      distance: "1.2 mi",
      location: "Williams Sports Performance, Monroe LA",
      certified: true,
      athletes: 64,
      phone: "(318) 555-0101",
      email: "jennifer.w@sportspro.com",
      experience: "11 years",
      type: "coach",
      zipCode: "71201",
    },
    {
      id: "c2",
      name: "Coach Michael Torres",
      initials: "MT",
      specialty: "Athletic Performance & Injury Prevention",
      rating: 4.8,
      reviews: 92,
      distance: "2.5 mi",
      location: "Elite Athlete Training Center, Monroe LA",
      certified: true,
      athletes: 78,
      phone: "(318) 555-0102",
      email: "michael.t@elite.com",
      experience: "9 years",
      type: "coach",
      zipCode: "71203",
    },
    {
      id: "c3",
      name: "Dr. Robert Sanders",
      initials: "RS",
      specialty: "Sports Medicine & Rehabilitation",
      rating: 4.9,
      reviews: 134,
      distance: "3.8 mi",
      location: "Sanders Sports Medicine Clinic, West Monroe LA",
      certified: true,
      athletes: 103,
      phone: "(318) 555-0103",
      email: "robert.s@sportsmed.com",
      experience: "14 years",
      type: "coach",
      zipCode: "71291",
    },
    {
      id: "c4",
      name: "Coach Lisa Harper",
      initials: "LH",
      specialty: "Youth Athletic Development",
      rating: 4.7,
      reviews: 76,
      distance: "4.5 mi",
      location: "Harper Youth Sports Academy, Monroe LA",
      certified: true,
      athletes: 56,
      phone: "(318) 555-0104",
      email: "lisa.h@youthsports.com",
      experience: "8 years",
      type: "coach",
      zipCode: "71202",
    },
    {
      id: "c5",
      name: "Coach David Bennett",
      initials: "DB",
      specialty: "Strength & Conditioning",
      rating: 4.8,
      reviews: 89,
      distance: "5.2 mi",
      location: "Bennett Performance Training, West Monroe LA",
      certified: true,
      athletes: 71,
      phone: "(318) 555-0105",
      email: "david.b@performance.com",
      experience: "10 years",
      type: "coach",
      zipCode: "71292",
    },
    {
      id: "c6",
      name: "Coach Sarah Mitchell",
      initials: "SM",
      specialty: "Female Athlete Triad Prevention",
      rating: 5.0,
      reviews: 67,
      distance: "6.1 mi",
      location: "Women's Sports Excellence Center, Monroe LA",
      certified: true,
      athletes: 52,
      phone: "(318) 555-0106",
      email: "sarah.m@womensports.com",
      experience: "12 years",
      type: "coach",
      zipCode: "71209",
    },
    {
      id: "c7",
      name: "Coach Marcus Thompson",
      initials: "MT",
      specialty: "Basketball & Agility Training",
      rating: 4.6,
      reviews: 58,
      distance: "7.3 mi",
      location: "Thompson Athletic Academy, Sterlington LA",
      certified: true,
      athletes: 44,
      phone: "(318) 555-0107",
      email: "marcus.t@athletic.com",
      experience: "7 years",
      type: "coach",
      zipCode: "71280",
    },
    {
      id: "c8",
      name: "Coach Amanda Rodriguez",
      initials: "AR",
      specialty: "Soccer & Endurance Training",
      rating: 4.9,
      reviews: 94,
      distance: "8.5 mi",
      location: "Rodriguez Sports Complex, Monroe LA",
      certified: true,
      athletes: 82,
      phone: "(318) 555-0108",
      email: "amanda.r@sportscomplex.com",
      experience: "13 years",
      type: "coach",
      zipCode: "71203",
    },
    // Physical Therapists near Monroe, LA
    {
      id: "pt1",
      name: "Dr. Rachel Patterson",
      initials: "RP",
      specialty: "Sports Physical Therapy & ACL Rehabilitation",
      rating: 5.0,
      reviews: 142,
      distance: "1.5 mi",
      location: "Patterson Physical Therapy Clinic, Monroe LA",
      certified: true,
      patients: 118,
      phone: "(318) 555-0201",
      email: "rachel.p@therapy.com",
      experience: "15 years",
      type: "therapist",
      zipCode: "71201",
    },
    {
      id: "pt2",
      name: "Dr. William Foster",
      initials: "WF",
      specialty: "Orthopedic Physical Therapy",
      rating: 4.8,
      reviews: 128,
      distance: "2.8 mi",
      location: "Foster Orthopedic Rehabilitation, Monroe LA",
      certified: true,
      patients: 104,
      phone: "(318) 555-0202",
      email: "william.f@orthorehab.com",
      experience: "16 years",
      type: "therapist",
      zipCode: "71203",
    },
    {
      id: "pt3",
      name: "Dr. Jessica Martinez",
      initials: "JM",
      specialty: "Post-Surgical Knee Rehabilitation",
      rating: 4.9,
      reviews: 156,
      distance: "3.5 mi",
      location: "Martinez Sports Rehab Center, West Monroe LA",
      certified: true,
      patients: 134,
      phone: "(318) 555-0203",
      email: "jessica.m@sportsrehab.com",
      experience: "11 years",
      type: "therapist",
      zipCode: "71291",
    },
    {
      id: "pt4",
      name: "Dr. Robert Johnson",
      initials: "RJ",
      specialty: "Sports Medicine & Athletic Recovery",
      rating: 4.7,
      reviews: 97,
      distance: "4.8 mi",
      location: "Johnson Sports Medicine, Monroe LA",
      certified: true,
      patients: 89,
      phone: "(318) 555-0204",
      email: "robert.j@sportsmed.com",
      experience: "13 years",
      type: "therapist",
      zipCode: "71202",
    },
    {
      id: "pt5",
      name: "Dr. Amanda Wu",
      initials: "AW",
      specialty: "Women's Sports Health & Rehabilitation",
      rating: 5.0,
      reviews: 183,
      distance: "5.9 mi",
      location: "Women's Health & Sports Therapy, Monroe LA",
      certified: true,
      patients: 157,
      phone: "(318) 555-0205",
      email: "amanda.w@womenshealth.com",
      experience: "14 years",
      type: "therapist",
      zipCode: "71209",
    },
    {
      id: "pt6",
      name: "Dr. Christopher Lee",
      initials: "CL",
      specialty: "Manual Therapy & Sports Injuries",
      rating: 4.8,
      reviews: 119,
      distance: "6.7 mi",
      location: "Lee Manual Therapy Clinic, West Monroe LA",
      certified: true,
      patients: 98,
      phone: "(318) 555-0206",
      email: "christopher.l@manual.com",
      experience: "12 years",
      type: "therapist",
      zipCode: "71292",
    },
    {
      id: "pt7",
      name: "Dr. Sophia Brown",
      initials: "SB",
      specialty: "Pediatric Sports Physical Therapy",
      rating: 4.9,
      reviews: 164,
      distance: "7.8 mi",
      location: "Youth Sports Recovery Center, Monroe LA",
      certified: true,
      patients: 142,
      phone: "(318) 555-0207",
      email: "sophia.b@youthrecovery.com",
      experience: "10 years",
      type: "therapist",
      zipCode: "71203",
    },
    {
      id: "pt8",
      name: "Dr. Daniel Rivera",
      initials: "DR",
      specialty: "Athletic Performance & Injury Prevention",
      rating: 4.7,
      reviews: 108,
      distance: "8.9 mi",
      location: "Rivera Sports Physical Therapy, Sterlington LA",
      certified: true,
      patients: 91,
      phone: "(318) 555-0208",
      email: "daniel.r@sportspt.com",
      experience: "9 years",
      type: "therapist",
      zipCode: "71280",
    },
  ];

  // Calculate distance between ZIP codes
  const calculateDistance = (zip1: string, zip2: string): number => {
    if (!zip1 || !zip2) return 0;
    const diff = Math.abs(parseInt(zip1) - parseInt(zip2));
    // More refined calculation for nearby ZIP codes
    if (diff <= 10) return Math.round(diff * 1.5 * 10) / 10;
    return Math.round((diff / 10) * 10) / 10;
  };

  // Get unique specialties for filter
  const specialties = useMemo(() => {
    const specs = allProfessionals
      .filter((prof) => prof.type === activeTab)
      .map((prof) => prof.specialty);
    return ["all", ...new Set(specs)];
  }, [activeTab]);

  // Filter and sort professionals based on search criteria
  const filteredProfessionals = useMemo(() => {
    let filtered = allProfessionals.filter((prof) => prof.type === activeTab);

    if (zipCode && zipCode.length === 5) {
      // Calculate distances and filter by radius
      filtered = filtered.map((prof) => ({
        ...prof,
        distance: `${calculateDistance(zipCode, prof.zipCode)} mi`,
      }));

      const radiusNum = parseInt(searchRadius);
      filtered = filtered.filter((prof) => {
        const dist = parseFloat(prof.distance);
        return dist <= radiusNum;
      });
    }

    // Apply rating filter
    if (parseFloat(minRating) > 0) {
      filtered = filtered.filter((prof) => prof.rating >= parseFloat(minRating));
    }

    // Apply specialty filter
    if (specialtyFilter !== "all") {
      filtered = filtered.filter((prof) => prof.specialty === specialtyFilter);
    }

    // Sort results
    if (sortBy === "distance") {
      filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "experience") {
      filtered.sort((a, b) => parseInt(b.experience) - parseInt(a.experience));
    } else if (sortBy === "reviews") {
      filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [activeTab, zipCode, searchRadius, minRating, specialtyFilter, sortBy]);

  const handleContactProfessional = (professional: Professional) => {
    // In a real app, this would open a contact form or messaging system
    console.log("Contacting professional:", professional.name);
  };

  const handleRequestCall = (professional: Professional) => {
    // Send call request to the professional
    // In a real app, this would send a notification to the professional
    const professionalType = professional.type === "coach" ? "Coach" : "Physical Therapist";
    toast.success(`Call request sent to ${professional.name}!`, {
      description: `${professionalType} will contact you at your registered phone number.`,
    });

    // Here you would typically make an API call to send the request
    // Example: await sendCallRequest(userId, professional.id, professional.type);
    console.log(
      `Call request sent to ${professionalType}: ${professional.name} (${professional.phone})`
    );
  };

  const handleMessage = (professional: Professional) => {
    // Open email client with pre-filled information
    const subject = encodeURIComponent(
      `Inquiry about ${professional.type === "coach" ? "Coaching" : "Physical Therapy"} Services`
    );
    const body = encodeURIComponent(
      `Hello ${professional.name},\n\nI found your profile on Athlyze and I'm interested in learning more about your ${professional.specialty} services.\n\nBest regards`
    );
    window.location.href = `mailto:${professional.email}?subject=${subject}&body=${body}`;
    toast.success(`Opening email to ${professional.name}...`);
  };

  const handleConnectWithCode = async (code: string, permissions: any) => {
    if (!userId) {
      toast.error("Please log in to connect with a coach");
      return false;
    }

    const result = await connectWithInviteCode(userId, code, permissions);

    if (result.success) {
      toast.success(`Connected with ${result.coachData?.name}!`);
      if (onCoachConnected) {
        onCoachConnected();
      }
      return true;
    } else {
      toast.error(result.error || "Failed to connect");
      return false;
    }
  };

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <h2 className="text-slate-900 mb-2">Find Professionals Near You</h2>
        <p className="text-sm text-slate-600">
          Connect with certified ACL injury prevention specialists and physical therapists in your
          area
        </p>
      </div>

      <div className="space-y-6">
        {/* Connect with Code Section - Coach */}
        <div className="px-6">
          <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 flex items-center justify-center">
                    <Key className="size-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-semibold">Have a Coach Code?</h3>
                    <p className="text-sm text-slate-600">
                      Connect instantly with your coach using their invite code
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => setIsConnectSheetOpen(true)}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                >
                  <Key className="size-4 mr-2" />
                  Enter Coach Code
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Connect with Code Section - Physical Therapist */}
        <div className="px-6">
          <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 flex items-center justify-center">
                    <Activity className="size-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-semibold">
                      Have a Physical Therapist Code?
                    </h3>
                    <p className="text-sm text-slate-600">
                      Connect instantly with your physical therapist using their invite code
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => setIsConnectSheetOpen(true)}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                >
                  <Activity className="size-4 mr-2" />
                  Enter Therapist Code
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search Section */}
        <div className="px-6">
          <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="zip-code">Your ZIP Code</Label>
                  <div className="flex gap-2">
                    <Input
                      id="zip-code"
                      placeholder="Enter ZIP code (e.g., 71203)"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="flex-1"
                      maxLength={5}
                    />
                    <Button
                      className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                      onClick={() => {
                        if (zipCode.length === 5) {
                          toast.success(`Searching within ${searchRadius} miles of ${zipCode}`);
                        } else {
                          toast.error("Please enter a valid 5-digit ZIP code");
                        }
                      }}
                    >
                      <Navigation className="size-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>

                {/* Search Radius Selector */}
                <div className="space-y-2">
                  <Label htmlFor="search-radius">Search Radius</Label>
                  <Select value={searchRadius} onValueChange={setSearchRadius}>
                    <SelectTrigger id="search-radius">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 miles</SelectItem>
                      <SelectItem value="10">10 miles</SelectItem>
                      <SelectItem value="15">15 miles</SelectItem>
                      <SelectItem value="25">25 miles</SelectItem>
                      <SelectItem value="50">50 miles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-xs text-teal-700">
                  {zipCode.length === 5
                    ? `Showing results within ${searchRadius} miles of ${zipCode}`
                    : `Enter a ZIP code to find nearby professionals`}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Toggle Button */}
        <div className="px-6">
          <Button variant="outline" className="w-full" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="size-4 mr-2" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        {/* Filters Section */}
        {showFilters && (
          <div className="px-6">
            <Card className="border-2 border-slate-200">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-slate-900">Refine Results</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setMinRating("0");
                        setSpecialtyFilter("all");
                        setSortBy("distance");
                        toast.success("Filters cleared");
                      }}
                    >
                      <X className="size-4 mr-1" />
                      Clear
                    </Button>
                  </div>

                  {/* Sort By */}
                  <div className="space-y-2">
                    <Label htmlFor="sort-by">Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger id="sort-by">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="distance">Distance (Nearest)</SelectItem>
                        <SelectItem value="rating">Rating (Highest)</SelectItem>
                        <SelectItem value="reviews">Most Reviews</SelectItem>
                        <SelectItem value="experience">Experience (Most)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Minimum Rating */}
                  <div className="space-y-2">
                    <Label htmlFor="min-rating">Minimum Rating</Label>
                    <Select value={minRating} onValueChange={setMinRating}>
                      <SelectTrigger id="min-rating">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Any Rating</SelectItem>
                        <SelectItem value="4.5">4.5+ Stars</SelectItem>
                        <SelectItem value="4.7">4.7+ Stars</SelectItem>
                        <SelectItem value="4.8">4.8+ Stars</SelectItem>
                        <SelectItem value="4.9">4.9+ Stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Specialty Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Specialty</Label>
                    <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                      <SelectTrigger id="specialty">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map((spec) => (
                          <SelectItem key={spec} value={spec}>
                            {spec === "all" ? "All Specialties" : spec}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="pt-2 text-xs text-slate-600">
                    {filteredProfessionals.length}{" "}
                    {activeTab === "coach" ? "coaches" : "therapists"} match your filters
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs for Coach/Therapist */}
        <div className="px-6">
          <Tabs
            value={activeTab}
            onValueChange={(value: string) => setActiveTab(value as "coach" | "therapist")}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="coach">Coaches</TabsTrigger>
              <TabsTrigger value="therapist">Physical Therapists</TabsTrigger>
            </TabsList>

            <TabsContent value="coach" className="mt-6 space-y-4">
              <h3 className="text-slate-900">Available Coaches ({filteredProfessionals.length})</h3>
              {filteredProfessionals.length === 0 ? (
                <Card className="border-2 border-slate-200">
                  <CardContent className="pt-6 text-center">
                    <p className="text-slate-600">
                      No coaches found in this area. Try expanding your search radius.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredProfessionals.map((professional) => (
                  <Card
                    key={professional.id}
                    className="border-2 hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        {/* Professional Header */}
                        <div className="flex items-start gap-4">
                          <Avatar className="size-14 ring-2 ring-teal-200">
                            <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white">
                              {professional.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-slate-900">{professional.name}</p>
                                <p className="text-sm text-slate-600 mt-1">
                                  {professional.specialty}
                                </p>
                              </div>
                              {professional.certified && (
                                <Badge className="bg-teal-100 text-teal-700 border-teal-200 flex-shrink-0">
                                  <Award className="size-3 mr-1" />
                                  Certified
                                </Badge>
                              )}
                            </div>

                            {/* Rating & Distance */}
                            <div className="flex items-center gap-4 mt-2">
                              <div className="flex items-center gap-1">
                                <Star className="size-4 text-yellow-500 fill-yellow-500" />
                                <span className="text-sm text-slate-900">
                                  {professional.rating}
                                </span>
                                <span className="text-xs text-slate-500">
                                  ({professional.reviews})
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-slate-600">
                                <MapPin className="size-4" />
                                <span className="text-sm">{professional.distance}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Users className="size-4 text-teal-600" />
                              <p className="text-slate-900">{professional.athletes}</p>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">Athletes</p>
                          </div>
                          <div className="text-center">
                            <p className="text-slate-900">{professional.experience}</p>
                            <p className="text-xs text-slate-600 mt-1">Experience</p>
                          </div>
                          <div className="text-center border-l border-slate-200 pl-2">
                            <Star className="size-5 text-yellow-500 fill-yellow-500 mx-auto" />
                            <p className="text-xs text-slate-600 mt-1">Top Rated</p>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="size-4 text-slate-400 mt-0.5 flex-shrink-0" />
                          <p className="text-slate-600">{professional.location}</p>
                        </div>

                        {/* Contact Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => handleRequestCall(professional)}
                          >
                            <Phone className="size-4 mr-2" />
                            Request Call
                          </Button>
                          <Button
                            size="sm"
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                            onClick={() => handleMessage(professional)}
                          >
                            <Mail className="size-4 mr-2" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="therapist" className="mt-6 space-y-4">
              <h3 className="text-slate-900">
                Available Physical Therapists ({filteredProfessionals.length})
              </h3>
              {filteredProfessionals.length === 0 ? (
                <Card className="border-2 border-slate-200">
                  <CardContent className="pt-6 text-center">
                    <p className="text-slate-600">
                      No physical therapists found in this area. Try expanding your search radius.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredProfessionals.map((professional) => (
                  <Card
                    key={professional.id}
                    className="border-2 hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        {/* Professional Header */}
                        <div className="flex items-start gap-4">
                          <Avatar className="size-14 ring-2 ring-blue-200">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                              {professional.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-slate-900">{professional.name}</p>
                                <p className="text-sm text-slate-600 mt-1">
                                  {professional.specialty}
                                </p>
                              </div>
                              {professional.certified && (
                                <Badge className="bg-blue-100 text-blue-700 border-blue-200 flex-shrink-0">
                                  <Activity className="size-3 mr-1" />
                                  Licensed PT
                                </Badge>
                              )}
                            </div>

                            {/* Rating & Distance */}
                            <div className="flex items-center gap-4 mt-2">
                              <div className="flex items-center gap-1">
                                <Star className="size-4 text-yellow-500 fill-yellow-500" />
                                <span className="text-sm text-slate-900">
                                  {professional.rating}
                                </span>
                                <span className="text-xs text-slate-500">
                                  ({professional.reviews})
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-slate-600">
                                <MapPin className="size-4" />
                                <span className="text-sm">{professional.distance}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Users className="size-4 text-blue-600" />
                              <p className="text-slate-900">{professional.patients}</p>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">Patients</p>
                          </div>
                          <div className="text-center">
                            <p className="text-slate-900">{professional.experience}</p>
                            <p className="text-xs text-slate-600 mt-1">Experience</p>
                          </div>
                          <div className="text-center border-l border-slate-200 pl-2">
                            <Star className="size-5 text-yellow-500 fill-yellow-500 mx-auto" />
                            <p className="text-xs text-slate-600 mt-1">Top Rated</p>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="size-4 text-slate-400 mt-0.5 flex-shrink-0" />
                          <p className="text-slate-600">{professional.location}</p>
                        </div>

                        {/* Contact Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => handleRequestCall(professional)}
                          >
                            <Phone className="size-4 mr-2" />
                            Request Call
                          </Button>
                          <Button
                            size="sm"
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                            onClick={() => handleMessage(professional)}
                          >
                            <Mail className="size-4 mr-2" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Info Card */}
        <div className="px-6">
          <Card className="border-2 border-slate-200 bg-slate-50">
            <CardContent className="pt-6">
              <p className="text-xs text-slate-600">
                <strong>Note:</strong> All professionals listed are certified in ACL injury
                prevention and sports medicine. Contact information and availability may vary. We
                recommend scheduling a consultation to discuss your specific training needs and
                goals.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Connect Coach Sheet */}
      <ConnectCoachSheet
        isOpen={isConnectSheetOpen}
        onClose={() => setIsConnectSheetOpen(false)}
        onConnect={handleConnectWithCode}
        athleteId={userId}
      />
    </div>
  );
}
