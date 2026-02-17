import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle2, Play, Upload, Clock, Target, AlertCircle, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { VideoUploadSheet } from "./VideoUploadSheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

interface ExerciseStep {
  stepNumber: number;
  title: string;
  description: string;
  duration?: string;
  reps?: string;
  sets?: string;
  keyPoints: string[];
  videoPlaceholder: string;
}

interface ResourceDetailProps {
  isOpen: boolean;
  onClose: () => void;
  resourceTitle: string;
  category: string;
  onUpload: (file: File, exerciseType: string) => void;
}

const resourceContent: Record<string, ExerciseStep[]> = {
  "Proper Landing Techniques": [
    {
      stepNumber: 1,
      title: "Jump and Land Setup",
      description:
        "Start by standing on a 12-inch box or platform with feet shoulder-width apart. Maintain an athletic stance with slight knee bend.",
      duration: "5 minutes",
      reps: "10 jumps",
      sets: "3 sets",
      keyPoints: [
        "Keep your core engaged throughout",
        "Look straight ahead, not down",
        "Arms should be ready for balance",
        "Start with a lower platform if needed",
      ],
      videoPlaceholder: "landing-setup",
    },
    {
      stepNumber: 2,
      title: "The Jump Phase",
      description:
        "Jump forward and upward off the box, driving through your legs. Swing arms forward to generate momentum.",
      duration: "3-5 seconds per rep",
      reps: "10 jumps",
      sets: "3 sets",
      keyPoints: [
        "Push off with both feet simultaneously",
        "Use arm swing for power and balance",
        "Aim for soft, controlled distance",
        "Don't jump too far - focus on form",
      ],
      videoPlaceholder: "jump-phase",
    },
    {
      stepNumber: 3,
      title: "Landing Mechanics",
      description:
        "Land with feet shoulder-width apart, knees tracking over toes. Flex hips, knees, and ankles to absorb impact. Chest should be slightly forward.",
      duration: "Hold landing 2-3 seconds",
      reps: "10 landings",
      sets: "3 sets",
      keyPoints: [
        "Land toe-to-heel, not flat-footed",
        "Knees should bend 45-60 degrees",
        "Keep knees aligned - no valgus collapse",
        "Trunk should lean slightly forward",
        "Distribute weight evenly on both feet",
      ],
      videoPlaceholder: "landing-mechanics",
    },
    {
      stepNumber: 4,
      title: "Stabilization Hold",
      description:
        "After landing, hold the position for 2-3 seconds to ensure stability. Check your form: knees over toes, balanced posture, core engaged.",
      duration: "2-3 seconds per landing",
      reps: "10 holds",
      sets: "3 sets",
      keyPoints: [
        "Feel stable and balanced",
        "No wobbling or compensations",
        "Knees stay aligned throughout",
        "Ready position for next rep",
      ],
      videoPlaceholder: "stabilization",
    },
  ],
  "Hip Strengthening Exercises": [
    {
      stepNumber: 1,
      title: "Clamshells",
      description:
        "Lie on your side with knees bent at 90 degrees. Keep feet together and lift top knee upward while maintaining hip alignment.",
      duration: "3 minutes",
      reps: "15 reps each side",
      sets: "3 sets",
      keyPoints: [
        "Don't rotate your pelvis backward",
        "Keep feet touching throughout",
        "Focus on glute medius activation",
        "Move slowly and controlled",
      ],
      videoPlaceholder: "clamshells",
    },
    {
      stepNumber: 2,
      title: "Lateral Band Walks",
      description:
        "Place resistance band around ankles. Maintain athletic stance and step sideways, keeping tension on the band throughout.",
      duration: "5 minutes",
      reps: "20 steps each direction",
      sets: "3 sets",
      keyPoints: [
        "Keep knees slightly bent",
        "Don't let knees cave inward",
        "Maintain upright posture",
        "Feel the burn in outer hip/glutes",
      ],
      videoPlaceholder: "lateral-band-walks",
    },
    {
      stepNumber: 3,
      title: "Single-Leg Hip Bridges",
      description:
        "Lie on back, one foot planted, other leg extended. Drive through planted foot to lift hips, forming straight line from knee to shoulder.",
      duration: "4 minutes",
      reps: "12 reps each leg",
      sets: "3 sets",
      keyPoints: [
        "Squeeze glutes at the top",
        "Keep hips level - no dropping",
        "Extended leg stays straight",
        "Lower with control",
      ],
      videoPlaceholder: "single-leg-bridges",
    },
  ],
  "Balance & Stability Drills": [
    {
      stepNumber: 1,
      title: "Single-Leg Balance",
      description:
        "Stand on one leg with slight knee bend. Hold arms out for balance. Progress to eyes closed once comfortable.",
      duration: "30-60 seconds per leg",
      reps: "3 rounds",
      sets: "2-3 sets",
      keyPoints: [
        "Keep standing knee slightly bent",
        "Engage core for stability",
        "Progress: eyes closed, unstable surface",
        "No wobbling at hip or ankle",
      ],
      videoPlaceholder: "single-leg-balance",
    },
    {
      stepNumber: 2,
      title: "BOSU Ball Squats",
      description:
        "Stand on BOSU ball (flat side up) and perform controlled squats. Focus on maintaining balance throughout the movement.",
      duration: "5 minutes",
      reps: "12-15 squats",
      sets: "3 sets",
      keyPoints: [
        "Go slow - balance is key",
        "Knees track over toes",
        "Keep chest up and core tight",
        "Start with regular squats if needed",
      ],
      videoPlaceholder: "bosu-squats",
    },
    {
      stepNumber: 3,
      title: "Star Excursion Reaches",
      description:
        "Balance on one leg while reaching other leg in 8 directions (like a compass). Touch toe to ground lightly at each point.",
      duration: "8 minutes",
      reps: "8 directions each leg",
      sets: "2 sets",
      keyPoints: [
        "Standing leg stays stable",
        "Slight knee bend maintained",
        "Reach as far as controlled",
        "Don't let knee cave inward",
      ],
      videoPlaceholder: "star-excursion",
    },
  ],
  "Dynamic Warm-up Routine": [
    {
      stepNumber: 1,
      title: "High Knees March",
      description:
        "March in place, bringing knees up to hip height. Start slow, gradually increase pace. Pump arms in opposition to legs.",
      duration: "2 minutes",
      reps: "30 seconds active, 30 seconds rest",
      sets: "2 rounds",
      keyPoints: [
        "Land softly on balls of feet",
        "Keep torso upright",
        "Engage core throughout",
        "Controlled breathing",
      ],
      videoPlaceholder: "high-knees",
    },
    {
      stepNumber: 2,
      title: "Leg Swings (Front/Back)",
      description:
        "Hold onto wall/pole for balance. Swing one leg forward and backward in controlled motion. Keep leg straight, move from hip.",
      duration: "2 minutes",
      reps: "15 swings each leg",
      sets: "2 sets",
      keyPoints: [
        "Don't swing too high initially",
        "Keep hips facing forward",
        "Standing leg stays stable",
        "Increase range gradually",
      ],
      videoPlaceholder: "leg-swings-front",
    },
    {
      stepNumber: 3,
      title: "Walking Lunges",
      description:
        "Step forward into lunge position, bringing back knee close to ground. Push through front foot to step into next lunge.",
      duration: "3 minutes",
      reps: "20 lunges (10 each leg)",
      sets: "2 sets",
      keyPoints: [
        "Front knee stays over ankle",
        "Back knee hovers above ground",
        "Keep torso upright",
        "Push through heel of front foot",
      ],
      videoPlaceholder: "walking-lunges",
    },
    {
      stepNumber: 4,
      title: "Lateral Shuffles",
      description:
        "Stay low in athletic stance. Shuffle sideways for 10-15 feet, then shuffle back. Keep feet wide, don't cross legs.",
      duration: "3 minutes",
      reps: "5 lengths each direction",
      sets: "2 sets",
      keyPoints: [
        "Stay low - knees bent",
        "Don't bounce up and down",
        "Quick feet, controlled movement",
        "Feel it in glutes and quads",
      ],
      videoPlaceholder: "lateral-shuffles",
    },
  ],
};

export function ResourceDetail({
  isOpen,
  onClose,
  resourceTitle,
  category,
  onUpload,
}: ResourceDetailProps) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedStep, setSelectedStep] = useState<ExerciseStep | null>(null);

  const steps = resourceContent[resourceTitle] || [];
  const totalTime = steps.reduce((acc, step) => {
    const minutes = parseInt(step.duration?.split(" ")[0] || "0");
    return acc + minutes;
  }, 0);

  const toggleStepComplete = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev.filter((s) => s !== stepNumber) : [...prev, stepNumber]
    );
  };

  const handleVideoUpload = (file: File, exerciseType: string) => {
    onUpload(file, exerciseType);
    setIsUploadOpen(false);
    setSelectedStep(null);
  };

  const handleStepUpload = (step: ExerciseStep) => {
    setSelectedStep(step);
    setIsUploadOpen(true);
  };

  const getExerciseTypeSlug = () => {
    return resourceTitle.toLowerCase().replace(/\s+/g, "-");
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent
          side="bottom"
          className="h-[95vh] sm:h-[90vh] rounded-t-3xl overflow-y-auto pb-safe"
          hideCloseButton
        >
          <SheetHeader className="relative pb-4">
            <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
              <ArrowLeft className="size-5 text-slate-600" />
            </SheetClose>
            <div className="flex items-start justify-between pt-2 px-2">
              <div className="flex-1 text-center">
                <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                  <Badge variant="secondary" className="bg-teal-100 text-teal-700 border-teal-200">
                    {category}
                  </Badge>
                  {steps.length > 0 && (
                    <Badge variant="outline" className="text-xs">
                      {steps.length} Steps
                    </Badge>
                  )}
                </div>
                <SheetTitle className="text-lg sm:text-xl">{resourceTitle}</SheetTitle>
                <SheetDescription className="mt-2 text-sm px-2">
                  Follow these step-by-step instructions to perform the exercise correctly
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6 px-2 sm:px-4 pb-6">
            {/* Overview Card */}
            <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <Clock className="size-4 text-teal-600" />
                      <span className="text-sm text-teal-900">
                        Total Time: ~{totalTime} minutes
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="size-4 text-teal-600" />
                      <span className="text-sm text-teal-900">
                        Complete all steps for maximum benefit
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="size-4 text-teal-600" />
                      <span className="text-sm text-teal-900">
                        Stop if you feel pain - this should never hurt
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exercise Steps */}
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">Exercise Steps</h3>

              <Accordion type="single" collapsible className="space-y-3">
                {steps.map((step) => {
                  const isCompleted = completedSteps.includes(step.stepNumber);

                  return (
                    <AccordionItem
                      key={step.stepNumber}
                      value={`step-${step.stepNumber}`}
                      className="border-2 rounded-xl overflow-hidden"
                    >
                      <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-slate-50">
                        <div className="flex items-center gap-4 flex-1 text-left">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleStepComplete(step.stepNumber);
                            }}
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                              isCompleted
                                ? "bg-teal-500 border-teal-500"
                                : "border-slate-300 hover:border-teal-400"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="size-5 text-white" />
                            ) : (
                              <span className="text-sm text-slate-500">{step.stepNumber}</span>
                            )}
                          </button>
                          <div className="flex-1">
                            <p
                              className={`text-slate-900 ${isCompleted ? "line-through text-slate-500" : ""}`}
                            >
                              {step.title}
                            </p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                              {step.duration && <span>⏱ {step.duration}</span>}
                              {step.reps && <span>🔄 {step.reps}</span>}
                              {step.sets && <span>📊 {step.sets}</span>}
                            </div>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4">
                        <div className="space-y-4 pt-2">
                          {/* Video Placeholder */}
                          <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3">
                                  <Play className="size-8 text-white ml-1" />
                                </div>
                                <p className="text-white text-sm">Video Tutorial</p>
                                <p className="text-white/70 text-xs mt-1">{step.title}</p>
                              </div>
                            </div>
                          </div>

                          {/* Description */}
                          <div className="space-y-2">
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {step.description}
                            </p>
                          </div>

                          {/* Key Points */}
                          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-100">
                            <p className="text-sm text-teal-900 mb-2">Key Points:</p>
                            <ul className="space-y-2">
                              {step.keyPoints.map((point, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-sm text-teal-800"
                                >
                                  <span className="text-teal-600 mt-0.5">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Upload Your Video for This Step */}
                          <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                            <CardContent className="pt-4 pb-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Upload className="size-5 text-white" />
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-900">Upload Your Form</p>
                                    <p className="text-xs text-slate-600">
                                      Get AI feedback on this step
                                    </p>
                                  </div>
                                </div>
                                <Button
                                  onClick={() => handleStepUpload(step)}
                                  size="sm"
                                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                >
                                  <Upload className="size-3 mr-1" />
                                  Upload
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>

            {/* Progress Summary */}
            {steps.length > 0 && (
              <Card className="border-2 border-slate-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-slate-900">Progress</p>
                    <p className="text-sm text-slate-600">
                      {completedSteps.length} / {steps.length} steps completed
                    </p>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-300"
                      style={{ width: `${(completedSteps.length / steps.length) * 100}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <VideoUploadSheet
        isOpen={isUploadOpen}
        onClose={() => {
          setIsUploadOpen(false);
          setSelectedStep(null);
        }}
        onUpload={handleVideoUpload}
        preselectedExercise={
          selectedStep ? `${resourceTitle} - ${selectedStep.title}` : resourceTitle
        }
      />
    </>
  );
}
