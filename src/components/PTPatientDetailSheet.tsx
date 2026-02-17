import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Video,
  MessageSquare,
  AlertCircle,
  Activity,
  TrendingUp,
  TrendingDown,
  Weight,
  Ruler,
  Calendar,
  Edit3,
  Play,
  AlertTriangle,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { PTCustomPlanEditor } from "./PTCustomPlanEditor";

interface PTPatientDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient: {
    name: string;
    initials: string;
    riskLevel: "high" | "moderate" | "low";
    compliance: number;
    location: string;
    age: number;
    gender: string;
    sport: string;
    lessScore?: string;
    fppa?: string;
    bmi?: number;
    weight?: number;
    height?: number;
  } | null;
}

export function PTPatientDetailSheet({ open, onOpenChange, patient }: PTPatientDetailSheetProps) {
  const [showPlanEditor, setShowPlanEditor] = useState(false);

  if (!patient) return null;

  // Mock data for pain level trend over 30 days
  const painTrendData = [
    { day: "Day 1", pain: 7 },
    { day: "Day 5", pain: 6 },
    { day: "Day 10", pain: 5 },
    { day: "Day 15", pain: 4 },
    { day: "Day 20", pain: 3 },
    { day: "Day 25", pain: 3 },
    { day: "Day 30", pain: 2 },
  ];

  // Mock data for Range of Motion progress
  const romData = [
    { metric: "Knee Flexion", current: 125, target: 135 },
    { metric: "Knee Extension", current: -2, target: 0 },
    { metric: "Hip Flexion", current: 110, target: 120 },
  ];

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
        ? "Moderate Risk"
        : "Low Risk";

  // Calculate BMI category
  const getBMICategory = (bmi?: number) => {
    if (!bmi) return { label: "Unknown", color: "text-slate-500" };
    if (bmi >= 30) return { label: "Obese (High Risk)", color: "text-red-600" };
    if (bmi >= 25) return { label: "Overweight", color: "text-amber-600" };
    if (bmi >= 18.5) return { label: "Normal", color: "text-green-600" };
    return { label: "Underweight", color: "text-blue-600" };
  };

  const bmiCategory = getBMICategory(patient.bmi);

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="bottom" className="h-[90vh] p-0">
          <SheetHeader className="px-4 pt-4 pb-3 border-b">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 ${patient.riskLevel === "high" ? "bg-red-600" : patient.riskLevel === "moderate" ? "bg-amber-600" : "bg-green-600"} rounded-full flex items-center justify-center text-white`}
                >
                  {patient.initials}
                </div>
                <div>
                  <SheetTitle className="text-lg">{patient.name}</SheetTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={`${riskBadgeColor} text-white text-xs`}>{riskLabel}</Badge>
                    <span className="text-sm text-slate-500">
                      {patient.age}y • {patient.gender} • {patient.sport}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Compliance</p>
                <p
                  className={`text-xl ${patient.compliance >= 80 ? "text-green-600" : patient.compliance >= 60 ? "text-amber-600" : "text-red-600"}`}
                >
                  {patient.compliance}%
                </p>
              </div>
            </div>
            <SheetDescription className="sr-only">
              Patient details, assessments, and recovery plan for {patient.name}
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="h-[calc(90vh-88px)]">
            <div className="p-4 space-y-4">
              {/* Communication Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
                  <Video className="size-4 mr-2" />
                  Start Telehealth
                </Button>
                <Button variant="outline">
                  <MessageSquare className="size-4 mr-2" />
                  Send Message
                </Button>
              </div>

              {/* Clinical Data Card - BMI & Pain Trend */}
              <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="size-5 text-purple-600" />
                    <CardTitle>Clinical Data</CardTitle>
                  </div>
                  <CardDescription>Key health metrics and trends</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  {/* BMI / Obesity Factor */}
                  <div className="bg-white rounded-lg p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Weight className="size-4 text-slate-600" />
                        <span className="text-sm text-slate-700">Body Mass Index (BMI)</span>
                      </div>
                      <Badge variant="outline" className={`${bmiCategory.color} border-current`}>
                        {patient.bmi ? patient.bmi.toFixed(1) : "--"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Ruler className="size-3" />
                      <span>
                        {patient.weight}kg • {patient.height}cm • {bmiCategory.label}
                      </span>
                    </div>
                    {patient.bmi && patient.bmi >= 30 && (
                      <div className="flex items-start gap-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-800">
                        <AlertTriangle className="size-3 flex-shrink-0 mt-0.5" />
                        <span>Obesity increases ACL injury risk factor by 2.5x</span>
                      </div>
                    )}
                  </div>

                  {/* Pain Level Trend (PRO) - Last 30 Days */}
                  <div className="bg-white rounded-lg p-3 space-y-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-700">Pain Level Trend (PRO)</span>
                      <div className="flex items-center gap-1 text-green-600">
                        <TrendingDown className="size-4" />
                        <span className="text-xs">Improving</span>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={120}>
                      <LineChart data={painTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                        <YAxis
                          domain={[0, 10]}
                          tick={{ fontSize: 10 }}
                          stroke="#94a3b8"
                          label={{
                            value: "Pain (0-10)",
                            angle: -90,
                            position: "insideLeft",
                            style: { fontSize: 10 },
                          }}
                        />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="pain"
                          stroke="#10b981"
                          strokeWidth={2}
                          dot={{ fill: "#10b981", r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-slate-500 text-center">Last 30 days</p>
                  </div>
                </CardContent>
              </Card>

              {/* AI Biomechanical Review */}
              <Card className="border-2 border-blue-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="size-5 text-blue-600" />
                      <CardTitle>AI Biomechanical Review</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      Latest Analysis
                    </Badge>
                  </div>
                  <CardDescription>Video assessment with movement analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  {/* Video Placeholder with Overlays */}
                  <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Play className="size-16 text-white/80 mx-auto mb-2" />
                        <p className="text-white/80 text-sm">Jump Landing Assessment</p>
                        <p className="text-white/60 text-xs">2 days ago</p>
                      </div>
                    </div>

                    {/* Simulated Graphical Overlays */}
                    <div className="absolute top-3 left-3 space-y-1">
                      <div className="flex items-center gap-1.5 bg-green-600/90 text-white text-xs px-2 py-1 rounded">
                        <div className="w-3 h-0.5 bg-green-400"></div>
                        <span>Proper knee alignment</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-red-600/90 text-white text-xs px-2 py-1 rounded animate-pulse">
                        <div className="w-3 h-0.5 bg-red-400"></div>
                        <span>Knee valgus detected</span>
                      </div>
                    </div>

                    {/* Angle Indicators */}
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1.5 rounded space-y-0.5">
                      <div className="flex items-center justify-between gap-3">
                        <span>Knee Valgus:</span>
                        <span className="text-red-400">18.5°</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span>Trunk Lean:</span>
                        <span className="text-green-400">12.3°</span>
                      </div>
                    </div>
                  </div>

                  {/* Assessment Metrics */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                      <p className="text-xs text-slate-600">LESS Score</p>
                      <p className="text-lg text-red-600">{patient.lessScore || "8/5"}</p>
                      <p className="text-xs text-red-700">High Risk</p>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                      <p className="text-xs text-slate-600">FPPA (Valgus)</p>
                      <p className="text-lg text-amber-600">{patient.fppa || "18.5°"}</p>
                      <p className="text-xs text-amber-700">Above Threshold</p>
                    </div>
                  </div>

                  {/* AI Analysis Summary */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="size-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm text-blue-900">
                          <span className="text-blue-700">AI Analysis:</span> Significant knee
                          valgus during landing phase. Recommend strengthening hip abductors and
                          improving landing mechanics.
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          <Badge
                            variant="outline"
                            className="text-xs text-blue-700 border-blue-300"
                          >
                            Knee Valgus
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-xs text-blue-700 border-blue-300"
                          >
                            Hip Weakness
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-xs text-blue-700 border-blue-300"
                          >
                            Landing Mechanics
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Play className="size-4 mr-2" />
                    View Full Video Analysis
                  </Button>
                </CardContent>
              </Card>

              {/* Progress Visualization */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-teal-600" />
                    <CardTitle>Progress Visualization</CardTitle>
                  </div>
                  <CardDescription>Objective goals vs. subjective effort</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  {/* Range of Motion vs Target */}
                  <div className="space-y-2">
                    <p className="text-sm text-slate-700">Range of Motion Progress</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={romData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="metric" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                        <YAxis
                          tick={{ fontSize: 10 }}
                          stroke="#94a3b8"
                          label={{
                            value: "Degrees",
                            angle: -90,
                            position: "insideLeft",
                            style: { fontSize: 10 },
                          }}
                        />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Bar dataKey="current" fill="#0d9488" name="Current" />
                        <Bar dataKey="target" fill="#94a3b8" name="Target" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <Separator />

                  {/* Compliance Rate Card */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-700">Exercise Compliance Rate</p>
                      <p
                        className={`${patient.compliance >= 80 ? "text-green-600" : patient.compliance >= 60 ? "text-amber-600" : "text-red-600"}`}
                      >
                        {patient.compliance}%
                      </p>
                    </div>
                    <Progress value={patient.compliance} className="h-3" />
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>18/20 sessions completed this month</span>
                      <span className="text-green-600">+5% vs. last month</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Custom Plan Editor Access */}
              <Card className="border-2 border-teal-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Edit3 className="size-5 text-teal-600" />
                    <CardTitle>Rehabilitation Plan</CardTitle>
                  </div>
                  <CardDescription>Customize exercises and progression</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  <div className="bg-teal-50 rounded-lg p-3 space-y-2">
                    <p className="text-sm text-slate-700">Current Plan: Phase 2 - Strength</p>
                    <div className="space-y-1 text-xs text-slate-600">
                      <div className="flex items-center justify-between">
                        <span>• Hip Abduction (3x12)</span>
                        <Badge variant="outline" className="text-xs">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>• Single Leg Squats (3x10)</span>
                        <Badge variant="outline" className="text-xs">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>• Lateral Lunges (3x8 each)</span>
                        <Badge variant="outline" className="text-xs">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>• Balance Training (4x30s)</span>
                        <Badge variant="outline" className="text-xs">
                          Active
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowPlanEditor(true)}
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    <Edit3 className="size-4 mr-2" />
                    Open Custom Plan Editor
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity Timeline */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-5 text-purple-600" />
                    <CardTitle>Recent Activity</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  <div className="flex gap-2.5 p-2.5 bg-green-50 border-l-4 border-green-600 rounded">
                    <Calendar className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Completed rehab session</p>
                      <p className="text-xs text-slate-500">Today, 9:00 AM</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 p-2.5 bg-blue-50 border-l-4 border-blue-600 rounded">
                    <Video className="size-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Video analysis submitted</p>
                      <p className="text-xs text-slate-500">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 p-2.5 bg-purple-50 border-l-4 border-purple-600 rounded">
                    <MessageSquare className="size-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Message from coach</p>
                      <p className="text-xs text-slate-500">3 days ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Custom Plan Editor Modal */}
      <PTCustomPlanEditor
        open={showPlanEditor}
        onOpenChange={setShowPlanEditor}
        patientName={patient.name}
      />
    </>
  );
}
