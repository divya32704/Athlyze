import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Textarea } from "./ui/textarea";
import {
  Settings,
  Bell,
  Shield,
  Database,
  Mail,
  Video,
  AlertTriangle,
  Save,
  RefreshCw,
  Download,
  Upload,
  Server,
} from "lucide-react";
import { Separator } from "./ui/separator";
import { toast } from "sonner";

export function AdminSettings() {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [settings, setSettings] = useState({
    // Notification Settings
    emailNotifications: true,
    systemAlerts: true,
    userReports: false,
    weeklyDigest: true,

    // Security Settings
    twoFactorAuth: true,
    sessionTimeout: "30",
    passwordExpiry: "90",

    // Platform Settings
    maintenanceMode: false,
    newUserRegistration: true,
    videoUploadLimit: "500",
    maxFileSize: "100",

    // Email Settings
    smtpServer: "smtp.example.com",
    smtpPort: "587",
    senderEmail: "noreply@athlyze.com",

    // AI Analysis Settings
    autoFlagThreshold: "70",
    analysisDelay: "instant",
    retentionPeriod: "365",

    // AI Risk Score Algorithm Weightings
    femaleGenderMultiplier: "1.5",
    obesityWeight: "1.3",
    kneeValgusMultiplier: "1.8",
    hipDropWeight: "1.4",
    trunkLeanMultiplier: "1.2",
    landingAsymmetryFactor: "1.6",
  });

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    toast.success("Settings saved successfully", {
      description: "All system configurations have been updated",
    });
    setHasUnsavedChanges(false);
  };

  const handleReset = () => {
    toast.success("Settings reset to defaults", {
      description: "All configurations have been restored to factory defaults",
    });
    setHasUnsavedChanges(false);
  };

  const handleBackup = () => {
    toast.success("Database backup initiated", {
      description: "Backup process started. You'll be notified when complete.",
    });
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,.csv";
    input.onchange = (e: any) => {
      const file = e.target?.files?.[0];
      if (file) {
        toast.success("Configuration import started", {
          description: `Importing data from ${file.name}...`,
        });
      }
    };
    input.click();
  };

  const handleTestEmail = () => {
    toast.success("Test email sent", {
      description: "Check your inbox to verify SMTP configuration",
    });
  };

  const handleViewBackupHistory = () => {
    toast.info("Opening backup history...", {
      description: "Showing last 30 backup records",
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-1">System Settings</h1>
          <p className="text-slate-600">Configure platform settings and preferences</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="size-4 mr-2" />
            Reset
          </Button>
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={handleSave}
          >
            <Save className="size-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Notification Settings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Bell className="size-5 text-blue-700" />
          </div>
          <div>
            <h2 className="text-slate-900">Notification Settings</h2>
            <p className="text-sm text-slate-600">Manage system notification preferences</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-slate-500">Receive email alerts for important events</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, emailNotifications: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>System Alerts</Label>
              <p className="text-sm text-slate-500">Get notified about system issues</p>
            </div>
            <Switch
              checked={settings.systemAlerts}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, systemAlerts: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>User Reports</Label>
              <p className="text-sm text-slate-500">Daily user activity reports</p>
            </div>
            <Switch
              checked={settings.userReports}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, userReports: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Digest</Label>
              <p className="text-sm text-slate-500">Weekly platform performance summary</p>
            </div>
            <Switch
              checked={settings.weeklyDigest}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, weeklyDigest: checked })
              }
            />
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Shield className="size-5 text-purple-700" />
          </div>
          <div>
            <h2 className="text-slate-900">Security Settings</h2>
            <p className="text-sm text-slate-600">Configure security and authentication</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Two-Factor Authentication</Label>
              <p className="text-sm text-slate-500">Require 2FA for admin accounts</p>
            </div>
            <Switch
              checked={settings.twoFactorAuth}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, twoFactorAuth: checked })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Session Timeout (minutes)</Label>
            <Input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
              placeholder="30"
            />
            <p className="text-sm text-slate-500">Automatically log out inactive users</p>
          </div>

          <div className="space-y-2">
            <Label>Password Expiry (days)</Label>
            <Input
              type="number"
              value={settings.passwordExpiry}
              onChange={(e) => setSettings({ ...settings, passwordExpiry: e.target.value })}
              placeholder="90"
            />
            <p className="text-sm text-slate-500">Force password change after specified days</p>
          </div>
        </div>
      </Card>

      {/* Platform Settings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-teal-100 rounded-lg">
            <Settings className="size-5 text-teal-700" />
          </div>
          <div>
            <h2 className="text-slate-900">Platform Settings</h2>
            <p className="text-sm text-slate-600">General platform configuration</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="flex items-center gap-2">
                Maintenance Mode
                {settings.maintenanceMode && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                )}
              </Label>
              <p className="text-sm text-slate-500">Disable access for non-admin users</p>
            </div>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, maintenanceMode: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>New User Registration</Label>
              <p className="text-sm text-slate-500">Allow new users to sign up</p>
            </div>
            <Switch
              checked={settings.newUserRegistration}
              onCheckedChange={(checked: boolean) =>
                setSettings({ ...settings, newUserRegistration: checked })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Monthly Video Upload Limit (per user)</Label>
            <Input
              type="number"
              value={settings.videoUploadLimit}
              onChange={(e) => setSettings({ ...settings, videoUploadLimit: e.target.value })}
              placeholder="500"
            />
            <p className="text-sm text-slate-500">Maximum videos per user per month</p>
          </div>

          <div className="space-y-2">
            <Label>Max File Size (MB)</Label>
            <Input
              type="number"
              value={settings.maxFileSize}
              onChange={(e) => setSettings({ ...settings, maxFileSize: e.target.value })}
              placeholder="100"
            />
            <p className="text-sm text-slate-500">Maximum upload file size</p>
          </div>
        </div>
      </Card>

      {/* Email Settings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <Mail className="size-5 text-green-700" />
          </div>
          <div>
            <h2 className="text-slate-900">Email Configuration</h2>
            <p className="text-sm text-slate-600">SMTP server and email settings</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>SMTP Server</Label>
            <Input
              value={settings.smtpServer}
              onChange={(e) => setSettings({ ...settings, smtpServer: e.target.value })}
              placeholder="smtp.example.com"
            />
          </div>

          <div className="space-y-2">
            <Label>SMTP Port</Label>
            <Input
              type="number"
              value={settings.smtpPort}
              onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
              placeholder="587"
            />
          </div>

          <div className="space-y-2">
            <Label>Sender Email</Label>
            <Input
              type="email"
              value={settings.senderEmail}
              onChange={(e) => setSettings({ ...settings, senderEmail: e.target.value })}
              placeholder="noreply@athlyze.com"
            />
          </div>

          <Button variant="outline" className="w-full" onClick={handleTestEmail}>
            <Mail className="size-4 mr-2" />
            Test Email Configuration
          </Button>
        </div>
      </Card>

      {/* AI Analysis Settings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-amber-100 rounded-lg">
            <Video className="size-5 text-amber-700" />
          </div>
          <div>
            <h2 className="text-slate-900">AI Analysis Settings</h2>
            <p className="text-sm text-slate-600">Configure video analysis parameters</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Auto-Flag Threshold (%)</Label>
            <Input
              type="number"
              value={settings.autoFlagThreshold}
              onChange={(e) => setSettings({ ...settings, autoFlagThreshold: e.target.value })}
              placeholder="70"
            />
            <p className="text-sm text-slate-500">
              Automatically flag videos with risk score above this threshold
            </p>
          </div>

          <div className="space-y-2">
            <Label>Analysis Processing</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={settings.analysisDelay}
              onChange={(e) => setSettings({ ...settings, analysisDelay: e.target.value })}
            >
              <option value="instant">Instant</option>
              <option value="5min">5 minutes</option>
              <option value="15min">15 minutes</option>
              <option value="1hour">1 hour</option>
            </select>
            <p className="text-sm text-slate-500">Delay before processing uploaded videos</p>
          </div>

          <div className="space-y-2">
            <Label>Data Retention Period (days)</Label>
            <Input
              type="number"
              value={settings.retentionPeriod}
              onChange={(e) => setSettings({ ...settings, retentionPeriod: e.target.value })}
              placeholder="365"
            />
            <p className="text-sm text-slate-500">How long to keep video and analysis data</p>
          </div>
        </div>
      </Card>

      {/* AI Risk Score Algorithm Weightings */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <AlertTriangle className="size-5 text-red-700" />
          </div>
          <div>
            <h2 className="text-slate-900">AI Risk Score Algorithm Weightings</h2>
            <p className="text-sm text-slate-600">
              Adjust multipliers for biomechanical risk factors
            </p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Female Gender Multiplier</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.femaleGenderMultiplier}
              onChange={(e) => setSettings({ ...settings, femaleGenderMultiplier: e.target.value })}
              placeholder="1.5"
            />
            <p className="text-sm text-slate-500">
              Risk score multiplier for female athletes (Research shows 2-8x higher ACL injury rate)
            </p>
          </div>

          <div className="space-y-2">
            <Label>Obesity Factor Weight</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.obesityWeight}
              onChange={(e) => setSettings({ ...settings, obesityWeight: e.target.value })}
              placeholder="1.3"
            />
            <p className="text-sm text-slate-500">Weight applied when BMI indicates obesity</p>
          </div>

          <div className="space-y-2">
            <Label>Knee Valgus Severity Multiplier</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.kneeValgusMultiplier}
              onChange={(e) => setSettings({ ...settings, kneeValgusMultiplier: e.target.value })}
              placeholder="1.8"
            />
            <p className="text-sm text-slate-500">
              Critical biomechanical risk factor - inward knee collapse
            </p>
          </div>

          <div className="space-y-2">
            <Label>Hip Drop/Trendelenburg Weight</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.hipDropWeight}
              onChange={(e) => setSettings({ ...settings, hipDropWeight: e.target.value })}
              placeholder="1.4"
            />
            <p className="text-sm text-slate-500">Pelvic control deficiency indicator</p>
          </div>

          <div className="space-y-2">
            <Label>Trunk Lean Severity Multiplier</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.trunkLeanMultiplier}
              onChange={(e) => setSettings({ ...settings, trunkLeanMultiplier: e.target.value })}
              placeholder="1.2"
            />
            <p className="text-sm text-slate-500">Excessive forward or lateral trunk movement</p>
          </div>

          <div className="space-y-2">
            <Label>Landing Asymmetry Factor</Label>
            <Input
              type="number"
              step="0.1"
              value={settings.landingAsymmetryFactor}
              onChange={(e) => setSettings({ ...settings, landingAsymmetryFactor: e.target.value })}
              placeholder="1.6"
            />
            <p className="text-sm text-slate-500">Bilateral landing difference threshold</p>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900 mb-2">Algorithm Calibration Note</p>
            <p className="text-xs text-blue-700">
              These weightings are applied to raw biomechanical measurements to calculate final risk
              scores. Changes affect all future analyses. Consult research literature before
              adjusting clinical parameters.
            </p>
          </div>
        </div>
      </Card>

      {/* Database Management */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <Database className="size-5 text-red-700" />
          </div>
          <div>
            <h2 className="text-slate-900">Database Management</h2>
            <p className="text-sm text-slate-600">Backup and restore database</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-3">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
            <AlertTriangle className="size-5 text-amber-600 mt-0.5" />
            <div>
              <p className="text-sm text-amber-900 mb-1">Last backup: 2 hours ago</p>
              <p className="text-xs text-amber-700">Next scheduled backup: In 22 hours</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full" onClick={handleBackup}>
              <Download className="size-4 mr-2" />
              Backup Now
            </Button>
            <Button variant="outline" className="w-full" onClick={handleImport}>
              <Upload className="size-4 mr-2" />
              Import Data
            </Button>
          </div>

          <Button variant="outline" className="w-full" onClick={handleViewBackupHistory}>
            <Server className="size-4 mr-2" />
            View Backup History
          </Button>
        </div>
      </Card>

      {/* Save/Reset Actions */}
      <div className="flex items-center justify-end gap-3 pt-4">
        <Button variant="outline" onClick={handleReset}>
          <RefreshCw className="size-4 mr-2" />
          Reset to Defaults
        </Button>
        <Button
          className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
          onClick={handleSave}
        >
          <Save className="size-4 mr-2" />
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
