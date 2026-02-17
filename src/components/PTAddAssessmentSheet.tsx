import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  ClipboardCheck,
  Save,
  X,
  Calendar as CalendarIcon,
  Upload,
  Activity,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface PTAddAssessmentSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAssessmentAdded?: (assessment: any) => void;
}

export function PTAddAssessmentSheet({
  open,
  onOpenChange,
  onAssessmentAdded,
}: PTAddAssessmentSheetProps) {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [assessmentType, setAssessmentType] = useState("");
  const [assessmentDate, setAssessmentDate] = useState<Date | undefined>(new Date());
  const [lessScore, setLessScore] = useState("");
  const [fppaLeft, setFppaLeft] = useState("");
  const [fppaRight, setFppaRight] = useState("");
  const [slsLeft, setSlsLeft] = useState("");
  const [slsRight, setSlsRight] = useState("");
  const [codTime, setCodTime] = useState("");
  const [painLevel, setPainLevel] = useState("");
  const [rangeOfMotion, setRangeOfMotion] = useState("");
  const [strengthTest, setStrengthTest] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // Mock patient list
  const patients = [
    { id: "1", name: "Sarah Kim", sport: "Soccer" },
    { id: "2", name: "Maria Jackson", sport: "Basketball" },
    { id: "3", name: "Tyler Chen", sport: "Football" },
    { id: "4", name: "Jordan Rodriguez", sport: "Track & Field" },
    { id: "5", name: "Emma Davis", sport: "Volleyball" },
    { id: "6", name: "Alex Thompson", sport: "Baseball" },
  ];

  const assessmentTypes = [
    { value: "less", label: "LESS (Landing Error Scoring System)" },
    { value: "tja", label: "TJA (Tuck Jump Assessment)" },
    { value: "sls", label: "SLS (Single Leg Squat)" },
    { value: "cod", label: "COD (Change of Direction)" },
    { value: "initial", label: "Initial Evaluation" },
    { value: "followup", label: "Follow-up Assessment" },
    { value: "discharge", label: "Discharge Assessment" },
  ];

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      toast.success(`Video "${file.name}" ready for upload`);
    }
  };

  const handleSubmit = () => {
    if (!selectedPatient || !assessmentType || !assessmentDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newAssessment = {
      id: Date.now().toString(),
      patientId: selectedPatient,
      patientName: patients.find((p) => p.id === selectedPatient)?.name,
      assessmentType,
      date: assessmentDate,
      lessScore: lessScore || null,
      fppaLeft: fppaLeft ? parseFloat(fppaLeft) : null,
      fppaRight: fppaRight ? parseFloat(fppaRight) : null,
      slsLeft: slsLeft || null,
      slsRight: slsRight || null,
      codTime: codTime ? parseFloat(codTime) : null,
      painLevel: painLevel ? parseInt(painLevel) : null,
      rangeOfMotion,
      strengthTest,
      clinicalNotes,
      hasVideo: !!videoFile,
      videoFileName: videoFile?.name,
      createdAt: new Date(),
    };

    onAssessmentAdded?.(newAssessment);
    toast.success("Assessment saved successfully");
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setSelectedPatient("");
    setAssessmentType("");
    setAssessmentDate(new Date());
    setLessScore("");
    setFppaLeft("");
    setFppaRight("");
    setSlsLeft("");
    setSlsRight("");
    setCodTime("");
    setPainLevel("");
    setRangeOfMotion("");
    setStrengthTest("");
    setClinicalNotes("");
    setVideoFile(null);
  };

  const showBiomechanicalMetrics = ["less", "tja", "sls", "cod"].includes(assessmentType);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[90vh] p-0">
        <SheetHeader className="px-4 pt-4 pb-3 border-b">
          <SheetTitle className="flex items-center gap-2">
            <ClipboardCheck className="size-5 text-purple-600" />
            Add New Assessment
          </SheetTitle>
          <SheetDescription>Record clinical assessment data for a patient</SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(90vh-88px)]">
          <div className="p-4 space-y-4">
            {/* Basic Information */}
            <Card className="border-2 border-purple-200">
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Select Patient *</Label>
                  <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                    <SelectTrigger id="patient">
                      <SelectValue placeholder="Choose a patient..." />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - {patient.sport}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assessmentType">Assessment Type *</Label>
                  <Select value={assessmentType} onValueChange={setAssessmentType}>
                    <SelectTrigger id="assessmentType">
                      <SelectValue placeholder="Choose assessment type..." />
                    </SelectTrigger>
                    <SelectContent>
                      {assessmentTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Assessment Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left">
                        <CalendarIcon className="mr-2 size-4" />
                        {assessmentDate ? format(assessmentDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={assessmentDate}
                        onSelect={setAssessmentDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>

            {/* Biomechanical Metrics */}
            {showBiomechanicalMetrics && (
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="size-5 text-teal-600" />
                    <h3 className="text-slate-900">Biomechanical Metrics</h3>
                  </div>

                  {assessmentType === "less" && (
                    <div className="space-y-2">
                      <Label htmlFor="lessScore">LESS Score (0-17, lower is better)</Label>
                      <Input
                        id="lessScore"
                        type="text"
                        value={lessScore}
                        onChange={(e) => setLessScore(e.target.value)}
                        placeholder="e.g., 5/5 or 8/5"
                      />
                      <p className="text-xs text-slate-500">
                        Excellent: 0-4 • Good: 5 • Moderate Risk: 6-7 • High Risk: 8+
                      </p>
                    </div>
                  )}

                  {(assessmentType === "sls" || assessmentType === "less") && (
                    <>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label htmlFor="fppaLeft">FPPA Left Knee (degrees)</Label>
                          <Input
                            id="fppaLeft"
                            type="number"
                            step="0.1"
                            value={fppaLeft}
                            onChange={(e) => setFppaLeft(e.target.value)}
                            placeholder="e.g., 12.5"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fppaRight">FPPA Right Knee (degrees)</Label>
                          <Input
                            id="fppaRight"
                            type="number"
                            step="0.1"
                            value={fppaRight}
                            onChange={(e) => setFppaRight(e.target.value)}
                            placeholder="e.g., 14.8"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">
                        Normal: &lt;10° • At Risk: 10-15° • High Risk: &gt;15° (valgus collapse)
                      </p>
                    </>
                  )}

                  {assessmentType === "sls" && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="slsLeft">SLS Quality - Left</Label>
                        <Select value={slsLeft} onValueChange={setSlsLeft}>
                          <SelectTrigger id="slsLeft">
                            <SelectValue placeholder="Rate quality" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="excellent">Excellent</SelectItem>
                            <SelectItem value="good">Good</SelectItem>
                            <SelectItem value="fair">Fair</SelectItem>
                            <SelectItem value="poor">Poor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="slsRight">SLS Quality - Right</Label>
                        <Select value={slsRight} onValueChange={setSlsRight}>
                          <SelectTrigger id="slsRight">
                            <SelectValue placeholder="Rate quality" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="excellent">Excellent</SelectItem>
                            <SelectItem value="good">Good</SelectItem>
                            <SelectItem value="fair">Fair</SelectItem>
                            <SelectItem value="poor">Poor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {assessmentType === "cod" && (
                    <div className="space-y-2">
                      <Label htmlFor="codTime">COD Completion Time (seconds)</Label>
                      <Input
                        id="codTime"
                        type="number"
                        step="0.01"
                        value={codTime}
                        onChange={(e) => setCodTime(e.target.value)}
                        placeholder="e.g., 8.45"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Clinical Data */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="text-slate-900">Clinical Data</h3>

                <div className="space-y-2">
                  <Label htmlFor="painLevel">Pain Level (0-10)</Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id="painLevel"
                      type="number"
                      min="0"
                      max="10"
                      value={painLevel}
                      onChange={(e) => setPainLevel(e.target.value)}
                      placeholder="0"
                      className="w-20"
                    />
                    <div className="flex-1 flex items-center gap-1">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPainLevel(num.toString())}
                          className={`flex-1 h-8 text-xs rounded transition-colors ${
                            painLevel === num.toString()
                              ? num <= 3
                                ? "bg-green-600 text-white"
                                : num <= 6
                                ? "bg-amber-600 text-white"
                                : "bg-red-600 text-white"
                              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rangeOfMotion">Range of Motion Notes</Label>
                  <Textarea
                    id="rangeOfMotion"
                    value={rangeOfMotion}
                    onChange={(e) => setRangeOfMotion(e.target.value)}
                    placeholder="e.g., Knee flexion: 125°, Extension: -2°"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="strengthTest">Strength Testing Results</Label>
                  <Textarea
                    id="strengthTest"
                    value={strengthTest}
                    onChange={(e) => setStrengthTest(e.target.value)}
                    placeholder="e.g., Hip abduction: 4/5, Quadriceps: 5/5"
                    rows={2}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="clinicalNotes">Clinical Notes & Observations</Label>
                  <Textarea
                    id="clinicalNotes"
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    placeholder="Detailed clinical observations, treatment plan, recommendations..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Video Upload */}
            <Card className="border-2 border-blue-200">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Video className="size-5 text-blue-600" />
                    <h3 className="text-slate-900">Assessment Video (Optional)</h3>
                  </div>
                  <p className="text-sm text-slate-500">
                    Upload movement analysis video for AI biomechanical review
                  </p>

                  <Label htmlFor="video-upload">
                    <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                      {videoFile ? (
                        <>
                          <Video className="size-12 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm text-blue-900">{videoFile.name}</p>
                          <p className="text-xs text-blue-600 mt-1">Click to change video</p>
                        </>
                      ) : (
                        <>
                          <Upload className="size-12 text-blue-400 mx-auto mb-2" />
                          <p className="text-sm text-slate-700">Click to upload video</p>
                          <p className="text-xs text-slate-500 mt-1">
                            MP4, MOV, or AVI (max 100MB)
                          </p>
                        </>
                      )}
                    </div>
                  </Label>
                  <Input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pb-4">
              <Button
                variant="outline"
                onClick={() => {
                  resetForm();
                  onOpenChange(false);
                }}
                className="flex-1"
              >
                <X className="size-4 mr-2" />
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Save className="size-4 mr-2" />
                Save Assessment
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
