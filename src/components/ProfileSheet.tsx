import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
import {
  User,
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { EditProfileSheet } from "./EditProfileSheet";
import { SettingsSheet } from "./SettingsSheet";
import { InviteCodeSheet } from "./InviteCodeSheet";
import { ConnectCoachSheet } from "./ConnectCoachSheet";
import {
  getInviteCode,
  setInviteCode,
  connectWithInviteCode,
  getConnectedAthletes,
  getConnectedCoaches,
} from "../lib/connections";
import { auth } from "../lib/firebase";

interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout?: () => void;
  userName: string;
  userEmail: string;
  userData?: any;
  isDarkMode?: boolean;
  onThemeChange?: (isDark: boolean) => void;
  userType?: "athlete" | "coach" | "physical_therapist" | "admin";
}

export function ProfileSheet({
  isOpen,
  onClose,
  onLogout,
  userName,
  userEmail,
  userData = {},
  isDarkMode = false,
  onThemeChange = () => {},
  userType = "athlete",
}: ProfileSheetProps) {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isInviteCodeOpen, setIsInviteCodeOpen] = useState(false);
  const [inviteCode, setInviteCodeState] = useState<string>("");
  const [connectedUsers, setConnectedUsers] = useState<any[]>([]);
  const [isLoadingCode, setIsLoadingCode] = useState(false);

  // Load invite code and connections when sheet opens
  useEffect(() => {
    if (isOpen && auth.currentUser) {
      loadInviteCodeAndConnections();
    }
  }, [isOpen, userType]);

  const loadInviteCodeAndConnections = async () => {
    if (!auth.currentUser) return;

    try {
      // Load invite code for coaches/PTs
      if (userType === "coach" || userType === "physical_therapist") {
        let code = await getInviteCode(auth.currentUser.uid);

        // Check if code is in old format (contains hyphens or "COACH"/"PT" prefix)
        const isOldFormat = code && (code.includes("-") || code.startsWith("COACH") || code.startsWith("PT"));

        // Generate new code if doesn't exist or is in old format
        if (!code || isOldFormat) {
          console.log("Generating new invite code format...");
          code = await setInviteCode(
            auth.currentUser.uid,
            userType,
            userName
          );
        }

        setInviteCodeState(code);

        // Load connected athletes
        const athletes = await getConnectedAthletes(auth.currentUser.uid);
        setConnectedUsers(athletes);
      } else if (userType === "athlete") {
        // Load connected coaches for athletes
        const coaches = await getConnectedCoaches(auth.currentUser.uid);
        setConnectedUsers(coaches);
      }
    } catch (error) {
      console.error("Error loading invite code and connections:", error);
    }
  };

  const handleEditProfile = () => {
    setIsEditProfileOpen(true);
  };

  const handleSettings = () => {
    setIsSettingsOpen(true);
  };

  const handleSaveProfile = (updatedData: any) => {
    console.log("Profile updated:", updatedData);
    // In a real app, save to backend/Firebase
  };

  const handleInviteCode = () => {
    setIsInviteCodeOpen(true);
  };

  const menuItems = [
    { icon: User, label: "Edit Profile", onClick: handleEditProfile },
    ...(userType === "coach" || userType === "physical_therapist" || userType === "athlete"
      ? [{
          icon: Users,
          label: userType === "athlete" ? "Connect with Coach" : "Invite Athletes",
          onClick: handleInviteCode,
        }]
      : []),
    { icon: Bell, label: "Notifications", onClick: () => {} },
    { icon: Shield, label: "Privacy & Security", onClick: () => {} },
    { icon: Settings, label: "Settings", onClick: handleSettings },
    { icon: HelpCircle, label: "Help & Support", onClick: () => {} },
  ];

  // Generate initials from userName
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join("");
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent side="right" className="w-full sm:max-w-sm" hideCloseButton>
          <SheetHeader className="relative pt-2">
            <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
              <ArrowLeft className="size-5 text-slate-600" />
            </SheetClose>
            <SheetTitle className="text-center pt-1">Profile</SheetTitle>
            <SheetDescription className="sr-only">
              View and manage your account profile settings
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 overflow-y-auto pb-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
            {/* Profile Info */}
            <div className="flex flex-col items-center text-center mb-8">
              <Avatar className="size-24 mb-4">
                <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-2xl">
                  {getInitials(userName)}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-slate-900">{userName}</h2>
              <p className="text-slate-500 mt-1 text-sm">{userEmail}</p>
              <p className="text-slate-400 text-sm mt-1">Member since Oct 2024</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
                <p className="text-slate-900 text-2xl">12</p>
                <p className="text-slate-600 text-sm mt-1">Sessions</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
                <p className="text-slate-900 text-2xl">23</p>
                <p className="text-slate-600 text-sm mt-1">Risk Score</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
                <p className="text-slate-900 text-2xl">8th</p>
                <p className="text-slate-600 text-sm mt-1">Rank</p>
              </div>
            </div>

            <Separator className="mb-4" />

            {/* Menu Items */}
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={item.onClick}
                    className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="size-5 text-slate-600" />
                      <span className="text-slate-900">{item.label}</span>
                    </div>
                    <ChevronRight className="size-5 text-slate-400" />
                  </button>
                );
              })}
            </div>

            <Separator className="my-4" />

            {/* Logout */}
            <button
              className="w-full flex items-center gap-3 p-4 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              onClick={onLogout}
            >
              <LogOut className="size-5" />
              <span>Log Out</span>
            </button>
          </div>
        </SheetContent>
      </Sheet>

      <EditProfileSheet
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        userData={{
          name: userName,
          email: userEmail,
          ...userData,
        }}
        onSave={handleSaveProfile}
      />

      <SettingsSheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isDarkMode={isDarkMode}
        onThemeChange={onThemeChange}
      />

      {/* Coaches/PTs use InviteCodeSheet to share their code */}
      {(userType === "coach" || userType === "physical_therapist") && (
        <InviteCodeSheet
          isOpen={isInviteCodeOpen}
          onClose={() => setIsInviteCodeOpen(false)}
          userType={userType as any}
          inviteCode={inviteCode}
          onGenerateCode={async () => {
            if (!auth.currentUser) return "";
            setIsLoadingCode(true);
            try {
              const newCode = await setInviteCode(
                auth.currentUser.uid,
                userType as "coach" | "physical_therapist",
                userName
              );
              setInviteCodeState(newCode);
              return newCode;
            } catch (error) {
              console.error("Error generating new code:", error);
              return "";
            } finally {
              setIsLoadingCode(false);
            }
          }}
          onConnectWithCode={async (code) => {
            if (!auth.currentUser) return false;
            try {
              const result = await connectWithInviteCode(auth.currentUser.uid, code);
              if (result.success) {
                // Reload connections
                await loadInviteCodeAndConnections();
              }
              return result.success;
            } catch (error) {
              console.error("Error connecting with code:", error);
              return false;
            }
          }}
          connectedAthletes={connectedUsers}
        />
      )}

      {/* Athletes use ConnectCoachSheet with permissions */}
      {userType === "athlete" && (
        <ConnectCoachSheet
          isOpen={isInviteCodeOpen}
          onClose={() => setIsInviteCodeOpen(false)}
          athleteId={auth.currentUser?.uid}
          onConnect={async (code, permissions) => {
            if (!auth.currentUser) return false;
            try {
              const result = await connectWithInviteCode(
                auth.currentUser.uid,
                code,
                permissions
              );
              if (result.success) {
                // Reload connections
                await loadInviteCodeAndConnections();
              }
              return result.success;
            } catch (error) {
              console.error("Error connecting with code:", error);
              return false;
            }
          }}
          connectedCoaches={connectedUsers.map((coach) => ({
            id: coach.id,
            name: coach.name,
            email: coach.email,
            permissions: {
              streakData: true,
              flaggedVideos: true,
              riskScore: true,
              cycleData: false,
              activityHistory: true,
            },
          }))}
        />
      )}
    </>
  );
}
