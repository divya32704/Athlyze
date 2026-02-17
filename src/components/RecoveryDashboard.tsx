import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  CheckCircle2,
  Circle,
  Lock,
  Activity,
  Target,
  Flame,
  Award,
  TrendingUp,
} from "lucide-react";

interface RecoveryDashboardProps {
  athleteName?: string;
  currentWeek?: number;
  currentPhase?: number;
  phaseProgress?: number;
  onNavigateToAssessment?: () => void;
  onNavigateToProgram?: () => void;
}

export function RecoveryDashboard({
  athleteName = "Binit",
  currentWeek = 8,
  currentPhase = 2,
  phaseProgress = 65,
  onNavigateToAssessment,
  onNavigateToProgram,
}: RecoveryDashboardProps) {
  // Mock data for exercises
  const assignedExercises = [
    {
      id: 1,
      name: "Quad Sets",
      sets: 3,
      reps: 15,
      frequency: "2x daily",
      completed: true,
    },
    {
      id: 2,
      name: "Straight Leg Raises",
      sets: 3,
      reps: 12,
      frequency: "2x daily",
      completed: true,
    },
    {
      id: 3,
      name: "Heel Slides",
      sets: 3,
      reps: 10,
      frequency: "3x daily",
      completed: true,
    },
    {
      id: 4,
      name: "Mini Squats",
      sets: 2,
      reps: 10,
      frequency: "Daily",
      completed: false,
    },
    {
      id: 5,
      name: "Balance Training",
      sets: 3,
      reps: "30 sec hold",
      frequency: "Daily",
      completed: false,
    },
  ];

  const completedCount = assignedExercises.filter((ex) => ex.completed).length;

  // Recovery phases
  const phases = [
    {
      id: 1,
      title: "Initial Recovery & Pain Management",
      duration: "4 weeks (Oct 1 - Oct 28, 2024)",
      description: "Focus on reducing swelling and regaining basic range of motion",
      progress: 100,
      status: "completed",
      goals: ["Reduce swelling and pain", "Regain full extension", "Begin gentle quad activation"],
    },
    {
      id: 2,
      title: "Strength & Mobility Building",
      duration: "4 weeks (Oct 29 - Nov 25, 2024)",
      description: "Build foundational strength and improve joint mobility",
      progress: phaseProgress,
      status: "active",
      goals: [
        "Achieve 90° knee flexion",
        "Increase quadriceps strength",
        "Improve balance and proprioception",
      ],
    },
    {
      id: 3,
      title: "Advanced Strengthening",
      duration: "4 weeks (Nov 26 - Dec 23, 2024)",
      description: "Progress to more challenging exercises and functional movements",
      progress: 0,
      status: "locked",
      goals: [
        "Single-leg exercises",
        "Increase loading capacity",
        "Begin sport-specific movements",
      ],
    },
    {
      id: 4,
      title: "Return to Sport Training",
      duration: "4 weeks (Dec 24, 2024 - Jan 20, 2025)",
      description: "Prepare for safe return to athletic activities",
      progress: 0,
      status: "locked",
      goals: ["Sport-specific drills", "Agility and cutting movements", "Psychological readiness"],
    },
  ];

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Welcome Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {athleteName}! 👋</h1>
        <p className="text-slate-600">Your ACL recovery journey is progressing well</p>
      </div>

      {/* This Week Stats - 2x2 Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="pt-4 pb-3 px-3">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="size-5 text-teal-600" />
              </div>
              <Badge variant="secondary" className="text-xs">
                Week {currentWeek}
              </Badge>
            </div>
            <p className="text-xs text-slate-600 mb-1">Exercises Completed</p>
            <p className="text-xl font-bold text-slate-900 mb-1">
              {completedCount}/{assignedExercises.length}
            </p>
            <Progress value={80} className="h-1.5" />
            <p className="text-xs text-slate-500 mt-1">80% done</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 pb-3 px-3">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Activity className="size-5 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-1">Pain Level (Avg)</p>
            <p className="text-xl font-bold text-slate-900 mb-1">2.1/10</p>
            <Progress value={79} className="h-1.5" />
            <p className="text-xs text-slate-500 mt-1">79% improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 pb-3 px-3">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="size-5 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-1">Range of Motion</p>
            <p className="text-xl font-bold text-slate-900 mb-1">125°</p>
            <Progress value={83} className="h-1.5" />
            <p className="text-xs text-slate-500 mt-1">83% of target</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 pb-3 px-3">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="size-5 text-orange-600" />
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-1">Week Streak</p>
            <p className="text-xl font-bold text-slate-900 mb-1">{currentWeek}</p>
            <Progress value={100} className="h-1.5" />
            <p className="text-xs text-slate-500 mt-1">Weeks consecutive</p>
          </CardContent>
        </Card>
      </div>

      {/* Recovery Milestones */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Recovery Milestones</CardTitle>
            <Badge variant="secondary">Phase {currentPhase} of 4</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {phases.map((phase) => (
            <Card
              key={phase.id}
              className={`
                ${phase.status === "completed" ? "border-green-200 bg-green-50" : ""}
                ${
                  phase.status === "active"
                    ? "border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 hover:shadow-md cursor-pointer transition-shadow"
                    : ""
                }
                ${phase.status === "locked" ? "border-slate-200 bg-slate-50" : ""}
              `}
              onClick={() => {
                if (phase.status === "active" && onNavigateToAssessment) {
                  onNavigateToAssessment();
                }
              }}
            >
              <CardContent className="pt-4 pb-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {phase.status === "completed" && (
                      <CheckCircle2 className="size-6 text-green-600" />
                    )}
                    {phase.status === "active" && (
                      <Circle className="size-6 text-teal-600 fill-teal-600" />
                    )}
                    {phase.status === "locked" && <Lock className="size-6 text-slate-400" />}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3
                        className={`font-semibold text-sm ${
                          phase.status === "locked" ? "text-slate-500" : "text-slate-900"
                        }`}
                      >
                        PHASE {phase.id}: {phase.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">{phase.duration}</p>
                      <p
                        className={`text-xs mt-1 ${
                          phase.status === "locked" ? "text-slate-500" : "text-slate-700"
                        }`}
                      >
                        {phase.description}
                      </p>
                    </div>

                    {/* Goals */}
                    <div className="space-y-1">
                      {phase.goals.map((goal, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          {phase.status === "completed" ? (
                            <CheckCircle2 className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle
                              className={`size-4 flex-shrink-0 mt-0.5 ${
                                phase.status === "locked" ? "text-slate-400" : "text-teal-600"
                              }`}
                            />
                          )}
                          <span
                            className={
                              phase.status === "locked" ? "text-slate-500" : "text-slate-700"
                            }
                          >
                            {goal}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Progress Bar for Active Phase */}
                    {phase.status === "active" && (
                      <div className="space-y-1">
                        <Progress value={phase.progress} className="h-2" />
                        <p className="text-xs text-slate-600">{phase.progress}% complete</p>
                      </div>
                    )}

                    {/* Ready Button for Active Phase */}
                    {phase.status === "active" && (
                      <Button
                        size="sm"
                        className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onNavigateToAssessment) {
                            onNavigateToAssessment();
                          }
                        }}
                      >
                        <Award className="size-4 mr-2" />
                        Ready for Next Phase?
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Assigned by Physical Therapist */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Assigned by Physical Therapist</CardTitle>
            <Badge variant="secondary">{assignedExercises.length} Exercises</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Card className="border-slate-200">
            <CardContent className="pt-3 pb-3 space-y-2">
              {assignedExercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2
                      className={`size-5 ${
                        exercise.completed ? "text-green-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${
                        exercise.completed ? "text-slate-500 line-through" : "text-slate-900"
                      }`}
                    >
                      {exercise.name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {exercise.sets} sets × {exercise.reps} reps
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {exercise.frequency}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Button
            variant="outline"
            className="w-full mt-3"
            onClick={() => onNavigateToProgram && onNavigateToProgram()}
          >
            View Full Program
          </Button>
        </CardContent>
      </Card>

      {/* Motivational Card */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardContent className="pt-4 pb-4">
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="size-5 text-teal-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900 mb-1">Keep Up the Great Work! 🎉</h3>
              <p className="text-sm text-slate-700">
                You're {phaseProgress}% through Phase {currentPhase}. Stay consistent with your
                exercises and you'll be progressing to Phase {currentPhase + 1} soon!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
