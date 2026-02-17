import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Video, Upload, X, ArrowLeft } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";

interface VideoUploadSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, exerciseType: string) => void;
  preselectedExercise?: string;
}

const exerciseTypes = [
  { value: "warm-up", label: "Warm-up Routine", category: "General" },
  { value: "quad-sets", label: "Quad Sets", category: "Strengthening" },
  { value: "straight-leg-raises", label: "Straight Leg Raises", category: "Strengthening" },
  { value: "backward-leg-raises", label: "Backward Leg Raises", category: "Strengthening" },
  { value: "hip-abduction", label: "Hip Abduction", category: "Strengthening" },
  { value: "squats", label: "Squats", category: "Functional" },
  { value: "wall-sits", label: "Wall Sits", category: "Functional" },
  { value: "reverse-lunges", label: "Reverse Lunges", category: "Functional" },
  { value: "bridges-short", label: "Bridges (Short Leg)", category: "Stability" },
  { value: "bridges-long", label: "Bridges (Long Leg)", category: "Stability" },
  { value: "planks", label: "Planks", category: "Core" },
  { value: "side-planks", label: "Side Planks", category: "Core" },
];

const categories = Array.from(new Set(exerciseTypes.map((e) => e.category)));

export function VideoUploadSheet({
  isOpen,
  onClose,
  onUpload,
  preselectedExercise,
}: VideoUploadSheetProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [exerciseType, setExerciseType] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  // hydrate exercise when preselected or when sheet opens
  useEffect(() => {
    if (isOpen && preselectedExercise) {
      setExerciseType(preselectedExercise);
    }
  }, [isOpen, preselectedExercise]);

  // reset state whenever the sheet fully closes
  const reset = () => {
    setSelectedFile(null);
    setExerciseType("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    // light validation
    const isVideo = file.type.startsWith("video/");
    const underLimit = file.size <= 500 * 1024 * 1024; // 500MB
    if (!isVideo || !underLimit) {
      // silently ignore or swap for your toast if you prefer
      return;
    }
    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    if (file && file.type.startsWith("video/") && file.size <= 500 * 1024 * 1024) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = () => {
    if (!selectedFile || !exerciseType) return;
    // make the file available to AnalysisResultsModal
    (window as any).__ATHLYZE_LAST_FILE_URL = URL.createObjectURL(selectedFile);

    onUpload(selectedFile, exerciseType); // Dashboard opens AnalysisResultsModal
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const getExerciseLabel = (value: string) =>
    exerciseTypes.find((e) => e.value === value)?.label || value;

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent
        side="bottom"
        className="h-[85vh] rounded-t-3xl overflow-y-auto"
        hideCloseButton
      >
        <SheetHeader className="relative pt-2">
          <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
            <ArrowLeft className="size-5 text-slate-600" />
          </SheetClose>
          <SheetTitle className="text-center pt-1">Upload Exercise Video</SheetTitle>
          <SheetDescription className="text-center">
            Select an exercise type and upload your video for AI analysis
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Exercise Type */}
          <div className="space-y-2">
            <Label htmlFor="exercise-type">Exercise Type *</Label>
            <Select value={exerciseType} onValueChange={setExerciseType}>
              <SelectTrigger id="exercise-type" className="w-full">
                <SelectValue placeholder="Select exercise type" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <div key={category}>
                    <div className="px-2 py-1.5 text-xs text-slate-500">{category}</div>
                    {exerciseTypes
                      .filter((e) => e.category === category)
                      .map((exercise) => (
                        <SelectItem key={exercise.value} value={exercise.value}>
                          {exercise.label}
                        </SelectItem>
                      ))}
                  </div>
                ))}
              </SelectContent>
            </Select>
            {exerciseType && (
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className="bg-teal-100 text-teal-700 border-teal-200">
                  {getExerciseLabel(exerciseType)}
                </Badge>
              </div>
            )}
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label>Video File *</Label>
            {!selectedFile ? (
              <div
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? "border-teal-500 bg-teal-50"
                    : "border-slate-300 hover:border-teal-400 hover:bg-slate-50"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-full">
                    <Video className="size-12 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-slate-900">Tap to select video</p>
                    <p className="text-slate-500 text-sm mt-1">MP4, MOV, AVI up to 500MB</p>
                  </div>
                  <Button
                    type="button"
                    size="lg"
                    className="mt-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    <Upload className="size-5 mr-2" />
                    Select Video
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/quicktime,video/avi,video/webm"
                  capture="environment"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="border-2 border-teal-200 bg-teal-50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <Video className="size-6 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-900 truncate">{selectedFile.name}</p>
                    <p className="text-slate-500 text-sm mt-1">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="p-2 hover:bg-teal-100 rounded-lg transition-colors"
                    aria-label="Remove selected file"
                  >
                    <X className="size-5 text-slate-600" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="mt-6 p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
            <p className="text-sm text-teal-900">
              <strong>Tips for best results:</strong>
            </p>
            <ul className="text-sm text-teal-800 mt-2 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-teal-600 mt-0.5">•</span>
                <span>Ensure good lighting and clear visibility</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 mt-0.5">•</span>
                <span>Capture full body movements from the side or front</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 mt-0.5">•</span>
                <span>Maintain consistent camera angle and distance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 mt-0.5">•</span>
                <span>Upload daily to maintain your streak</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={handleClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!selectedFile || !exerciseType}
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            >
              <Upload className="size-4 mr-2" />
              Upload & Analyze
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
