import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Shield, Lock, Eye, Edit, Trash2, Database, Users, FileText } from "lucide-react";
import { toast } from "sonner";

interface PermissionManagementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userRole: string;
}

export function PermissionManagementDialog({
  isOpen,
  onClose,
  userName,
  userRole,
}: PermissionManagementDialogProps) {
  const [permissions, setPermissions] = useState({
    viewAthleteData: true,
    editAthleteData: false,
    deleteData: false,
    exportReports: true,
    manageUsers: false,
    accessAnalytics: true,
    modifySettings: false,
    viewAuditLogs: false,
    uploadVideos: true,
    sendMessages: true,
    inviteUsers: userRole === "coach",
    accessBilling: false,
  });

  const handleSave = () => {
    toast.success("Permissions updated successfully", {
      description: `Updated access controls for ${userName}`,
    });
    onClose();
  };

  const permissionGroups = [
    {
      title: "Data Access",
      icon: Database,
      permissions: [
        {
          key: "viewAthleteData",
          label: "View Athlete Data",
          description: "Read access to athlete profiles and assessments",
        },
        {
          key: "editAthleteData",
          label: "Edit Athlete Data",
          description: "Modify athlete information and assessments",
        },
        {
          key: "deleteData",
          label: "Delete Data",
          description: "Remove athlete records and videos",
        },
      ],
    },
    {
      title: "Reporting & Analytics",
      icon: FileText,
      permissions: [
        {
          key: "exportReports",
          label: "Export Reports",
          description: "Download CSV and PDF reports",
        },
        {
          key: "accessAnalytics",
          label: "Access Analytics",
          description: "View system-wide analytics dashboard",
        },
        {
          key: "viewAuditLogs",
          label: "View Audit Logs",
          description: "Access compliance and security logs",
        },
      ],
    },
    {
      title: "User Management",
      icon: Users,
      permissions: [
        {
          key: "manageUsers",
          label: "Manage Users",
          description: "Create, suspend, or delete user accounts",
        },
        {
          key: "inviteUsers",
          label: "Invite Users",
          description: "Send invitation emails to new users",
        },
        {
          key: "sendMessages",
          label: "Send Messages",
          description: "Direct messaging with athletes/coaches",
        },
      ],
    },
    {
      title: "System Administration",
      icon: Shield,
      permissions: [
        {
          key: "modifySettings",
          label: "Modify Settings",
          description: "Change platform configuration",
        },
        {
          key: "uploadVideos",
          label: "Upload Videos",
          description: "Submit videos for AI analysis",
        },
        {
          key: "accessBilling",
          label: "Access Billing",
          description: "View and manage billing information",
        },
      ],
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Shield className="size-5 text-purple-700" />
            </div>
            <div>
              <p>Permission Management</p>
              <p className="text-sm text-slate-600 font-normal">{userName}</p>
            </div>
          </DialogTitle>
          <DialogDescription>
            Configure role-based access control and data visibility for this user
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Current Role */}
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-900 mb-1">Current Role</p>
                <p className="text-xs text-slate-600">Role determines default permission set</p>
              </div>
              <Badge className="bg-purple-100 text-purple-700">
                {userRole === "coach"
                  ? "Coach"
                  : userRole === "female_athlete"
                  ? "Female Athlete"
                  : userRole === "male_athlete"
                  ? "Male Athlete"
                  : "Admin"}
              </Badge>
            </div>
          </Card>

          {/* Permission Groups */}
          {permissionGroups.map((group, groupIndex) => (
            <Card key={groupIndex} className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <group.icon className="size-5 text-teal-600" />
                <h3 className="text-sm text-slate-900">{group.title}</h3>
              </div>
              <Separator className="mb-4" />
              <div className="space-y-4">
                {group.permissions.map((permission) => (
                  <div key={permission.key} className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <Label
                        htmlFor={permission.key}
                        className="text-sm text-slate-900 cursor-pointer"
                      >
                        {permission.label}
                      </Label>
                      <p className="text-xs text-slate-600 mt-0.5">{permission.description}</p>
                    </div>
                    <Switch
                      id={permission.key}
                      checked={permissions[permission.key as keyof typeof permissions]}
                      onCheckedChange={(checked) =>
                        setPermissions({ ...permissions, [permission.key]: checked })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>
          ))}

          {/* Warning */}
          <Card className="p-4 bg-amber-50 border-amber-200">
            <div className="flex items-start gap-3">
              <Lock className="size-5 text-amber-700 mt-0.5" />
              <div>
                <p className="text-sm text-amber-900 mb-1">Security Notice</p>
                <p className="text-xs text-amber-700">
                  Changes to permissions take effect immediately. Users with delete and manage
                  permissions have elevated access. Review all changes carefully before saving.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-teal-600 to-cyan-600">
            Save Permissions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
