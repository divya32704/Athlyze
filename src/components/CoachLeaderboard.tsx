import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Trophy, TrendingUp, TrendingDown, Medal, Award, Star, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface CoachLeaderboardProps {
  isFirstTime?: boolean;
}

type SortMode = "streak" | "risk" | "improvement";

export function CoachLeaderboard({ isFirstTime = true }: CoachLeaderboardProps) {
  // Empty state for first-time coaches
  const hasAthletes = !isFirstTime;
  const [sortMode, setSortMode] = useState<SortMode>("streak");

  const teamStats = [
    {
      id: 1,
      name: "Maria Jackson",
      initials: "MJ",
      streak: 28,
      riskScore: 45,
      improvement: 15,
      trending: "up" as const,
      color: "bg-green-600",
    },
    {
      id: 2,
      name: "Jordan Lee",
      initials: "JL",
      streak: 19,
      riskScore: 58,
      improvement: 8,
      trending: "up" as const,
      color: "bg-purple-600",
    },
    {
      id: 3,
      name: "Nishu Patel",
      initials: "NP",
      streak: 14,
      riskScore: 52,
      improvement: 10,
      trending: "up" as const,
      color: "bg-teal-600",
    },
    {
      id: 4,
      name: "Tyler Chen",
      initials: "TC",
      streak: 9,
      riskScore: 68,
      improvement: -2,
      trending: "down" as const,
      color: "bg-amber-600",
    },
    {
      id: 5,
      name: "Binit Karki",
      initials: "BK",
      streak: 6,
      riskScore: 72,
      improvement: 0,
      trending: "stable" as const,
      color: "bg-red-600",
    },
    {
      id: 6,
      name: "Sarah Kim",
      initials: "SK",
      streak: 5,
      riskScore: 78,
      improvement: -5,
      trending: "down" as const,
      color: "bg-red-600",
    },
    {
      id: 7,
      name: "Alex Rodriguez",
      initials: "AR",
      streak: 5,
      riskScore: 52,
      improvement: 6,
      trending: "up" as const,
      color: "bg-blue-600",
    },
  ];

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Medal className="size-5 text-amber-500" />;
    if (rank === 2) return <Medal className="size-5 text-slate-400" />;
    if (rank === 3) return <Medal className="size-5 text-orange-700" />;
    return null;
  };

  // Sort athletes based on selected mode
  const getSortedAthletes = () => {
    const sorted = [...teamStats];

    switch (sortMode) {
      case "risk":
        // Lower risk score is better (sort ascending)
        sorted.sort((a, b) => a.riskScore - b.riskScore);
        break;
      case "improvement":
        // Higher improvement is better (sort descending)
        sorted.sort((a, b) => b.improvement - a.improvement);
        break;
      case "streak":
      default:
        // Higher streak is better (sort descending)
        sorted.sort((a, b) => b.streak - a.streak);
        break;
    }

    return sorted;
  };

  const sortedTeamStats = getSortedAthletes();

  const getSortDescription = () => {
    switch (sortMode) {
      case "risk":
        return "Ranked by lowest ACL risk score";
      case "improvement":
        return "Ranked by highest improvement percentage";
      case "streak":
      default:
        return "Ranked by current training streak";
    }
  };

  // Empty state check
  if (!hasAthletes) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-slate-900 mb-1">Team Performance</h1>
          <p className="text-slate-600">Track athlete progress and celebrate achievements</p>
        </div>

        {/* Empty State */}
        <Card className="border-2 border-dashed border-slate-300">
          <CardContent className="p-12 text-center">
            <div className="max-w-md mx-auto space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto">
                <Trophy className="size-10 text-teal-600" />
              </div>

              <div className="space-y-2">
                <h3 className="text-slate-900">No Athletes Yet</h3>
                <p className="text-slate-600 leading-relaxed">
                  Once athletes start joining your team, you'll be able to see their training
                  streaks, performance trends, and celebrate their achievements here.
                </p>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-100">
                <p className="text-sm text-teal-900 mb-3">You'll be able to track:</p>
                <ul className="space-y-2 text-sm text-teal-800 text-left">
                  <li className="flex items-start gap-2">
                    <Trophy className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Training streaks and consistency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Performance improvements over time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Team achievements and milestones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Top performers and leaderboards</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <p className="text-sm text-slate-500">
                  Navigate to the <span className="text-teal-700">Athletes</span> tab to invite your
                  team members
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-slate-900 mb-1">Team Performance</h1>
        <p className="text-slate-600">Track athlete progress and celebrate achievements</p>
      </div>

      {/* Team Overview Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="pt-4 text-center">
            <Trophy className="size-6 text-amber-600 mx-auto mb-1" />
            <p className="text-xl text-slate-900">24</p>
            <p className="text-xs text-slate-600">Total Athletes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <Star className="size-6 text-teal-600 mx-auto mb-1" />
            <p className="text-xl text-slate-900">62%</p>
            <p className="text-xs text-slate-600">Avg Risk Score</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <Award className="size-6 text-purple-600 mx-auto mb-1" />
            <p className="text-xl text-slate-900">14</p>
            <p className="text-xs text-slate-600">Avg Streak</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSortMode("streak")}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
            sortMode === "streak"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          By Streak
        </button>
        <button
          onClick={() => setSortMode("risk")}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
            sortMode === "risk"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          By Risk Score
        </button>
        <button
          onClick={() => setSortMode("improvement")}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
            sortMode === "improvement"
              ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500"
          }`}
        >
          By Improvement
        </button>
      </div>

      {/* Top Performers Highlight */}
      <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="size-5 text-amber-600" />
            <CardTitle className="text-amber-900">Top Performers</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {sortedTeamStats.slice(0, 3).map((athlete, index) => (
              <div key={athlete.id} className="text-center">
                <div className="relative inline-block mb-2">
                  <Avatar className={`w-16 h-16 ${athlete.color}`}>
                    <AvatarFallback className="text-white">{athlete.initials}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-1 -right-1">{getMedalIcon(index + 1)}</div>
                </div>
                <p className="text-sm text-slate-900">{athlete.name.split(" ")[0]}</p>
                {sortMode === "streak" && (
                  <p className="text-xs text-amber-700">{athlete.streak} days</p>
                )}
                {sortMode === "risk" && (
                  <p className="text-xs text-amber-700">{athlete.riskScore}% risk</p>
                )}
                {sortMode === "improvement" && (
                  <p className="text-xs text-amber-700">
                    {athlete.improvement > 0 ? "+" : ""}
                    {athlete.improvement}%
                  </p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Full Team Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>Full Team Rankings</CardTitle>
          <CardDescription>{getSortDescription()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {sortedTeamStats.map((athlete, index) => (
            <div
              key={athlete.id}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                index < 3
                  ? "bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200"
                  : "bg-slate-50"
              }`}
            >
              <div className="w-8 text-center">
                {index < 3 ? (
                  getMedalIcon(index + 1)
                ) : (
                  <span className="text-slate-500">#{index + 1}</span>
                )}
              </div>

              <Avatar className={athlete.color}>
                <AvatarFallback className="text-white">{athlete.initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <p className="text-sm text-slate-900">{athlete.name}</p>
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  {sortMode === "streak" && (
                    <>
                      <span className="flex items-center gap-1">
                        <Trophy className="size-3" />
                        {athlete.streak} day streak
                      </span>
                      <span>•</span>
                      <span>Risk: {athlete.riskScore}%</span>
                    </>
                  )}
                  {sortMode === "risk" && (
                    <>
                      <span
                        className={`flex items-center gap-1 ${
                          athlete.riskScore < 50
                            ? "text-green-700"
                            : athlete.riskScore < 70
                            ? "text-amber-700"
                            : "text-red-700"
                        }`}
                      >
                        <Star className="size-3" />
                        {athlete.riskScore}% risk
                      </span>
                      <span>•</span>
                      <span>{athlete.streak} day streak</span>
                    </>
                  )}
                  {sortMode === "improvement" && (
                    <>
                      <span
                        className={`flex items-center gap-1 ${
                          athlete.improvement > 0 ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {athlete.improvement > 0 ? (
                          <TrendingUp className="size-3" />
                        ) : (
                          <TrendingDown className="size-3" />
                        )}
                        {athlete.improvement > 0 ? "+" : ""}
                        {athlete.improvement}% improvement
                      </span>
                      <span>•</span>
                      <span>Risk: {athlete.riskScore}%</span>
                    </>
                  )}
                </div>
              </div>

              <div className="text-right">
                {sortMode === "streak" && (
                  <div className="flex items-center gap-1">
                    {athlete.trending === "up" && (
                      <>
                        <TrendingUp className="size-4 text-green-600" />
                        <span className="text-sm text-green-700">+{athlete.improvement}%</span>
                      </>
                    )}
                    {athlete.trending === "down" && (
                      <>
                        <TrendingDown className="size-4 text-red-600" />
                        <span className="text-sm text-red-700">{athlete.improvement}%</span>
                      </>
                    )}
                    {athlete.trending === "stable" && (
                      <span className="text-sm text-slate-500">→</span>
                    )}
                  </div>
                )}
                {sortMode === "risk" && (
                  <div className="px-3 py-1 bg-white rounded-lg border border-slate-200">
                    <p className="text-xs text-slate-600">Streak</p>
                    <p className="text-sm text-slate-900">{athlete.streak}</p>
                  </div>
                )}
                {sortMode === "improvement" && (
                  <div className="px-3 py-1 bg-white rounded-lg border border-slate-200">
                    <p className="text-xs text-slate-600">Streak</p>
                    <p className="text-sm text-slate-900">{athlete.streak}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Team Achievements */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Award className="size-5 text-purple-600" />
            <CardTitle>Team Achievements</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Trophy className="size-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-900">Perfect Week</p>
              <p className="text-xs text-slate-600">All athletes completed daily check-ins</p>
            </div>
            <span className="text-xs text-purple-600">This week</span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="size-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-900">Team Improvement</p>
              <p className="text-xs text-slate-600">Average risk score improved 8%</p>
            </div>
            <span className="text-xs text-green-600">This month</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
