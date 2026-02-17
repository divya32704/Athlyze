import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { AthleteDetailSheet } from "./AthleteDetailSheet";
import { SendMessageSheet } from "./SendMessageSheet";
import {
  Users,
  UserPlus,
  Search,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Trophy,
  TrendingUp,
  TrendingDown,
  Mail,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import { getConnectedAthletes } from "../lib/connections";

interface CoachAthletesProps {
  isFirstTime?: boolean;
  onInviteAthletes?: () => void;
  coachId?: string;
  coachName?: string;
}

type FilterMode = "all" | "active" | "attention";

export function CoachAthletes({
  isFirstTime = true,
  onInviteAthletes,
  coachId,
  coachName,
}: CoachAthletesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [isAthleteDetailOpen, setIsAthleteDetailOpen] = useState(false);
  const [isMessageSheetOpen, setIsMessageSheetOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState<any>(null);
  const [realAthletes, setRealAthletes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Load connected athletes from Firestore
  useEffect(() => {
    const loadAthletes = async () => {
      if (!coachId) {
        setLoading(false);
        return;
      }

      try {
        console.log("📝 Loading athletes for coach:", coachId);
        const athletes = await getConnectedAthletes(coachId);
        console.log("✅ Loaded athletes:", athletes);
        setRealAthletes(athletes);
      } catch (error) {
        console.error("❌ Error loading athletes:", error);
        toast.error("Failed to load athletes");
      } finally {
        setLoading(false);
      }
    };

    loadAthletes();
  }, [coachId]);

  // Empty state for first-time coaches or no athletes
  const hasAthletes = realAthletes.length > 0;

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText("https://athlyze.app/invite/coach-luis-enrique");
      toast.success("Invite link copied to clipboard!");
    } catch (error) {
      // Fallback for when clipboard API is blocked
      const textArea = document.createElement("textarea");
      textArea.value = "https://athlyze.app/invite/coach-luis-enrique";
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        toast.success("Invite link copied to clipboard!");
      } catch (err) {
        toast.error("Unable to copy link. Please copy it manually.");
      }
      document.body.removeChild(textArea);
    }
  };

  const handleInvite = () => {
    if (inviteEmail) {
      toast.success(`Invitation sent to ${inviteEmail}`);
      setInviteEmail("");
      setShowInviteForm(false);
    }
  };

  const athletes = [
    {
      id: "0",
      name: "Binit Karki",
      initials: "BK",
      email: "binit.k@example.com",
      status: "attention" as const,
      riskScore: 72,
      trend: "stable" as const,
      streak: 6,
      lastActivity: "15h ago",
      sport: "Track & Field",
      flaggedVideos: 1,
      color: "bg-red-600",
    },
    {
      id: "1",
      name: "Nishu Patel",
      initials: "NP",
      email: "nishu.p@example.com",
      status: "active" as const,
      riskScore: 52,
      trend: "improving" as const,
      streak: 14,
      lastActivity: "12 minutes ago",
      sport: "Basketball",
      flaggedVideos: 0,
      color: "bg-teal-600",
    },
    {
      id: "2",
      name: "Maria Jackson",
      initials: "MJ",
      email: "maria.j@example.com",
      status: "active" as const,
      riskScore: 45,
      trend: "improving" as const,
      streak: 28,
      lastActivity: "1 hour ago",
      sport: "Soccer",
      flaggedVideos: 0,
      color: "bg-green-600",
    },
    {
      id: "3",
      name: "Tyler Chen",
      initials: "TC",
      email: "tyler.c@example.com",
      status: "attention" as const,
      riskScore: 68,
      trend: "stable" as const,
      streak: 9,
      lastActivity: "2 hours ago",
      sport: "Track & Field",
      flaggedVideos: 2,
      color: "bg-amber-600",
    },
    {
      id: "4",
      name: "Sarah Kim",
      initials: "SK",
      email: "sarah.k@example.com",
      status: "concern" as const,
      riskScore: 78,
      trend: "declining" as const,
      streak: 5,
      lastActivity: "5 hours ago",
      sport: "Volleyball",
      flaggedVideos: 3,
      color: "bg-red-600",
    },
    {
      id: "5",
      name: "Jordan Lee",
      initials: "JL",
      email: "jordan.l@example.com",
      status: "active" as const,
      riskScore: 58,
      trend: "improving" as const,
      streak: 19,
      lastActivity: "4 hours ago",
      sport: "Soccer",
      flaggedVideos: 1,
      color: "bg-purple-600",
    },
    {
      id: "6",
      name: "Alex Rodriguez",
      initials: "AR",
      email: "alex.r@example.com",
      status: "active" as const,
      riskScore: 52,
      trend: "improving" as const,
      streak: 5,
      lastActivity: "1 day ago",
      sport: "Baseball",
      flaggedVideos: 1,
      color: "bg-blue-600",
    },
  ];

  // Transform real athletes to match the component's expected format
  const transformedAthletes = realAthletes.map((athlete, index) => {
    const initials =
      athlete.name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() || "??";

    const colors = [
      "bg-red-600",
      "bg-green-600",
      "bg-teal-600",
      "bg-purple-600",
      "bg-blue-600",
      "bg-amber-600",
    ];

    // Map known athletes to their dashboard data
    const athleteDataMap: Record<string, any> = {
      "Binit Karki": {
        status: "attention" as const,
        riskScore: 72,
        trend: "stable" as const,
        streak: 6,
        lastActivity: "15h ago",
        sport: "Track & Field",
        flaggedVideos: 1,
        color: "bg-red-600",
      },
      "Nishu Patel": {
        status: "active" as const,
        riskScore: 52,
        trend: "improving" as const,
        streak: 14,
        lastActivity: "12 minutes ago",
        sport: "Basketball",
        flaggedVideos: 0,
        color: "bg-teal-600",
      },
      "Maria Jackson": {
        status: "active" as const,
        riskScore: 45,
        trend: "improving" as const,
        streak: 28,
        lastActivity: "1 hour ago",
        sport: "Soccer",
        flaggedVideos: 0,
        color: "bg-green-600",
      },
      "Tyler Chen": {
        status: "attention" as const,
        riskScore: 68,
        trend: "stable" as const,
        streak: 9,
        lastActivity: "2 hours ago",
        sport: "Track & Field",
        flaggedVideos: 2,
        color: "bg-amber-600",
      },
      "Sarah Kim": {
        status: "concern" as const,
        riskScore: 78,
        trend: "declining" as const,
        streak: 5,
        lastActivity: "5 hours ago",
        sport: "Volleyball",
        flaggedVideos: 3,
        color: "bg-red-600",
      },
      "Jordan Lee": {
        status: "active" as const,
        riskScore: 58,
        trend: "improving" as const,
        streak: 19,
        lastActivity: "4 hours ago",
        sport: "Soccer",
        flaggedVideos: 1,
        color: "bg-purple-600",
      },
      "Alex Rodriguez": {
        status: "active" as const,
        riskScore: 52,
        trend: "improving" as const,
        streak: 5,
        lastActivity: "1 day ago",
        sport: "Baseball",
        flaggedVideos: 1,
        color: "bg-blue-600",
      },
    };

    const knownData = athleteDataMap[athlete.name];

    if (knownData) {
      return {
        id: athlete.id,
        name: athlete.name,
        initials,
        email: athlete.email,
        ...knownData,
      };
    }

    return {
      id: athlete.id,
      name: athlete.name,
      initials,
      email: athlete.email,
      status: "active" as const,
      riskScore: 50,
      trend: "stable" as const,
      streak: 0,
      lastActivity: athlete.lastActive || "Never",
      sport: "Unknown",
      flaggedVideos: 0,
      color: colors[index % colors.length],
    };
  });

  // Always use mock athletes for demo purposes
  // If we have real athletes, merge them with mock data (prefer real data for matching names)
  const athleteNames = new Set(transformedAthletes.map((a) => a.name));
  const mockAthletesNotInReal = athletes.filter((a) => !athleteNames.has(a.name));
  const combinedAthletes = hasAthletes
    ? [...transformedAthletes, ...mockAthletesNotInReal]
    : athletes;

  // Display combined athletes
  const displayAthletes = combinedAthletes;

  // Empty state check - only show if no athletes at all (not even mock data)
  if (!hasAthletes && !loading && athletes.length === 0) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">My Athletes</h1>
          <p className="text-slate-600">Manage and monitor your team members</p>
        </div>

        {/* Invite Athletes Section - Always show */}
        <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-teal-900">Invite Your First Athletes</CardTitle>
                <CardDescription className="text-slate-700">
                  Start building your team
                </CardDescription>
              </div>
              <UserPlus className="size-6 text-teal-600" />
            </div>
          </CardHeader>
          <CardContent>
            <Button
              onClick={onInviteAthletes}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            >
              <Mail className="size-4 mr-2" />
              Invite Athletes
            </Button>
          </CardContent>
        </Card>

        {/* Empty State */}
        <Card className="border-2 border-dashed border-slate-300">
          <CardContent className="p-12 text-center">
            <div className="max-w-md mx-auto space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="size-10 text-purple-600" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-900">Your Team Starts Here</h3>
                <p className="text-slate-600 leading-relaxed">
                  Once athletes start joining your team, you'll be able to track all their activity,
                  monitor their progress, and provide personalized feedback to help prevent ACL
                  injuries.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                <p className="text-sm font-medium text-purple-900 mb-3">
                  When athletes join, you can:
                </p>
                <ul className="space-y-2 text-sm text-purple-800 text-left">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Monitor real-time risk scores and movement quality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Track training consistency and streaks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Get alerts for athletes who need attention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Trophy className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Provide targeted feedback on video uploads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Mail className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>View detailed activity history and analytics</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <p className="text-sm text-slate-500">
                  Use the invite options above to add your first athlete
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleViewAthlete = (athlete: any) => {
    setSelectedAthlete({
      id: athlete.id,
      name: athlete.name,
      initials: athlete.initials,
      riskScore: athlete.riskScore,
      trend: athlete.trend,
      streak: athlete.streak,
      totalVideos: 15,
      flaggedVideos: athlete.flaggedVideos,
      color: athlete.color.replace("bg-", ""),
    });
    setIsAthleteDetailOpen(true);
  };

  const handleSendMessage = () => {
    setIsAthleteDetailOpen(false);
    setIsMessageSheetOpen(true);
  };

  const handleMessageSent = () => {
    setMessageSent(true);
  };

  const filteredAthletes = displayAthletes.filter((athlete) => {
    // Apply search filter
    const matchesSearch =
      athlete.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      athlete.sport.toLowerCase().includes(searchQuery.toLowerCase());

    // Apply status filter
    let matchesFilter = true;
    if (filterMode === "active") {
      matchesFilter = athlete.status === "active";
    } else if (filterMode === "attention") {
      matchesFilter = athlete.status === "attention" || athlete.status === "concern";
    }

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<
      string,
      { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
    > = {
      active: { label: "Active", variant: "default" },
      attention: { label: "Needs Attention", variant: "secondary" },
      concern: { label: "High Concern", variant: "destructive" },
      pending: { label: "Pending", variant: "outline" },
    };
    const config = statusConfig[status] || statusConfig.active;
    return (
      <Badge variant={config.variant} className="text-xs">
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">My Athletes</h1>
        <p className="text-slate-600">Manage and monitor your team members</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="pt-4 pb-4 text-center">
            <Users className="size-6 text-teal-600 mx-auto mb-1" />
            <p className="text-2xl font-bold text-slate-900">
              {displayAthletes.filter((a) => a.status === "active").length}
            </p>
            <p className="text-xs text-slate-600">Active</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-amber-200">
          <CardContent className="pt-4 pb-4 text-center">
            <AlertCircle className="size-6 text-amber-600 mx-auto mb-1" />
            <p className="text-2xl font-bold text-amber-700">
              {
                displayAthletes.filter((a) => a.status === "attention" || a.status === "concern")
                  .length
              }
            </p>
            <p className="text-xs text-slate-600">Alerts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4 text-center">
            <UserPlus className="size-6 text-purple-600 mx-auto mb-1" />
            <p className="text-2xl font-bold text-slate-900">
              {displayAthletes.filter((a) => a.status === "pending").length}
            </p>
            <p className="text-xs text-slate-600">Pending</p>
          </CardContent>
        </Card>
      </div>

      {/* Invite Athletes Section */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-teal-900">Invite Athletes</CardTitle>
              <CardDescription className="text-slate-700">
                Add new members to your team
              </CardDescription>
            </div>
            <UserPlus className="size-6 text-teal-600" />
          </div>
        </CardHeader>
        <CardContent>
          <Button
            onClick={onInviteAthletes}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
          >
            <Mail className="size-4 mr-2" />
            Invite Athletes
          </Button>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <Input
          placeholder="Search athletes by name or sport..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilterMode("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            filterMode === "all"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          All Athletes ({displayAthletes.length})
        </button>
        <button
          onClick={() => setFilterMode("active")}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            filterMode === "active"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          Active ({displayAthletes.filter((a) => a.status === "active").length})
        </button>
        <button
          onClick={() => setFilterMode("attention")}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            filterMode === "attention"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          Needs Attention (
          {displayAthletes.filter((a) => a.status === "attention" || a.status === "concern").length}
          )
        </button>
      </div>

      {/* Athletes List */}
      <div className="space-y-3">
        {filteredAthletes.map((athlete) => (
          <Card
            key={athlete.id}
            className={`cursor-pointer hover:shadow-lg transition-shadow ${
              athlete.status === "concern"
                ? "border-2 border-red-200"
                : athlete.status === "attention"
                ? "border-2 border-amber-200"
                : ""
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Avatar className={`${athlete.color} w-12 h-12`}>
                  <AvatarFallback className="text-white font-semibold">
                    {athlete.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-900">{athlete.name}</h3>
                    {getStatusBadge(athlete.status)}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                    <span>{athlete.sport}</span>
                    <span>•</span>
                    <span>{athlete.email}</span>
                  </div>

                  {athlete.status !== "pending" && (
                    <>
                      <div className="flex items-center gap-4 text-sm mb-2">
                        <div className="flex items-center gap-1">
                          <span className="text-slate-600">Risk:</span>
                          <span
                            className={`font-semibold ${
                              athlete.riskScore < 60
                                ? "text-green-700"
                                : athlete.riskScore < 70
                                ? "text-amber-700"
                                : "text-red-700"
                            }`}
                          >
                            {athlete.riskScore}%
                          </span>
                          {athlete.trend === "improving" && (
                            <TrendingUp className="size-3 text-green-600" />
                          )}
                          {athlete.trend === "declining" && (
                            <TrendingDown className="size-3 text-red-600" />
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <Trophy className="size-3 text-slate-400" />
                          <span className="text-slate-600">{athlete.streak} days</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-slate-500">Last active: {athlete.lastActivity}</span>
                        {athlete.flaggedVideos > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-red-600 flex items-center gap-1 font-medium">
                              <AlertCircle className="size-3" />
                              {athlete.flaggedVideos} flagged video
                              {athlete.flaggedVideos > 1 ? "s" : ""}
                            </span>
                          </>
                        )}
                      </div>
                    </>
                  )}

                  {athlete.status === "pending" && (
                    <p className="text-sm text-slate-500">Invitation sent - waiting for response</p>
                  )}
                </div>

                <Button size="sm" variant="ghost" onClick={() => handleViewAthlete(athlete)}>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAthletes.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="size-12 text-slate-300 mx-auto mb-2" />
            <p className="text-slate-500">No athletes found matching your search</p>
          </CardContent>
        </Card>
      )}

      {/* Athlete Detail Sheet */}
      {selectedAthlete && (
        <AthleteDetailSheet
          isOpen={isAthleteDetailOpen}
          onClose={() => {
            setIsAthleteDetailOpen(false);
            setMessageSent(false);
          }}
          onSendMessage={handleSendMessage}
          feedbackSent={messageSent}
          athleteData={selectedAthlete}
        />
      )}

      {/* Send Message Sheet */}
      {selectedAthlete && (
        <SendMessageSheet
          isOpen={isMessageSheetOpen}
          onClose={() => setIsMessageSheetOpen(false)}
          onMessageSent={handleMessageSent}
          coachId={coachId || ""}
          coachName={coachName || ""}
          athleteId={selectedAthlete.id}
          athleteName={selectedAthlete.name}
          athleteInitials={selectedAthlete.initials}
        />
      )}
    </div>
  );
}
