import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import {
  MessageSquare,
  Plus,
  Pencil,
  Trash2,
  Lock,
  Calendar,
  Smile,
  Zap,
  ThumbsUp,
  Heart,
  Target,
  TrendingUp,
  Cloud,
  Frown,
  Sparkles,
  Coffee,
} from "lucide-react";
import { toast } from "sonner";

type MoodType =
  | "Happy"
  | "Motivated"
  | "Proud"
  | "Grateful"
  | "Focused"
  | "Determined"
  | "Sad"
  | "Frustrated"
  | "Inspired"
  | "Tired";

interface Thought {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood: MoodType;
  badgeColor: string;
  cardGradient: string;
  dotColor: string;
}

interface ThoughtsProps {
  userName?: string;
  isRecovering?: boolean;
}

export function Thoughts({ userName = "Athlete", isRecovering = false }: ThoughtsProps) {
  // Mood configuration with colors and icons
  const moodConfig: Record<
    MoodType,
    { icon: any; badgeColor: string; cardGradient: string; dotColor: string }
  > = {
    Happy: {
      icon: Smile,
      badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-300",
      cardGradient: "from-yellow-50 to-orange-50 border-yellow-300",
      dotColor: "#facc15",
    },
    Motivated: {
      icon: Zap,
      badgeColor: "bg-purple-100 text-purple-700 border-purple-300",
      cardGradient: "from-purple-50 to-pink-50 border-purple-300",
      dotColor: "#c084fc",
    },
    Proud: {
      icon: ThumbsUp,
      badgeColor: "bg-green-100 text-green-700 border-green-300",
      cardGradient: "from-green-50 to-emerald-50 border-green-300",
      dotColor: "#4ade80",
    },
    Grateful: {
      icon: Heart,
      badgeColor: "bg-pink-100 text-pink-700 border-pink-300",
      cardGradient: "from-pink-50 to-rose-50 border-pink-300",
      dotColor: "#f472b6",
    },
    Focused: {
      icon: Target,
      badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
      cardGradient: "from-blue-50 to-cyan-50 border-blue-300",
      dotColor: "#60a5fa",
    },
    Determined: {
      icon: TrendingUp,
      badgeColor: "bg-teal-100 text-teal-700 border-teal-300",
      cardGradient: "from-teal-50 to-cyan-50 border-teal-300",
      dotColor: "#2dd4bf",
    },
    Sad: {
      icon: Cloud,
      badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
      cardGradient: "from-slate-50 to-gray-50 border-slate-300",
      dotColor: "#94a3b8",
    },
    Frustrated: {
      icon: Frown,
      badgeColor: "bg-orange-100 text-orange-700 border-orange-300",
      cardGradient: "from-orange-50 to-amber-50 border-orange-300",
      dotColor: "#fb923c",
    },
    Inspired: {
      icon: Sparkles,
      badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-300",
      cardGradient: "from-indigo-50 to-violet-50 border-indigo-300",
      dotColor: "#818cf8",
    },
    Tired: {
      icon: Coffee,
      badgeColor: "bg-amber-100 text-amber-700 border-amber-300",
      cardGradient: "from-amber-50 to-yellow-50 border-amber-300",
      dotColor: "#fbbf24",
    },
  };

  // Sample data based on user type
  // Sample data based on user type
  const [thoughts, setThoughts] = useState<Thought[]>(
    isRecovering
      ? [
          {
            id: "1",
            title: "Breakthrough moment!",
            content:
              "Finally nailed that technique I've been working on for weeks during PT. My knee flexion reached 120° today! Feeling so accomplished and grateful for the progress.",
            date: "2025-11-01",
            time: "3:45 PM",
            mood: "Proud",
            badgeColor: "bg-green-100 text-green-700 border-green-300",
            cardGradient: "from-green-50 to-emerald-50 border-green-300",
            dotColor: "#4ade80",
          },
          {
            id: "2",
            title: "Tough day at rehab",
            content:
              "Nothing seemed to go right today during my exercises. My knee felt stiff and I couldn't complete all my reps. Need to remember that setbacks are part of recovery.",
            date: "2025-11-02",
            time: "6:00 PM",
            mood: "Frustrated",
            badgeColor: "bg-orange-100 text-orange-700 border-orange-300",
            cardGradient: "from-orange-50 to-amber-50 border-orange-300",
            dotColor: "#fb923c",
          },
          {
            id: "3",
            title: "Working on mobility",
            content:
              "Started incorporating more stretching into my rehab routine. Physical therapist mentioned it could really help accelerate my recovery and prevent future issues.",
            date: "2025-11-03",
            time: "4:15 PM",
            mood: "Focused",
            badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
            cardGradient: "from-blue-50 to-cyan-50 border-blue-300",
            dotColor: "#60a5fa",
          },
          {
            id: "4",
            title: "Morning motivation boost",
            content:
              "Woke up with so much energy and determination! Ready to crush today's PT session and push through my strengthening exercises. Progress is happening!",
            date: "2025-11-04",
            time: "7:30 AM",
            mood: "Motivated",
            badgeColor: "bg-purple-100 text-purple-700 border-purple-300",
            cardGradient: "from-purple-50 to-pink-50 border-purple-300",
            dotColor: "#c084fc",
          },
          {
            id: "5",
            title: "First training session",
            content:
              "Felt really good today! My jumps are getting stronger and I'm noticing better form in my landings. Recovery is working!",
            date: "2025-11-05",
            time: "2:30 PM",
            mood: "Happy",
            badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-300",
            cardGradient: "from-yellow-50 to-orange-50 border-yellow-300",
            dotColor: "#facc15",
          },
          {
            id: "6",
            title: "Grateful for my support team",
            content:
              "My PT, family, and friends have been so supportive through my recovery journey. Couldn't do this without them. Their encouragement means everything.",
            date: "2025-11-06",
            time: "5:15 PM",
            mood: "Grateful",
            badgeColor: "bg-pink-100 text-pink-700 border-pink-300",
            cardGradient: "from-pink-50 to-rose-50 border-pink-300",
            dotColor: "#f472b6",
          },
          {
            id: "7",
            title: "Long day of physical therapy",
            content:
              "Exhausted after today's intensive PT session. My body needs rest but I know it's all part of the healing process. Recovery takes time.",
            date: "2025-11-07",
            time: "8:00 PM",
            mood: "Tired",
            badgeColor: "bg-amber-100 text-amber-700 border-amber-300",
            cardGradient: "from-amber-50 to-yellow-50 border-amber-300",
            dotColor: "#fbbf24",
          },
          {
            id: "8",
            title: "New recovery goals set",
            content:
              "Met with my PT and set clear objectives for the next phase of recovery. Feeling focused and ready to achieve these milestones!",
            date: "2025-11-08",
            time: "2:00 PM",
            mood: "Determined",
            badgeColor: "bg-teal-100 text-teal-700 border-teal-300",
            cardGradient: "from-teal-50 to-cyan-50 border-teal-300",
            dotColor: "#2dd4bf",
          },
          {
            id: "9",
            title: "Watched inspirational documentary",
            content:
              "Saw a film about athletes overcoming injuries. Really connected with their stories and felt inspired. I can do this too!",
            date: "2025-11-09",
            time: "9:30 PM",
            mood: "Inspired",
            badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-300",
            cardGradient: "from-indigo-50 to-violet-50 border-indigo-300",
            dotColor: "#818cf8",
          },
          {
            id: "10",
            title: "Missing competition",
            content:
              "Feeling down today. It's hard watching from the sidelines while my team competes. But I know I'm getting stronger every day.",
            date: "2025-11-10",
            time: "4:30 PM",
            mood: "Sad",
            badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
            cardGradient: "from-slate-50 to-gray-50 border-slate-300",
            dotColor: "#94a3b8",
          },
          {
            id: "11",
            title: "Best PT session in weeks!",
            content:
              "Everything clicked today. My knee felt strong, movements were smooth, pain-free throughout. This is real progress! So proud of how far I've come.",
            date: "2025-11-11",
            time: "3:00 PM",
            mood: "Happy",
            badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-300",
            cardGradient: "from-yellow-50 to-orange-50 border-yellow-300",
            dotColor: "#facc15",
          },
          {
            id: "12",
            title: "Mental game getting stronger",
            content:
              "Practiced visualization techniques today. Feeling mentally prepared for returning to competition. Mind and body healing together.",
            date: "2025-11-12",
            time: "11:00 AM",
            mood: "Focused",
            badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
            cardGradient: "from-blue-50 to-cyan-50 border-blue-300",
            dotColor: "#60a5fa",
          },
          {
            id: "13",
            title: "Hit a new milestone!",
            content:
              "Completed all exercises without any pain. PT was impressed with my progress. So proud of myself and the dedication I've shown!",
            date: "2025-11-13",
            time: "4:00 PM",
            mood: "Proud",
            badgeColor: "bg-green-100 text-green-700 border-green-300",
            cardGradient: "from-green-50 to-emerald-50 border-green-300",
            dotColor: "#4ade80",
          },
        ]
      : [
          {
            id: "1",
            title: "Breakthrough moment!",
            content:
              "Finally nailed that technique I've been working on for weeks. Feeling so accomplished!",
            date: "2025-11-01",
            time: "3:45 PM",
            mood: "Proud",
            badgeColor: "bg-green-100 text-green-700 border-green-300",
            cardGradient: "from-green-50 to-emerald-50 border-green-300",
            dotColor: "#4ade80",
          },
          {
            id: "2",
            title: "Tough day at practice",
            content:
              "Nothing seemed to go right today. My timing was off and I felt clumsy. Need to shake this off.",
            date: "2025-11-02",
            time: "6:00 PM",
            mood: "Frustrated",
            badgeColor: "bg-orange-100 text-orange-700 border-orange-300",
            cardGradient: "from-orange-50 to-amber-50 border-orange-300",
            dotColor: "#fb923c",
          },
          {
            id: "3",
            title: "Working on flexibility",
            content:
              "Started incorporating more stretching into my routine. Coach mentioned it could help with my injury prevention.",
            date: "2025-11-03",
            time: "4:15 PM",
            mood: "Focused",
            badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
            cardGradient: "from-blue-50 to-cyan-50 border-blue-300",
            dotColor: "#60a5fa",
          },
          {
            id: "4",
            title: "Morning motivation",
            content:
              "Woke up with so much energy! Ready to crush today's workout and push my limits.",
            date: "2025-11-04",
            time: "7:30 AM",
            mood: "Motivated",
            badgeColor: "bg-purple-100 text-purple-700 border-purple-300",
            cardGradient: "from-purple-50 to-pink-50 border-purple-300",
            dotColor: "#c084fc",
          },
          {
            id: "5",
            title: "First training session",
            content:
              "Felt really good today! My jumps are getting stronger and I'm noticing better form in my landings.",
            date: "2025-11-05",
            time: "2:30 PM",
            mood: "Happy",
            badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-300",
            cardGradient: "from-yellow-50 to-orange-50 border-yellow-300",
            dotColor: "#facc15",
          },
          {
            id: "6",
            title: "Grateful for my team",
            content: "My teammates have been so supportive. Couldn't do this without them.",
            date: "2025-11-06",
            time: "5:15 PM",
            mood: "Grateful",
            badgeColor: "bg-pink-100 text-pink-700 border-pink-300",
            cardGradient: "from-pink-50 to-rose-50 border-pink-300",
            dotColor: "#f472b6",
          },
          {
            id: "7",
            title: "Long day of training",
            content:
              "Exhausted after today's intense session. My body needs rest but I know it's all part of the process.",
            date: "2025-11-07",
            time: "8:00 PM",
            mood: "Tired",
            badgeColor: "bg-amber-100 text-amber-700 border-amber-300",
            cardGradient: "from-amber-50 to-yellow-50 border-amber-300",
            dotColor: "#fbbf24",
          },
          {
            id: "8",
            title: "New goals set",
            content:
              "Met with coach and set clear objectives for the next phase. Feeling focused and ready.",
            date: "2025-11-08",
            time: "2:00 PM",
            mood: "Determined",
            badgeColor: "bg-teal-100 text-teal-700 border-teal-300",
            cardGradient: "from-teal-50 to-cyan-50 border-teal-300",
            dotColor: "#2dd4bf",
          },
          {
            id: "9",
            title: "Watched inspirational documentary",
            content:
              "Saw a film about athletes overcoming challenges. Really connected with their stories and felt inspired.",
            date: "2025-11-09",
            time: "9:30 PM",
            mood: "Inspired",
            badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-300",
            cardGradient: "from-indigo-50 to-violet-50 border-indigo-300",
            dotColor: "#818cf8",
          },
          {
            id: "10",
            title: "Feeling down today",
            content:
              "Having an off day. Sometimes it's hard to stay motivated, but I know tomorrow will be better.",
            date: "2025-11-10",
            time: "4:30 PM",
            mood: "Sad",
            badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
            cardGradient: "from-slate-50 to-gray-50 border-slate-300",
            dotColor: "#94a3b8",
          },
          {
            id: "11",
            title: "Best practice in weeks!",
            content:
              "Everything clicked today. Movements were smooth and I felt in the zone. This is real progress!",
            date: "2025-11-11",
            time: "3:00 PM",
            mood: "Happy",
            badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-300",
            cardGradient: "from-yellow-50 to-orange-50 border-yellow-300",
            dotColor: "#facc15",
          },
          {
            id: "12",
            title: "Mental game strong",
            content:
              "Practiced visualization techniques today. Feeling mentally prepared for competition.",
            date: "2025-11-12",
            time: "11:00 AM",
            mood: "Focused",
            badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
            cardGradient: "from-blue-50 to-cyan-50 border-blue-300",
            dotColor: "#60a5fa",
          },
          {
            id: "13",
            title: "Hit a new milestone!",
            content:
              "Completed my personal best today! Coach was impressed with my progress. So proud of myself!",
            date: "2025-11-13",
            time: "4:00 PM",
            mood: "Proud",
            badgeColor: "bg-green-100 text-green-700 border-green-300",
            cardGradient: "from-green-50 to-emerald-50 border-green-300",
            dotColor: "#4ade80",
          },
        ]
  );
  const [isAddingThought, setIsAddingThought] = useState(false);
  const [editingThought, setEditingThought] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<MoodType>("Happy");
  const [newThought, setNewThought] = useState({ title: "", content: "" });
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Calculate mood statistics
  const getMoodCounts = () => {
    const counts: Record<MoodType, number> = {
      Happy: 0,
      Motivated: 0,
      Proud: 0,
      Grateful: 0,
      Focused: 0,
      Determined: 0,
      Sad: 0,
      Frustrated: 0,
      Inspired: 0,
      Tired: 0,
    };
    thoughts.forEach((t) => counts[t.mood]++);
    return counts;
  };

  const getMostCommonMood = () => {
    const counts = getMoodCounts();
    return Object.entries(counts).reduce((a, b) => (a[1] > b[1] ? a : b))[0] as MoodType;
  };

  const handleAddThought = () => {
    if (!newThought.title.trim() || !newThought.content.trim()) {
      toast.error("Please fill in both title and content");
      return;
    }

    const now = new Date();
    const config = moodConfig[selectedMood];
    const thought: Thought = {
      id: Date.now().toString(),
      title: newThought.title,
      content: newThought.content,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      mood: selectedMood,
      badgeColor: config.badgeColor,
      cardGradient: config.cardGradient,
      dotColor: config.dotColor,
    };

    setThoughts([thought, ...thoughts]);
    setNewThought({ title: "", content: "" });
    setSelectedMood("Happy");
    setIsAddingThought(false);
    toast.success("Thought added successfully! 🎉");
  };

  const handleEditThought = (id: string) => {
    const thought = thoughts.find((t) => t.id === id);
    if (thought) {
      setNewThought({ title: thought.title, content: thought.content });
      setSelectedMood(thought.mood);
      setEditingThought(id);
      setIsAddingThought(true);
    }
  };

  const handleUpdateThought = () => {
    if (!newThought.title.trim() || !newThought.content.trim()) {
      toast.error("Please fill in both title and content");
      return;
    }

    const config = moodConfig[selectedMood];
    setThoughts(
      thoughts.map((t) =>
        t.id === editingThought
          ? {
              ...t,
              title: newThought.title,
              content: newThought.content,
              mood: selectedMood,
              badgeColor: config.badgeColor,
              cardGradient: config.cardGradient,
              dotColor: config.dotColor,
            }
          : t
      )
    );
    setNewThought({ title: "", content: "" });
    setSelectedMood("Happy");
    setIsAddingThought(false);
    setEditingThought(null);
    toast.success("Thought updated! ✨");
  };

  const handleDeleteThought = (id: string) => {
    setThoughts(thoughts.filter((t) => t.id !== id));
    toast.success("Thought deleted");
  };

  const handleCancel = () => {
    setIsAddingThought(false);
    setEditingThought(null);
    setSelectedMood("Happy");
    setNewThought({ title: "", content: "" });
  };

  // Calendar helper functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getThoughtsForDate = (dateStr: string) => {
    return thoughts.filter((t) => t.date === dateStr);
  };

  const formatDateForDisplay = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
        2,
        "0"
      )}`;
      const dayThoughts = getThoughtsForDate(dateStr);
      const hasThoughts = dayThoughts.length > 0;
      const isSelected = selectedDate === dateStr;

      days.push(
        <button
          key={day}
          onClick={() => hasThoughts && setSelectedDate(isSelected ? null : dateStr)}
          disabled={!hasThoughts}
          className={`
            aspect-square rounded-3xl text-xl font-bold
            flex items-center justify-center relative
            transition-all duration-150
            ${
              hasThoughts
                ? "text-white cursor-pointer hover:opacity-90"
                : "bg-white text-slate-300 border border-slate-200 cursor-not-allowed"
            }
            ${isSelected ? "ring-2 ring-offset-2 ring-teal-500" : ""}
          `}
          style={hasThoughts ? { backgroundColor: dayThoughts[0].dotColor } : {}}
        >
          {day}
          {dayThoughts.length > 1 && (
            <span className="absolute top-1 right-1 bg-white text-slate-800 rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
              {dayThoughts.length}
            </span>
          )}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="pb-24 px-4 sm:px-6 lg:px-8">
      {/* PIN Security Badge */}
      <div className="mb-4 pt-6 flex items-center gap-2 text-teal-700">
        <Lock className="size-4" />
        <p className="text-sm font-medium">Your thoughts are protected with PIN security</p>
      </div>

      {/* My Thoughts Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
              <MessageSquare className="size-6 text-teal-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">My Thoughts</h2>
              <p className="text-sm text-slate-600">
                {isRecovering
                  ? "Express yourself and track your journey"
                  : "Express yourself and track your journey"}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowCalendar(true)}
              variant="outline"
              className="border-blue-300 text-blue-600 hover:bg-blue-50"
            >
              <Calendar className="size-4" />
            </Button>
            {!isAddingThought && (
              <Button
                onClick={() => setIsAddingThought(true)}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
              >
                <Plus className="size-4 mr-2" />
                Add
              </Button>
            )}
          </div>
        </div>

        {/* Mood Journey Statistics */}
        {thoughts.length > 0 && (
          <Card className="mb-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
                  <Sparkles className="size-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">Your Mood Journey 💫</h3>
                  <p className="text-sm text-slate-600">
                    You've shared {thoughts.length} {thoughts.length === 1 ? "thought" : "thoughts"}{" "}
                    so far • Most common mood: {getMostCommonMood()}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(moodConfig) as MoodType[]).map((mood) => {
                  const count = getMoodCounts()[mood];
                  if (count === 0) return null;
                  const Icon = moodConfig[mood].icon;
                  return (
                    <Badge
                      key={mood}
                      className={`${moodConfig[mood].badgeColor} border flex items-center gap-1.5 px-3 py-1`}
                    >
                      <Icon className="size-3.5" />
                      {mood} ({count})
                    </Badge>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add/Edit Thought Form */}
        {isAddingThought && (
          <Card className="mb-4 border-2 border-teal-200">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>How are you feeling?</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(moodConfig) as MoodType[]).map((mood) => {
                      const Icon = moodConfig[mood].icon;
                      const isSelected = selectedMood === mood;
                      return (
                        <button
                          key={mood}
                          onClick={() => setSelectedMood(mood)}
                          className={`
                            flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all
                            ${
                              isSelected
                                ? `${moodConfig[mood].badgeColor} border-current shadow-md scale-105`
                                : "bg-white border-slate-200 hover:border-slate-300"
                            }
                          `}
                        >
                          <Icon className="size-5" />
                          <span className="font-medium">{mood}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thought-title">Title</Label>
                  <Input
                    id="thought-title"
                    placeholder="e.g., Today's training session"
                    value={newThought.title}
                    onChange={(e) => setNewThought({ ...newThought, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thought-content">Your Thoughts</Label>
                  <Textarea
                    id="thought-content"
                    placeholder={
                      isRecovering
                        ? "How did you feel? What did you learn? Any challenges or wins?"
                        : "How did you feel? What did you learn? Any challenges or wins?"
                    }
                    value={newThought.content}
                    onChange={(e) => setNewThought({ ...newThought, content: e.target.value })}
                    rows={5}
                    className="resize-none"
                  />
                  <p className="text-xs text-slate-500">
                    Express yourself freely - this is your safe space
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={editingThought ? handleUpdateThought : handleAddThought}
                    className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    ✓ Save Thought
                  </Button>
                  <Button onClick={handleCancel} variant="outline" className="flex-1">
                    ✕ Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Thoughts List */}
        <div className="space-y-4">
          {thoughts.length === 0 ? (
            <Card className="border-2 border-slate-200">
              <CardContent className="pt-6 text-center py-12">
                <MessageSquare className="size-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600 mb-2">No thoughts yet</p>
                <p className="text-sm text-slate-500">
                  {isRecovering
                    ? "Start documenting your recovery journey and celebrate your progress"
                    : "Start sharing your training reflections"}
                </p>
              </CardContent>
            </Card>
          ) : (
            thoughts.map((thought) => {
              const Icon = moodConfig[thought.mood].icon;
              return (
                <Card
                  key={thought.id}
                  className={`border-2 bg-gradient-to-br ${thought.cardGradient} hover:shadow-lg transition-all`}
                >
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <Badge
                            className={`${thought.badgeColor} border mb-2 flex items-center gap-1.5 w-fit`}
                          >
                            <Icon className="size-3.5" />
                            {thought.mood}
                          </Badge>
                          <h3 className="font-semibold text-slate-900 text-lg">{thought.title}</h3>
                          <p className="text-sm text-slate-500">
                            {formatDateForDisplay(thought.date)} at {thought.time}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditThought(thought.id)}
                            className="p-2 text-teal-600 hover:bg-teal-100 rounded-lg transition-colors"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteThought(thought.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{thought.content}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>

      {/* Calendar Dialog */}
      <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold flex items-center gap-2">
              Mood Calendar 📅
            </DialogTitle>
            <p className="text-sm text-slate-600 mt-1">View your emotional journey over time</p>
          </DialogHeader>

          <div className="mt-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-8">
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl w-14 h-14 p-0"
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
                }
              >
                ←
              </Button>
              <h3 className="text-xl font-semibold">
                {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </h3>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl w-14 h-14 p-0"
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
                }
              >
                →
              </Button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2.5 mb-6">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-base font-medium text-slate-500 pb-3">
                  {day}
                </div>
              ))}
              {renderCalendar()}
            </div>

            {/* Selected Date Details */}
            {selectedDate && (
              <div className="mt-6 space-y-3">
                <h4 className="font-semibold text-lg">{formatDateForDisplay(selectedDate)}</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {getThoughtsForDate(selectedDate).map((thought) => {
                    const Icon = moodConfig[thought.mood].icon;
                    return (
                      <Card key={thought.id} className={`border-2 ${thought.cardGradient}`}>
                        <CardContent className="pt-4 pb-4">
                          <div className="flex items-start gap-3">
                            <Badge
                              className={`${thought.badgeColor} border flex items-center gap-1.5`}
                            >
                              <Icon className="size-3" />
                              {thought.mood}
                            </Badge>
                            <div className="flex-1">
                              <p className="text-xs text-slate-500 mb-1">{thought.time}</p>
                              <h5 className="font-semibold text-sm mb-1">{thought.title}</h5>
                              <p className="text-sm text-slate-700 line-clamp-2">
                                {thought.content}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mood Legend */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm font-medium text-slate-700 mb-4">Mood Colors:</p>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {(["Happy", "Motivated", "Proud", "Grateful", "Focused"] as MoodType[]).map(
                    (mood) => (
                      <div key={mood} className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: moodConfig[mood].dotColor }}
                        />
                        <span className="text-sm text-slate-700">{mood}</span>
                      </div>
                    )
                  )}
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {(["Determined", "Sad", "Frustrated", "Inspired", "Tired"] as MoodType[]).map(
                    (mood) => (
                      <div key={mood} className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: moodConfig[mood].dotColor }}
                        />
                        <span className="text-sm text-slate-700">{mood}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
