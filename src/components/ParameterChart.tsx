import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const chartData = [
  { date: "Oct 20", kneeValgus: 25, landingForce: 30, hipStability: 22 },
  { date: "Oct 22", kneeValgus: 28, landingForce: 32, hipStability: 25 },
  { date: "Oct 24", kneeValgus: 22, landingForce: 28, hipStability: 20 },
  { date: "Oct 26", kneeValgus: 20, landingForce: 25, hipStability: 18 },
  { date: "Oct 28", kneeValgus: 18, landingForce: 22, hipStability: 16 },
  { date: "Oct 29", kneeValgus: 15, landingForce: 20, hipStability: 15 },
  { date: "Oct 30", kneeValgus: 23, landingForce: 24, hipStability: 19 },
];

export function ParameterChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Risk Parameters</CardTitle>
        <CardDescription>Your ACL injury risk indicators over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: "10px" }} tickMargin={8} />
            <YAxis stroke="#64748b" style={{ fontSize: "10px" }} width={30} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "11px",
              }}
            />
            <Line
              type="monotone"
              dataKey="kneeValgus"
              stroke="#14b8a6"
              strokeWidth={2}
              name="Knee Valgus"
              dot={{ fill: "#14b8a6", r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="landingForce"
              stroke="#06b6d4"
              strokeWidth={2}
              name="Landing Force"
              dot={{ fill: "#06b6d4", r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="hipStability"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Hip Stability"
              dot={{ fill: "#3b82f6", r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="text-center p-2 bg-teal-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <div className="w-2 h-2 rounded-full bg-teal-500" />
              <p className="text-xs text-slate-600">Knee</p>
            </div>
            <p className="text-slate-900 text-sm">23</p>
          </div>
          <div className="text-center p-2 bg-cyan-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <div className="w-2 h-2 rounded-full bg-cyan-500" />
              <p className="text-xs text-slate-600">Landing</p>
            </div>
            <p className="text-slate-900 text-sm">24</p>
          </div>
          <div className="text-center p-2 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <p className="text-xs text-slate-600">Hip</p>
            </div>
            <p className="text-slate-900 text-sm">19</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
