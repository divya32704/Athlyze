import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowRight, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { SignupFlow } from "./SignupFlow";
import { signIn } from "../lib/auth";
import { getUserDocument } from "../lib/firestore";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import logoIcon from "../assets/8704c1909d4a5561ddd8d561da7180bec9ce5230.png";
import logoGradient from "../assets/8704c1909d4a5561ddd8d561da7180bec9ce5230.png";

interface AuthScreenProps {
  onLogin: (
    userType: "male_athlete" | "female_athlete" | "coach" | "physical_therapist" | "admin",
    isSignup?: boolean,
    userData?: {
      uid?: string;
      email: string;
      name: string;
      gender?: "male" | "female" | "prefer_not_to_say";
      lastPeriodDate?: string;
      hasACLInjury?: string;
      aclInjuryDate?: string;
      aclRecoveryPhase?: string;
    }
  ) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [mode, setMode] = useState<"landing" | "login" | "signup">("landing");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const extractNameFromEmail = (email: string): string => {
    const namePart = email.split("@")[0];

    // Replace dots, underscores, and hyphens with spaces
    let formatted = namePart.replace(/[._-]/g, " ");

    // Split by spaces and filter out empty strings
    let words = formatted.split(" ").filter((word) => word.length > 0);

    // If no separators found (e.g., "johnsmith"), try to split camelCase or insert space in middle
    if (words.length === 1 && words[0].length > 1) {
      const word = words[0];
      // Check for camelCase (e.g., "johnSmith" or "JohnSmith")
      const camelCaseMatch = word.match(/^([a-z]+)([A-Z][a-z]+)$/);
      if (camelCaseMatch) {
        words = [camelCaseMatch[1], camelCaseMatch[2]];
      } else {
        // Split in the middle for names like "johnsmith"
        const midPoint = Math.floor(word.length / 2);
        words = [word.slice(0, midPoint), word.slice(midPoint)];
      }
    }

    // Capitalize first letter of each word and make rest lowercase
    const capitalizedWords = words.map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );

    // Join with space and ensure proper spacing
    return capitalizedWords.join(" ").trim();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Safety timeout to reset loading state after 30 seconds
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
      setError("Login timed out. Please check your internet connection and try again.");
    }, 30000);

    // Trim whitespace from inputs
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    // Validate email format
    if (!validateEmail(trimmedEmail)) {
      clearTimeout(timeoutId);
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    // Validate password
    if (trimmedPassword.length < 8) {
      clearTimeout(timeoutId);
      setError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    try {
      // Authenticate with Firebase
      console.log("🔐 Attempting login with:", trimmedEmail);
      console.log("⏰ Login started at:", new Date().toISOString());

      const userCredential = await signIn(trimmedEmail, trimmedPassword);
      const user = userCredential.user;
      console.log("✅ Firebase auth successful:", user.uid);
      console.log("⏰ Auth completed at:", new Date().toISOString());

      // Get user data from Firestore
      console.log("📊 Fetching user document from Firestore...");
      const userData = await getUserDocument(user.uid);
      console.log("⏰ Firestore fetch completed at:", new Date().toISOString());

      if (userData) {
        // User exists in Firestore, use their stored data
        console.log("✅ User logged in from Firebase:", userData);
        clearTimeout(timeoutId);
        setIsLoading(false);
        onLogin(userData.userType, false, {
          uid: userData.uid,
          email: userData.email,
          name: userData.name,
          gender: userData.gender,
          lastPeriodDate: userData.lastPeriodDate,
          hasACLInjury: userData.hasACLInjury,
          aclInjuryDate: userData.aclInjuryDate,
          aclRecoveryPhase: userData.aclRecoveryPhase,
        });
      } else {
        // User authenticated but no Firestore document found
        console.log("⚠️ User authenticated but not found in Firestore");
        clearTimeout(timeoutId);
        setError("User profile not found. Please contact support.");
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error("❌ Login error:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
      console.log("⏰ Error occurred at:", new Date().toISOString());

      clearTimeout(timeoutId);
      setIsLoading(false);

      // Handle specific Firebase auth errors
      // If Firestore read failed due to offline client, present a friendly message
      if (
        error &&
        (error.message?.toLowerCase().includes("client is offline") || error.code === "unavailable")
      ) {
        setError(
          "You appear to be offline. Please check your internet connection and try again. If you have previously signed in on this device, we may be able to continue working offline — otherwise sign in again when online."
        );
        return;
      }
      if (error.code === "auth/user-not-found") {
        setError("No account found with this email. Please sign up first.");
      } else if (error.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again or use 'Forgot password?'");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many failed login attempts. Please try again later or reset your password.");
      } else if (error.code === "auth/invalid-credential") {
        setError("Invalid email or password. Please check your credentials and try again.");
      } else if (error.code === "auth/network-request-failed") {
        setError("Network error. Please check your internet connection and try again.");
      } else if (error.code === "auth/timeout") {
        setError("Request timed out. Please check your connection and try again.");
      } else {
        setError(`Login failed: ${error.message || "Please try again"}`);
      }
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!validateEmail(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      const auth = getAuth();
      await sendPasswordResetEmail(auth, email.trim());
      alert("Password reset email sent! Check your inbox.");
      setError("");
    } catch (error: any) {
      console.error("Password reset error:", error);
      if (error.code === "auth/user-not-found") {
        setError("No account found with this email");
      } else {
        setError("Failed to send reset email. Please try again.");
      }
    }
  };

  if (mode === "signup") {
    return (
      <SignupFlow
        onComplete={(userData) => {
          console.log("🎉 Signup completed with data:", userData);

          let finalUserType:
            | "male_athlete"
            | "female_athlete"
            | "coach"
            | "physical_therapist"
            | "admin";

          if (userData.userType === "admin") {
            finalUserType = "admin";
          } else if (userData.userType === "coach") {
            finalUserType = "coach";
          } else if (userData.userType === "physical_therapist") {
            finalUserType = "physical_therapist";
          } else if (userData.userType === "athlete") {
            // Determine athlete type based on gender
            if (userData.gender === "female") {
              finalUserType = "female_athlete";
            } else {
              // Default to male_athlete for male or prefer_not_to_say
              finalUserType = "male_athlete";
            }
          } else {
            finalUserType = "male_athlete"; // fallback
          }

          console.log("✅ Calling onLogin with userType:", finalUserType, "isSignup: true");

          onLogin(finalUserType, true, {
            email: userData.email,
            name: userData.name,
            gender: userData.gender as "male" | "female" | "prefer_not_to_say" | undefined,
            lastPeriodDate: userData.lastPeriodDate,
          });
        }}
        onBack={() => setMode("landing")}
        onSwitchToLogin={(signupEmail) => {
          if (signupEmail) {
            setEmail(signupEmail);
          }
          setMode("login");
        }}
      />
    );
  }

  if (mode === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-200 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <Card className="w-full max-w-md border-2 border-teal-200 shadow-[0_20px_60px_-15px_rgba(20,184,166,0.5)]">
          <CardHeader className="text-center space-y-2">
            <img src={logoIcon} alt="Athlyze" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4" />
            <CardTitle className="text-xl sm:text-2xl">Welcome Back</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 h-11 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Logging in..." : "Log In"}
                {!isLoading && <ArrowRight className="size-4 ml-2" />}
              </Button>

              <div className="text-center text-sm text-slate-600 pt-2">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className="text-teal-600 hover:text-teal-700 font-medium hover:underline"
                >
                  Sign up
                </button>
              </div>

              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setMode("landing")}
              >
                <ArrowLeft className="size-4 mr-2" />
                Back
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Landing page
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-200 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-md border-2 shadow-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col items-center justify-center space-y-6 sm:space-y-8">
          <img
            src={logoIcon}
            alt="Athlyze"
            className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl"
          />
          <p className="text-slate-600 text-sm sm:text-base lg:text-lg text-center italic">
            "Train smart. Move strong."
          </p>

          <div className="w-full space-y-3 sm:space-y-4 pt-2">
            <Button
              onClick={() => setMode("signup")}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 h-12 sm:h-14 text-base sm:text-lg"
            >
              Get Started
              <ArrowRight className="size-5 sm:size-6 ml-2" />
            </Button>
            <Button
              onClick={() => setMode("login")}
              variant="outline"
              className="w-full h-12 sm:h-14 text-base sm:text-lg"
            >
              I Already Have an Account
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
