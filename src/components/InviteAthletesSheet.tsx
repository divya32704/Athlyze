import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail, Copy, UserPlus, Check, Key } from "lucide-react";
import { toast } from "sonner";
import { getInviteCode, setInviteCode } from "../lib/connections";
import { InviteCodeManager } from "./InviteCodeManager";

interface InviteAthletesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  coachId?: string;
  coachName?: string;
}

export function InviteAthletesSheet({
  isOpen,
  onClose,
  coachId,
  coachName,
}: InviteAthletesSheetProps) {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteEmails, setInviteEmails] = useState<string[]>([]);
  const [codeCopied, setCodeCopied] = useState(false);
  const [inviteCode, setInviteCodeState] = useState<string>("");
  const [loadingCode, setLoadingCode] = useState(false);

  // Load or generate invite code
  useEffect(() => {
    const loadInviteCode = async () => {
      if (!coachId || !coachName) return;

      setLoadingCode(true);
      try {
        let code = await getInviteCode(coachId);

        if (!code) {
          // Generate new code if doesn't exist
          code = await setInviteCode(coachId, "coach", coachName);
        }

        setInviteCodeState(code);
      } catch (error) {
        console.error("Error loading invite code:", error);
        toast.error("Failed to load invite code");
      } finally {
        setLoadingCode(false);
      }
    };

    if (isOpen) {
      loadInviteCode();
    }
  }, [isOpen, coachId, coachName]);

  const handleAddEmail = () => {
    if (inviteEmail && inviteEmail.includes("@")) {
      setInviteEmails([...inviteEmails, inviteEmail]);
      setInviteEmail("");
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  const handleRemoveEmail = (index: number) => {
    setInviteEmails(inviteEmails.filter((_, i) => i !== index));
  };

  const handleSendInvites = () => {
    if (inviteEmails.length > 0) {
      toast.success(
        `${inviteEmails.length} invitation${inviteEmails.length > 1 ? "s" : ""} sent successfully!`
      );
      setInviteEmails([]);
      onClose();
    } else {
      toast.error("Please add at least one email address");
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(inviteCode);
      setCodeCopied(true);
      toast.success("Invite code copied to clipboard!");
      setTimeout(() => setCodeCopied(false), 2000);
    } catch (error) {
      // Fallback for when clipboard API is blocked
      const textArea = document.createElement("textarea");
      textArea.value = inviteCode;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCodeCopied(true);
        toast.success("Invite code copied to clipboard!");
        setTimeout(() => setCodeCopied(false), 2000);
      } catch (err) {
        toast.error("Unable to copy code. Please copy it manually.");
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle className="flex items-center gap-2">
            <UserPlus className="size-5 text-teal-600" />
            Invite Athletes to Your Team
          </SheetTitle>
          <SheetDescription>
            Send email invitations or share your unique invite link with athletes
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 mt-6 pb-8">
          {/* Coach Invite Code Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-slate-900 mb-3 flex items-center gap-2">
                <Key className="size-5 text-teal-600" />
                Your Coach Code
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Share this code with athletes so they can connect with you
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 rounded-xl border-2 border-teal-200">
              {loadingCode ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto"></div>
                  <p className="text-sm text-slate-600 mt-2">Generating code...</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="px-6 py-4 bg-white rounded-lg border-2 border-teal-300">
                      <p className="text-3xl font-bold text-teal-900 tracking-wider">
                        {inviteCode}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleCopyCode}
                    variant={codeCopied ? "default" : "outline"}
                    className={
                      codeCopied
                        ? "w-full bg-green-600 hover:bg-green-700 text-white"
                        : "w-full border-teal-300 hover:bg-teal-50"
                    }
                  >
                    {codeCopied ? (
                      <>
                        <Check className="size-4 mr-2" />
                        Code Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="size-4 mr-2" />
                        Copy Code
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-center text-teal-700 mt-3">
                    Athletes can use this code in the "Coach" tab to connect with you
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-slate-500">OR</span>
            </div>
          </div>

          {/* Email Invitation Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-slate-900 mb-3">Send Email Invitations</h3>
              <p className="text-sm text-slate-600 mb-4">
                Add athlete email addresses to send them a direct invitation to join your team
              </p>
            </div>

            <div className="flex gap-3">
              <Input
                type="email"
                placeholder="athlete@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddEmail()}
              />
              <Button
                onClick={handleAddEmail}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
              >
                <UserPlus className="size-4" />
              </Button>
            </div>

            {/* Added Emails List */}
            {inviteEmails.length > 0 && (
              <div className="space-y-3 mt-4">
                <p className="text-sm text-slate-600">
                  Athletes to invite ({inviteEmails.length}):
                </p>
                <div className="space-y-2.5 max-h-40 overflow-y-auto">
                  {inviteEmails.map((email, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <Mail className="size-4 text-teal-600" />
                        <span className="text-sm text-slate-700">{email}</span>
                      </div>
                      <button
                        onClick={() => handleRemoveEmail(index)}
                        className="text-xs text-red-600 hover:text-red-700 px-2"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={handleSendInvites}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                >
                  <Mail className="size-4 mr-2" />
                  Send {inviteEmails.length} Invitation{inviteEmails.length > 1 ? "s" : ""}
                </Button>
              </div>
            )}
          </div>

          {/* Tips Section */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-5 border border-teal-100 mt-6">
            <h4 className="text-sm text-teal-900 mb-3">How It Works</h4>
            <ul className="space-y-2 text-sm text-teal-800">
              <li>
                • Your coach code is <strong>permanent</strong> and unique to you
              </li>
              <li>• Athletes enter your code in the "Coach" tab to connect</li>
              <li>• Once connected, you'll see them instantly in the Athletes tab</li>
              <li>• You can send messages and review their flagged videos</li>
            </ul>
          </div>

          {/* New Invite Code Manager */}
          {coachId && (
            <div className="mt-8">
              <div className="mb-4">
                <h3 className="text-slate-900 font-semibold">Advanced Invite Codes</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Create invite codes with custom expiration and usage limits
                </p>
              </div>
              <InviteCodeManager coachId={coachId} />
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
