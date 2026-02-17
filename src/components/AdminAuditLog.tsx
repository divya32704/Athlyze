import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Shield,
  Search,
  Download,
  LogIn,
  LogOut,
  Settings,
  UserPlus,
  Trash2,
  Edit,
  Eye,
  Database,
  AlertTriangle,
  Clock,
  Filter,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";

export function AdminAuditLog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAction, setFilterAction] = useState("all");
  const [filterUser, setFilterUser] = useState("all");

  // Mock audit log data - would come from database in production
  const auditLogs = [
    {
      id: "1",
      timestamp: "2025-11-01 14:23:15",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "login",
      description: "Admin login successful",
      ipAddress: "192.168.1.100",
      severity: "info",
    },
    {
      id: "2",
      timestamp: "2025-11-01 14:25:42",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "settings_change",
      description:
        "Modified AI Risk Score Algorithm - Female Gender Multiplier changed from 1.5 to 1.6",
      ipAddress: "192.168.1.100",
      severity: "warning",
    },
    {
      id: "3",
      timestamp: "2025-11-01 13:56:23",
      user: "coach.thompson@university.edu",
      userRole: "coach",
      action: "data_access",
      description: "Accessed athlete data for Sarah Martinez",
      ipAddress: "10.0.0.45",
      severity: "info",
    },
    {
      id: "4",
      timestamp: "2025-11-01 13:42:11",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "user_suspended",
      description: "Suspended user account: david.kim@example.com",
      ipAddress: "192.168.1.100",
      severity: "warning",
    },
    {
      id: "5",
      timestamp: "2025-11-01 12:15:08",
      user: "sarah.martinez@example.com",
      userRole: "female_athlete",
      action: "video_upload",
      description: "Uploaded LESS assessment video",
      ipAddress: "172.16.0.12",
      severity: "info",
    },
    {
      id: "6",
      timestamp: "2025-11-01 11:30:55",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "database_backup",
      description: "Database backup completed successfully",
      ipAddress: "192.168.1.100",
      severity: "success",
    },
    {
      id: "7",
      timestamp: "2025-11-01 10:18:33",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "user_deleted",
      description: "Permanently deleted user account: test.user@example.com",
      ipAddress: "192.168.1.100",
      severity: "critical",
    },
    {
      id: "8",
      timestamp: "2025-11-01 09:45:20",
      user: "coach.davis@college.edu",
      userRole: "coach",
      action: "login",
      description: "Coach login successful",
      ipAddress: "10.0.0.78",
      severity: "info",
    },
    {
      id: "9",
      timestamp: "2025-11-01 09:12:47",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "settings_change",
      description: "Updated platform settings: Maintenance Mode enabled",
      ipAddress: "192.168.1.100",
      severity: "critical",
    },
    {
      id: "10",
      timestamp: "2025-11-01 08:30:15",
      user: "system",
      userRole: "system",
      action: "automated_task",
      description: "Automated risk score recalculation completed for 892 athletes",
      ipAddress: "127.0.0.1",
      severity: "info",
    },
    {
      id: "11",
      timestamp: "2025-10-31 23:55:42",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "user_created",
      description: "Created new admin account: admin2@athlyze.com",
      ipAddress: "192.168.1.100",
      severity: "warning",
    },
    {
      id: "12",
      timestamp: "2025-10-31 22:18:09",
      user: "admin@athlyze.com",
      userRole: "admin",
      action: "data_export",
      description: "Exported user analytics data (1,247 records)",
      ipAddress: "192.168.1.100",
      severity: "warning",
    },
  ];

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery);

    const matchesAction = filterAction === "all" || log.action === filterAction;
    const matchesUser = filterUser === "all" || log.userRole === filterUser;

    return matchesSearch && matchesAction && matchesUser;
  });

  const getActionIcon = (action: string) => {
    switch (action) {
      case "login":
        return <LogIn className="size-4" />;
      case "logout":
        return <LogOut className="size-4" />;
      case "settings_change":
        return <Settings className="size-4" />;
      case "user_created":
        return <UserPlus className="size-4" />;
      case "user_deleted":
        return <Trash2 className="size-4" />;
      case "user_suspended":
        return <AlertTriangle className="size-4" />;
      case "data_access":
        return <Eye className="size-4" />;
      case "data_export":
        return <Download className="size-4" />;
      case "database_backup":
        return <Database className="size-4" />;
      default:
        return <Shield className="size-4" />;
    }
  };

  const getActionLabel = (action: string) => {
    return action
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200";
      case "warning":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "success":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-blue-100 text-blue-700 border-blue-200";
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "coach":
        return "bg-teal-100 text-teal-700";
      case "system":
        return "bg-slate-100 text-slate-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  const handleExport = () => {
    toast.success("Exporting audit log to CSV...", {
      description: "Download will begin shortly with all filtered events",
    });
  };

  const handleComplianceReport = () => {
    toast.info("Opening compliance report generator...", {
      description: "Generate HIPAA-compliant activity reports for regulatory review",
    });
  };

  const stats = {
    totalEvents: auditLogs.length,
    criticalEvents: auditLogs.filter((l) => l.severity === "critical").length,
    todayEvents: auditLogs.filter((l) => l.timestamp.startsWith("2025-11-01")).length,
    uniqueUsers: new Set(auditLogs.map((l) => l.user)).size,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-1">Audit Log & Compliance</h1>
          <p className="text-slate-600">
            Track critical system actions and user activity for regulatory compliance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleComplianceReport}>
            <Shield className="size-4 mr-2" />
            Compliance Report
          </Button>
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={handleExport}
          >
            <Download className="size-4 mr-2" />
            Export Log
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Shield className="size-5 text-slate-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.totalEvents}</p>
          <p className="text-xs text-slate-600">Total Events (30d)</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="size-5 text-red-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.criticalEvents}</p>
          <p className="text-xs text-slate-600">Critical Events</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="flex items-center justify-between mb-2">
            <Clock className="size-5 text-blue-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.todayEvents}</p>
          <p className="text-xs text-slate-600">Today's Events</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="flex items-center justify-between mb-2">
            <UserPlus className="size-5 text-purple-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.uniqueUsers}</p>
          <p className="text-xs text-slate-600">Unique Users</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <Input
              placeholder="Search by user, description, or IP address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <Select value={filterAction} onValueChange={setFilterAction}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Action Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="login">Login</SelectItem>
                <SelectItem value="logout">Logout</SelectItem>
                <SelectItem value="settings_change">Settings Change</SelectItem>
                <SelectItem value="user_created">User Created</SelectItem>
                <SelectItem value="user_deleted">User Deleted</SelectItem>
                <SelectItem value="user_suspended">User Suspended</SelectItem>
                <SelectItem value="data_access">Data Access</SelectItem>
                <SelectItem value="data_export">Data Export</SelectItem>
                <SelectItem value="database_backup">Database Backup</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterUser} onValueChange={setFilterUser}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="User Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="coach">Coach</SelectItem>
                <SelectItem value="female_athlete">Female Athlete</SelectItem>
                <SelectItem value="male_athlete">Male Athlete</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>
              Showing {filteredLogs.length} of {auditLogs.length} events
            </p>
            {(searchQuery || filterAction !== "all" || filterUser !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setFilterAction("all");
                  setFilterUser("all");
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Audit Log Table */}
      <div className="space-y-2">
        {filteredLogs.map((log) => (
          <Card key={log.id} className="p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              {/* Main Content */}
              <div className="flex items-start gap-3 flex-1">
                <div
                  className={`p-2 rounded-lg ${
                    log.severity === "critical"
                      ? "bg-red-100"
                      : log.severity === "warning"
                      ? "bg-amber-100"
                      : log.severity === "success"
                      ? "bg-green-100"
                      : "bg-blue-100"
                  }`}
                >
                  {getActionIcon(log.action)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={`text-xs ${getSeverityBadge(log.severity)} border`}>
                      {log.severity.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {getActionLabel(log.action)}
                    </Badge>
                  </div>

                  <p className="text-sm text-slate-900 mb-2">{log.description}</p>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {log.timestamp}
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield className="size-3" />
                      {log.user}
                    </span>
                    <Badge className={`text-xs ${getRoleBadge(log.userRole)}`}>
                      {log.userRole}
                    </Badge>
                    <span className="flex items-center gap-1">IP: {log.ipAddress}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toast.info(`Viewing details for event ${log.id}`)}
              >
                <Eye className="size-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <Card className="p-12 text-center">
          <Shield className="size-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 mb-1">No audit events found</p>
          <p className="text-sm text-slate-400">Try adjusting your search or filters</p>
        </Card>
      )}

      {/* Compliance Notice */}
      <Card className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-start gap-3">
          <Shield className="size-5 text-purple-600 mt-0.5" />
          <div>
            <p className="text-sm text-purple-900 mb-1">HIPAA & Compliance Notice</p>
            <p className="text-xs text-purple-700">
              All audit logs are retained for 7 years in compliance with HIPAA regulations. Logs
              include user logins, data access events, system configuration changes, and
              security-relevant activities. For compliance inquiries, contact your Data Protection
              Officer.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
