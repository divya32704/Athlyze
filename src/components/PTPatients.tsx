import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Search,
  UserPlus,
  Filter,
  MapPin,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Download,
  ChevronRight,
  Users,
  Activity,
} from "lucide-react";
import { PTPatientDetailSheet } from "./PTPatientDetailSheet";
import { PTAddPatientSheet } from "./PTAddPatientSheet";
import { Progress } from "./ui/progress";

export function PTPatients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "high_risk" | "low_compliance" | "rural"
  >("all");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showPatientDetail, setShowPatientDetail] = useState(false);
  const [showAddPatient, setShowAddPatient] = useState(false);

  const allPatients = [
    {
      id: "1",
      name: "Sarah Kim",
      initials: "SK",
      riskLevel: "high" as const,
      compliance: 65,
      location: "Rural - Thibodaux, LA",
      age: 17,
      gender: "Female",
      sport: "Soccer",
      lessScore: "8/5",
      fppa: "19°",
      bmi: 32.5,
      weight: 85,
      height: 165,
      isRural: true,
      lastVisit: "2025-10-28",
      nextAppointment: "2025-11-05",
      rehabProgress: 65,
      status: "active" as const,
      treatmentPlan: "ACL Prevention Protocol - Phase 2",
      referringCoach: "Coach Martinez",
    },
    {
      id: "2",
      name: "Maria Jackson",
      initials: "MJ",
      riskLevel: "low" as const,
      compliance: 92,
      location: "New Orleans, LA",
      age: 19,
      gender: "Female",
      sport: "Basketball",
      lessScore: "3/5",
      fppa: "8°",
      bmi: 22.1,
      weight: 65,
      height: 172,
      isRural: false,
      lastVisit: "2025-10-30",
      nextAppointment: "2025-11-08",
      rehabProgress: 92,
      status: "active" as const,
      treatmentPlan: "ACL Prevention Protocol - Phase 3",
      referringCoach: "Coach Davis",
    },
    {
      id: "3",
      name: "Tyler Chen",
      initials: "TC",
      riskLevel: "moderate" as const,
      compliance: 78,
      location: "Baton Rouge, LA",
      age: 18,
      gender: "Male",
      sport: "Football",
      lessScore: "5/5",
      fppa: "16°",
      bmi: 24.8,
      weight: 78,
      height: 180,
      isRural: false,
      lastVisit: "2025-10-29",
      nextAppointment: "2025-11-06",
      rehabProgress: 78,
      status: "active" as const,
      treatmentPlan: "Neuromuscular Training",
      referringCoach: "Coach Williams",
    },
    {
      id: "4",
      name: "Jordan Rodriguez",
      initials: "JR",
      riskLevel: "moderate" as const,
      compliance: 88,
      location: "Lafayette, LA",
      age: 20,
      gender: "Male",
      sport: "Track & Field",
      lessScore: "4/5",
      fppa: "12°",
      bmi: 21.5,
      weight: 70,
      height: 182,
      isRural: false,
      lastVisit: "2025-10-31",
      nextAppointment: "2025-11-04",
      rehabProgress: 88,
      status: "active" as const,
      treatmentPlan: "Plyometric Progression",
      referringCoach: "Coach Thompson",
    },
    {
      id: "5",
      name: "Emma Davis",
      initials: "ED",
      riskLevel: "high" as const,
      compliance: 58,
      location: "Rural - Houma, LA",
      age: 16,
      gender: "Female",
      sport: "Volleyball",
      lessScore: "7/5",
      fppa: "17°",
      bmi: 28.3,
      weight: 72,
      height: 162,
      isRural: true,
      lastVisit: "2025-10-25",
      nextAppointment: "2025-11-02",
      rehabProgress: 58,
      status: "needs_attention" as const,
      treatmentPlan: "ACL Prevention Protocol - Phase 1",
      referringCoach: "Coach Anderson",
    },
    {
      id: "6",
      name: "Alex Thompson",
      initials: "AT",
      riskLevel: "low" as const,
      compliance: 95,
      location: "Metairie, LA",
      age: 19,
      gender: "Male",
      sport: "Baseball",
      lessScore: "2/5",
      fppa: "7°",
      bmi: 23.2,
      weight: 75,
      height: 178,
      isRural: false,
      lastVisit: "2025-11-01",
      nextAppointment: "2025-11-10",
      rehabProgress: 95,
      status: "active" as const,
      treatmentPlan: "Maintenance Protocol",
      referringCoach: "Coach Brown",
    },
    {
      id: "7",
      name: "Olivia Martinez",
      initials: "OM",
      riskLevel: "moderate" as const,
      compliance: 72,
      location: "Shreveport, LA",
      age: 17,
      gender: "Female",
      sport: "Soccer",
      lessScore: "5/5",
      fppa: "14°",
      bmi: 25.9,
      weight: 68,
      height: 163,
      isRural: false,
      lastVisit: "2025-10-27",
      nextAppointment: "2025-11-07",
      rehabProgress: 72,
      status: "active" as const,
      treatmentPlan: "Hip Strengthening Protocol",
      referringCoach: "Coach Martinez",
    },
    {
      id: "8",
      name: "Michael Brown",
      initials: "MB",
      riskLevel: "high" as const,
      compliance: 52,
      location: "Rural - Eunice, LA",
      age: 18,
      gender: "Male",
      sport: "Basketball",
      lessScore: "8/5",
      fppa: "18°",
      bmi: 31.2,
      weight: 95,
      height: 178,
      isRural: true,
      lastVisit: "2025-10-23",
      nextAppointment: "2025-11-03",
      rehabProgress: 52,
      status: "needs_attention" as const,
      treatmentPlan: "ACL Prevention Protocol - Phase 1",
      referringCoach: "Coach Wilson",
    },
    {
      id: "9",
      name: "Sophia Lee",
      initials: "SL",
      riskLevel: "low" as const,
      compliance: 91,
      location: "Baton Rouge, LA",
      age: 18,
      gender: "Female",
      sport: "Gymnastics",
      lessScore: "3/5",
      fppa: "9°",
      bmi: 20.5,
      weight: 55,
      height: 165,
      isRural: false,
      lastVisit: "2025-10-30",
      nextAppointment: "2025-11-09",
      rehabProgress: 91,
      status: "active" as const,
      treatmentPlan: "Landing Mechanics Protocol",
      referringCoach: "Coach Taylor",
    },
    {
      id: "10",
      name: "Ethan White",
      initials: "EW",
      riskLevel: "moderate" as const,
      compliance: 81,
      location: "Lake Charles, LA",
      age: 19,
      gender: "Male",
      sport: "Soccer",
      lessScore: "4/5",
      fppa: "13°",
      bmi: 24.1,
      weight: 73,
      height: 176,
      isRural: false,
      lastVisit: "2025-10-29",
      nextAppointment: "2025-11-06",
      rehabProgress: 81,
      status: "active" as const,
      treatmentPlan: "Agility Training Protocol",
      referringCoach: "Coach Garcia",
    },
    {
      id: "11",
      name: "Ava Johnson",
      initials: "AJ",
      riskLevel: "high" as const,
      compliance: 61,
      location: "Rural - Natchitoches, LA",
      age: 17,
      gender: "Female",
      sport: "Basketball",
      lessScore: "7/5",
      fppa: "16°",
      bmi: 27.8,
      weight: 70,
      height: 160,
      isRural: true,
      lastVisit: "2025-10-26",
      nextAppointment: "2025-11-04",
      rehabProgress: 61,
      status: "needs_attention" as const,
      treatmentPlan: "ACL Prevention Protocol - Phase 2",
      referringCoach: "Coach Roberts",
    },
    {
      id: "12",
      name: "Noah Garcia",
      initials: "NG",
      riskLevel: "low" as const,
      compliance: 93,
      location: "New Orleans, LA",
      age: 20,
      gender: "Male",
      sport: "Tennis",
      lessScore: "2/5",
      fppa: "8°",
      bmi: 22.8,
      weight: 72,
      height: 179,
      isRural: false,
      lastVisit: "2025-10-31",
      nextAppointment: "2025-11-11",
      rehabProgress: 93,
      status: "active" as const,
      treatmentPlan: "Rotational Stability Protocol",
      referringCoach: "Coach Miller",
    },
  ];

  const getFilteredPatients = () => {
    let filtered = allPatients;

    // Apply category filter
    switch (selectedFilter) {
      case "high_risk":
        filtered = filtered.filter((p) => p.riskLevel === "high");
        break;
      case "low_compliance":
        filtered = filtered.filter((p) => p.compliance < 70);
        break;
      case "rural":
        filtered = filtered.filter((p) => p.isRural);
        break;
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredPatients = getFilteredPatients();

  const handlePatientClick = (patient: any) => {
    setSelectedPatient(patient);
    setShowPatientDetail(true);
  };

  // Calculate stats
  const highRiskCount = allPatients.filter((p) => p.riskLevel === "high").length;
  const lowComplianceCount = allPatients.filter((p) => p.compliance < 70).length;
  const ruralCount = allPatients.filter((p) => p.isRural).length;
  const avgCompliance = Math.round(
    allPatients.reduce((sum, p) => sum + p.compliance, 0) / allPatients.length
  );

  return (
    <div className="p-4 space-y-4">
      {/* Header Stats */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-teal-900">Patient Caseload</CardTitle>
          <CardDescription className="text-slate-700">
            Managing {allPatients.length} athletes across Louisiana
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600">Total Patients</p>
                  <p className="text-xl text-teal-700 mt-0.5">{allPatients.length}</p>
                </div>
                <Users className="size-6 text-teal-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600">Avg Compliance</p>
                  <p className="text-xl text-green-700 mt-0.5">{avgCompliance}%</p>
                </div>
                <Activity className="size-6 text-green-600" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={() => setShowAddPatient(true)}
          className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
        >
          <UserPlus className="size-4 mr-2" />
          Add Patient
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            console.log("Exporting patient list...");
          }}
        >
          <Download className="size-4 mr-2" />
          Export List
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <Input
          placeholder="Search patients by name, sport, or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Tabs */}
      <Tabs value={selectedFilter} onValueChange={(value) => setSelectedFilter(value as any)}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="all" className="text-xs">
            All ({allPatients.length})
          </TabsTrigger>
          <TabsTrigger value="high_risk" className="text-xs relative">
            High Risk
            {highRiskCount > 0 && (
              <Badge className="ml-1 bg-red-600 text-white h-4 min-w-4 px-1 text-[10px]">
                {highRiskCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="low_compliance" className="text-xs relative">
            Low Compliance
            {lowComplianceCount > 0 && (
              <Badge className="ml-1 bg-amber-600 text-white h-4 min-w-4 px-1 text-[10px]">
                {lowComplianceCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="rural" className="text-xs relative">
            Rural
            {ruralCount > 0 && (
              <Badge className="ml-1 bg-blue-600 text-white h-4 min-w-4 px-1 text-[10px]">
                {ruralCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Alerts */}
      {lowComplianceCount > 0 && selectedFilter === "all" && (
        <Card className="border-2 border-amber-200 bg-amber-50">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-amber-900">
                  <span className="font-medium">{lowComplianceCount} patients</span> have compliance
                  below 70%
                </p>
                <Button
                  variant="link"
                  className="h-auto p-0 text-amber-700 hover:text-amber-800 text-sm"
                  onClick={() => setSelectedFilter("low_compliance")}
                >
                  View patients →
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Patient List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="size-5 text-teal-600" />
              <CardTitle>
                {selectedFilter === "all"
                  ? "All Patients"
                  : selectedFilter === "high_risk"
                    ? "High-Risk Patients"
                    : selectedFilter === "low_compliance"
                      ? "Low Compliance Patients"
                      : "Rural Patients"}
              </CardTitle>
            </div>
            <p className="text-sm text-slate-600">{filteredPatients.length} patients</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          {filteredPatients.length === 0 ? (
            <div className="text-center py-12">
              <Users className="size-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 mb-1">No patients found</p>
              <p className="text-sm text-slate-400">
                {searchQuery ? "Try a different search term" : "Try adjusting your filters"}
              </p>
            </div>
          ) : (
            filteredPatients.map((patient) => {
              const riskBgColor =
                patient.riskLevel === "high"
                  ? "from-red-50 to-rose-50 border-red-100"
                  : patient.riskLevel === "moderate"
                    ? "from-amber-50 to-yellow-50 border-amber-100"
                    : "from-green-50 to-emerald-50 border-green-100";

              const avatarColor =
                patient.riskLevel === "high"
                  ? "bg-red-600"
                  : patient.riskLevel === "moderate"
                    ? "bg-amber-600"
                    : "bg-green-600";

              return (
                <div
                  key={patient.id}
                  onClick={() => handlePatientClick(patient)}
                  className={`cursor-pointer p-3 bg-gradient-to-r ${riskBgColor} rounded-lg border hover:shadow-md transition-all`}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div
                      className={`w-11 h-11 ${avatarColor} rounded-full flex items-center justify-center text-white flex-shrink-0`}
                    >
                      {patient.initials}
                    </div>

                    {/* Patient Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-slate-900">{patient.name}</p>
                        {patient.isRural && <MapPin className="size-3.5 text-blue-600" />}
                        {patient.status === "needs_attention" && (
                          <AlertCircle className="size-3.5 text-amber-600" />
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                        <span>
                          {patient.age}y • {patient.gender}
                        </span>
                        <span>•</span>
                        <span>{patient.sport}</span>
                      </div>

                      <div className="space-y-1.5">
                        {/* Treatment Plan */}
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">{patient.treatmentPlan}</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-0.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-600">Compliance</span>
                            <span
                              className={`${patient.compliance >= 80 ? "text-green-700" : patient.compliance >= 60 ? "text-amber-700" : "text-red-700"}`}
                            >
                              {patient.compliance}%
                            </span>
                          </div>
                          <Progress
                            value={patient.compliance}
                            className={`h-1.5 ${patient.compliance >= 80 ? "bg-green-200" : patient.compliance >= 60 ? "bg-amber-200" : "bg-red-200"}`}
                          />
                        </div>

                        {/* Clinical Metrics */}
                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-slate-600">
                            LESS: <span className="text-slate-900">{patient.lessScore}</span>
                          </span>
                          <span className="text-slate-600">
                            FPPA: <span className="text-slate-900">{patient.fppa}</span>
                          </span>
                        </div>

                        {/* Next Appointment */}
                        <div className="flex items-center gap-1.5 text-xs text-teal-700 bg-white/60 rounded px-2 py-1 w-fit">
                          <Calendar className="size-3" />
                          <span>
                            Next:{" "}
                            {new Date(patient.nextAppointment).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="size-5 text-slate-400 flex-shrink-0 mt-1" />
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Patient Detail Sheet */}
      <PTPatientDetailSheet
        open={showPatientDetail}
        onOpenChange={setShowPatientDetail}
        patient={selectedPatient}
      />

      {/* Add Patient Sheet */}
      <PTAddPatientSheet
        open={showAddPatient}
        onOpenChange={setShowAddPatient}
        onPatientAdded={(patient) => {
          console.log("New patient added:", patient);
          setShowAddPatient(false);
        }}
      />
    </div>
  );
}
