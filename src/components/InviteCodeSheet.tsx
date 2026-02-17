import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ArrowLeft, Copy, Check, RefreshCw, Users } from "lucide-react";

interface InviteCodeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  userType: "coach" | "physical_therapist" | "athlete";
  inviteCode?: string;
  onGenerateCode?: () => string;
  onConnectWithCode?: (code: string) => Promise<boolean>;
  connectedAthletes?: Array<{ name: string; email: string; lastActive: string }>;
}

export function InviteCodeSheet({
  isOpen,
  onClose,
  userType,
  inviteCode,
  onGenerateCode,
  onConnectWithCode,
  connectedAthletes = [],
}: InviteCodeSheetProps) {
  const [copied, setCopied] = useState(false);
  const [athleteCode, setAthleteCode] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const [connectionSuccess, setConnectionSuccess] = useState(false);

  const handleCopyCode = () => {
    if (inviteCode) {
      navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleGenerateNewCode = () => {
    if (onGenerateCode) {
      onGenerateCode();
    }
  };

  const handleConnectWithCode = async () => {
    if (!athleteCode.trim()) {
      setConnectionError("Please enter a code");
      return;
    }

    setIsConnecting(true);
    setConnectionError("");
    setConnectionSuccess(false);

    try {
      if (onConnectWithCode) {
        const success = await onConnectWithCode(athleteCode.trim().toUpperCase());
        if (success) {
          setConnectionSuccess(true);
          setAthleteCode("");
          setTimeout(() => {
            setConnectionSuccess(false);
          }, 3000);
        } else {
          setConnectionError("Invalid code. Please check and try again.");
        }
      }
    } catch (error) {
      setConnectionError("Failed to connect. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  // Coach/PT View - Share invite code
  if (userType === "coach" || userType === "physical_therapist") {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent side="right" className="w-full sm:max-w-md" hideCloseButton>
          <SheetHeader className="relative pt-2">
            <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
              <ArrowLeft className="size-5 text-slate-600" />
            </SheetClose>
            <SheetTitle className="text-center pt-1">
              {userType === "coach" ? "Invite Athletes" : "Invite Patients"}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Share your invite code with athletes to connect
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 space-y-6 overflow-y-auto pb-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
            {/* Your Invite Code */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="size-5 text-teal-600" />
                  <h3 className="text-slate-900 font-semibold">Your Invite Code</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  Share this code with {userType === "coach" ? "athletes" : "patients"} to connect with them
                </p>

                <div className="space-y-3">
                  {/* Invite Code Display */}
                  <div className="bg-white rounded-lg p-4 border-2 border-teal-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Your Code</p>
                        <p className="text-2xl font-bold text-slate-900 tracking-wider">
                          {inviteCode || "LOADING..."}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyCode}
                        className="hover:bg-teal-100"
                      >
                        {copied ? (
                          <Check className="size-5 text-green-600" />
                        ) : (
                          <Copy className="size-5 text-slate-600" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Shareable Link */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200">
                    <p className="text-xs text-slate-500 mb-2 font-medium">Shareable Link</p>
                    <div className="bg-white rounded-lg p-3 mb-3 border border-purple-200">
                      <p className="text-sm text-purple-700 font-mono break-all">
                        {inviteCode ? `https://athlyze.app/invite/${inviteCode}` : "Generating..."}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (inviteCode) {
                          navigator.clipboard.writeText(`https://athlyze.app/invite/${inviteCode}`);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }
                      }}
                      className="w-full border-purple-300 hover:bg-purple-100 hover:border-purple-400"
                    >
                      <Copy className="size-4 mr-2" />
                      {copied ? "Copied!" : "Copy Link"}
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleGenerateNewCode}
                    variant="outline"
                    className="flex-1"
                    title="Generate new code"
                  >
                    <RefreshCw className="size-4 mr-2" />
                    Generate New Code
                  </Button>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <p className="text-sm font-semibold text-slate-900 mb-2">
                  How to share your invite:
                </p>
                <ol className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600">1.</span>
                    <span>Copy the shareable link or just the code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600">2.</span>
                    <span>
                      Share via text, email, or social media with your {userType === "coach" ? "athletes" : "patients"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600">3.</span>
                    <span>
                      They can click the link or enter the code manually to connect
                    </span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Connected Athletes/Patients */}
            <div className="space-y-3">
              <h3 className="text-slate-900 font-semibold">
                Connected {userType === "coach" ? "Athletes" : "Patients"} ({connectedAthletes.length})
              </h3>

              {connectedAthletes.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200">
                  <Users className="size-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-600">
                    No {userType === "coach" ? "athletes" : "patients"} connected yet
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Share your code to get started!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {connectedAthletes.map((athlete, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                        {athlete.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{athlete.name}</p>
                        <p className="text-xs text-slate-500">{athlete.email}</p>
                      </div>
                      <div className="text-xs text-slate-400">{athlete.lastActive}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  // Athlete View - Enter invite code
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md" hideCloseButton>
        <SheetHeader className="relative pt-2">
          <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
            <ArrowLeft className="size-5 text-slate-600" />
          </SheetClose>
          <SheetTitle className="text-center pt-1">Connect with Coach</SheetTitle>
          <SheetDescription className="sr-only">
            Enter your coach's invite code to connect
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 overflow-y-auto pb-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
          {/* Enter Code */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
              <div className="flex items-center gap-2 mb-3">
                <Users className="size-5 text-teal-600" />
                <h3 className="text-slate-900 font-semibold">Enter Invite Code</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Get your coach's or PT's invite code and enter it below to connect
              </p>

              <div className="space-y-3">
                <Label htmlFor="inviteCode">Invite Code</Label>
                <Input
                  id="inviteCode"
                  type="text"
                  placeholder="e.g., COACH12345"
                  value={athleteCode}
                  onChange={(e) => {
                    setAthleteCode(e.target.value.toUpperCase());
                    setConnectionError("");
                  }}
                  className="text-center text-lg font-semibold tracking-wider"
                  maxLength={15}
                />

                {connectionError && (
                  <p className="text-sm text-red-600">{connectionError}</p>
                )}

                {connectionSuccess && (
                  <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Check className="size-5 text-green-600" />
                    <p className="text-sm text-green-700">Successfully connected!</p>
                  </div>
                )}

                <Button
                  onClick={handleConnectWithCode}
                  disabled={isConnecting || !athleteCode.trim()}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                >
                  {isConnecting ? "Connecting..." : "Connect"}
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <p className="text-sm font-semibold text-slate-900 mb-2">
                How to get your coach's code:
              </p>
              <ol className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-teal-600">1.</span>
                  <span>Ask your coach or PT for their invite code</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-teal-600">2.</span>
                  <span>Enter the code in the field above</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-teal-600">3.</span>
                  <span>Click "Connect" and you're all set!</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Connected Coaches */}
          {connectedAthletes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-slate-900 font-semibold">Your Coaches</h3>
              <div className="space-y-2">
                {connectedAthletes.map((coach, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                      {coach.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{coach.name}</p>
                      <p className="text-xs text-slate-500">{coach.email}</p>
                    </div>
                    <div className="text-xs text-slate-400">{coach.lastActive}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
