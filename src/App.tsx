import { useState, useEffect } from "react";
import { Dashboard } from "./components/Dashboard";
import { Resources } from "./components/Resources";
import { Stories } from "./components/Stories";
import { Thoughts } from "./components/Thoughts";
import { PINModal } from "./components/PINModal";
import { Leaderboard } from "./components/Leaderboard";
import { ProfileSheet } from "./components/ProfileSheet";
import { FindCoach } from "./components/FindCoach";
import { CoachDashboard } from "./components/CoachDashboard";
import { CoachResources } from "./components/CoachResources";
import { CoachLeaderboard } from "./components/CoachLeaderboard";
import { CoachAthletes } from "./components/CoachAthletes";
import { PhysicalTherapistDashboard } from "./components/PhysicalTherapistDashboard";
import { PTPatients } from "./components/PTPatients";
import { PTAssessments } from "./components/PTAssessments";
import { PTResources } from "./components/PTResources";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminUsers } from "./components/AdminUsers";
import { AdminAnalytics } from "./components/AdminAnalytics";
import { AdminSettings } from "./components/AdminSettings";
import { AdminAuditLog } from "./components/AdminAuditLog";
import { AuthScreen } from "./components/AuthScreen";
import { InviteAthletesSheet } from "./components/InviteAthletesSheet";
import { ReviewReportsSheet } from "./components/ReviewReportsSheet";
import { IndividualReportsSheet } from "./components/IndividualReportsSheet";
import { RecoveryDashboard } from "./components/RecoveryDashboard";
import { FullRecoveryProgram } from "./components/FullRecoveryProgram";
import { MilestoneAssessment } from "./components/MilestoneAssessment";
import { PTConsult } from "./components/PTConsult";
import { Toaster } from "./components/ui/sonner";
import { onAuthChange, logOut } from "./lib/auth";
import { getUserDocument } from "./lib/firestore";
import { getConnectedCoaches } from "./lib/connections";
import {
  Home,
  BookOpen,
  Trophy,
  Settings,
  MapPin,
  Users,
  BarChart3,
  Shield,
  Stethoscope,
  ClipboardCheck,
  MessageSquare,
  MessageCircle,
} from "lucide-react";
import logoIcon from "./assets/8704c1909d4a5561ddd8d561da7180bec9ce5230.png";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userType, setUserType] = useState<
    "male_athlete" | "female_athlete" | "coach" | "physical_therapist" | "admin" | null
  >(null);
  const [currentView, setCurrentView] = useState<
    | "dashboard"
    | "resources"
    | "stories"
    | "thoughts"
    | "leaderboard"
    | "findcoach"
    | "athletes"
    | "patients"
    | "assessments"
    | "users"
    | "analytics"
    | "auditlog"
    | "settings"
    | "recovery_program"
    | "recovery_assessment"
    | "consult"
  >("dashboard");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPINModalOpen, setIsPINModalOpen] = useState(false);
  const [isInviteSheetOpen, setIsInviteSheetOpen] = useState(false);
  const [isReviewReportsOpen, setIsReviewReportsOpen] = useState(false);
  const [isIndividualReportsOpen, setIsIndividualReportsOpen] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [userData, setUserData] = useState<{
    uid?: string;
    email: string;
    name: string;
    gender?: "male" | "female" | "prefer_not_to_say";
    lastPeriodDate?: string;
    age?: string;
    weight?: string;
    height?: string;
    experience?: string;
    sports?: string;
    injuries?: string;
    institution?: string;
    location?: string;
    hasACLInjury?: string;
    aclInjuryDate?: string;
    aclRecoveryPhase?: string;
  }>({
    email: "alex.johnson@example.com",
    name: "Alex Johnson",
  });
  const [connectedCoaches, setConnectedCoaches] = useState<
    Array<{
      id: string;
      name: string;
      email: string;
    }>
  >([]);
  const [userStreak, setUserStreak] = useState(12);
  const [userRank, setUserRank] = useState(8);
  const [totalSessions, setTotalSessions] = useState(23);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Listen for auth state changes
  useEffect(() => {
    let isMounted = true;

    // Set a timeout to stop loading if Firebase takes too long
    const timeout = setTimeout(() => {
      if (isMounted) {
        console.warn("⚠️ Firebase auth check timed out");
        setIsLoading(false);
      }
    }, 3000); // 3 second timeout

    const unsubscribe = onAuthChange(async (user) => {
      try {
        if (user) {
          // User is signed in, fetch their data from Firestore
          console.log("🔐 User detected:", user.uid);
          const userDoc = await getUserDocument(user.uid);

          if (userDoc && isMounted) {
            console.log("✅ Auto-login with stored data:", userDoc);
            setUserType(userDoc.userType);
            setIsAuthenticated(true);
            setUserData({
              uid: userDoc.uid,
              email: userDoc.email,
              name: userDoc.name,
              gender: userDoc.gender,
              lastPeriodDate: userDoc.lastPeriodDate,
              hasACLInjury: userDoc.hasACLInjury,
              aclInjuryDate: userDoc.aclInjuryDate,
              aclRecoveryPhase: userDoc.aclRecoveryPhase,
            });

            // Load connected coaches for athletes
            if (userDoc.userType === "male_athlete" || userDoc.userType === "female_athlete") {
              const coaches = await getConnectedCoaches(userDoc.uid);
              setConnectedCoaches(coaches);
            }
          }
        } else {
          // User is signed out
          console.log("🔓 No user detected");
          if (isMounted) {
            setIsAuthenticated(false);
            setUserType(null);
          }
        }
      } catch (error) {
        console.error("❌ Error in auth state change:", error);
      } finally {
        if (isMounted) {
          clearTimeout(timeout);
          setIsLoading(false);
        }
      }
    });

    // Cleanup subscription on unmount
    return () => {
      isMounted = false;
      clearTimeout(timeout);
      unsubscribe();
    };
  }, []);

  // Debug: Log userData changes
  useEffect(() => {
    console.log("🔍 Current userData:", userData);
    console.log("🔍 Has ACL Injury:", userData.hasACLInjury);
    console.log("🔍 ACL Recovery Phase:", userData.aclRecoveryPhase);
    console.log(
      "🔍 Should show recovery dashboard:",
      userData.hasACLInjury === "yes" &&
        (userData.aclRecoveryPhase === "recovery" || userData.aclRecoveryPhase === "just_injured")
    );
  }, [userData]);
  // Scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const handleLogin = (
    type: "male_athlete" | "female_athlete" | "coach" | "physical_therapist" | "admin",
    isSignup?: boolean,
    user?: {
      uid?: string;
      email: string;
      name: string;
      gender?: "male" | "female" | "prefer_not_to_say";
      lastPeriodDate?: string;
      age?: string;
      weight?: string;
      height?: string;
      experience?: string;
      sports?: string;
      injuries?: string;
      institution?: string;
      location?: string;
      hasACLInjury?: string;
      aclInjuryDate?: string;
      aclRecoveryPhase?: string;
    }
  ) => {
    console.log("🔐 handleLogin called:", { type, isSignup, user });

    setUserType(type);
    setIsAuthenticated(true);
    // For coaches, always show returning view (not first time) so we can see the athlete list
    setIsNewUser(type === "coach" ? false : isSignup || false);
    if (user) {
      // If gender is not explicitly set but userType is female_athlete, infer gender
      const userData = {
        ...user,
        gender: user.gender || (type === "female_athlete" ? "female" : undefined),
      };
      setUserData(userData);
      console.log("✅ User authenticated:", { type, isNewUser: isSignup || false, userData });
    }
  };

  const handleLogout = async () => {
    await logOut();
    setIsAuthenticated(false);
    setUserType(null);
    setCurrentView("dashboard");
    setIsNewUser(false);
    setIsInviteSheetOpen(false);
    setIsReviewReportsOpen(false);
    setIsIndividualReportsOpen(false);
    setUserData({ email: "alex.johnson@example.com", name: "Alex Johnson" });
  };

  const handleInviteAthletes = () => {
    setIsInviteSheetOpen(true);
  };

  const handleReviewReports = () => {
    setIsReviewReportsOpen(true);
  };

  const handleViewIndividualReports = () => {
    setIsIndividualReportsOpen(true);
  };

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-200 flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 mb-4">
          <img src={logoIcon} alt="Athlyze" className="w-full h-full object-cover rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          ></div>
          <div
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          ></div>
          <div
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          ></div>
        </div>
        <p className="text-white text-lg mt-4">Loading...</p>
      </div>
    );
  }

  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const handleVideoUpload = (file: File, exerciseType: string) => {
    // For now, just log and show a success message
    console.log("Uploading video:", file.name, "Exercise type:", exerciseType);

    // Increment streak and total sessions
    setUserStreak((prev) => prev + 1);
    setTotalSessions((prev) => prev + 1);

    // Update rank (move up one position if not already #1)
    if (userRank > 1) {
      setUserRank((prev) => prev - 1);
    }

    // In a real app, this would upload to a server
  };

  const uploads = [
    {
      id: "1",
      date: "2025-10-29",
      status: "cleared" as const,
      timestamp: "08:30 AM",
      exerciseType: "warm-up",
      analysisData: {
        overallStatus: "cleared" as const,
        summary: "All movement patterns within acceptable ranges. Good technique demonstrated.",
        assessments: [
          {
            type: "LESS" as const,
            score: 3,
            threshold: 5,
            status: "cleared" as const,
            items: [
              {
                name: "Knee Valgus at Initial Contact",
                value: "No",
                status: "pass" as const,
                description: "Medial knee position relative to ankle",
              },
              {
                name: "Knee Flexion Displacement",
                value: "52°",
                status: "pass" as const,
                description: "Should increase > 45° from IC to peak",
              },
              {
                name: "Trunk Flexion at IC",
                value: "Present",
                status: "pass" as const,
              },
            ],
            coachingCues: [],
          },
          {
            type: "TJA" as const,
            score: 2,
            threshold: 6,
            status: "cleared" as const,
            items: [
              {
                name: "Medial Knee Collapse",
                value: "None observed",
                status: "pass" as const,
              },
            ],
            coachingCues: [],
          },
          {
            type: "SLS" as const,
            score: 8,
            threshold: 15,
            status: "cleared" as const,
            items: [
              {
                name: "FPPA",
                value: "8°",
                status: "pass" as const,
              },
            ],
            coachingCues: [],
          },
        ],
      },
    },
    {
      id: "2",
      date: "2025-10-28",
      status: "flagged" as const,
      timestamp: "09:15 AM",
      exerciseType: "squats",
      flaggedReason: "LESS score: 7/5, SLS FPPA: 18° (high valgus risk)",
      analysisData: {
        overallStatus: "flagged" as const,
        summary:
          "Multiple movement patterns detected that increase ACL injury risk. Review recommended.",
        assessments: [
          {
            type: "LESS" as const,
            score: 7,
            threshold: 5,
            status: "flagged" as const,
            items: [
              {
                name: "Knee Valgus at Initial Contact",
                value: "Yes",
                status: "fail" as const,
                description: "Medial knee position relative to ankle",
              },
              {
                name: "Knee Flexion Displacement",
                value: "38°",
                status: "fail" as const,
                description: "Should increase > 45° from IC to peak",
              },
              {
                name: "Trunk Flexion at IC",
                value: "Minimal",
                status: "fail" as const,
              },
              {
                name: "Stance Width",
                value: "Appropriate",
                status: "pass" as const,
              },
            ],
            coachingCues: [
              "Focus on maintaining knee alignment over toes during landing",
              "Increase knee flexion to absorb impact forces",
              "Practice soft, controlled landings with trunk lean forward",
            ],
          },
          {
            type: "SLS" as const,
            score: 18,
            threshold: 15,
            status: "flagged" as const,
            items: [
              {
                name: "FPPA (Frontal Plane Projection Angle)",
                value: "18°",
                status: "fail" as const,
                description: "Knee valgus angle",
              },
              {
                name: "Pelvic Drop",
                value: "12°",
                status: "fail" as const,
                description: "Contralateral pelvic tilt",
              },
              {
                name: "Hip Adduction",
                value: "Excessive",
                status: "fail" as const,
              },
            ],
            coachingCues: [
              "Strengthen hip abductors (glute medius) with targeted exercises",
              "Practice maintaining level pelvis during single-leg movements",
              "Focus on driving knee outward, not inward",
            ],
          },
        ],
        coachFeedback: {
          coachName: "Coach Sarah Martinez",
          coachInitials: "SM",
          feedbackDate: "2025-10-28",
          feedbackTime: "2:30 PM",
          status: "reviewed" as const,
          comments:
            "Alex, I reviewed your squat video and noticed some important patterns we need to address. Your knee alignment is collapsing inward (valgus) during the descent, which puts significant stress on your ACL. This is often due to weak hip abductors and glute activation. I also see your pelvis dropping on one side, indicating an imbalance.",
          recommendations: [
            "Add 3 sets of clamshells and lateral band walks to your daily warm-up",
            "Practice wall squats with a resistance band around your knees, focusing on pushing knees outward",
            "Work on single-leg balance exercises - aim for 30 seconds per leg with eyes closed",
            "Reduce squat depth until you can maintain proper form throughout the movement",
            "Schedule a 1-on-1 session this week to work on proper squat mechanics",
          ],
        },
      },
    },
    {
      id: "3",
      date: "2025-10-27",
      status: "cleared" as const,
      timestamp: "07:45 AM",
      exerciseType: "planks",
      analysisData: {
        overallStatus: "cleared" as const,
        summary: "All movement patterns within acceptable ranges. Good technique demonstrated.",
        assessments: [
          {
            type: "LESS" as const,
            score: 4,
            threshold: 5,
            status: "cleared" as const,
            items: [
              {
                name: "Knee Valgus at Initial Contact",
                value: "No",
                status: "pass" as const,
              },
            ],
            coachingCues: [],
          },
        ],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-teal-600 via-cyan-600 to-purple-600 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img src={logoIcon} alt="Athlyze" className="w-full h-full object-cover" />
          </div>
          <div className="text-white">
            <p className="text-sm opacity-90">{isNewUser ? "Welcome" : "Welcome back"}</p>
            <p>{userData.name}</p>
          </div>
        </div>
        <button
          onClick={() => setIsProfileOpen(true)}
          className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
        >
          <Settings className="size-5 text-white" />
        </button>
      </div>

      {/* Main Content */}
      <div className="relative">
        {userType === "admin" ? (
          <>
            {currentView === "dashboard" && (
              <AdminDashboard
                onManageUsers={() => setCurrentView("users")}
                onViewAnalytics={() => setCurrentView("analytics")}
                onManageContent={() => setCurrentView("resources")}
              />
            )}
            {currentView === "users" && <AdminUsers />}
            {currentView === "analytics" && <AdminAnalytics />}
            {currentView === "auditlog" && <AdminAuditLog />}
            {currentView === "settings" && <AdminSettings />}
          </>
        ) : userType === "physical_therapist" ? (
          <>
            {currentView === "dashboard" && (
              <PhysicalTherapistDashboard
                isFirstTime={isNewUser}
                onViewPatients={() => setCurrentView("patients")}
                onViewAssessments={() => setCurrentView("assessments")}
                onExportReports={() => {
                  // Handle export
                  console.log("Exporting clinical reports");
                }}
              />
            )}
            {currentView === "resources" && <PTResources />}
            {currentView === "patients" && <PTPatients />}
            {currentView === "assessments" && <PTAssessments />}
          </>
        ) : userType === "coach" ? (
          <>
            {currentView === "dashboard" && (
              <CoachDashboard
                isFirstTime={isNewUser}
                onInviteAthletes={handleInviteAthletes}
                onReviewReports={handleReviewReports}
                onViewIndividualReports={handleViewIndividualReports}
                coachId={userData.uid}
                coachName={userData.name}
              />
            )}
            {currentView === "resources" && <CoachResources />}
            {currentView === "leaderboard" && <CoachLeaderboard isFirstTime={isNewUser} />}
            {currentView === "athletes" && (
              <CoachAthletes
                isFirstTime={isNewUser}
                onInviteAthletes={handleInviteAthletes}
                coachId={userData.uid}
                coachName={userData.name}
              />
            )}
          </>
        ) : (
          <>
            {/* Check if athlete is in recovery phase */}
            {userData.hasACLInjury === "yes" &&
            (userData.aclRecoveryPhase === "recovery" ||
              userData.aclRecoveryPhase === "just_injured") ? (
              <>
                {/* Recovery Athlete Views */}
                {currentView === "dashboard" && (
                  <RecoveryDashboard
                    athleteName={userData.name.split(" ")[0]}
                    onNavigateToAssessment={() => setCurrentView("recovery_assessment")}
                    onNavigateToProgram={() => setCurrentView("recovery_program")}
                  />
                )}
                {currentView === "recovery_program" && (
                  <FullRecoveryProgram onBack={() => setCurrentView("dashboard")} />
                )}
                {currentView === "recovery_assessment" && (
                  <MilestoneAssessment onBack={() => setCurrentView("dashboard")} />
                )}
                {currentView === "consult" && <PTConsult />}
                {currentView === "resources" && <Resources onVideoUpload={handleVideoUpload} />}
                {currentView === "thoughts" && (
                  <Thoughts userName={userData.name} isRecovering={true} />
                )}
                {currentView === "stories" && <Stories />}
              </>
            ) : (
              <>
                {/* Normal Athlete Views */}
                {currentView === "dashboard" && (
                  <Dashboard
                    uploads={isNewUser ? [] : uploads}
                    gender={userData.gender}
                    lastPeriodDate={userData.lastPeriodDate}
                    userId={userData.uid}
                    userName={userData.name}
                    connectedCoaches={connectedCoaches}
                  />
                )}
                {currentView === "resources" && <Resources onVideoUpload={handleVideoUpload} />}
                {currentView === "thoughts" && (
                  <Thoughts userName={userData.name} isRecovering={false} />
                )}
                {currentView === "stories" && <Stories />}
                {currentView === "leaderboard" && (
                  <Leaderboard
                    userName={userData.name}
                    userStreak={userStreak}
                    userRank={userRank}
                    totalSessions={totalSessions}
                  />
                )}
                {currentView === "findcoach" && (
                  <FindCoach
                    userId={userData.uid}
                    onCoachConnected={async () => {
                      // Reload connected coaches
                      if (userData.uid) {
                        const coaches = await getConnectedCoaches(userData.uid);
                        setConnectedCoaches(coaches);
                      }
                    }}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 max-w-7xl mx-auto">
        <div className="flex items-center justify-between px-2 sm:px-4 lg:px-6 py-3 pb-safe">
          {userType === "admin" ? (
            <>
              <button
                onClick={() => setCurrentView("dashboard")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "dashboard"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Home className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Home</span>
              </button>

              <button
                onClick={() => setCurrentView("users")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "users" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Users className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Users</span>
              </button>

              <button
                onClick={() => setCurrentView("analytics")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "analytics"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <BarChart3 className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Analytics</span>
              </button>

              <button
                onClick={() => setCurrentView("auditlog")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "auditlog"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Shield className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Audit</span>
              </button>

              <button
                onClick={() => setCurrentView("settings")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "settings"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Settings className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Settings</span>
              </button>
            </>
          ) : userType === "physical_therapist" ? (
            <>
              <button
                onClick={() => setCurrentView("resources")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "resources"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <BookOpen className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Resources</span>
              </button>

              <button
                onClick={() => setCurrentView("dashboard")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "dashboard"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Home className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Dashboard</span>
              </button>

              <button
                onClick={() => setCurrentView("assessments")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "assessments"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <ClipboardCheck className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Assessments</span>
              </button>

              <button
                onClick={() => setCurrentView("patients")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-4 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "patients"
                    ? "text-teal-600"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Stethoscope className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Patients</span>
              </button>
            </>
          ) : userType === "coach" ? (
            <>
              <button
                onClick={() => setCurrentView("resources")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "resources"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <BookOpen className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Resources</span>
              </button>

              <button
                onClick={() => setCurrentView("dashboard")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "dashboard"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Home className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Dashboard</span>
              </button>

              <button
                onClick={() => setCurrentView("leaderboard")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "leaderboard"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Trophy className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Leaderboard</span>
              </button>

              <button
                onClick={() => setCurrentView("athletes")}
                className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                  currentView === "athletes"
                    ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Users className="size-5 lg:size-6" />
                <span className="text-xs sm:text-sm">Athletes</span>
              </button>
            </>
          ) : (
            <>
              {/* Check if recovery athlete */}
              {userData.hasACLInjury === "yes" &&
              (userData.aclRecoveryPhase === "recovery" ||
                userData.aclRecoveryPhase === "just_injured") ? (
                <>
                  {/* Recovery Athlete Navigation: Resources, Thoughts, Stories, Dashboard, Consult */}
                  <button
                    onClick={() => setCurrentView("resources")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "resources"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <BookOpen className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Resources</span>
                  </button>

                  <button
                    onClick={() => setIsPINModalOpen(true)}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "thoughts"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <MessageCircle className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Thoughts</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("stories")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "stories"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <MessageSquare className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Stories</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("dashboard")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "dashboard"
                        ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <Home className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Dashboard</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("consult")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "consult"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <Stethoscope className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Consult</span>
                  </button>
                </>
              ) : (
                <>
                  {/* Normal Athlete Navigation */}
                  <button
                    onClick={() => setCurrentView("resources")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "resources"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <BookOpen className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Resources</span>
                  </button>

                  <button
                    onClick={() => setIsPINModalOpen(true)}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "thoughts"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <MessageCircle className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Thoughts</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("stories")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "stories"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <MessageSquare className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Stories</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("dashboard")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "dashboard"
                        ? "text-teal-600 bg-gradient-to-r from-teal-50 to-cyan-50"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <Home className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Dashboard</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("leaderboard")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "leaderboard"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <Trophy className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Leaderboard</span>
                  </button>

                  <button
                    onClick={() => setCurrentView("findcoach")}
                    className={`flex flex-col items-center gap-1 px-2 lg:px-3 py-2 rounded-lg transition-colors flex-1 ${
                      currentView === "findcoach"
                        ? "text-teal-600"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <MapPin className="size-5 lg:size-6" />
                    <span className="text-xs sm:text-sm">Coach</span>
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Profile Sheet */}
      <ProfileSheet
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onLogout={handleLogout}
        userName={userData.name}
        userEmail={userData.email}
        userData={userData}
        isDarkMode={isDarkMode}
        onThemeChange={setIsDarkMode}
        userType={userType as any}
      />

      {/* PIN Modal for Thoughts */}
      <PINModal
        isOpen={isPINModalOpen}
        onClose={() => setIsPINModalOpen(false)}
        onSuccess={() => {
          setIsPINModalOpen(false);
          setCurrentView("thoughts");
        }}
      />

      {/* Invite Athletes Sheet - Coach Only */}
      {userType === "coach" && (
        <>
          <InviteAthletesSheet
            isOpen={isInviteSheetOpen}
            onClose={() => setIsInviteSheetOpen(false)}
            coachId={userData.uid}
            coachName={userData.name}
          />
          <ReviewReportsSheet
            isOpen={isReviewReportsOpen}
            onClose={() => setIsReviewReportsOpen(false)}
          />
          <IndividualReportsSheet
            isOpen={isIndividualReportsOpen}
            onClose={() => setIsIndividualReportsOpen(false)}
          />
        </>
      )}

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
