import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { GripVertical, Plus, Trash2, Save, X, Activity, ChevronRight } from "lucide-react";
import { toast } from "sonner";

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  resistance: string;
  category: string;
}

interface PTCustomPlanEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patientName: string;
}

export function PTCustomPlanEditor({ open, onOpenChange, patientName }: PTCustomPlanEditorProps) {
  const [exercises, setExercises] = useState<Exercise[]>([
    {
      id: "1",
      name: "Hip Abduction",
      sets: 3,
      reps: 12,
      resistance: "Medium Band",
      category: "Strength",
    },
    {
      id: "2",
      name: "Single Leg Squats",
      sets: 3,
      reps: 10,
      resistance: "Bodyweight",
      category: "Strength",
    },
    {
      id: "3",
      name: "Lateral Lunges",
      sets: 3,
      reps: 8,
      resistance: "10 lbs",
      category: "Strength",
    },
    {
      id: "4",
      name: "Balance Training",
      sets: 4,
      reps: 30,
      resistance: "N/A",
      category: "Balance",
    },
  ]);

  const [draggedExercise, setDraggedExercise] = useState<string | null>(null);

  const exerciseLibrary = [
    { name: "Nordic Hamstring Curls", category: "Strength" },
    { name: "Step-Ups", category: "Strength" },
    { name: "Clamshells", category: "Strength" },
    { name: "Monster Walks", category: "Strength" },
    { name: "Single Leg Deadlift", category: "Balance" },
    { name: "Bosu Ball Squats", category: "Balance" },
    { name: "Jump Training", category: "Plyometric" },
    { name: "Box Jumps", category: "Plyometric" },
    { name: "Agility Drills", category: "Agility" },
    { name: "Shuttle Runs", category: "Agility" },
  ];

  const handleAddExercise = (exerciseName: string, category: string) => {
    const newExercise: Exercise = {
      id: Date.now().toString(),
      name: exerciseName,
      sets: 3,
      reps: 10,
      resistance: "Bodyweight",
      category,
    };
    setExercises([...exercises, newExercise]);
    toast.success(`Added ${exerciseName} to plan`);
  };

  const handleRemoveExercise = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
    toast.success("Exercise removed from plan");
  };

  const handleUpdateExercise = (id: string, field: keyof Exercise, value: string | number) => {
    setExercises(exercises.map((ex) => (ex.id === id ? { ...ex, [field]: value } : ex)));
  };

  const handleDragStart = (id: string) => {
    setDraggedExercise(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (!draggedExercise || draggedExercise === id) return;

    const draggedIdx = exercises.findIndex((ex) => ex.id === draggedExercise);
    const targetIdx = exercises.findIndex((ex) => ex.id === id);

    if (draggedIdx === -1 || targetIdx === -1) return;

    const newExercises = [...exercises];
    const [draggedItem] = newExercises.splice(draggedIdx, 1);
    newExercises.splice(targetIdx, 0, draggedItem);
    setExercises(newExercises);
  };

  const handleDragEnd = () => {
    setDraggedExercise(null);
  };

  const handleSavePlan = () => {
    toast.success("Plan saved and synced to athlete's app!");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-3 border-b">
          <DialogTitle>Custom Plan Editor</DialogTitle>
          <DialogDescription>
            Design and customize rehabilitation plan for {patientName}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex">
          {/* Exercise Library Sidebar */}
          <div className="w-1/3 border-r bg-slate-50 p-4">
            <div className="mb-3">
              <h3 className="text-sm text-slate-700 mb-2">Exercise Library</h3>
              <p className="text-xs text-slate-500">Drag or click to add exercises</p>
            </div>
            <ScrollArea className="h-[calc(90vh-180px)]">
              <div className="space-y-2">
                {exerciseLibrary.map((exercise, idx) => (
                  <Card
                    key={idx}
                    className="cursor-pointer hover:border-teal-600 transition-colors"
                    onClick={() => handleAddExercise(exercise.name, exercise.category)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-slate-900">{exercise.name}</p>
                          <Badge variant="outline" className="text-xs mt-1">
                            {exercise.category}
                          </Badge>
                        </div>
                        <Plus className="size-4 text-teal-600" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Current Plan Editor */}
          <div className="flex-1 p-6">
            <div className="mb-3">
              <h3 className="text-sm text-slate-700 mb-1">Current Rehabilitation Plan</h3>
              <p className="text-xs text-slate-500">
                Drag to reorder • Edit values • Remove unwanted exercises
              </p>
            </div>

            <ScrollArea className="h-[calc(90vh-240px)]">
              <div className="space-y-3">
                {exercises.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className="size-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm">No exercises added yet</p>
                    <p className="text-slate-400 text-xs">Add exercises from the library</p>
                  </div>
                ) : (
                  exercises.map((exercise) => (
                    <Card
                      key={exercise.id}
                      draggable
                      onDragStart={() => handleDragStart(exercise.id)}
                      onDragOver={(e) => handleDragOver(e, exercise.id)}
                      onDragEnd={handleDragEnd}
                      className="cursor-move hover:border-teal-600 transition-colors"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <GripVertical className="size-5 text-slate-400 flex-shrink-0 mt-2 cursor-grab active:cursor-grabbing" />

                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="text-sm text-slate-900">{exercise.name}</p>
                                <Badge variant="outline" className="text-xs mt-1">
                                  {exercise.category}
                                </Badge>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveExercise(exercise.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              <div className="space-y-1">
                                <Label htmlFor={`sets-${exercise.id}`} className="text-xs">
                                  Sets
                                </Label>
                                <Input
                                  id={`sets-${exercise.id}`}
                                  type="number"
                                  value={exercise.sets}
                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                    handleUpdateExercise(
                                      exercise.id,
                                      "sets",
                                      parseInt(e.target.value) || 0
                                    )
                                  }
                                  className="h-8 text-sm"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor={`reps-${exercise.id}`} className="text-xs">
                                  Reps
                                </Label>
                                <Input
                                  id={`reps-${exercise.id}`}
                                  type="number"
                                  value={exercise.reps}
                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                    handleUpdateExercise(
                                      exercise.id,
                                      "reps",
                                      parseInt(e.target.value) || 0
                                    )
                                  }
                                  className="h-8 text-sm"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor={`resistance-${exercise.id}`} className="text-xs">
                                  Resistance
                                </Label>
                                <Select
                                  value={exercise.resistance}
                                  onValueChange={(value: string) =>
                                    handleUpdateExercise(exercise.id, "resistance", value)
                                  }
                                >
                                  <SelectTrigger
                                    id={`resistance-${exercise.id}`}
                                    className="h-8 text-sm"
                                  >
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Bodyweight">Bodyweight</SelectItem>
                                    <SelectItem value="Light Band">Light Band</SelectItem>
                                    <SelectItem value="Medium Band">Medium Band</SelectItem>
                                    <SelectItem value="Heavy Band">Heavy Band</SelectItem>
                                    <SelectItem value="5 lbs">5 lbs</SelectItem>
                                    <SelectItem value="10 lbs">10 lbs</SelectItem>
                                    <SelectItem value="15 lbs">15 lbs</SelectItem>
                                    <SelectItem value="20 lbs">20 lbs</SelectItem>
                                    <SelectItem value="N/A">N/A</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </ScrollArea>

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                <X className="size-4 mr-2" />
                Cancel
              </Button>
              <Button
                onClick={handleSavePlan}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                disabled={exercises.length === 0}
              >
                <Save className="size-4 mr-2" />
                Save & Sync to Athlete App
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
