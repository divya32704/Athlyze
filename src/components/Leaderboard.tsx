import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Flame, Trophy, TrendingUp, Calendar } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  initials: string;
  streak: number;
  lastSubmission: string;
  isCurrentUser?: boolean;
  totalSessions: number;
}

interface LeaderboardProps {
  userName?: string;
  userStreak?: number;
  userRank?: number;
  totalSessions?: number;
}

export function Leaderboard({
  userName = "Alex Johnson",
  userStreak = 12,
  userRank = 8,
  totalSessions = 23,
}: LeaderboardProps) {
  // Generate initials from user name
  const generateInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const userInitials = generateInitials(userName);

  // Debug logging
  console.log("Leaderboard - User Name:", userName, "| Initials:", userInitials);
  const leaderboardData: LeaderboardEntry[] = [
    {
      rank: 1,
      name: "Marcus Williams",
      initials: "MW",
      streak: 23,
      lastSubmission: "Today",
      totalSessions: 45,
    },
    {
      rank: 2,
      name: "Jordan Smith",
      initials: "JS",
      streak: 19,
      lastSubmission: "Today",
      totalSessions: 38,
    },
    {
      rank: 3,
      name: "Tyler Johnson",
      initials: "TJ",
      streak: 17,
      lastSubmission: "Today",
      totalSessions: 34,
    },
    {
      rank: 4,
      name: "Chris Anderson",
      initials: "CA",
      streak: 15,
      lastSubmission: "Today",
      totalSessions: 29,
    },
    {
      rank: 5,
      name: "Kevin Brown",
      initials: "KB",
      streak: 14,
      lastSubmission: "Today",
      totalSessions: 28,
    },
    {
      rank: 6,
      name: "Mike Davis",
      initials: "MD",
      streak: 13,
      lastSubmission: "Today",
      totalSessions: 26,
    },
    {
      rank: 7,
      name: "David Martinez",
      initials: "DM",
      streak: 12,
      lastSubmission: "Today",
      totalSessions: 24,
    },
    {
      rank: userRank,
      name: userName, // Use actual user name
      initials: userInitials, // Use actual user initials
      streak: userStreak,
      lastSubmission: "Today",
      isCurrentUser: true,
      totalSessions: totalSessions,
    },
    {
      rank: 9,
      name: "Ryan Thompson",
      initials: "RT",
      streak: 11,
      lastSubmission: "Today",
      totalSessions: 22,
    },
    {
      rank: 10,
      name: "James Wilson",
      initials: "JW",
      streak: 10,
      lastSubmission: "Yesterday",
      totalSessions: 20,
    },
  ];

  // Sort leaderboard by streak (descending) and update ranks
  const sortedLeaderboard = [...leaderboardData].sort((a, b) => b.streak - a.streak);
  sortedLeaderboard.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  const currentUser = sortedLeaderboard.find((entry) => entry.isCurrentUser);
  const topThree = sortedLeaderboard.slice(0, 3);
  const restOfLeaderboard = sortedLeaderboard.slice(3);

  const getTrophyColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "text-yellow-500";
      case 2:
        return "text-slate-400";
      case 3:
        return "text-amber-600";
      default:
        return "text-slate-400";
    }
  };

  return (
    <div className="pb-6 max-w-4xl mx-auto">
      {/* Header Info */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-cyan-100 text-sm sm:text-base">Your Current Streak</p>
              <div className="flex items-baseline gap-2 mt-2">
                <p className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold leading-none">
                  {currentUser?.streak}
                </p>
                <div className="flex items-center gap-1">
                  <Flame className="size-5 sm:size-6 text-orange-300" />
                  <span className="text-sm sm:text-base">days</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-cyan-100 text-sm sm:text-base">Your Rank</p>
              <p className="text-white mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold leading-none">
                #{currentUser?.rank}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-4 border-t border-white/20">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-cyan-100" />
              <div>
                <p className="text-xs text-cyan-100">Last Upload</p>
                <p className="text-sm mt-0.5">{currentUser?.lastSubmission}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-cyan-100" />
              <div>
                <p className="text-xs text-cyan-100">Total Sessions</p>
                <p className="text-sm mt-0.5">{currentUser?.totalSessions}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Motivation Message */}
      <div className="px-4 sm:px-6 lg:px-8 pb-4">
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 sm:p-5 border border-teal-100">
          <div className="flex items-start gap-3">
            <div className="p-2 sm:p-3 bg-teal-100 rounded-lg">
              <Flame className="size-5 sm:size-6 text-teal-600" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-semibold text-teal-900">
                Looking hot with that {currentUser?.streak}-day streak! 🔥
              </p>
              <p className="text-xs sm:text-sm text-teal-700 mt-1">
                Don't break my heart... or your streak. Upload today and keep that fire burning! 💪✨
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="px-4 sm:px-6 lg:px-8 pb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">Top Performers</h3>
        <div className="flex items-end justify-center gap-4 mb-6">
          {/* 2nd Place */}
          <div className="flex-1 text-center">
            <div className="bg-gradient-to-b from-slate-100 to-slate-200 rounded-t-2xl pt-8 pb-4 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Avatar className="size-14 ring-4 ring-white shadow-lg">
                  <AvatarFallback className="bg-slate-300 text-slate-700">
                    {topThree[1]?.initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Trophy className={`size-6 mx-auto mb-2 ${getTrophyColor(2)}`} />
              <p className="text-xs text-slate-600">2nd</p>
              <p className="text-slate-900 text-sm mt-1">{topThree[1]?.name.split(" ")[0]}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Flame className="size-4 text-orange-500" />
                <p className="text-slate-900">{topThree[1]?.streak}</p>
              </div>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex-1 text-center">
            <div className="bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-t-2xl pt-12 pb-4 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Avatar className="size-16 ring-4 ring-white shadow-lg">
                  <AvatarFallback className="bg-yellow-400 text-yellow-900">
                    {topThree[0]?.initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Trophy className={`size-8 mx-auto mb-2 ${getTrophyColor(1)}`} />
              <p className="text-xs text-yellow-700">1st</p>
              <p className="text-yellow-900 mt-1">{topThree[0]?.name.split(" ")[0]}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Flame className="size-5 text-orange-500" />
                <p className="text-yellow-900 text-xl">{topThree[0]?.streak}</p>
              </div>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex-1 text-center">
            <div className="bg-gradient-to-b from-amber-100 to-amber-200 rounded-t-2xl pt-6 pb-4 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Avatar className="size-14 ring-4 ring-white shadow-lg">
                  <AvatarFallback className="bg-amber-300 text-amber-800">
                    {topThree[2]?.initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Trophy className={`size-6 mx-auto mb-2 ${getTrophyColor(3)}`} />
              <p className="text-xs text-amber-700">3rd</p>
              <p className="text-amber-900 text-sm mt-1">{topThree[2]?.name.split(" ")[0]}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Flame className="size-4 text-orange-500" />
                <p className="text-amber-900">{topThree[2]?.streak}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of Leaderboard */}
      <div className="px-4 sm:px-6 lg:px-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base sm:text-lg">Full Leaderboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {restOfLeaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  entry.isCurrentUser
                    ? "bg-gradient-to-r from-teal-50 to-cyan-50 border-2 border-teal-200"
                    : "bg-slate-50 hover:bg-slate-100"
                }`}
              >
                <div className="w-8 text-center">
                  <span className={entry.isCurrentUser ? "text-teal-600" : "text-slate-500"}>
                    {entry.rank}
                  </span>
                </div>
                <Avatar className="size-10">
                  <AvatarFallback
                    className={
                      entry.isCurrentUser
                        ? "bg-gradient-to-br from-teal-500 to-cyan-500 text-white"
                        : "bg-slate-100 text-slate-700"
                    }
                  >
                    {entry.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm ${
                      entry.isCurrentUser ? "text-teal-900" : "text-slate-900"
                    }`}
                  >
                    {entry.name}
                    {entry.isCurrentUser && (
                      <Badge
                        variant="outline"
                        className="ml-2 text-xs bg-teal-100 text-teal-700 border-teal-200"
                      >
                        You
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {entry.totalSessions} sessions • Last: {entry.lastSubmission}
                  </p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1 bg-white rounded-lg border border-slate-200">
                  <Flame className="size-4 text-orange-500" />
                  <span className={entry.isCurrentUser ? "text-teal-900" : "text-slate-900"}>
                    {entry.streak}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Info Card */}
      <div className="px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200">
          <p className="text-xs sm:text-sm text-slate-600">
            <strong>How streaks work:</strong> Upload at least one exercise video each day to
            maintain your streak. The leaderboard ranks athletes by their longest current streak.
            Keep uploading to stay at the top!
          </p>
        </div>
      </div>
    </div>
  );
}
