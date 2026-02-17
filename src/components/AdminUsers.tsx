import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Users,
  Shield,
  Search,
  Filter,
  UserPlus,
  Download,
  Eye,
  Ban,
  Trash2,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { UserDetailDialog } from "./UserDetailDialog";
import { PermissionManagementDialog } from "./PermissionManagementDialog";
import { ConfirmationDialog } from "./ConfirmationDialog";
import { toast } from "sonner";

export function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Dialog states
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: string;
    user: any;
  } | null>(null);

  // Mock user data
  const allUsers = [
    {
      id: "1",
      name: "Sarah Martinez",
      email: "sarah.m@example.com",
      type: "female_athlete",
      status: "active",
      riskScore: 45,
      trend: "improving",
      joinedDate: "2025-10-28",
      lastActive: "2 hours ago",
      videosUploaded: 23,
      coachConnection: "Coach Thompson",
    },
    {
      id: "2",
      name: "Coach Mike Thompson",
      email: "mthompson@university.edu",
      type: "coach",
      status: "active",
      athleteCount: 24,
      institution: "State University",
      joinedDate: "2025-10-27",
      lastActive: "1 hour ago",
    },
    {
      id: "3",
      name: "James Rodriguez",
      email: "j.rodriguez@example.com",
      type: "male_athlete",
      status: "pending",
      riskScore: 72,
      trend: "stable",
      joinedDate: "2025-10-29",
      lastActive: "30 min ago",
      videosUploaded: 5,
      coachConnection: null,
    },
    {
      id: "4",
      name: "Emma Chen",
      email: "echen@example.com",
      type: "female_athlete",
      status: "active",
      riskScore: 38,
      trend: "improving",
      joinedDate: "2025-10-26",
      lastActive: "5 hours ago",
      videosUploaded: 45,
      coachConnection: "Coach Davis",
    },
    {
      id: "5",
      name: "David Kim",
      email: "david.kim@example.com",
      type: "male_athlete",
      status: "suspended",
      riskScore: 85,
      trend: "declining",
      joinedDate: "2025-09-15",
      lastActive: "3 days ago",
      videosUploaded: 12,
      coachConnection: null,
    },
    {
      id: "6",
      name: "Coach Jennifer Davis",
      email: "jdavis@college.edu",
      type: "coach",
      status: "active",
      athleteCount: 18,
      institution: "Metro College",
      joinedDate: "2025-09-20",
      lastActive: "4 hours ago",
    },
    {
      id: "7",
      name: "Alex Johnson",
      email: "alex.j@example.com",
      type: "male_athlete",
      status: "active",
      riskScore: 52,
      trend: "stable",
      joinedDate: "2025-10-15",
      lastActive: "1 day ago",
      videosUploaded: 34,
      coachConnection: "Coach Thompson",
    },
    {
      id: "8",
      name: "Maria Garcia",
      email: "m.garcia@example.com",
      type: "female_athlete",
      status: "active",
      riskScore: 41,
      trend: "improving",
      joinedDate: "2025-10-10",
      lastActive: "3 hours ago",
      videosUploaded: 28,
      coachConnection: "Coach Davis",
    },
  ];

  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || user.type === filterType;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case "male_athlete":
        return "Male Athlete";
      case "female_athlete":
        return "Female Athlete";
      case "coach":
        return "Coach";
      default:
        return type;
    }
  };

  const getUserTypeBadge = (type: string) => {
    switch (type) {
      case "male_athlete":
        return "bg-blue-100 text-blue-700";
      case "female_athlete":
        return "bg-pink-100 text-pink-700";
      case "coach":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-amber-100 text-amber-700";
      case "suspended":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getRiskColor = (score: number) => {
    if (score < 50) return "text-green-700";
    if (score < 70) return "text-amber-700";
    return "text-red-700";
  };

  const handleUserAction = (action: string, user: any) => {
    switch (action) {
      case "view":
        setSelectedUser(user);
        setIsDetailDialogOpen(true);
        break;
      case "permissions":
        setSelectedUser(user);
        setIsPermissionDialogOpen(true);
        break;
      case "suspend":
      case "activate":
      case "delete":
        setConfirmAction({ type: action, user });
        setIsConfirmDialogOpen(true);
        break;
      default:
        break;
    }
  };

  const handleConfirm = () => {
    if (!confirmAction) return;

    const { type, user } = confirmAction;

    switch (type) {
      case "suspend":
        toast.success(`${user.name} has been suspended`, {
          description: "User account access has been temporarily disabled",
        });
        break;
      case "activate":
        toast.success(`${user.name} has been activated`, {
          description: "User account is now active and can access the platform",
        });
        break;
      case "delete":
        toast.success(`${user.name} has been permanently deleted`, {
          description: "All user data and videos have been removed",
        });
        break;
    }

    setIsConfirmDialogOpen(false);
    setConfirmAction(null);
  };

  const handleExport = () => {
    toast.success("Exporting user data to CSV...", {
      description: "Download will begin shortly",
    });
  };

  const handleAddUser = () => {
    toast.info("Opening new user creation form...");
  };

  const stats = {
    total: allUsers.length,
    athletes: allUsers.filter((u) => u.type.includes("athlete")).length,
    coaches: allUsers.filter((u) => u.type === "coach").length,
    pending: allUsers.filter((u) => u.status === "pending").length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-1">User Management</h1>
          <p className="text-slate-600">Manage all platform users</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={handleAddUser}
          >
            <UserPlus className="size-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="size-5 text-slate-600" />
            <TrendingUp className="size-4 text-green-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.total}</p>
          <p className="text-xs text-slate-600">Total Users</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-pink-50">
          <div className="flex items-center justify-between mb-2">
            <Users className="size-5 text-blue-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.athletes}</p>
          <p className="text-xs text-slate-600">Athletes</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50">
          <div className="flex items-center justify-between mb-2">
            <Shield className="size-5 text-purple-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.coaches}</p>
          <p className="text-xs text-slate-600">Coaches</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="flex items-center justify-between mb-2">
            <UserPlus className="size-5 text-amber-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.pending}</p>
          <p className="text-xs text-slate-600">Pending</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <Input
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="User Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="male_athlete">Male Athletes</SelectItem>
                <SelectItem value="female_athlete">Female Athletes</SelectItem>
                <SelectItem value="coach">Coaches</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>
              Showing {filteredUsers.length} of {allUsers.length} users
            </p>
            {(searchQuery || filterType !== "all" || filterStatus !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setFilterType("all");
                  setFilterStatus("all");
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Users List */}
      <div className="space-y-3">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="p-4">
            <div className="flex items-start justify-between gap-4">
              {/* User Info */}
              <div className="flex items-start gap-3 flex-1">
                <Avatar className={`${getUserTypeBadge(user.type)} w-12 h-12`}>
                  <AvatarFallback className="text-sm">
                    {user.type === "coach" ? (
                      <Shield className="size-5" />
                    ) : (
                      user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                    )}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-slate-900">{user.name}</h3>
                    <Badge className={`text-xs ${getStatusBadge(user.status)}`}>
                      {user.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{user.email}</p>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Badge variant="outline" className={getUserTypeBadge(user.type)}>
                        {getUserTypeLabel(user.type)}
                      </Badge>
                    </span>
                    <span>Joined {user.joinedDate}</span>
                    <span>Active {user.lastActive}</span>
                  </div>

                  {/* Type-specific info */}
                  {user.type !== "coach" && (
                    <div className="mt-3 flex gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600">Risk Score:</span>
                        <span
                          className={`flex items-center gap-1 ${getRiskColor(user.riskScore ?? 0)}`}
                        >
                          {user.riskScore ?? 0}%
                          {user.trend === "improving" && <TrendingUp className="size-3" />}
                          {user.trend === "declining" && <TrendingDown className="size-3" />}
                          {user.trend === "stable" && <Minus className="size-3" />}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600">Videos:</span>
                        <span className="text-slate-900">{user.videosUploaded}</span>
                      </div>
                      {user.coachConnection && (
                        <div className="flex items-center gap-2">
                          <span className="text-slate-600">Coach:</span>
                          <span className="text-teal-600">{user.coachConnection}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {user.type === "coach" && (
                    <div className="mt-3 flex gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600">Athletes:</span>
                        <span className="text-slate-900">{user.athleteCount}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600">Institution:</span>
                        <span className="text-purple-600">{user.institution}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-2">
                    <MoreVertical className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleUserAction("view", user)}>
                    <Eye className="size-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleUserAction("permissions", user)}>
                    <Shield className="size-4 mr-2" />
                    Manage Permissions
                  </DropdownMenuItem>
                  {user.status === "suspended" ? (
                    <DropdownMenuItem onClick={() => handleUserAction("activate", user)}>
                      <UserPlus className="size-4 mr-2" />
                      Activate User
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem onClick={() => handleUserAction("suspend", user)}>
                      <Ban className="size-4 mr-2" />
                      Suspend User
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    onClick={() => handleUserAction("delete", user)}
                    className="text-red-600"
                  >
                    <Trash2 className="size-4 mr-2" />
                    Delete User
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card className="p-12 text-center">
          <Users className="size-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 mb-1">No users found</p>
          <p className="text-sm text-slate-400">Try adjusting your search or filters</p>
        </Card>
      )}

      {/* Role-Based Access Control Info */}
      <Card className="p-5 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Shield className="size-5 text-purple-700" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-900 mb-2">Role-Based Access Control (RBAC)</h3>
            <p className="text-sm text-slate-600 mb-3">
              The system supports layered security with granular permissions for each user type:
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-white rounded-lg border border-purple-100">
                <Badge className="bg-purple-100 text-purple-700 mb-2">Admin</Badge>
                <p className="text-xs text-slate-600">
                  Full system access, user management, settings configuration, audit logs
                </p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-teal-100">
                <Badge className="bg-teal-100 text-teal-700 mb-2">Coach</Badge>
                <p className="text-xs text-slate-600">
                  View assigned athletes, provide feedback, access coaching resources
                </p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-blue-100">
                <Badge className="bg-blue-100 text-blue-700 mb-2">Physical Therapist</Badge>
                <p className="text-xs text-slate-600">
                  View referred athletes, access clinical data, export reports
                </p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-pink-100">
                <Badge className="bg-pink-100 text-pink-700 mb-2">Athlete</Badge>
                <p className="text-xs text-slate-600">
                  View own data, upload videos, connect with coaches
                </p>
              </div>
            </div>
            <p className="text-xs text-purple-700 mt-3">
              💡 Click "Manage Permissions" on any user to configure custom access levels and data
              visibility rules.
            </p>
          </div>
        </div>
      </Card>

      {/* Dialogs */}
      {selectedUser && (
        <>
          <UserDetailDialog
            isOpen={isDetailDialogOpen}
            onClose={() => setIsDetailDialogOpen(false)}
            user={selectedUser}
          />

          <PermissionManagementDialog
            isOpen={isPermissionDialogOpen}
            onClose={() => setIsPermissionDialogOpen(false)}
            userName={selectedUser.name}
            userRole={selectedUser.type}
          />
        </>
      )}

      {confirmAction && (
        <ConfirmationDialog
          isOpen={isConfirmDialogOpen}
          onClose={() => setIsConfirmDialogOpen(false)}
          onConfirm={handleConfirm}
          title={
            confirmAction.type === "delete"
              ? "Delete User?"
              : confirmAction.type === "suspend"
              ? "Suspend User?"
              : "Activate User?"
          }
          description={
            confirmAction.type === "delete"
              ? `Are you sure you want to permanently delete ${confirmAction.user.name}? This action cannot be undone and will remove all associated data.`
              : confirmAction.type === "suspend"
              ? `Suspend ${confirmAction.user.name}? They will lose access to the platform until reactivated.`
              : `Activate ${confirmAction.user.name}? They will regain full access to the platform.`
          }
          confirmText={
            confirmAction.type === "delete"
              ? "Delete"
              : confirmAction.type === "suspend"
              ? "Suspend"
              : "Activate"
          }
          variant={confirmAction.type === "delete" ? "destructive" : "default"}
        />
      )}
    </div>
  );
}
