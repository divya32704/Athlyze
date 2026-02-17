import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { ArrowLeft, CheckCircle2, Circle, Lock, Target, AlertCircle } from "lucide-react";

interface FullRecoveryProgramProps {
  onBack?: () => void;
  currentPhase?: number;
  overallProgress?: number;
}

export function FullRecoveryProgram({
  onBack,
  currentPhase = 2,
  overallProgress = 33,
}: FullRecoveryProgramProps) {
  const phases = [
    {
      id: 1,
      title: "Initial Recovery & Protection",
      timeline: "Weeks 0-2",
      status: "completed",
      progress: 100,
      description: "Focus on reducing swelling, protecting the graft, and regaining basic mobility",
      goals: [
        "Reduce pain and swelling",
        "Protect surgical repair",
        "Regain full knee extension",
        "Begin gentle quad activation",
      ],
      exercises: [
        {
          name: "Ankle Pumps",
          sets: 3,
          reps: "20 reps",
          frequency: "3x daily",
          type: "Mobility",
          completed: true,
        },
        {
          name: "Quad Sets",
          sets: 3,
          reps: "10 reps (5 sec hold)",
          frequency: "4x daily",
          type: "Strength",
          completed: true,
        },
        {
          name: "Heel Slides",
          sets: 3,
          reps: "15 reps",
          frequency: "3x daily",
          type: "Mobility",
          completed: true,
        },
        {
          name: "Straight Leg Raises",
          sets: 3,
          reps: "10 reps",
          frequency: "3x daily",
          type: "Strength",
          completed: true,
        },
      ],
    },
    {
      id: 2,
      title: "Strength & Mobility Building",
      timeline: "Weeks 2-6",
      status: "active",
      progress: 65,
      description: "Progressive strength training and improving range of motion",
      goals: [
        "Achieve full range of motion",
        "Normalize gait pattern",
        "Build quadriceps strength",
        "Improve balance and proprioception",
      ],
      exercises: [
        {
          name: "Mini Squats",
          sets: 3,
          reps: "12 reps",
          frequency: "Daily",
          type: "Strength",
          completed: true,
        },
        {
          name: "Step-Ups",
          sets: 3,
          reps: "10 reps each leg",
          frequency: "Daily",
          type: "Strength",
          completed: true,
        },
        {
          name: "Single-Leg Balance",
          sets: 3,
          reps: "30 sec hold",
          frequency: "Daily",
          type: "Balance",
          completed: true,
        },
        {
          name: "Wall Sits",
          sets: 3,
          reps: "30 sec hold",
          frequency: "Daily",
          type: "Strength",
          completed: false,
        },
        {
          name: "Hamstring Curls",
          sets: 3,
          reps: "12 reps",
          frequency: "Daily",
          type: "Strength",
          completed: false,
        },
        {
          name: "Calf Raises",
          sets: 3,
          reps: "15 reps",
          frequency: "Daily",
          type: "Strength",
          completed: true,
        },
      ],
    },
    {
      id: 3,
      title: "Advanced Strengthening",
      timeline: "Weeks 6-12",
      status: "locked",
      progress: 0,
      description: "Increase strength, endurance, and begin light sport-specific movements",
      goals: [
        "Build significant quad/hamstring strength",
        "Begin jogging progression",
        "Improve single-leg control",
        "Start agility drills",
      ],
      exercises: [
        {
          name: "Bulgarian Split Squats",
          sets: 3,
          reps: "10 reps each leg",
          frequency: "3x/week",
          type: "Strength",
          completed: false,
        },
        {
          name: "Nordic Hamstring Curls",
          sets: 3,
          reps: "6-8 reps",
          frequency: "2x/week",
          type: "Strength",
          completed: false,
        },
        {
          name: "Single-Leg Squats",
          sets: 3,
          reps: "8 reps each leg",
          frequency: "3x/week",
          type: "Strength",
          completed: false,
        },
        {
          name: "Box Jumps (Low Height)",
          sets: 3,
          reps: "8 reps",
          frequency: "2x/week",
          type: "Plyometric",
          completed: false,
        },
        {
          name: "Lateral Band Walks",
          sets: 3,
          reps: "15 steps each direction",
          frequency: "Daily",
          type: "Strength",
          completed: false,
        },
      ],
    },
    {
      id: 4,
      title: "Return to Sport Preparation",
      timeline: "Weeks 12-16",
      status: "locked",
      progress: 0,
      description: "Sport-specific training and advanced plyometrics",
      goals: [
        "Pass functional movement tests",
        "Build confidence in movements",
        "Sport-specific conditioning",
        "Psychological readiness",
      ],
      exercises: [
        {
          name: "Depth Jumps",
          sets: 3,
          reps: "6 reps",
          frequency: "2x/week",
          type: "Plyometric",
          completed: false,
        },
        {
          name: "Cutting Drills (45°)",
          sets: 4,
          reps: "8 cuts each direction",
          frequency: "3x/week",
          type: "Agility",
          completed: false,
        },
        {
          name: "Single-Leg Hops",
          sets: 3,
          reps: "10 reps",
          frequency: "3x/week",
          type: "Plyometric",
          completed: false,
        },
        {
          name: "Sport-Specific Drills",
          sets: null,
          reps: "15-20 min",
          frequency: "3x/week",
          type: "Sport-Specific",
          completed: false,
        },
      ],
    },
    {
      id: 5,
      title: "Return to Competition",
      timeline: "Weeks 16-24+",
      status: "locked",
      progress: 0,
      description: "Full return to sport with ongoing maintenance",
      goals: [
        "Pass all return-to-sport tests",
        "Psychological confidence",
        "Maintain strength and mobility",
        "Injury prevention focus",
      ],
      exercises: [
        {
          name: "Full Practice Participation",
          sets: null,
          reps: "Full sessions",
          frequency: "Team schedule",
          type: "Sport-Specific",
          completed: false,
        },
        {
          name: "Maintenance Strength Training",
          sets: "3-4",
          reps: "8-12 reps",
          frequency: "2-3x/week",
          type: "Strength",
          completed: false,
        },
        {
          name: "Agility & Cutting Drills",
          sets: null,
          reps: "20 min",
          frequency: "2x/week",
          type: "Agility",
          completed: false,
        },
      ],
    },
  ];

  const getExerciseTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      Mobility: "bg-blue-100 text-blue-700 border-blue-200",
      Strength: "bg-purple-100 text-purple-700 border-purple-200",
      Balance: "bg-teal-100 text-teal-700 border-teal-200",
      Plyometric: "bg-orange-100 text-orange-700 border-orange-200",
      Agility: "bg-pink-100 text-pink-700 border-pink-200",
      "Sport-Specific": "bg-green-100 text-green-700 border-green-200",
    };
    return colors[type] || "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <Button variant="ghost" size="sm" className="mb-2 -ml-2" onClick={onBack}>
          <ArrowLeft className="size-4 mr-1" />
          Back to Dashboard
        </Button>
        <h1 className="text-2xl font-bold text-slate-900">Complete Recovery Program</h1>
        <p className="text-slate-600 text-sm">Your personalized ACL rehabilitation roadmap</p>
      </div>

      {/* Program Overview */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardContent className="pt-4 pb-4">
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div>
              <p className="text-xs text-slate-600 mb-1">Timeline</p>
              <p className="text-sm font-semibold text-slate-900">16-24 Week Recovery</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 mb-1">Current Phase</p>
              <p className="text-sm font-semibold text-slate-900">Phase {currentPhase} of 5</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 mb-1">Overall Progress</p>
              <p className="text-sm font-semibold text-slate-900">{overallProgress}%</p>
            </div>
          </div>
          <Progress value={overallProgress} className="h-2 mb-2" />
          <p className="text-xs text-blue-900">
            <span className="font-semibold">Important:</span> Progress is criteria-based, not just
            time-based
          </p>
        </CardContent>
      </Card>

      {/* Detailed Phase Breakdown */}
      <div className="space-y-4">
        {phases.map((phase) => (
          <Card
            key={phase.id}
            className={`
              ${phase.status === "completed" ? "border-green-200 bg-green-50" : ""}
              ${
                phase.status === "active"
                  ? "border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50"
                  : ""
              }
              ${phase.status === "locked" ? "border-slate-200 bg-slate-50" : ""}
            `}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {phase.status === "completed" && (
                    <CheckCircle2 className="size-6 text-green-600" />
                  )}
                  {phase.status === "active" && (
                    <Circle className="size-6 text-teal-600 fill-teal-600" />
                  )}
                  {phase.status === "locked" && <Lock className="size-6 text-slate-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <CardTitle
                      className={`text-base ${
                        phase.status === "locked" ? "text-slate-500" : "text-slate-900"
                      }`}
                    >
                      PHASE {phase.id}: {phase.title}
                    </CardTitle>
                    {phase.status === "completed" && (
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        ✅ Completed
                      </Badge>
                    )}
                    {phase.status === "active" && (
                      <Badge className="bg-teal-100 text-teal-700 border-teal-200">🔵 Active</Badge>
                    )}
                    {phase.status === "locked" && (
                      <Badge className="bg-slate-100 text-slate-500 border-slate-200">
                        🔒 Locked
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mb-2">Timeline: {phase.timeline}</p>
                  <p
                    className={`text-sm mb-3 ${
                      phase.status === "locked" ? "text-slate-500" : "text-slate-700"
                    }`}
                  >
                    {phase.description}
                  </p>

                  {phase.status === "active" && (
                    <div className="mb-3">
                      <Progress value={phase.progress} className="h-2 mb-1" />
                      <p className="text-xs text-slate-600">{phase.progress}% complete</p>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0 space-y-3">
              {/* Goals */}
              <div>
                <h4
                  className={`text-sm font-semibold mb-2 ${
                    phase.status === "locked" ? "text-slate-500" : "text-slate-900"
                  }`}
                >
                  Goals ({phase.goals.length} total):
                </h4>
                <div className="space-y-1">
                  {phase.goals.map((goal, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      {phase.status === "completed" ? (
                        <CheckCircle2 className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : phase.status === "locked" ? (
                        <Lock className="size-4 text-slate-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="size-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={phase.status === "locked" ? "text-slate-500" : "text-slate-700"}
                      >
                        {goal}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exercises */}
              <div>
                <h4
                  className={`text-sm font-semibold mb-2 ${
                    phase.status === "locked" ? "text-slate-500" : "text-slate-900"
                  }`}
                >
                  Exercises ({phase.exercises.length} total
                  {phase.status === "active" &&
                    ` - ${phase.exercises.filter((ex) => ex.completed).length} completed, ${
                      phase.exercises.filter((ex) => !ex.completed).length
                    } in progress`}
                  {phase.status === "completed" && " - all completed"}
                  {phase.status === "locked" && " - all locked"}):
                </h4>
                <div className="space-y-2">
                  {phase.exercises.map((exercise, idx) => (
                    <Card
                      key={idx}
                      className={`border ${
                        phase.status === "locked"
                          ? "bg-slate-50 border-slate-200"
                          : exercise.completed
                          ? "bg-green-50 border-green-200"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <CardContent className="py-2 px-3">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            {phase.status === "locked" ? (
                              <Lock className="size-4 text-slate-400" />
                            ) : exercise.completed ? (
                              <CheckCircle2 className="size-4 text-green-600" />
                            ) : (
                              <Circle className="size-4 text-slate-300" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p
                                className={`text-sm font-medium ${
                                  phase.status === "locked"
                                    ? "text-slate-500"
                                    : exercise.completed
                                    ? "text-slate-700"
                                    : "text-slate-900"
                                }`}
                              >
                                {exercise.name}
                              </p>
                              <Badge
                                variant="outline"
                                className={`text-xs ${getExerciseTypeColor(exercise.type)}`}
                              >
                                {exercise.type}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-slate-600">
                              {exercise.sets && (
                                <span>
                                  {exercise.sets} sets × {exercise.reps}
                                </span>
                              )}
                              {!exercise.sets && <span>{exercise.reps}</span>}
                              <span className="text-slate-400">•</span>
                              <span>{exercise.frequency}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Important Reminder */}
      <Alert className="border-amber-200 bg-amber-50">
        <Target className="size-4 text-amber-600" />
        <AlertDescription className="text-sm text-amber-900">
          <span className="font-semibold">Important Reminder:</span> Progress is based on meeting
          specific criteria, not just time. Always consult with your physical therapist before
          advancing to the next phase. Pain, swelling, or instability should be reported
          immediately.
        </AlertDescription>
      </Alert>
    </div>
  );
}
