import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Video,
  AlertTriangle,
  Calendar,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Heart,
  Activity,
  CheckCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { toast } from "sonner";

export function AdminAnalytics() {
  // Mock analytics data
  const userGrowthData = [
    { month: "Apr", athletes: 520, coaches: 85 },
    { month: "May", athletes: 620, coaches: 98 },
    { month: "Jun", athletes: 710, coaches: 112 },
    { month: "Jul", athletes: 780, coaches: 125 },
    { month: "Aug", athletes: 850, coaches: 136 },
    { month: "Sep", athletes: 892, coaches: 143 },
  ];

  const videoAnalysisData = [
    { week: "Week 1", total: 1240, flagged: 42 },
    { week: "Week 2", total: 1356, flagged: 38 },
    { week: "Week 3", total: 1489, flagged: 51 },
    { week: "Week 4", total: 1623, flagged: 45 },
  ];

  const riskDistribution = [
    { name: "Low Risk (0-50%)", value: 645, color: "#10b981" },
    { name: "Medium Risk (51-70%)", value: 189, color: "#f59e0b" },
    { name: "High Risk (71-100%)", value: 58, color: "#ef4444" },
  ];

  const userTypeDistribution = [
    { name: "Male Athletes", value: 445, color: "#3b82f6" },
    { name: "Female Athletes", value: 447, color: "#ec4899" },
    { name: "Coaches", value: 143, color: "#8b5cf6" },
  ];

  const stats = {
    totalUsers: {
      current: 1035,
      previous: 970,
      change: 6.7,
    },
    videosAnalyzed: {
      current: 8934,
      previous: 8156,
      change: 9.5,
    },
    rehabCompliance: {
      current: 78.4,
      previous: 72.1,
      change: 8.7,
    },
    aclIncidents: {
      current: 12,
      previous: 18,
      change: -33.3,
    },
  };

  // Louisiana geographic data - mock data for demonstration
  const louisianaRegions = [
    {
      region: "New Orleans Metro",
      highRiskAthletes: 87,
      specialists: 12,
      lat: 29.9511,
      lng: -90.0715,
    },
    { region: "Baton Rouge", highRiskAthletes: 64, specialists: 8, lat: 30.4515, lng: -91.1871 },
    { region: "Lafayette", highRiskAthletes: 52, specialists: 6, lat: 30.2241, lng: -92.0198 },
    { region: "Shreveport", highRiskAthletes: 41, specialists: 5, lat: 32.5252, lng: -93.7502 },
    { region: "Lake Charles", highRiskAthletes: 28, specialists: 3, lat: 30.2266, lng: -93.2174 },
    { region: "Houma (Rural)", highRiskAthletes: 19, specialists: 1, lat: 29.5958, lng: -90.7195 },
    { region: "Alexandria", highRiskAthletes: 23, specialists: 2, lat: 31.3113, lng: -92.4451 },
    { region: "Monroe", highRiskAthletes: 17, specialists: 2, lat: 32.5093, lng: -92.1193 },
  ];

  // Biomechanical risk factor trends
  const biomechanicalRiskTrends = [
    { factor: "Knee Valgus", count: 342, percentage: 38.3, severity: "high" },
    { factor: "Trunk Lean", count: 287, percentage: 32.2, severity: "medium" },
    { factor: "Hip Drop", count: 198, percentage: 22.2, severity: "medium" },
    { factor: "Landing Asymmetry", count: 156, percentage: 17.5, severity: "high" },
    { factor: "Reduced Hip Flexion", count: 134, percentage: 15.0, severity: "low" },
    { factor: "Poor Knee Control", count: 289, percentage: 32.4, severity: "high" },
  ];

  const topPerformers = [
    { rank: 1, name: "Emma Chen", type: "female_athlete", improvement: 32, riskScore: 38 },
    { rank: 2, name: "Alex Johnson", type: "male_athlete", improvement: 28, riskScore: 42 },
    { rank: 3, name: "Maria Garcia", type: "female_athlete", improvement: 25, riskScore: 41 },
    { rank: 4, name: "Coach Thompson", type: "coach", athleteImprovement: 18.5, athletes: 24 },
    { rank: 5, name: "Sarah Martinez", type: "female_athlete", improvement: 22, riskScore: 45 },
  ];

  const getStatColor = (change: number) => {
    return change > 0 ? "text-green-600" : "text-red-600";
  };

  const getStatBgColor = (change: number) => {
    return change > 0 ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-1">Analytics & Insights</h1>
          <p className="text-slate-600">Platform performance metrics and trends</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="size-4 mr-2" />
            Last 30 Days
          </Button>
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={() => toast.success("Generating analytics report...")}
          >
            <Download className="size-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics - System Usage KPIs */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Users className="size-5 text-teal-700" />
            </div>
            <div
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${getStatBgColor(
                stats.totalUsers.change
              )}`}
            >
              {stats.totalUsers.change > 0 ? (
                <ArrowUpRight className="size-3" />
              ) : (
                <ArrowDownRight className="size-3" />
              )}
              <span className={getStatColor(stats.totalUsers.change)}>
                {Math.abs(stats.totalUsers.change)}%
              </span>
            </div>
          </div>
          <p className="text-slate-900 mb-1">{stats.totalUsers.current.toLocaleString()}</p>
          <p className="text-xs text-slate-600">Total Active Athletes</p>
          <p className="text-xs text-slate-400 mt-1">vs. {stats.totalUsers.previous} last month</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="size-5 text-green-700" />
            </div>
            <div
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${getStatBgColor(
                stats.rehabCompliance.change
              )}`}
            >
              <ArrowUpRight className="size-3" />
              <span className={getStatColor(stats.rehabCompliance.change)}>
                {Math.abs(stats.rehabCompliance.change)}%
              </span>
            </div>
          </div>
          <p className="text-slate-900 mb-1">{stats.rehabCompliance.current}%</p>
          <p className="text-xs text-slate-600">System-Wide Rehab Compliance</p>
          <p className="text-xs text-slate-400 mt-1">
            vs. {stats.rehabCompliance.previous}% last month
          </p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="size-5 text-red-700" />
            </div>
            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full border bg-green-50 border-green-200">
              <ArrowDownRight className="size-3" />
              <span className="text-green-600">{Math.abs(stats.aclIncidents.change)}%</span>
            </div>
          </div>
          <p className="text-slate-900 mb-1">{stats.aclIncidents.current}</p>
          <p className="text-xs text-slate-600">ACL Incident Count</p>
          <p className="text-xs text-slate-400 mt-1">
            Since launch • Down from {stats.aclIncidents.previous}
          </p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Video className="size-5 text-blue-700" />
            </div>
            <div
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${getStatBgColor(
                stats.videosAnalyzed.change
              )}`}
            >
              <ArrowUpRight className="size-3" />
              <span className={getStatColor(stats.videosAnalyzed.change)}>
                {stats.videosAnalyzed.change}%
              </span>
            </div>
          </div>
          <p className="text-slate-900 mb-1">{stats.videosAnalyzed.current.toLocaleString()}</p>
          <p className="text-xs text-slate-600">Videos Analyzed</p>
          <p className="text-xs text-slate-400 mt-1">
            vs. {stats.videosAnalyzed.previous} last month
          </p>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-4">
        {/* User Growth */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-slate-900">User Growth</h2>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              +12.5%
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: "12px" }} />
              <YAxis stroke="#64748b" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="athletes"
                stroke="#14b8a6"
                strokeWidth={2}
                dot={{ fill: "#14b8a6", r: 4 }}
                name="Athletes"
              />
              <Line
                type="monotone"
                dataKey="coaches"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ fill: "#8b5cf6", r: 4 }}
                name="Coaches"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Video Analysis */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-slate-900">Video Analysis Trends</h2>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              Weekly
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={videoAnalysisData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#64748b" style={{ fontSize: "12px" }} />
              <YAxis stroke="#64748b" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="total" fill="#14b8a6" name="Total Videos" radius={[8, 8, 0, 0]} />
              <Bar dataKey="flagged" fill="#ef4444" name="Flagged" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Louisiana Geographic Distribution Map */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900 flex items-center gap-2">
            <MapPin className="size-5 text-teal-600" />
            Louisiana: High-Risk Athletes & Specialist Access
          </h2>
          <Badge variant="secondary" className="bg-teal-100 text-teal-700">
            Rural Access Solution
          </Badge>
        </div>

        <div className="relative bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-6 min-h-[300px]">
          {/* Simplified Louisiana Map Visualization */}
          <div className="grid grid-cols-2 gap-4">
            {louisianaRegions.map((region, index) => (
              <div
                key={index}
                className="p-4 bg-white rounded-lg border border-teal-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className={`size-4 ${
                        region.specialists < 3
                          ? "text-red-500"
                          : region.specialists < 6
                          ? "text-amber-500"
                          : "text-green-500"
                      }`}
                    />
                    <h3 className="text-sm text-slate-900">{region.region}</h3>
                  </div>
                  {region.specialists < 3 && (
                    <Badge
                      variant="outline"
                      className="text-xs bg-red-50 text-red-700 border-red-200"
                    >
                      Limited Access
                    </Badge>
                  )}
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600">High-Risk Athletes:</span>
                    <span className="text-red-700">{region.highRiskAthletes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Connected Specialists:</span>
                    <span className="text-teal-700">{region.specialists}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Coverage Ratio:</span>
                    <span
                      className={
                        region.highRiskAthletes / region.specialists > 20
                          ? "text-red-700"
                          : region.highRiskAthletes / region.specialists > 10
                          ? "text-amber-700"
                          : "text-green-700"
                      }
                    >
                      1:{Math.round(region.highRiskAthletes / region.specialists)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-white rounded-lg border border-teal-200">
            <p className="text-xs text-teal-900 mb-2">Geographic Accessibility Insights:</p>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <p className="text-slate-600">Urban Coverage</p>
                <p className="text-green-700">Good (1:7-1:11 ratio)</p>
              </div>
              <div>
                <p className="text-slate-600">Rural Coverage</p>
                <p className="text-red-700">Limited (1:19 ratio)</p>
              </div>
              <div>
                <p className="text-slate-600">Telehealth Impact</p>
                <p className="text-teal-700">Bridging gaps</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Biomechanical Risk Trends */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900 flex items-center gap-2">
            <Activity className="size-5 text-teal-600" />
            Top Risk Trends: Biomechanical Factors
          </h2>
          <Button variant="ghost" size="sm">
            View Detailed Analysis
          </Button>
        </div>

        <div className="space-y-3">
          {biomechanicalRiskTrends
            .sort((a, b) => b.count - a.count)
            .map((trend, index) => (
              <div
                key={index}
                className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        trend.severity === "high"
                          ? "bg-red-500"
                          : trend.severity === "medium"
                          ? "bg-amber-500"
                          : "bg-green-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm text-slate-900">{trend.factor}</p>
                      <p className="text-xs text-slate-500">
                        Detected in {trend.count} athletes ({trend.percentage}% of population)
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={
                      trend.severity === "high"
                        ? "bg-red-100 text-red-700"
                        : trend.severity === "medium"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-green-100 text-green-700"
                    }
                  >
                    {trend.severity === "high"
                      ? "High Risk"
                      : trend.severity === "medium"
                      ? "Medium Risk"
                      : "Low Risk"}
                  </Badge>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      trend.severity === "high"
                        ? "bg-red-500"
                        : trend.severity === "medium"
                        ? "bg-amber-500"
                        : "bg-green-500"
                    }`}
                    style={{ width: `${trend.percentage}%` }}
                  />
                </div>
              </div>
            ))}
        </div>

        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-900 mb-1">Clinical Note:</p>
          <p className="text-xs text-blue-700">
            Knee Valgus and Poor Knee Control are the most prevalent risk factors detected by AI
            analysis. These biomechanical patterns are strongly correlated with ACL injury risk in
            research literature. Targeted interventions addressing these specific movement patterns
            should be prioritized.
          </p>
        </div>
      </Card>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-4">
        {/* Risk Distribution */}
        <Card className="p-4">
          <h2 className="text-slate-900 mb-4">Risk Score Distribution</h2>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {riskDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <div>
                    <p className="text-slate-900">{item.value}</p>
                    <p className="text-xs text-slate-500">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* User Type Distribution */}
        <Card className="p-4">
          <h2 className="text-slate-900 mb-4">User Type Distribution</h2>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={userTypeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {userTypeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {userTypeDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <div>
                    <p className="text-slate-900">{item.value}</p>
                    <p className="text-xs text-slate-500">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Top Performers */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900 flex items-center gap-2">
            <BarChart3 className="size-5 text-teal-600" />
            Top Performers
          </h2>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>
        <div className="space-y-2">
          {topPerformers.map((performer) => (
            <div
              key={performer.rank}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-600 to-cyan-600 text-white flex items-center justify-center">
                  <span className="text-sm">#{performer.rank}</span>
                </div>
                <div>
                  <p className="text-sm text-slate-900">{performer.name}</p>
                  <p className="text-xs text-slate-500">
                    {performer.type === "coach" ? "Coach" : "Athlete"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm">
                {performer.type === "coach" ? (
                  <>
                    <div className="text-right">
                      <p className="text-slate-600">Avg Athlete Improvement</p>
                      <p className="text-green-600 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        {performer.athleteImprovement}%
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-purple-100 text-purple-700">
                      {performer.athletes} Athletes
                    </Badge>
                  </>
                ) : (
                  <>
                    <div className="text-right">
                      <p className="text-slate-600">Improvement</p>
                      <p className="text-green-600 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        {performer.improvement}%
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        performer.riskScore < 50
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }
                    >
                      Risk: {performer.riskScore}%
                    </Badge>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
