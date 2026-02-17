import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { Zap, Activity, Heart, Info, ArrowLeft } from "lucide-react";

interface WomensDashboardFeaturesProps {
  lastPeriodDate?: string;
}

export function WomensDashboardFeatures({ lastPeriodDate }: WomensDashboardFeaturesProps) {
  const [isPhaseDetailOpen, setIsPhaseDetailOpen] = useState(false);

  // Debug logging
  console.log("WomensDashboardFeatures rendered - lastPeriodDate:", lastPeriodDate);

  // Calculate cycle phase based on last period date
  const calculateCycleInfo = () => {
    if (!lastPeriodDate) {
      return {
        phase: "follicular" as const,
        day: 10,
        riskLevel: "low" as const,
        daysUntilNext: 4,
      };
    }

    const lastPeriod = new Date(lastPeriodDate);
    const today = new Date();
    const daysSinceLastPeriod = Math.floor(
      (today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24)
    );
    const cycleDay = (daysSinceLastPeriod % 28) + 1;

    let phase: "menstrual" | "follicular" | "ovulatory" | "luteal";
    let riskLevel: "low" | "moderate" | "high";
    let daysUntilNext: number;

    if (cycleDay >= 1 && cycleDay <= 5) {
      phase = "menstrual";
      riskLevel = "low";
      daysUntilNext = 6 - cycleDay;
    } else if (cycleDay >= 6 && cycleDay <= 13) {
      phase = "follicular";
      riskLevel = "low";
      daysUntilNext = 14 - cycleDay;
    } else if (cycleDay >= 14 && cycleDay <= 16) {
      phase = "ovulatory";
      riskLevel = "high";
      daysUntilNext = 17 - cycleDay;
    } else {
      phase = "luteal";
      riskLevel = "moderate";
      daysUntilNext = 29 - cycleDay;
    }

    return { phase, day: cycleDay, riskLevel, daysUntilNext };
  };

  const cycleInfo = calculateCycleInfo();

  const getPhaseName = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return "Menstrual Phase";
      case "follicular":
        return "Follicular Phase";
      case "ovulatory":
        return "Ovulatory Phase";
      case "luteal":
        return "Luteal Phase";
      default:
        return "Follicular Phase";
    }
  };

  const getTrainingInfo = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return {
          intensity: "Low to Moderate",
          focusArea: "Light cardio, yoga, mobility work",
          recoveryNeeds: "High - Extra rest recommended",
        };
      case "follicular":
        return {
          intensity: "Moderate to High",
          focusArea: "Strength training, power development, plyometrics",
          recoveryNeeds: "Standard - You should feel energized",
        };
      case "ovulatory":
        return {
          intensity: "Moderate (Extra Caution)",
          focusArea: "Controlled movements, perfect technique, neuromuscular training",
          recoveryNeeds: "High - Extended warm-ups required (20-25 min)",
        };
      case "luteal":
        return {
          intensity: "Moderate",
          focusArea: "Maintain consistency, technique focus, listen to body",
          recoveryNeeds: "Moderate to High - Prioritize sleep and stress management",
        };
      default:
        return {
          intensity: "Moderate",
          focusArea: "General training",
          recoveryNeeds: "Standard",
        };
    }
  };

  const trainingInfo = getTrainingInfo();

  const getWarmupRoutine = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return [
          { exercise: "Dynamic stretching", duration: "8-10 min" },
          { exercise: "Light jogging", duration: "5 min" },
          { exercise: "Hip mobility circles", duration: "3 min" },
          { exercise: "Bodyweight squats", duration: "2 sets x 10" },
        ];
      case "follicular":
        return [
          { exercise: "Dynamic stretching", duration: "8-10 min" },
          { exercise: "Light jogging", duration: "5 min" },
          { exercise: "Hip mobility circles", duration: "3 min" },
          { exercise: "Walking lunges", duration: "2 sets x 10" },
          { exercise: "Lateral band walks", duration: "2 sets x 15" },
        ];
      case "ovulatory":
        return [
          { exercise: "Dynamic stretching", duration: "10-12 min" },
          { exercise: "Light jogging", duration: "5 min" },
          { exercise: "Hip mobility circles", duration: "5 min" },
          { exercise: "Single-leg balance", duration: "30 sec each" },
          { exercise: "Controlled squats", duration: "2 sets x 10" },
          { exercise: "Lateral band walks", duration: "2 sets x 15" },
          { exercise: "Single-leg deadlifts", duration: "2 sets x 8" },
        ];
      case "luteal":
        return [
          { exercise: "Dynamic stretching", duration: "8-10 min" },
          { exercise: "Light jogging", duration: "5 min" },
          { exercise: "Hip mobility circles", duration: "3 min" },
          { exercise: "Bodyweight squats", duration: "2 sets x 10" },
        ];
      default:
        return [
          { exercise: "Dynamic stretching", duration: "8-10 min" },
          { exercise: "Light jogging", duration: "5 min" },
          { exercise: "Hip mobility circles", duration: "3 min" },
          { exercise: "Bodyweight squats", duration: "2 sets x 10" },
        ];
    }
  };

  const warmupRoutine = getWarmupRoutine();

  const getRiskBadgeColor = () => {
    if (cycleInfo.riskLevel === "high") return "bg-red-100 text-red-700";
    if (cycleInfo.riskLevel === "moderate") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const getRiskLabel = () => {
    if (cycleInfo.riskLevel === "high") return "High Risk";
    if (cycleInfo.riskLevel === "moderate") return "Moderate Risk";
    return "Low Risk";
  };

  const getPhaseDescription = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return "This is an optimal time for light activity and recovery with lower injury risk.";
      case "follicular":
        return "This is an optimal time for high-intensity training with lower injury risk.";
      case "ovulatory":
        return "This is a high-risk phase for ACL injury. Focus on controlled movements and extended warm-ups.";
      case "luteal":
        return "Moderate injury risk. Maintain consistency and listen to your body's signals.";
      default:
        return "This is an optimal time for high-intensity training with lower injury risk.";
    }
  };

  const getPhaseBackgroundColor = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return "bg-[rgb(255,223,223)]";
      case "follicular":
        return "bg-blue-50";
      case "ovulatory":
        return "bg-red-50";
      case "luteal":
        return "bg-pink-50";
      default:
        return "bg-blue-50";
    }
  };

  const getPhaseTextColor = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return "text-blue-600";
      case "follicular":
        return "text-blue-600";
      case "ovulatory":
        return "text-red-600";
      case "luteal":
        return "text-purple-600";
      default:
        return "text-blue-600";
    }
  };

  const getPhaseDayInPhase = () => {
    switch (cycleInfo.phase) {
      case "menstrual":
        return cycleInfo.day; // Days 1-5
      case "follicular":
        return cycleInfo.day - 5; // Days 6-13 (day 1-8 of phase)
      case "ovulatory":
        return cycleInfo.day - 13; // Days 14-16 (day 1-3 of phase)
      case "luteal":
        return cycleInfo.day - 16; // Days 17-28 (day 1-12 of phase)
      default:
        return cycleInfo.day;
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Phase Card - Clickable */}
      <Card
        className="p-4 bg-white cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => setIsPhaseDetailOpen(true)}
      >
        <div className="space-y-3">
          <div>
            <p className="text-slate-500 text-sm mb-1">Current Phase</p>
            <div className="flex items-center justify-between">
              <p className={`${getPhaseTextColor()}`} style={{ fontSize: "22px" }}>
                {getPhaseName()}
              </p>
              <Badge className={`${getRiskBadgeColor()} border-0`}>{getRiskLabel()}</Badge>
            </div>
            <p className="text-slate-500 text-sm mt-1">
              Day {cycleInfo.day} of cycle • Day {getPhaseDayInPhase()} of phase
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-700 text-sm">Cycle Progress</p>
              <p className="text-slate-500 text-sm">Day {cycleInfo.day}/28</p>
            </div>
            <Progress value={(cycleInfo.day / 28) * 100} className="h-2" />
          </div>
        </div>
      </Card>

      {/* Phase Detail Sheet */}
      <Sheet open={isPhaseDetailOpen} onOpenChange={setIsPhaseDetailOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0" hideCloseButton>
          <div className="h-full flex flex-col">
            {/* Header */}
            <SheetHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsPhaseDetailOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors -ml-2"
                >
                  <ArrowLeft className="size-5 text-slate-600" />
                </button>
                <div className="flex items-center gap-2 flex-1 justify-center -ml-10">
                  <Heart className="size-4 sm:size-5 text-red-500" />
                  <SheetTitle className="text-slate-900 text-base sm:text-lg">Cycle Phase & Risk</SheetTitle>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <Info className="size-4 sm:size-5 text-slate-400" />
                </button>
              </div>
              <SheetDescription className="sr-only">
                View your current menstrual cycle phase and ACL injury risk information
              </SheetDescription>
            </SheetHeader>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
              {/* Explanation */}
              <p className="text-slate-600 text-sm">
                Understanding your menstrual cycle helps prevent injuries
              </p>

              {/* Current Phase Section */}
              <div className={`${getPhaseBackgroundColor()} rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4`}>
                <div>
                  <p className="text-slate-600 text-sm mb-2">Current Phase</p>
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <p className={`${getPhaseTextColor()} text-2xl sm:text-3xl font-semibold`}>
                      {getPhaseName()}
                    </p>
                    <Badge className={`${getRiskBadgeColor()} border-0 text-xs sm:text-sm px-2 sm:px-3 py-1 whitespace-nowrap`}>
                      {getRiskLabel()}
                    </Badge>
                  </div>
                  <p className="text-slate-600 text-sm">
                    Day {cycleInfo.day} of cycle · Day {getPhaseDayInPhase()} of phase
                  </p>
                </div>

                {/* Cycle Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-700 text-sm">Cycle Progress</p>
                    <p className="text-slate-600 text-sm">Day {cycleInfo.day}/28</p>
                  </div>
                  <Progress value={(cycleInfo.day / 28) * 100} className="h-2.5 bg-slate-200" />
                </div>
              </div>

              {/* Phase Timeline */}
              <div className="space-y-2 sm:space-y-3">
                {/* Menstrual Phase */}
                <div
                  className={`rounded-xl p-3 sm:p-4 border-2 ${
                    cycleInfo.phase === "menstrual"
                      ? "border-blue-300 bg-blue-50/50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm sm:text-base font-medium ${
                          cycleInfo.phase === "menstrual" ? "text-blue-700" : "text-slate-900"
                        }`}
                      >
                        Menstrual
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm">Days 1-5</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700 border-0 text-xs whitespace-nowrap">Low Risk</Badge>
                  </div>
                </div>

                {/* Follicular Phase */}
                <div
                  className={`rounded-xl p-3 sm:p-4 border-2 ${
                    cycleInfo.phase === "follicular"
                      ? "border-blue-300 bg-blue-50/50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm sm:text-base font-medium ${
                          cycleInfo.phase === "follicular" ? "text-blue-700" : "text-slate-900"
                        }`}
                      >
                        Follicular
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm">Days 6-13</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-700 border-0 text-xs whitespace-nowrap">
                      Moderate
                    </Badge>
                  </div>
                </div>

                {/* Ovulatory Phase */}
                <div
                  className={`rounded-xl p-3 sm:p-4 border-2 ${
                    cycleInfo.phase === "ovulatory"
                      ? "border-red-300 bg-red-50/50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm sm:text-base font-medium ${
                          cycleInfo.phase === "ovulatory" ? "text-red-700" : "text-slate-900"
                        }`}
                      >
                        Ovulatory
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm">Days 14-16</p>
                    </div>
                    <Badge className="bg-red-100 text-red-700 border-0 text-xs whitespace-nowrap">High Risk</Badge>
                  </div>
                </div>

                {/* Luteal Phase */}
                <div
                  className={`rounded-xl p-3 sm:p-4 border-2 ${
                    cycleInfo.phase === "luteal"
                      ? "border-purple-300 bg-purple-50/50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm sm:text-base font-medium ${
                          cycleInfo.phase === "luteal" ? "text-purple-700" : "text-slate-900"
                        }`}
                      >
                        Luteal
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm">Days 17-28</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-700 border-0 text-xs whitespace-nowrap">
                      Moderate
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-200">
                <p className="text-slate-700 text-sm leading-relaxed">{getPhaseDescription()}</p>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Recommended Training Intensity Card */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="size-5 text-orange-500" />
            <p className="text-slate-900">Recommended Training Intensity</p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-slate-600 text-sm">Intensity Level</p>
            <p className="text-slate-900 text-sm">{trainingInfo.intensity}</p>
          </div>

          <div>
            <p className="text-slate-600 text-sm mb-1">Focus Area</p>
            <p className="text-slate-900">{trainingInfo.focusArea}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="flex items-start gap-2">
              <Activity className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-blue-900 text-sm mb-0.5">Recovery Needs</p>
                <p className="text-blue-800 text-sm">{trainingInfo.recoveryNeeds}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Phase-Specific Warm-up Card */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="size-5 text-teal-600" />
            <p className="text-slate-900">Phase-Specific Warm-up</p>
          </div>

          <div className="space-y-2">
            {warmupRoutine.map((exercise, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
              >
                <p className="text-slate-700">{exercise.exercise}</p>
                <p className="text-slate-500 text-sm">{exercise.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
