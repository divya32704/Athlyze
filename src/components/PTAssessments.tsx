import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Search,
  ClipboardCheck,
  Filter,
  Calendar,
  Download,
  Plus,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Activity,
  FileText,
  ChevronRight,
} from "lucide-react";
import { PTAddAssessmentSheet } from "./PTAddAssessmentSheet";
import { Progress } from "./ui/progress";

export function PTAssessments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "less" | "tja" | "sls" | "cod">(
    "all"
  );
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);
  const [showAssessmentDetail, setShowAssessmentDetail] = useState(false);
  const [showAddAssessment, setShowAddAssessment] = useState(false);

  const allAssessments = [
    {
      id: "1",
      patientName: "Sarah Kim",
      patientInitials: "SK",
      date: "2025-11-01",
      type: "LESS" as const,
      score: 8,
      threshold: 5,
      status: "flagged" as const,
      trend: "worsening" as const,
      previousScore: 7,
      notes:
        "Significant knee valgus observed during landing phase. Recommend immediate intervention.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_001",
    },
    {
      id: "2",
      patientName: "Maria Jackson",
      date: "2025-10-31",
      patientInitials: "MJ",
      type: "TJA" as const,
      score: 2,
      threshold: 6,
      status: "cleared" as const,
      trend: "improving" as const,
      previousScore: 3,
      notes: "Excellent triple jump mechanics. Continue current protocol.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_002",
    },
    {
      id: "3",
      patientName: "Tyler Chen",
      patientInitials: "TC",
      date: "2025-10-30",
      type: "SLS" as const,
      score: 16,
      threshold: 15,
      status: "flagged" as const,
      trend: "stable" as const,
      previousScore: 16,
      notes: "FPPA shows moderate valgus. Hip strengthening recommended.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_003",
    },
    {
      id: "4",
      patientName: "Jordan Rodriguez",
      patientInitials: "JR",
      date: "2025-10-30",
      type: "COD" as const,
      score: 3.2,
      threshold: 5.0,
      status: "cleared" as const,
      trend: "improving" as const,
      previousScore: 3.8,
      notes: "Change of direction mechanics improving. Good control.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_004",
    },
    {
      id: "5",
      patientName: "Emma Davis",
      patientInitials: "ED",
      date: "2025-10-29",
      type: "LESS" as const,
      score: 7,
      threshold: 5,
      status: "flagged" as const,
      trend: "improving" as const,
      previousScore: 8,
      notes: "Showing improvement but still above threshold. Continue interventions.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_005",
    },
    {
      id: "6",
      patientName: "Alex Thompson",
      patientInitials: "AT",
      date: "2025-10-29",
      type: "SLS" as const,
      score: 7,
      threshold: 15,
      status: "cleared" as const,
      trend: "stable" as const,
      previousScore: 7,
      notes: "Excellent single leg stability. Maintain current program.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_006",
    },
    {
      id: "7",
      patientName: "Olivia Martinez",
      patientInitials: "OM",
      date: "2025-10-28",
      type: "TJA" as const,
      score: 5,
      threshold: 6,
      status: "cleared" as const,
      trend: "stable" as const,
      previousScore: 5,
      notes: "Good landing mechanics maintained. Continue monitoring.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_007",
    },
    {
      id: "8",
      patientName: "Michael Brown",
      patientInitials: "MB",
      date: "2025-10-28",
      type: "LESS" as const,
      score: 8,
      threshold: 5,
      status: "flagged" as const,
      trend: "stable" as const,
      previousScore: 8,
      notes: "Persistent movement compensations. Requires intensive neuromuscular training.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_008",
    },
    {
      id: "9",
      patientName: "Sophia Lee",
      patientInitials: "SL",
      date: "2025-10-27",
      type: "COD" as const,
      score: 2.8,
      threshold: 5.0,
      status: "cleared" as const,
      trend: "improving" as const,
      previousScore: 3.1,
      notes: "Excellent agility and control. Ready for sport-specific training.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_009",
    },
    {
      id: "10",
      patientName: "Ethan White",
      patientInitials: "EW",
      date: "2025-10-27",
      type: "SLS" as const,
      score: 13,
      threshold: 15,
      status: "cleared" as const,
      trend: "improving" as const,
      previousScore: 14,
      notes: "Good progress in single leg stability. Continue strengthening.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_010",
    },
    {
      id: "11",
      patientName: "Ava Johnson",
      patientInitials: "AJ",
      date: "2025-10-26",
      type: "LESS" as const,
      score: 7,
      threshold: 5,
      status: "flagged" as const,
      trend: "worsening" as const,
      previousScore: 6,
      notes: "Declining movement quality. Increase supervision and intervention frequency.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_011",
    },
    {
      id: "12",
      patientName: "Noah Garcia",
      patientInitials: "NG",
      date: "2025-10-26",
      type: "TJA" as const,
      score: 2,
      threshold: 6,
      status: "cleared" as const,
      trend: "stable" as const,
      previousScore: 2,
      notes: "Consistently good landing mechanics. Maintain current training load.",
      clinician: "Dr. Emily Chen, PT",
      videoId: "v_012",
    },
  ];

  const getFilteredAssessments = () => {
    let filtered = allAssessments;

    // Apply type filter
    if (selectedFilter !== "all") {
      filtered = filtered.filter((a) => a.type.toLowerCase() === selectedFilter.toLowerCase());
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (a) =>
          a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.notes.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredAssessments = getFilteredAssessments();

  // Calculate stats
  const flaggedCount = allAssessments.filter((a) => a.status === "flagged").length;
  const lessCount = allAssessments.filter((a) => a.type === "LESS").length;
  const tjaCount = allAssessments.filter((a) => a.type === "TJA").length;
  const slsCount = allAssessments.filter((a) => a.type === "SLS").length;
  const codCount = allAssessments.filter((a) => a.type === "COD").length;

  const handleAssessmentClick = (assessment: any) => {
    setSelectedAssessment(assessment);
    setShowAssessmentDetail(true);
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header Stats */}
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-purple-900">Clinical Assessments</CardTitle>
          <CardDescription className="text-slate-700">
            {allAssessments.length} total assessments performed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600">Total Tests</p>
                  <p className="text-xl text-purple-700 mt-0.5">{allAssessments.length}</p>
                </div>
                <ClipboardCheck className="size-6 text-purple-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600">Flagged</p>
                  <p className="text-xl text-red-700 mt-0.5">{flaggedCount}</p>
                </div>
                <AlertCircle className="size-6 text-red-600" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={() => setShowAddAssessment(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <Plus className="size-4 mr-2" />
          New Assessment
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            console.log("Exporting assessments...");
          }}
        >
          <Download className="size-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <Input
          placeholder="Search by patient name or assessment type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Tabs */}
      <Tabs value={selectedFilter} onValueChange={(value) => setSelectedFilter(value as any)}>
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="all" className="text-xs">
            All ({allAssessments.length})
          </TabsTrigger>
          <TabsTrigger value="less" className="text-xs">
            LESS ({lessCount})
          </TabsTrigger>
          <TabsTrigger value="tja" className="text-xs">
            TJA ({tjaCount})
          </TabsTrigger>
          <TabsTrigger value="sls" className="text-xs">
            SLS ({slsCount})
          </TabsTrigger>
          <TabsTrigger value="cod" className="text-xs">
            COD ({codCount})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Flagged Assessments Alert */}
      {flaggedCount > 0 && selectedFilter === "all" && (
        <Card className="border-2 border-red-200 bg-red-50">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-red-900">
                  <span className="font-medium">{flaggedCount} assessments</span> require clinical
                  attention
                </p>
                <p className="text-xs text-red-700 mt-0.5">Scores exceed injury risk thresholds</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assessment List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="size-5 text-purple-600" />
              <CardTitle>
                {selectedFilter === "all"
                  ? "All Assessments"
                  : selectedFilter === "less"
                    ? "LESS Assessments"
                    : selectedFilter === "tja"
                      ? "TJA Assessments"
                      : selectedFilter === "sls"
                        ? "SLS Assessments"
                        : "COD Assessments"}
              </CardTitle>
            </div>
            <p className="text-sm text-slate-600">{filteredAssessments.length} results</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          {filteredAssessments.length === 0 ? (
            <div className="text-center py-12">
              <ClipboardCheck className="size-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 mb-1">No assessments found</p>
              <p className="text-sm text-slate-400">
                {searchQuery
                  ? "Try a different search term"
                  : "Add a new assessment to get started"}
              </p>
            </div>
          ) : (
            filteredAssessments.map((assessment) => {
              const statusBgColor =
                assessment.status === "flagged"
                  ? "from-red-50 to-rose-50 border-red-200"
                  : "from-green-50 to-emerald-50 border-green-200";

              const statusTextColor =
                assessment.status === "flagged" ? "text-red-700" : "text-green-700";

              const trendIcon =
                assessment.trend === "improving" ? (
                  <TrendingDown className="size-3.5 text-green-600" />
                ) : assessment.trend === "worsening" ? (
                  <TrendingUp className="size-3.5 text-red-600" />
                ) : null;

              const trendText =
                assessment.trend === "improving"
                  ? "Improving"
                  : assessment.trend === "worsening"
                    ? "Worsening"
                    : "Stable";

              const trendColor =
                assessment.trend === "improving"
                  ? "text-green-600"
                  : assessment.trend === "worsening"
                    ? "text-red-600"
                    : "text-slate-600";

              return (
                <div
                  key={assessment.id}
                  onClick={() => handleAssessmentClick(assessment)}
                  className={`cursor-pointer p-3 bg-gradient-to-r ${statusBgColor} rounded-lg border hover:shadow-md transition-all`}
                >
                  <div className="flex items-start gap-3">
                    {/* Patient Avatar */}
                    <div
                      className={`w-10 h-10 ${assessment.status === "flagged" ? "bg-red-600" : "bg-green-600"} rounded-full flex items-center justify-center text-white text-sm flex-shrink-0`}
                    >
                      {assessment.patientInitials}
                    </div>

                    {/* Assessment Info */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-slate-900">{assessment.patientName}</p>
                        <Badge
                          className={`${assessment.status === "flagged" ? "bg-red-600" : "bg-green-600"} text-white text-xs`}
                        >
                          {assessment.type}
                        </Badge>
                      </div>

                      {/* Date and Clinician */}
                      <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                        <Calendar className="size-3" />
                        <span>
                          {new Date(assessment.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <span>•</span>
                        <span>{assessment.clinician}</span>
                      </div>

                      {/* Score */}
                      <div className="bg-white rounded-lg p-2 mb-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-slate-600">Score</span>
                          <div className="flex items-center gap-2">
                            {trendIcon}
                            <span className={`text-xs ${trendColor}`}>{trendText}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-lg ${statusTextColor}`}>
                            {assessment.score}
                            {assessment.type === "COD" ? "s" : ""}
                          </span>
                          <span className="text-xs text-slate-500">
                            Threshold: {assessment.threshold}
                            {assessment.type === "COD" ? "s" : ""}
                          </span>
                        </div>
                        {assessment.previousScore && (
                          <div className="mt-1 text-xs text-slate-600">
                            Previous: {assessment.previousScore}
                          </div>
                        )}
                      </div>

                      {/* Notes Preview */}
                      <div className="bg-white/60 rounded px-2 py-1">
                        <p className="text-xs text-slate-700 line-clamp-2">{assessment.notes}</p>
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

      {/* Assessment Detail Sheet (Placeholder for now) */}
      {showAssessmentDetail && selectedAssessment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Assessment Details</CardTitle>
              <CardDescription>
                {selectedAssessment.patientName} - {selectedAssessment.type}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Score</p>
                <p className="text-2xl text-slate-900">
                  {selectedAssessment.score}
                  {selectedAssessment.type === "COD" ? "s" : ""}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Status</p>
                <Badge
                  className={
                    selectedAssessment.status === "flagged" ? "bg-red-600" : "bg-green-600"
                  }
                >
                  {selectedAssessment.status}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Notes</p>
                <p className="text-sm text-slate-900">{selectedAssessment.notes}</p>
              </div>
              <Button onClick={() => setShowAssessmentDetail(false)} className="w-full">
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Assessment Sheet */}
      <PTAddAssessmentSheet
        open={showAddAssessment}
        onOpenChange={setShowAddAssessment}
        onAssessmentAdded={(assessment) => {
          console.log("New assessment added:", assessment);
          setShowAddAssessment(false);
        }}
      />
    </div>
  );
}
