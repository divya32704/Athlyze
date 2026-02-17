import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  Check,
  Users,
  Shield,
  TrendingUp,
  Video,
  AlertCircle,
  X,
} from "lucide-react";
import { connectWithInviteCode } from "../lib/connections";
import { toast } from "sonner";

interface ConnectCoachSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (code: string, permissions: DataPermissions) => Promise<boolean>;
  connectedCoaches?: Array<{
    id: string;
    name: string;
    email: string;
    permissions: DataPermissions;
  }>;
  athleteId?: string;
}

export interface DataPermissions {
  streakData: boolean;
  flaggedVideos: boolean;
  riskScore: boolean;
  cycleData: boolean;
  activityHistory: boolean;
}

export function ConnectCoachSheet({
  isOpen,
  onClose,
  onConnect,
  connectedCoaches = [],
  athleteId,
}: ConnectCoachSheetProps) {
  const [coachCode, setCoachCode] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const [connectionSuccess, setConnectionSuccess] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);

  // Data sharing permissions
  const [permissions, setPermissions] = useState<DataPermissions>({
    streakData: true,
    flaggedVideos: true,
    riskScore: true,
    cycleData: false,
    activityHistory: true,
  });

  const handlePermissionToggle = (key: keyof DataPermissions) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleConnect = async () => {
    if (!coachCode.trim() || !athleteId) {
      setConnectionError("Please enter a coach code");
      return;
    }

    setIsConnecting(true);
    setConnectionError("");
    setConnectionSuccess(false);

    try {
      // Connect using the invite code
      const result = await connectWithInviteCode(athleteId, coachCode.trim().toUpperCase(), permissions);

      if (result.success) {
        setConnectionSuccess(true);
        const coachName = result.coachData?.name || "your coach";
        toast.success(`Successfully connected with ${coachName}!`);
        setCoachCode("");
        setShowPermissions(false);
        setTimeout(() => {
          setConnectionSuccess(false);
          onClose();
        }, 2000);

        // Call the onConnect callback if provided
        if (onConnect) {
          await onConnect(coachCode.trim().toUpperCase(), permissions);
        }
      } else {
        setConnectionError(result.error || "Invalid code. Please check and try again.");
      }
    } catch (error: any) {
      setConnectionError(error.message || "Failed to connect. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  const handleNext = () => {
    if (!coachCode.trim()) {
      setConnectionError("Please enter a coach code");
      return;
    }
    setShowPermissions(true);
    setConnectionError("");
  };

  return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent side="right" className="w-full sm:max-w-lg p-0" hideCloseButton>
        <div className="h-full flex flex-col">
          {/* Header */}
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (showPermissions) {
                    setShowPermissions(false);
                  } else {
                    onClose();
                  }
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors -ml-2"
              >
                <ArrowLeft className="size-5 text-slate-600" />
              </button>
              <div className="flex-1">
                <SheetTitle className="text-slate-900">
                  {showPermissions ? "Data Sharing Permissions" : "Connect with Coach"}
                </SheetTitle>
                <SheetDescription className="text-slate-500 text-sm mt-1">
                  {showPermissions
                    ? "Choose what data to share with your coach"
                    : "Enter your coach's invite code to get started"}
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {!showPermissions ? (
              // Step 1: Enter Coach Code
              <div className="space-y-6">
                {/* Enter Code Card */}
                <Card className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center">
                      <Users className="size-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Coach Invite Code</h3>
                      <p className="text-sm text-slate-600">Ask your coach for their code</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="coachCode" className="text-slate-700">
                      Enter Code
                    </Label>
                    <Input
                      id="coachCode"
                      type="text"
                      placeholder="e.g., NISCHIT6151"
                      value={coachCode}
                      onChange={(e) => {
                        setCoachCode(e.target.value.toUpperCase());
                        setConnectionError("");
                      }}
                      className="text-center text-xl font-bold tracking-wider h-14 border-2"
                      maxLength={20}
                      autoFocus
                    />

                    {connectionError && (
                      <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <AlertCircle className="size-4 text-red-600 flex-shrink-0" />
                        <p className="text-sm text-red-700">{connectionError}</p>
                      </div>
                    )}

                    {connectionSuccess && (
                      <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <Check className="size-5 text-green-600 flex-shrink-0" />
                        <p className="text-sm text-green-700">Successfully connected!</p>
                      </div>
                    )}
                  </div>
                </Card>

                {/* How it Works */}
                <div className="space-y-4">
                  <h3 className="text-slate-900 font-semibold">How it works</h3>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-teal-700 font-semibold text-sm">1</span>
                      </div>
                      <div>
                        <p className="text-slate-900 font-medium">Get your coach's code</p>
                        <p className="text-sm text-slate-600">
                          Your coach will share their unique invite code with you
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-teal-700 font-semibold text-sm">2</span>
                      </div>
                      <div>
                        <p className="text-slate-900 font-medium">Choose what to share</p>
                        <p className="text-sm text-slate-600">
                          Select which data you want your coach to see
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-teal-700 font-semibold text-sm">3</span>
                      </div>
                      <div>
                        <p className="text-slate-900 font-medium">Start training together</p>
                        <p className="text-sm text-slate-600">
                          Your coach can now see your progress and provide feedback
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connected Coaches */}
                {connectedCoaches.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-slate-900 font-semibold">Connected Coaches</h3>
                    <div className="space-y-2">
                      {connectedCoaches.map((coach) => (
                        <Card key={coach.id} className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                              {coach.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">{coach.name}</p>
                              <p className="text-xs text-slate-500">{coach.email}</p>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Connected
                            </Badge>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Step 2: Choose Permissions
              <div className="space-y-6">
                {/* Privacy Notice */}
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <div className="flex gap-3">
                    <Shield className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Your Privacy Matters</p>
                      <p className="text-xs text-blue-700 mt-1">
                        You control what data your coach can see. You can change these settings
                        anytime.
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Permissions List */}
                <div className="space-y-4">
                  <h3 className="text-slate-900 font-semibold">Select Data to Share</h3>

                  {/* Streak Data */}
                  <Card className="p-4 hover:border-teal-200 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="streakData"
                        checked={permissions.streakData}
                        onCheckedChange={() => handlePermissionToggle("streakData")}
                        className="mt-1"
                      />
                      <label
                        htmlFor="streakData"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <TrendingUp className="size-4 text-teal-600" />
                          <p className="font-medium text-slate-900">Streak & Progress</p>
                        </div>
                        <p className="text-sm text-slate-600">
                          Your daily streak, session count, and consistency metrics
                        </p>
                      </label>
                    </div>
                  </Card>

                  {/* Flagged Videos */}
                  <Card className="p-4 hover:border-teal-200 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="flaggedVideos"
                        checked={permissions.flaggedVideos}
                        onCheckedChange={() => handlePermissionToggle("flaggedVideos")}
                        className="mt-1"
                      />
                      <label
                        htmlFor="flaggedVideos"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Video className="size-4 text-orange-600" />
                          <p className="font-medium text-slate-900">Flagged Videos</p>
                        </div>
                        <p className="text-sm text-slate-600">
                          Videos with detected form issues that need coach review
                        </p>
                      </label>
                    </div>
                  </Card>

                  {/* Risk Score */}
                  <Card className="p-4 hover:border-teal-200 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="riskScore"
                        checked={permissions.riskScore}
                        onCheckedChange={() => handlePermissionToggle("riskScore")}
                        className="mt-1"
                      />
                      <label
                        htmlFor="riskScore"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <AlertCircle className="size-4 text-red-600" />
                          <p className="font-medium text-slate-900">Injury Risk Score</p>
                        </div>
                        <p className="text-sm text-slate-600">
                          Your current injury risk assessment and trends
                        </p>
                      </label>
                    </div>
                  </Card>

                  {/* Cycle Data */}
                  <Card className="p-4 hover:border-teal-200 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="cycleData"
                        checked={permissions.cycleData}
                        onCheckedChange={() => handlePermissionToggle("cycleData")}
                        className="mt-1"
                      />
                      <label
                        htmlFor="cycleData"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-pink-600">❤️</span>
                          <p className="font-medium text-slate-900">Menstrual Cycle Data</p>
                          <Badge variant="secondary" className="text-xs">Optional</Badge>
                        </div>
                        <p className="text-sm text-slate-600">
                          Cycle phase and related injury risk insights (female athletes)
                        </p>
                      </label>
                    </div>
                  </Card>

                  {/* Activity History */}
                  <Card className="p-4 hover:border-teal-200 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="activityHistory"
                        checked={permissions.activityHistory}
                        onCheckedChange={() => handlePermissionToggle("activityHistory")}
                        className="mt-1"
                      />
                      <label
                        htmlFor="activityHistory"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-slate-600">📊</span>
                          <p className="font-medium text-slate-900">Activity History</p>
                        </div>
                        <p className="text-sm text-slate-600">
                          Past workouts, exercises, and training sessions
                        </p>
                      </label>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-200 bg-white">
            {!showPermissions ? (
              <Button
                onClick={handleNext}
                disabled={!coachCode.trim()}
                className="w-full h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-base font-medium"
              >
                Next: Choose Permissions
              </Button>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-slate-600 px-1">
                  <span>
                    {Object.values(permissions).filter(Boolean).length} of 5 permissions selected
                  </span>
                </div>
                <Button
                  onClick={handleConnect}
                  disabled={isConnecting || !Object.values(permissions).some(Boolean)}
                  className="w-full h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-base font-medium"
                >
                  {isConnecting ? "Connecting..." : "Connect with Coach"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
