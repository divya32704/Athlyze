import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import {
  AlertCircle,
  TrendingDown,
  Users,
  ArrowRight,
  Activity,
  Calendar,
  FileText,
  Stethoscope,
  ClipboardCheck,
  UserPlus,
  Download,
  Filter,
  MapPin,
  Plus,
} from "lucide-react";
import { PTPatientDetailSheet } from "./PTPatientDetailSheet";
import { PTAddPatientSheet } from "./PTAddPatientSheet";
import { PTAddAssessmentSheet } from "./PTAddAssessmentSheet";

interface PhysicalTherapistDashboardProps {
  isFirstTime?: boolean;
  onViewPatients?: () => void;
  onViewAssessments?: () => void;
  onExportReports?: () => void;
}

export function PhysicalTherapistDashboard({
  isFirstTime = false,
  onViewPatients,
  onViewAssessments,
  onExportReports,
}: PhysicalTherapistDashboardProps) {
  if (isFirstTime) {
    return (
      <div className="p-4 space-y-4">
        {/* Welcome Message */}
        <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-teal-900">Welcome, Physical Therapist!</CardTitle>
            <CardDescription className="text-slate-600 text-sm">
              Start your clinical practice with ACL injury prevention and rehabilitation tracking.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button
              onClick={onViewPatients}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            >
              <UserPlus className="size-4 mr-2" />
              View Referred Patients
              <ArrowRight className="size-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Patient Caseload Preview */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-teal-600" />
              <CardTitle>Patient Caseload</CardTitle>
            </div>
            <CardDescription className="text-sm">
              Track referred athletes and clinical assessments once patients are assigned.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="bg-slate-100 rounded-lg p-3 text-center">
                <Stethoscope className="size-10 text-slate-400 mx-auto mb-1" />
                <p className="text-slate-500 text-sm">No patients assigned yet</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-2.5 text-center">
                  <Activity className="size-5 text-teal-600 mx-auto mb-0.5" />
                  <p className="text-xs text-slate-600">Active Patients</p>
                  <p className="text-slate-400">--</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-2.5 text-center">
                  <ClipboardCheck className="size-5 text-purple-600 mx-auto mb-0.5" />
                  <p className="text-xs text-slate-600">Assessments</p>
                  <p className="text-slate-400">0</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clinical Tools Preview */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="size-5 text-purple-600" />
              <CardTitle>Clinical Assessment Tools</CardTitle>
            </div>
            <CardDescription className="text-sm">
              Access LESS, TJA, SLS, and COD assessment data for evidence-based treatment planning.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="bg-slate-100 rounded-lg p-4 text-center">
              <ClipboardCheck className="size-10 text-slate-400 mx-auto mb-1" />
              <p className="text-slate-500 text-sm">Assessment data will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Returning PT dashboard with active patients
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "high_risk" | "low_compliance" | "rural"
  >("all");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showPatientDetail, setShowPatientDetail] = useState(false);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showAddAssessment, setShowAddAssessment] = useState(false);

  const allPatients = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
  ];

  const getFilteredPatients = () => {
    switch (selectedFilter) {
      case "high_risk":
        return allPatients.filter((p) => p.riskLevel === "high");
      case "low_compliance":
        return allPatients.filter((p) => p.compliance < 70);
      case "rural":
        return allPatients.filter((p) => p.isRural);
      default:
        return allPatients;
    }
  };

  const filteredPatients = getFilteredPatients();

  const handlePatientClick = (patient: any) => {
    setSelectedPatient(patient);
    setShowPatientDetail(true);
  };

  return (
    <div className="p-4 space-y-4">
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
          onClick={() => setShowAddAssessment(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <ClipboardCheck className="size-4 mr-2" />
          New Assessment
        </Button>
      </div>

      {/* Caseload Summary */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-teal-900">Clinical Caseload Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700">Active Patients</span>
              <span className="text-teal-700">12 athletes</span>
            </div>
            <Progress value={60} className="h-2.5 bg-slate-200" />
          </div>
          <div className="bg-white rounded-lg p-2.5 flex items-center gap-2">
            <TrendingDown className="size-4 text-green-600 flex-shrink-0" />
            <p className="text-sm text-slate-700">
              Average rehab compliance: <span className="text-green-700">87%</span>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => setShowAddPatient(true)}
        >
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-600">Total Patients</p>
                <p className="text-2xl text-teal-700 mt-0.5">12</p>
              </div>
              <Stethoscope className="size-7 text-teal-600" />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <p className="text-xs text-green-600">+2 new referrals</p>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 text-xs text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAddPatient(true);
                }}
              >
                <Plus className="size-3 mr-1" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => setShowAddAssessment(true)}
        >
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-600">Assessments</p>
                <p className="text-2xl text-purple-700 mt-0.5">34</p>
              </div>
              <ClipboardCheck className="size-7 text-purple-600" />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <p className="text-xs text-slate-500">This month</p>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAddAssessment(true);
                }}
              >
                <Plus className="size-3 mr-1" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* High-Priority Cases */}
      <Card className="border-2 border-amber-200">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="size-5 text-amber-600" />
            <CardTitle>High-Priority Cases</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-0">
          <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 flex items-start gap-2">
            <AlertCircle className="size-4 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700">
              <span className="text-red-700">2 patients</span> show elevated valgus angles ({">"}{" "}
              15°)
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex items-start gap-2">
            <AlertCircle className="size-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700">
              <span className="text-amber-700">1 patient</span> missed scheduled rehab sessions
            </p>
          </div>
          <Button
            onClick={onViewAssessments}
            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
          >
            Review Clinical Assessments
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Triage Queue */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="size-5 text-teal-600" />
              <CardTitle>Triage Queue</CardTitle>
            </div>
            <Button onClick={onExportReports} variant="outline" size="sm" className="h-8">
              <Download className="size-3.5 mr-1.5" />
              Export
            </Button>
          </div>
          <CardDescription className="text-sm">Filter and prioritize patient care</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {/* Filter Tabs */}
          <Tabs value={selectedFilter} onValueChange={(value) => setSelectedFilter(value as any)}>
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="all" className="text-xs">
                All ({allPatients.length})
              </TabsTrigger>
              <TabsTrigger value="high_risk" className="text-xs">
                High Risk
              </TabsTrigger>
              <TabsTrigger value="low_compliance" className="text-xs">
                Low Compliance
              </TabsTrigger>
              <TabsTrigger value="rural" className="text-xs">
                Rural
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Patient List */}
          <div className="space-y-2">
            {filteredPatients.length === 0 ? (
              <div className="text-center py-8">
                <Users className="size-12 text-slate-300 mx-auto mb-2" />
                <p className="text-slate-500 text-sm">No patients match this filter</p>
              </div>
            ) : (
              filteredPatients.map((patient) => {
                const riskBgColor =
                  patient.riskLevel === "high"
                    ? "from-red-50 to-rose-50 border-red-100"
                    : patient.riskLevel === "moderate"
                    ? "from-amber-50 to-yellow-50 border-amber-100"
                    : "from-green-50 to-emerald-50 border-green-100";

                const riskBadgeColor =
                  patient.riskLevel === "high"
                    ? "bg-red-600 hover:bg-red-700"
                    : patient.riskLevel === "moderate"
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "bg-green-600 hover:bg-green-700";

                const riskLabel =
                  patient.riskLevel === "high"
                    ? "High Risk"
                    : patient.riskLevel === "moderate"
                    ? "Moderate"
                    : "Low Risk";

                const avatarColor =
                  patient.riskLevel === "high"
                    ? "bg-red-600"
                    : patient.riskLevel === "moderate"
                    ? "bg-amber-600"
                    : "bg-green-600";

                return (
                  <div
                    key={patient.initials}
                    onClick={() => handlePatientClick(patient)}
                    className={`cursor-pointer flex items-center justify-between p-2.5 bg-gradient-to-r ${riskBgColor} rounded-lg border hover:shadow-md transition-all`}
                  >
                    <div className="flex items-center gap-2.5 flex-1">
                      <div
                        className={`w-9 h-9 ${avatarColor} rounded-full flex items-center justify-center text-white text-sm flex-shrink-0`}
                      >
                        {patient.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-slate-900">{patient.name}</p>
                          {patient.isRural && <MapPin className="size-3 text-blue-600" />}
                        </div>
                        <p className="text-xs text-slate-500 truncate">
                          {patient.lessScore && `LESS: ${patient.lessScore}`}
                          {patient.fppa && ` • FPPA: ${patient.fppa}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Compliance</p>
                        <p
                          className={`text-sm ${
                            patient.compliance >= 80
                              ? "text-green-600"
                              : patient.compliance >= 60
                              ? "text-amber-600"
                              : "text-red-600"
                          }`}
                        >
                          {patient.compliance}%
                        </p>
                      </div>
                      <Badge className={`${riskBadgeColor} text-white text-xs`}>{riskLabel}</Badge>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <Button onClick={onViewPatients} variant="outline" className="w-full mt-2">
            View All Patients
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="size-5 text-teal-600" />
            <CardTitle>Upcoming Appointments</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          <div className="flex items-center gap-2.5 p-2.5 border-l-4 border-teal-600 bg-teal-50 rounded">
            <div>
              <p className="text-sm text-slate-900">Initial Assessment - Sarah Kim</p>
              <p className="text-xs text-slate-500">Today, 2:00 PM - 3:00 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 p-2.5 border-l-4 border-purple-600 bg-purple-50 rounded">
            <div>
              <p className="text-sm text-slate-900">Follow-up - Jordan Rodriguez</p>
              <p className="text-xs text-slate-500">Today, 4:00 PM - 4:30 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 p-2.5 border-l-4 border-blue-600 bg-blue-50 rounded">
            <div>
              <p className="text-sm text-slate-900">Movement Analysis - Maria Jackson</p>
              <p className="text-xs text-slate-500">Tomorrow, 10:00 AM - 10:45 AM</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Clinical Metrics Overview */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Activity className="size-5 text-purple-600" />
            <CardTitle>Clinical Metrics Overview</CardTitle>
          </div>
          <CardDescription className="text-sm">
            Biomechanical assessment trends across your caseload
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {/* LESS Score Distribution */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700">Avg LESS Score</span>
              <span className="text-purple-700">4.2/5</span>
            </div>
            <Progress value={84} className="h-2 bg-slate-200" />
          </div>

          {/* FPPA Distribution */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700">Avg FPPA (Valgus)</span>
              <span className="text-amber-700">12.3°</span>
            </div>
            <Progress value={82} className="h-2 bg-slate-200" />
          </div>

          {/* Rehab Compliance */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700">Rehab Compliance</span>
              <span className="text-green-700">87%</span>
            </div>
            <Progress value={87} className="h-2 bg-slate-200" />
          </div>

          <Alert className="bg-blue-50 border-blue-200 mt-3">
            <FileText className="size-4 text-blue-600" />
            <AlertDescription className="text-sm text-blue-900">
              <span className="text-blue-700">Tip:</span> Focus on improving knee flexion angles
              during landing phases to reduce ACL strain.
            </AlertDescription>
          </Alert>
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
        }}
      />

      {/* Add Assessment Sheet */}
      <PTAddAssessmentSheet
        open={showAddAssessment}
        onOpenChange={setShowAddAssessment}
        onAssessmentAdded={(assessment) => {
          console.log("New assessment added:", assessment);
        }}
      />
    </div>
  );
}
