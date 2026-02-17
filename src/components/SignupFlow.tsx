import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  User,
  GraduationCap,
  Stethoscope,
  Eye,
  EyeOff,
} from "lucide-react";
import { Progress } from "./ui/progress";
import { signUp } from "../lib/auth";
import { createUserDocument } from "../lib/firestore";
import logoIcon from "../assets/8704c1909d4a5561ddd8d561da7180bec9ce5230.png";

interface SignupFlowProps {
  onComplete: (userData: {
    email: string;
    name: string;
    userType: string;
    gender?: string;
    lastPeriodDate?: string;
  }) => void;
  onBack: () => void;
  onSwitchToLogin?: (email?: string) => void;
}

// Institution data
const US_UNIVERSITIES = [
  // Louisiana Universities
  "Louisiana State University (LSU)",
  "Tulane University",
  "University of Louisiana at Lafayette",
  "University of Louisiana at Monroe (ULM)",
  "Louisiana Tech University",
  "University of New Orleans",
  "Southeastern Louisiana University",
  "Northwestern State University",
  "Nicholls State University",
  "McNeese State University",
  "Grambling State University",
  "Southern University",
  "Loyola University New Orleans",
  "Xavier University of Louisiana",
  "Dillard University",
  "Centenary College of Louisiana",
  "Louisiana College",
  // Major National Universities
  "Harvard University",
  "Stanford University",
  "MIT",
  "Yale University",
  "Princeton University",
  "Columbia University",
  "University of Chicago",
  "University of Pennsylvania",
  "Duke University",
  "Northwestern University",
  "Johns Hopkins University",
  "Cornell University",
  "Brown University",
  "Vanderbilt University",
  "Rice University",
  "Notre Dame",
  "UCLA",
  "UC Berkeley",
  "University of Michigan",
  "University of Virginia",
  "Georgetown University",
  "USC",
  "Carnegie Mellon University",
  "Emory University",
  "University of North Carolina",
  "University of Florida",
  "University of Texas Austin",
  "Ohio State University",
  "Penn State University",
  "University of Wisconsin",
  "University of Illinois",
  "University of Washington",
  "Boston University",
  "New York University",
  "Other",
].sort();

const US_HIGH_SCHOOLS = [
  // Louisiana High Schools
  "Baton Rouge Magnet High School",
  "Catholic High School (Baton Rouge)",
  "Episcopal High School",
  "Jesuit High School (New Orleans)",
  "Brother Martin High School",
  "Archbishop Rummel High School",
  "Archbishop Shaw High School",
  "Holy Cross School",
  "Mount Carmel Academy",
  "Dominican High School",
  "St. Joseph's Academy",
  "Benjamin Franklin High School",
  "McMain Magnet School",
  "Lafayette High School",
  "Acadiana High School",
  "Northside High School",
  "Southside High School",
  "Dutchtown High School",
  "East Ascension High School",
  "St. Thomas More Catholic High School",
  "Parkway High School",
  "Captain Shreve High School",
  "Airline High School",
  "Byrd High School",
  "Caddo Magnet High School",
  "C.E. Byrd High School",
  "Ruston High School",
  "Neville High School",
  "Ouachita Parish High School",
  "West Monroe High School",
  "Zachary High School",
  "Walker High School",
  "Denham Springs High School",
  "Live Oak High School",
  "Central High School",
  "Scotlandville High School",
  "Woodlawn High School",
  "Istrouma High School",
  "McKinley High School",
  "Glen Oaks High School",
  // Common National Names
  "Lincoln High School",
  "Washington High School",
  "Roosevelt High School",
  "Jefferson High School",
  "Madison High School",
  "Wilson High School",
  "Kennedy High School",
  "Franklin High School",
  "Jackson High School",
  "Hamilton High School",
  "Adams High School",
  "Monroe High School",
  "Liberty High School",
  "Heritage High School",
  "Summit High School",
  "Riverside High School",
  "Oak Ridge High School",
  "Mountain View High School",
  "Other",
].sort();

const SPORTS_CLUBS = [
  // Louisiana Sports Clubs & Gyms
  "YMCA of the Capital Area",
  "YMCA of Greater New Orleans",
  "YMCA of Acadiana",
  "Anytime Fitness Baton Rouge",
  "Anytime Fitness Lafayette",
  "Anytime Fitness New Orleans",
  "Planet Fitness Baton Rouge",
  "Planet Fitness Lafayette",
  "Planet Fitness Metairie",
  "LA Fitness Baton Rouge",
  "LA Fitness Metairie",
  "The Fitness Principle",
  "Red Lerille's Health Club",
  "Courthouse Fitness",
  "Elmwood Fitness Center",
  "Crescent City Fitness",
  "Steel Gym",
  "Crossfit NOLA",
  "Crossfit Atchafalaya",
  "Crossfit BR",
  "Orange Theory Baton Rouge",
  "Orange Theory New Orleans",
  "F45 Training Baton Rouge",
  "F45 Training New Orleans",
  // National Chains
  "YMCA",
  "LA Fitness",
  "Gold's Gym",
  "24 Hour Fitness",
  "Planet Fitness",
  "CrossFit",
  "Orange Theory",
  "F45 Training",
  "Pure Barre",
  "SoulCycle",
  "Equinox",
  "Crunch Fitness",
  "Anytime Fitness",
  "Snap Fitness",
  "Local Sports Club",
  "Community Recreation Center",
  "Other",
].sort();

const PT_CLINICS_AND_HOSPITALS = [
  // Louisiana Hospitals & Medical Centers
  "LSU Health Sciences Center",
  "Ochsner Health System",
  "Tulane Medical Center",
  "Our Lady of the Lake Regional Medical Center",
  "Baton Rouge General Medical Center",
  "Pennington Biomedical Research Center",
  "New Orleans East Hospital",
  "Lindy Boggs Medical Center",
  "Interim LSU Hospital",
  "Shreveport Corpus Christi Hospital",
  // Regional Medical Centers
  "Mayo Clinic Louisiana",
  "Cleveland Clinic",
  "Shriners Hospital for Children",
  "Children's Hospital New Orleans",
  // National Hospital Systems
  "Cleveland Clinic Sports Medicine",
  "Mayo Clinic Sports Medicine",
  "Stanford Sports Medicine",
  "University of Florida Sports Medicine",
  "UCLA Sports Medicine",
  // Sports Medicine Clinics & Rehabilitation Centers
  "Baton Rouge Sports Medicine Clinic",
  "New Orleans Sports Medicine",
  "Elite Sports Performance",
  "Peak Performance PT",
  "Champion Physical Therapy",
  "Pinnacle Sports Medicine",
  "Speedway Physical Therapy",
  "Active Life Physical Therapy",
  "Sports Physical Therapy Associates",
  "ACL Specialist Clinics",
  "Performance Rehabilitation Center",
  "Sports Medicine Institute",
  "Other",
].sort();

const PT_HIGH_SCHOOLS_AND_UNIVERSITIES = [
  // Louisiana Universities
  "Louisiana State University (LSU)",
  "Tulane University",
  "University of Louisiana at Lafayette",
  "University of Louisiana at Monroe (ULM)",
  "Louisiana Tech University",
  "University of New Orleans",
  "Southeastern Louisiana University",
  "Northwestern State University",
  "Nicholls State University",
  "McNeese State University",
  "Grambling State University",
  "Southern University",
  "Loyola University New Orleans",
  "Xavier University of Louisiana",
  "Dillard University",
  "Centenary College of Louisiana",
  // Major National Universities
  "Harvard University",
  "Stanford University",
  "MIT",
  "Yale University",
  "Princeton University",
  "Columbia University",
  "University of Chicago",
  "University of Pennsylvania",
  "Duke University",
  "Northwestern University",
  // High Schools with Athletic Programs
  "Baton Rouge Magnet High School",
  "Catholic High School (Baton Rouge)",
  "Episcopal High School",
  "Jesuit High School (New Orleans)",
  "Brother Martin High School",
  "Archbishop Rummel High School",
  "Sacred Heart High School",
  "St. Augustine High School",
  "Other",
].sort();

export function SignupFlow({ onComplete, onBack, onSwitchToLogin }: SignupFlowProps) {
  const [step, setStep] = useState(1);

  // User type selection
  const [userType, setUserType] = useState<
    "athlete" | "coach" | "physical_therapist" | "admin" | ""
  >("");

  // Common fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "prefer_not_to_say" | "">("");

  // Athlete-specific fields
  const [hasACLInjury, setHasACLInjury] = useState<"yes" | "no" | "">("");
  const [aclInjuryDate, setAclInjuryDate] = useState("");
  const [aclRecoveryPhase, setAclRecoveryPhase] = useState<
    "just_injured" | "recovery" | "recovered" | ""
  >("");
  const [isAffiliated, setIsAffiliated] = useState<"yes" | "no" | "">("");
  const [institutionType, setInstitutionType] = useState<"university" | "school" | "club" | "">("");
  const [institution, setInstitution] = useState("");
  const [showOtherInstitution, setShowOtherInstitution] = useState(false);

  // Coach institution fields (same as athlete)
  const [coachInstitutionType, setCoachInstitutionType] = useState<
    "university" | "school" | "club" | ""
  >("");
  const [showOtherCoachInstitution, setShowOtherCoachInstitution] = useState(false);
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [heightFeet, setHeightFeet] = useState("");
  const [heightInches, setHeightInches] = useState("");
  const [experience, setExperience] = useState("");
  const [sports, setSports] = useState("");
  const [injuries, setInjuries] = useState("");
  const [lastPeriod, setLastPeriod] = useState("");

  // Coach-specific fields
  const [coachAffiliated, setCoachAffiliated] = useState<"yes" | "no" | "">("");
  const [coachInstitution, setCoachInstitution] = useState("");
  const [location, setLocation] = useState("");
  const [sportsCoached, setSportsCoached] = useState("");
  const [teamName, setTeamName] = useState("");
  const [coachingLevel, setCoachingLevel] = useState("");
  const [yearsCoaching, setYearsCoaching] = useState("");

  // Physical Therapist-specific fields
  const [ptAffiliated, setPtAffiliated] = useState<"yes" | "no" | "">("");
  const [ptInstitutionType, setPtInstitutionType] = useState<
    "university" | "school" | "clinic" | ""
  >("");
  const [showOtherPtInstitution, setShowOtherPtInstitution] = useState(false);
  const [ptInstitution, setPtInstitution] = useState("");
  const [ptLocation, setPtLocation] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [certifications, setCertifications] = useState("");
  const [yearsPractice, setYearsPractice] = useState("");

  // Signup state
  const [isSigningUp, setIsSigningUp] = useState(false);

  // Calculate total steps based on user type
  const getTotalSteps = () => {
    if (userType === "athlete") return 13; // Added 2 steps for ACL injury questions
    if (userType === "coach") return 10; // 1 (user type) + 9 (coach questions)
    if (userType === "physical_therapist") return 9; // 1 (user type) + 8 (PT questions - no gender)
    return 1;
  };

  const totalSteps = getTotalSteps();
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    console.log(
      `📍 handleNext called - Current step: ${step}/${totalSteps}, userType: ${userType}`
    );

    // Skip ACL injury date/phase if no ACL injury (for athletes)
    if (userType === "athlete" && step === 4 && hasACLInjury === "no") {
      console.log("⏭️ Skipping ACL injury details (no injury)");
      setStep(6); // Skip to affiliation question
      return;
    }

    // Skip institution step if not affiliated (for athletes)
    if (userType === "athlete" && step === 6 && isAffiliated === "no") {
      console.log("⏭️ Skipping institution step (not affiliated)");
      setStep(8); // Skip step 7 (institution), go directly to step 8 (name)
      return;
    }

    // Skip institution step if not affiliated (for coaches/PTs)
    if (
      (userType === "coach" || userType === "physical_therapist") &&
      step === 4 &&
      ((userType === "coach" && coachAffiliated === "no") ||
        (userType === "physical_therapist" && ptAffiliated === "no"))
    ) {
      console.log("⏭️ Skipping institution step (not affiliated)");
      setStep(6); // Skip step 5 (institution), go directly to step 6 (name)
      return;
    }

    // Skip last period step if not female (for athletes)
    if (userType === "athlete" && step === 13 && gender !== "female") {
      console.log("⏭️ Skipping last period (not female) - completing signup");
      completeSignup();
      return;
    }

    if (step < totalSteps) {
      console.log(`➡️ Proceeding to step ${step + 1}`);
      setStep(step + 1);
    } else {
      console.log("✅ Final step reached - completing signup");
      completeSignup();
    }
  };

  const completeSignup = async () => {
    console.log("🎯 completeSignup() called for userType:", userType);

    // Prevent double submission
    if (isSigningUp) {
      console.log("⚠️ Signup already in progress, ignoring duplicate call");
      return;
    }

    setIsSigningUp(true);

    try {
      // Create Firebase Auth user
      console.log("📧 Creating Firebase user with email:", email);
      const userCredential = await signUp(email, password);
      const user = userCredential.user;
      console.log("✅ Firebase user created:", user.uid);

      // Determine final userType for Firestore
      let finalUserType:
        | "male_athlete"
        | "female_athlete"
        | "coach"
        | "physical_therapist"
        | "admin";

      if (userType === "athlete") {
        finalUserType = gender === "female" ? "female_athlete" : "male_athlete";
      } else if (userType === "coach") {
        finalUserType = "coach";
      } else if (userType === "physical_therapist") {
        finalUserType = "physical_therapist";
      } else {
        finalUserType = "male_athlete"; // fallback
      }

      // Create Firestore user document with all data
      const userData: any = {
        email,
        name,
        userType: finalUserType,
        gender: gender as "male" | "female" | "prefer_not_to_say" | undefined,
      };

      // Add athlete-specific data
      if (userType === "athlete") {
        if (hasACLInjury) userData.hasACLInjury = hasACLInjury;
        if (hasACLInjury === "yes") {
          userData.aclInjuryDate = aclInjuryDate;
          userData.aclRecoveryPhase = aclRecoveryPhase;
        }
        if (institution) userData.institution = institution;
        if (age) userData.age = age;
        if (weight) userData.weight = weight;
        if (heightFeet && heightInches) userData.height = `${heightFeet}'${heightInches}"`;
        if (experience) userData.experience = experience;
        if (sports) userData.sports = sports;
        if (injuries) userData.injuries = injuries;
        if (gender === "female" && lastPeriod) userData.lastPeriodDate = lastPeriod;
      }

      // Add coach-specific data
      if (userType === "coach") {
        if (coachInstitution) userData.institution = coachInstitution;
        if (location) userData.location = location;
        if (sportsCoached) userData.sports = sportsCoached;
        if (teamName) userData.teamName = teamName;
        if (coachingLevel) userData.coachingLevel = coachingLevel;
        if (yearsCoaching) userData.experience = yearsCoaching;
      }

      // Add PT-specific data
      if (userType === "physical_therapist") {
        if (ptInstitution) userData.institution = ptInstitution;
        if (ptLocation) userData.location = ptLocation;
        if (specialties) userData.specialties = specialties;
        if (clinicName) userData.clinicName = clinicName;
        if (certifications) userData.certifications = certifications;
        if (yearsPractice) userData.experience = yearsPractice;
      }

      await createUserDocument(user.uid, userData);
      console.log("✅ Firestore user document created");

      // Call onComplete with ALL user data
      const completeUserData = {
        email,
        name,
        userType,
        gender,
        ...(userType === "athlete" && {
          hasACLInjury,
          ...(hasACLInjury === "yes" && { aclInjuryDate, aclRecoveryPhase }),
          institution,
          age,
          weight,
          height: heightFeet && heightInches ? `${heightFeet}'${heightInches}"` : undefined,
          experience,
          sports,
          injuries,
          lastPeriodDate: lastPeriod,
        }),
        ...(userType === "coach" && {
          institution: coachInstitution,
          location,
          sports: sportsCoached,
          teamName,
          coachingLevel,
          experience: yearsCoaching,
        }),
        ...(userType === "physical_therapist" && {
          institution: ptInstitution,
          location: ptLocation,
          specialties,
          clinicName,
          certifications,
          experience: yearsPractice,
        }),
      };

      console.log("📞 Calling onComplete with complete data:", completeUserData);
      onComplete(completeUserData);
    } catch (error: any) {
      console.error("❌ Signup error:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);

      setIsSigningUp(false);

      // Handle specific Firebase errors
      if (error.code === "auth/email-already-in-use") {
        const shouldLogin = window.confirm(
          "This email is already registered. Would you like to log in instead?"
        );
        if (shouldLogin && onSwitchToLogin) {
          onSwitchToLogin(email);
        }
      } else if (error.code === "auth/weak-password") {
        alert("Password is too weak. Please use a stronger password.");
      } else if (error.code === "auth/invalid-email") {
        alert("Invalid email address format.");
      } else if (error.code === "auth/operation-not-allowed") {
        alert("Email/password accounts are not enabled. Please contact support.");
      } else if (error.code === "auth/network-request-failed") {
        alert("Network error. Please check your internet connection.");
      } else {
        alert(`Failed to create account. Error: ${error.message || "Please try again."}`);
      }
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return userType !== "";
      case 2:
        return email.length > 0 && validateEmail(email);
      case 3:
        return password.length >= 8;
      case 4:
        if (userType === "athlete") return hasACLInjury !== "";
        if (userType === "coach") return coachAffiliated !== "";
        if (userType === "physical_therapist") return ptAffiliated !== "";
        return false;
      case 5:
        if (userType === "athlete") {
          // Only require fields if they have an ACL injury
          if (hasACLInjury === "yes") {
            return aclInjuryDate.length > 0 && aclRecoveryPhase !== "";
          }
          return true;
        }
        if (userType === "coach") {
          if (coachAffiliated === "no") return true;
          if (!coachInstitutionType) return false; // Must select institution type first
          return coachInstitution.length > 0;
        }
        if (userType === "physical_therapist") {
          if (ptAffiliated === "no") return true;
          if (!ptInstitutionType) return false; // Must select institution type first
          return ptInstitution.length > 0;
        }
        return false;
      case 6:
        if (userType === "athlete") return isAffiliated !== "";
        if (userType === "coach" || userType === "physical_therapist") return name.length > 0;
        return false;
      case 7:
        if (userType === "athlete") {
          if (isAffiliated === "no") return true;
          if (!institutionType) return false;
          return institution.length > 0;
        } else if (userType === "coach") {
          return gender !== ""; // For coach, step 7 is gender
        } else if (userType === "physical_therapist") {
          return ptLocation.length > 0; // For PT, step 7 is location
        }
        return false;
      case 8:
        if (userType === "athlete") return name.length > 0;
        if (userType === "coach") return location.length > 0;
        if (userType === "physical_therapist") return specialties.length > 0;
        return false;
      case 9:
        if (userType === "athlete") {
          return gender !== ""; // Step 9 is gender for athletes
        } else if (userType === "coach") {
          return sportsCoached.length > 0;
        } else if (userType === "physical_therapist") {
          return clinicName.length > 0 && certifications.length > 0 && yearsPractice.length > 0;
        }
        return false;
      case 10:
        if (userType === "athlete") {
          return true; // Physical stats (age, weight, height) are optional
        } else if (userType === "coach") {
          return teamName.length > 0 && coachingLevel.length > 0 && yearsCoaching.length > 0;
        }
        return false;
      case 11:
        if (userType === "athlete") {
          return experience.length > 0; // Step 11 is experience for athletes
        }
        return true;
      case 12:
        if (userType === "athlete") {
          return sports.length > 0; // Step 12 is sports for athletes
        }
        return true;
      case 13:
        return true; // Last period is optional for female athletes
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-200 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-2xl border-2 shadow-2xl">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <img src={logoIcon} alt="Athlyze" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg" />
            <div className="text-xs sm:text-sm text-slate-600">
              Step {step} of {totalSteps}
            </div>
          </div>
          <Progress value={progress} className="h-2 transition-all duration-300 ease-in-out" />
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: User Type Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Who are you?</CardTitle>
                <CardDescription>Let's personalize your experience</CardDescription>
              </div>
              <RadioGroup
                value={userType}
                onValueChange={(value: string) =>
                  setUserType(value as "athlete" | "coach" | "physical_therapist" | "admin")
                }
              >
                <Label htmlFor="athlete" className="cursor-pointer">
                  <div className="flex items-center space-x-3 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="athlete" id="athlete" />
                    <User className="size-5 text-teal-600" />
                    <div className="flex-1">
                      <p className="cursor-pointer">Athlete</p>
                      <p className="text-xs text-slate-500">Training to prevent injuries</p>
                    </div>
                  </div>
                </Label>
                <Label htmlFor="coach" className="cursor-pointer">
                  <div className="flex items-center space-x-3 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="coach" id="coach" />
                    <GraduationCap className="size-5 text-teal-600" />
                    <div className="flex-1">
                      <p className="cursor-pointer">Coach</p>
                      <p className="text-xs text-slate-500">Supporting athlete development</p>
                    </div>
                  </div>
                </Label>
                <Label htmlFor="physical_therapist" className="cursor-pointer">
                  <div className="flex items-center space-x-3 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="physical_therapist" id="physical_therapist" />
                    <Stethoscope className="size-5 text-teal-600" />
                    <div className="flex-1">
                      <p className="cursor-pointer">Physical Therapist</p>
                      <p className="text-xs text-slate-500">Managing patient rehabilitation</p>
                    </div>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 2: Email */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>What's your email?</CardTitle>
                <CardDescription>We'll use this to create your account</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                  className={
                    email.length > 0 && !validateEmail(email)
                      ? "border-red-500 focus:border-red-500"
                      : ""
                  }
                />
                {email.length > 0 && !validateEmail(email) && (
                  <p className="text-sm text-red-600">Please enter a valid email address</p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Password */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Create a password</CardTitle>
                <CardDescription>Must be at least 8 characters</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a secure password (min 8 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    className={
                      password.length > 0 && password.length < 8
                        ? "border-red-500 focus:border-red-500 pr-10"
                        : "pr-10"
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {password.length > 0 && password.length < 8 && (
                  <p className="text-sm text-red-600">
                    Password must be at least 8 characters ({password.length}/8)
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 4: ACL Injury History - Athletes Only */}
          {step === 4 && userType === "athlete" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CardTitle>Have you had an ACL injury before?</CardTitle>
                  <button
                    type="button"
                    className="p-1 rounded-full hover:bg-slate-100 transition-colors group relative"
                  >
                    <svg
                      className="size-5 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" strokeWidth="2" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 16v-4m0-4h.01"
                      />
                    </svg>
                    <div className="absolute left-8 top-0 hidden group-hover:block w-64 p-3 bg-slate-900 text-white text-xs rounded-lg shadow-lg z-10">
                      <strong>ACL (Anterior Cruciate Ligament)</strong> is one of the key ligaments
                      that helps stabilize your knee joint. ACL injuries are common in sports that
                      involve sudden stops, jumps, or changes in direction.
                    </div>
                  </button>
                </div>
                <CardDescription>
                  This helps us personalize your injury prevention plan
                </CardDescription>
              </div>
              <RadioGroup
                value={hasACLInjury}
                onValueChange={(value: string) => setHasACLInjury(value as "yes" | "no")}
              >
                <Label htmlFor="acl-yes" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="yes" id="acl-yes" />
                    <p className="flex-1">Yes, I've had an ACL injury</p>
                  </div>
                </Label>
                <Label htmlFor="acl-no" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="no" id="acl-no" />
                    <p className="flex-1">No, never had an ACL injury</p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 5: ACL Injury Details - If Yes */}
          {step === 5 && userType === "athlete" && hasACLInjury === "yes" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Tell us about your ACL injury</CardTitle>
                <CardDescription>This helps us track your recovery progress</CardDescription>
              </div>

              <div className="space-y-2">
                <Label htmlFor="aclInjuryDate">When did the injury occur?</Label>
                <Input
                  id="aclInjuryDate"
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  value={aclInjuryDate}
                  onChange={(e) => setAclInjuryDate(e.target.value)}
                  autoFocus
                />
                <p className="text-xs text-slate-500">Select the date of your ACL injury</p>
              </div>

              <div className="space-y-2">
                <Label>Current recovery phase</Label>
                <RadioGroup
                  value={aclRecoveryPhase}
                  onValueChange={(value: string) =>
                    setAclRecoveryPhase(value as "just_injured" | "recovery" | "recovered" | "")
                  }
                >
                  <Label htmlFor="just-injured" className="cursor-pointer">
                    <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                      <RadioGroupItem value="just_injured" id="just-injured" />
                      <div>
                        <p className="font-medium">Just Injured</p>
                        <p className="text-sm text-slate-500">
                          Recently injured, awaiting surgery or starting treatment
                        </p>
                      </div>
                    </div>
                  </Label>
                  <Label htmlFor="recovery" className="cursor-pointer">
                    <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                      <RadioGroupItem value="recovery" id="recovery" />
                      <div>
                        <p className="font-medium">In Recovery</p>
                        <p className="text-sm text-slate-500">
                          Currently in rehabilitation or physical therapy
                        </p>
                      </div>
                    </div>
                  </Label>
                  <Label htmlFor="recovered" className="cursor-pointer">
                    <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                      <RadioGroupItem value="recovered" id="recovered" />
                      <div>
                        <p className="font-medium">Recovered</p>
                        <p className="text-sm text-slate-500">
                          Fully recovered and back to normal activities
                        </p>
                      </div>
                    </div>
                  </Label>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 6: Institution Affiliation (Athletes) */}
          {step === 6 && userType === "athlete" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Are you affiliated with any institution?</CardTitle>
                <CardDescription>
                  {userType === "athlete" && "Such as a school, university, or sports club"}
                  {userType === "coach" && "Such as a school, university, or sports club"}
                  {userType === "physical_therapist" &&
                    "Such as a hospital, clinic, or sports medicine facility"}
                </CardDescription>
              </div>
              <RadioGroup
                value={
                  userType === "athlete"
                    ? isAffiliated
                    : userType === "coach"
                    ? coachAffiliated
                    : ptAffiliated
                }
                onValueChange={(value: string) => {
                  if (userType === "athlete") {
                    setIsAffiliated(value as "yes" | "no");
                  } else if (userType === "coach") {
                    setCoachAffiliated(value as "yes" | "no");
                  } else if (userType === "physical_therapist") {
                    setPtAffiliated(value as "yes" | "no");
                  }
                }}
              >
                <Label htmlFor="yes" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="yes" id="yes" />
                    <p className="flex-1">Yes, I am affiliated</p>
                  </div>
                </Label>
                <Label htmlFor="no" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="no" id="no" />
                    <p className="flex-1">
                      {userType === "athlete" && "No, I'm training independently"}
                      {userType === "coach" && "No, I coach independently"}
                      {userType === "physical_therapist" && "No, I practice independently"}
                    </p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 7: Institution Type & Name (conditional for athletes) */}
          {step === 7 && userType === "athlete" && (
            <div className="space-y-4">
              {(userType === "athlete" && isAffiliated === "yes") ||
              (userType === "coach" && coachAffiliated === "yes") ||
              (userType === "physical_therapist" && ptAffiliated === "yes") ? (
                <>
                  {/* Institution Type Selection - For Athletes and Coaches */}
                  {(userType === "athlete" && !institutionType) ||
                  (userType === "coach" && !coachInstitutionType) ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>What type of institution?</CardTitle>
                        <CardDescription>
                          Select the type of organization you're affiliated with
                        </CardDescription>
                      </div>
                      <RadioGroup
                        value={userType === "athlete" ? institutionType : coachInstitutionType}
                        onValueChange={(value: string) => {
                          if (userType === "athlete") {
                            setInstitutionType(value as "university" | "school" | "club" | "");
                          } else if (userType === "coach") {
                            setCoachInstitutionType(value as "university" | "school" | "club" | "");
                          }
                        }}
                      >
                        <Label htmlFor="university" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="university" id="university" />
                            <p className="flex-1">University/College</p>
                          </div>
                        </Label>
                        <Label htmlFor="school" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="school" id="school" />
                            <p className="flex-1">High School</p>
                          </div>
                        </Label>
                        <Label htmlFor="club" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="club" id="club" />
                            <p className="flex-1">Sports Club/Gym</p>
                          </div>
                        </Label>
                      </RadioGroup>
                    </>
                  ) : userType === "athlete" || userType === "coach" ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>
                          Which{" "}
                          {(userType === "athlete" ? institutionType : coachInstitutionType) ===
                          "university"
                            ? "university"
                            : (userType === "athlete" ? institutionType : coachInstitutionType) ===
                              "school"
                            ? "high school"
                            : "club"}
                          ?
                        </CardTitle>
                        <CardDescription>
                          Select from the list or choose "Other" to enter your own
                        </CardDescription>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="institution">Institution Name</Label>
                        {(
                          userType === "athlete" ? showOtherInstitution : showOtherCoachInstitution
                        ) ? (
                          <Input
                            id="institution"
                            type="text"
                            placeholder="Enter your institution name"
                            value={userType === "athlete" ? institution : coachInstitution}
                            onChange={(e) => {
                              if (userType === "athlete") {
                                setInstitution(e.target.value);
                              } else {
                                setCoachInstitution(e.target.value);
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <select
                            id="institution"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                            value={userType === "athlete" ? institution : coachInstitution}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (value === "Other") {
                                if (userType === "athlete") {
                                  setShowOtherInstitution(true);
                                  setInstitution("");
                                } else {
                                  setShowOtherCoachInstitution(true);
                                  setCoachInstitution("");
                                }
                              } else {
                                if (userType === "athlete") {
                                  setInstitution(value);
                                } else {
                                  setCoachInstitution(value);
                                }
                              }
                            }}
                          >
                            <option value="">Select your institution</option>
                            {(userType === "athlete" ? institutionType : coachInstitutionType) ===
                              "university" &&
                              US_UNIVERSITIES.map((uni) => (
                                <option key={uni} value={uni}>
                                  {uni}
                                </option>
                              ))}
                            {(userType === "athlete" ? institutionType : coachInstitutionType) ===
                              "school" &&
                              US_HIGH_SCHOOLS.map((school) => (
                                <option key={school} value={school}>
                                  {school}
                                </option>
                              ))}
                            {(userType === "athlete" ? institutionType : coachInstitutionType) ===
                              "club" &&
                              SPORTS_CLUBS.map((club) => (
                                <option key={club} value={club}>
                                  {club}
                                </option>
                              ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (userType === "athlete") {
                              setInstitutionType("");
                              setShowOtherInstitution(false);
                              setInstitution("");
                            } else {
                              setCoachInstitutionType("");
                              setShowOtherCoachInstitution(false);
                              setCoachInstitution("");
                            }
                          }}
                          className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                        >
                          Change institution type
                        </button>
                      </div>
                    </>
                  ) : userType === "coach" ? (
                    <>
                      {/* Coach simple text input */}
                      <div className="space-y-2">
                        <CardTitle>Institution Name</CardTitle>
                        <CardDescription>
                          Enter the name of your affiliated institution
                        </CardDescription>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="institution">Institution Name</Label>
                        <Input
                          id="institution"
                          type="text"
                          placeholder="e.g., City High School, Elite Sports Academy"
                          value={coachInstitution}
                          onChange={(e) => {
                            setCoachInstitution(e.target.value);
                          }}
                          autoFocus
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* PT Institution Type Selection */}
                      {!ptInstitutionType ? (
                        <>
                          <div className="space-y-2">
                            <CardTitle>What type of facility?</CardTitle>
                            <CardDescription>
                              Select the type of organization you're affiliated with
                            </CardDescription>
                          </div>
                          <RadioGroup
                            value={ptInstitutionType}
                            onValueChange={(value) => {
                              setPtInstitutionType(value as any);
                            }}
                          >
                            <Label htmlFor="pt-university" className="cursor-pointer">
                              <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                                <RadioGroupItem value="university" id="pt-university" />
                                <p className="flex-1">University/College or High School</p>
                              </div>
                            </Label>
                            <Label htmlFor="pt-clinic" className="cursor-pointer">
                              <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                                <RadioGroupItem value="clinic" id="pt-clinic" />
                                <p className="flex-1">Clinic/Hospital</p>
                              </div>
                            </Label>
                          </RadioGroup>
                        </>
                      ) : (
                        <>
                          <div className="space-y-2">
                            <CardTitle>
                              Which{" "}
                              {ptInstitutionType === "university"
                                ? "institution"
                                : "clinic or hospital"}
                              ?
                            </CardTitle>
                            <CardDescription>
                              Select from the list or choose "Other" to enter your own
                            </CardDescription>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="pt-institution">Institution Name</Label>
                            {showOtherPtInstitution ? (
                              <Input
                                id="pt-institution"
                                type="text"
                                placeholder="Enter your institution name"
                                value={ptInstitution}
                                onChange={(e) => {
                                  setPtInstitution(e.target.value);
                                }}
                                autoFocus
                              />
                            ) : (
                              <select
                                id="pt-institution"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                                value={ptInstitution}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "Other") {
                                    setShowOtherPtInstitution(true);
                                    setPtInstitution("");
                                  } else {
                                    setPtInstitution(value);
                                  }
                                }}
                              >
                                <option value="">Select your institution</option>
                                {ptInstitutionType === "university" &&
                                  PT_HIGH_SCHOOLS_AND_UNIVERSITIES.map((inst) => (
                                    <option key={inst} value={inst}>
                                      {inst}
                                    </option>
                                  ))}
                                {ptInstitutionType === "clinic" &&
                                  PT_CLINICS_AND_HOSPITALS.map((clinic) => (
                                    <option key={clinic} value={clinic}>
                                      {clinic}
                                    </option>
                                  ))}
                              </select>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setPtInstitutionType("");
                                setShowOtherPtInstitution(false);
                                setPtInstitution("");
                              }}
                              className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                            >
                              Change facility type
                            </button>
                          </div>
                        </>
                      )}
                    </>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <Check className="size-16 text-teal-600 mx-auto mb-4" />
                  <CardTitle className="mb-2">Great!</CardTitle>
                  <CardDescription>Let's continue with your personal information</CardDescription>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Affiliation (Coaches/PTs) */}
          {step === 4 && (userType === "coach" || userType === "physical_therapist") && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Are you affiliated with any institution?</CardTitle>
                <CardDescription>
                  {userType === "coach" && "Such as a school, university, or sports club"}
                  {userType === "physical_therapist" &&
                    "Such as a hospital, clinic, or sports medicine facility"}
                </CardDescription>
              </div>
              <RadioGroup
                value={userType === "coach" ? coachAffiliated : ptAffiliated}
                onValueChange={(value: string) => {
                  if (userType === "coach") {
                    setCoachAffiliated(value as "yes" | "no");
                  } else if (userType === "physical_therapist") {
                    setPtAffiliated(value as "yes" | "no");
                  }
                }}
              >
                <Label htmlFor="yes-coach-pt" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="yes" id="yes-coach-pt" />
                    <p className="flex-1">Yes, I am affiliated</p>
                  </div>
                </Label>
                <Label htmlFor="no-coach-pt" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="no" id="no-coach-pt" />
                    <p className="flex-1">
                      {userType === "coach" && "No, I coach independently"}
                      {userType === "physical_therapist" && "No, I practice independently"}
                    </p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 5: Institution (Coaches/PTs) */}
          {step === 5 && (userType === "coach" || userType === "physical_therapist") && (
            <div className="space-y-4">
              {((userType === "coach" && coachAffiliated === "yes") ||
                (userType === "physical_therapist" && ptAffiliated === "yes")) ? (
                <>
                  {userType === "coach" && !coachInstitutionType ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>What type of institution?</CardTitle>
                        <CardDescription>
                          Select the type of organization you're affiliated with
                        </CardDescription>
                      </div>
                      <RadioGroup
                        value={coachInstitutionType}
                        onValueChange={(value: string) => {
                          setCoachInstitutionType(value as "university" | "school" | "club" | "");
                        }}
                      >
                        <Label htmlFor="coach-university" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="university" id="coach-university" />
                            <p className="flex-1">University/College</p>
                          </div>
                        </Label>
                        <Label htmlFor="coach-school" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="school" id="coach-school" />
                            <p className="flex-1">High School</p>
                          </div>
                        </Label>
                        <Label htmlFor="coach-club" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="club" id="coach-club" />
                            <p className="flex-1">Sports Club/Gym</p>
                          </div>
                        </Label>
                      </RadioGroup>
                    </>
                  ) : userType === "coach" && coachInstitutionType ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>Institution Name</CardTitle>
                        <CardDescription>
                          Select from the list or choose "Other" to enter your own
                        </CardDescription>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="coach-institution">Institution Name</Label>
                        {showOtherCoachInstitution ? (
                          <Input
                            id="coach-institution"
                            type="text"
                            placeholder="Enter your institution name"
                            value={coachInstitution}
                            onChange={(e) => setCoachInstitution(e.target.value)}
                            autoFocus
                          />
                        ) : (
                          <select
                            id="coach-institution"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                            value={coachInstitution}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (value === "Other") {
                                setShowOtherCoachInstitution(true);
                                setCoachInstitution("");
                              } else {
                                setCoachInstitution(value);
                              }
                            }}
                          >
                            <option value="">Select your institution</option>
                            {coachInstitutionType === "university" &&
                              US_UNIVERSITIES.map((uni) => (
                                <option key={uni} value={uni}>
                                  {uni}
                                </option>
                              ))}
                            {coachInstitutionType === "school" &&
                              US_HIGH_SCHOOLS.map((school) => (
                                <option key={school} value={school}>
                                  {school}
                                </option>
                              ))}
                            {coachInstitutionType === "club" &&
                              SPORTS_CLUBS.map((club) => (
                                <option key={club} value={club}>
                                  {club}
                                </option>
                              ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setCoachInstitutionType("");
                            setShowOtherCoachInstitution(false);
                            setCoachInstitution("");
                          }}
                          className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                        >
                          Change institution type
                        </button>
                      </div>
                    </>
                  ) : userType === "physical_therapist" && !ptInstitutionType ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>What type of facility?</CardTitle>
                        <CardDescription>
                          Select the type of organization you're affiliated with
                        </CardDescription>
                      </div>
                      <RadioGroup
                        value={ptInstitutionType}
                        onValueChange={(value) => {
                          setPtInstitutionType(value as any);
                        }}
                      >
                        <Label htmlFor="pt-university" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="university" id="pt-university" />
                            <p className="flex-1">University/College or High School</p>
                          </div>
                        </Label>
                        <Label htmlFor="pt-clinic" className="cursor-pointer">
                          <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                            <RadioGroupItem value="clinic" id="pt-clinic" />
                            <p className="flex-1">Clinic/Hospital</p>
                          </div>
                        </Label>
                      </RadioGroup>
                    </>
                  ) : userType === "physical_therapist" && ptInstitutionType ? (
                    <>
                      <div className="space-y-2">
                        <CardTitle>
                          Which{" "}
                          {ptInstitutionType === "university" ? "institution" : "clinic or hospital"}?
                        </CardTitle>
                        <CardDescription>
                          Select from the list or choose "Other" to enter your own
                        </CardDescription>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pt-institution">Institution Name</Label>
                        {showOtherPtInstitution ? (
                          <Input
                            id="pt-institution"
                            type="text"
                            placeholder="Enter your institution name"
                            value={ptInstitution}
                            onChange={(e) => {
                              setPtInstitution(e.target.value);
                            }}
                            autoFocus
                          />
                        ) : (
                          <select
                            id="pt-institution"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                            value={ptInstitution}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (value === "Other") {
                                setShowOtherPtInstitution(true);
                                setPtInstitution("");
                              } else {
                                setPtInstitution(value);
                              }
                            }}
                          >
                            <option value="">Select your institution</option>
                            {ptInstitutionType === "university" &&
                              PT_HIGH_SCHOOLS_AND_UNIVERSITIES.map((inst) => (
                                <option key={inst} value={inst}>
                                  {inst}
                                </option>
                              ))}
                            {ptInstitutionType === "clinic" &&
                              PT_CLINICS_AND_HOSPITALS.map((clinic) => (
                                <option key={clinic} value={clinic}>
                                  {clinic}
                                </option>
                              ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPtInstitutionType("");
                            setShowOtherPtInstitution(false);
                            setPtInstitution("");
                          }}
                          className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                        >
                          Change facility type
                        </button>
                      </div>
                    </>
                  ) : null}
                </>
              ) : (
                <div className="text-center py-8">
                  <Check className="size-16 text-teal-600 mx-auto mb-4" />
                  <CardTitle className="mb-2">Great!</CardTitle>
                  <CardDescription>Let's continue with your personal information</CardDescription>
                </div>
              )}
            </div>
          )}

          {/* Step 6: Name (Coaches/PTs) */}
          {step === 6 && (userType === "coach" || userType === "physical_therapist") && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>What's your name?</CardTitle>
                <CardDescription>This will be displayed on your profile</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Step 7: Gender (Coaches) */}
          {step === 7 && userType === "coach" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Gender</CardTitle>
                <CardDescription>Help us understand your coaching background</CardDescription>
              </div>
              <RadioGroup
                value={gender}
                onValueChange={(value: string) =>
                  setGender(value as "male" | "female" | "prefer_not_to_say")
                }
              >
                <Label htmlFor="coach-male" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="male" id="coach-male" />
                    <p className="flex-1">Male</p>
                  </div>
                </Label>
                <Label htmlFor="coach-female" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="female" id="coach-female" />
                    <p className="flex-1">Female</p>
                  </div>
                </Label>
                <Label htmlFor="coach-prefer-not" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="prefer_not_to_say" id="coach-prefer-not" />
                    <p className="flex-1">Prefer not to say</p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 8: Name (Athletes) */}
          {step === 8 && userType === "athlete" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>What's your name?</CardTitle>
                <CardDescription>This will be displayed on your profile</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Step 9: Gender (Athletes) */}
          {step === 9 && userType === "athlete" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Gender</CardTitle>
                <CardDescription>
                  {userType === "athlete"
                    ? "Help us personalize your injury prevention plan"
                    : "Help us understand your coaching background"}
                </CardDescription>
              </div>
              <RadioGroup
                value={gender}
                onValueChange={(value: string) =>
                  setGender(value as "male" | "female" | "prefer_not_to_say")
                }
              >
                <Label htmlFor="male" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="male" id="male" />
                    <p className="flex-1">Male</p>
                  </div>
                </Label>
                <Label htmlFor="female" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="female" id="female" />
                    <p className="flex-1">Female</p>
                  </div>
                </Label>
                <Label htmlFor="prefer_not_to_say" className="cursor-pointer">
                  <div className="flex items-center space-x-2 border-2 border-slate-200 rounded-lg p-4 hover:border-teal-500 transition-colors">
                    <RadioGroupItem value="prefer_not_to_say" id="prefer_not_to_say" />
                    <p className="flex-1">Prefer not to say</p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* PT FLOW - Step 7: Location/Zip Code */}
          {userType === "physical_therapist" && step === 7 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Location</CardTitle>
                <CardDescription>Where do you practice?</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ptLocation">Location / Zip Code</Label>
                <Input
                  id="ptLocation"
                  type="text"
                  placeholder="e.g., New York, NY or 10001"
                  value={ptLocation}
                  onChange={(e) => setPtLocation(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* ATHLETE FLOW - Step 10: Physical Stats */}
          {userType === "athlete" && step === 10 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Physical Information</CardTitle>
                <CardDescription>Help us personalize your injury prevention plan</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Height</Label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        id="heightFeet"
                        type="number"
                        min="0"
                        max="8"
                        placeholder="Feet"
                        value={heightFeet}
                        onChange={(e) => setHeightFeet(e.target.value)}
                      />
                      <p className="text-xs text-slate-500 mt-1">ft</p>
                    </div>
                    <div className="flex-1">
                      <Input
                        id="heightInches"
                        type="number"
                        min="0"
                        max="11"
                        placeholder="Inches"
                        value={heightInches}
                        onChange={(e) => setHeightInches(e.target.value)}
                      />
                      <p className="text-xs text-slate-500 mt-1">in</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COACH FLOW - Step 8: Location/Zip Code */}
          {userType === "coach" && step === 8 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Location</CardTitle>
                <CardDescription>Where are you based?</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location / Zip Code</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="e.g., New York, NY or 10001"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* PT FLOW - Step 8: Specialties */}
          {userType === "physical_therapist" && step === 8 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Specialties</CardTitle>
                <CardDescription>What are your areas of expertise?</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialties">Specialties</Label>
                <Textarea
                  id="specialties"
                  placeholder="e.g., Sports Medicine, Orthopedics, ACL Rehabilitation"
                  value={specialties}
                  onChange={(e) => setSpecialties(e.target.value)}
                  rows={3}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* ATHLETE FLOW - Step 11: Experience */}
          {userType === "athlete" && step === 11 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Athletic Experience</CardTitle>
                <CardDescription>Tell us about your training background</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience as an Athlete</Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 5"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* COACH FLOW - Step 9: Sports Coached */}
          {userType === "coach" && step === 9 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Sport(s) Coached</CardTitle>
                <CardDescription>What sports do you coach?</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sportsCoached">Sports</Label>
                <Textarea
                  id="sportsCoached"
                  placeholder="e.g., Soccer, Basketball, Track & Field"
                  value={sportsCoached}
                  onChange={(e) => setSportsCoached(e.target.value)}
                  rows={3}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* PT FLOW - Step 9: Practice Details */}
          {userType === "physical_therapist" && step === 9 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Practice Details</CardTitle>
                <CardDescription>Tell us more about your practice experience</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="clinicName">Clinic/Practice Name</Label>
                <Input
                  id="clinicName"
                  type="text"
                  placeholder="e.g., Peak Performance PT, City Sports Clinic"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="certifications">Certifications</Label>
                <Input
                  id="certifications"
                  type="text"
                  placeholder="e.g., DPT, OCS, SCS, CSCS"
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsPractice">Years of Practice</Label>
                <Input
                  id="yearsPractice"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 8"
                  value={yearsPractice}
                  onChange={(e) => setYearsPractice(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* ATHLETE FLOW - Step 12: Sports */}
          {userType === "athlete" && step === 12 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Which sports do you play?</CardTitle>
                <CardDescription>List all sports you actively participate in</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sports">Sports Played</Label>
                <Textarea
                  id="sports"
                  placeholder="e.g., Soccer, Basketball, Track & Field"
                  value={sports}
                  onChange={(e) => setSports(e.target.value)}
                  rows={3}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="injuries">Injury History (Optional)</Label>
                <Textarea
                  id="injuries"
                  placeholder="Any previous injuries we should know about? Leave blank if none."
                  value={injuries}
                  onChange={(e) => setInjuries(e.target.value)}
                  rows={3}
                />
                <p className="text-xs text-slate-500">
                  This helps us provide better personalized recommendations
                </p>
              </div>
            </div>
          )}

          {/* COACH FLOW - Step 10: Coaching Details */}
          {userType === "coach" && step === 10 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <CardTitle>Coaching Details</CardTitle>
                <CardDescription>Tell us more about your coaching experience</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamName">Team/Organization Name</Label>
                <Input
                  id="teamName"
                  type="text"
                  placeholder="e.g., Warriors Elite, City High School"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coachingLevel">Coaching Level</Label>
                <Input
                  id="coachingLevel"
                  type="text"
                  placeholder="e.g., Youth, High School, College, Professional"
                  value={coachingLevel}
                  onChange={(e) => setCoachingLevel(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsCoaching">Years of Coaching Experience</Label>
                <Input
                  id="yearsCoaching"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 5"
                  value={yearsCoaching}
                  onChange={(e) => setYearsCoaching(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* ATHLETE FLOW - Step 13: Last Period (conditional for female athletes) */}
          {userType === "athlete" && step === 13 && (
            <div className="space-y-4">
              {gender === "female" ? (
                <>
                  <div className="space-y-2">
                    <CardTitle>Date of Last Period</CardTitle>
                    <CardDescription>
                      Enter the date of your last menstrual period (optional)
                    </CardDescription>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastPeriod">Last Period Date</Label>
                    <Input
                      id="lastPeriod"
                      type="date"
                      max={new Date().toISOString().split("T")[0]}
                      value={lastPeriod}
                      onChange={(e) => setLastPeriod(e.target.value)}
                      autoFocus
                    />
                    <p className="text-xs text-slate-500">Cannot select a future date</p>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <Check className="size-16 text-teal-600 mx-auto mb-4" />
                  <CardTitle className="mb-2">All Set!</CardTitle>
                  <CardDescription>Ready to complete your signup</CardDescription>
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              className="flex-1 transition-all duration-300 ease-in-out hover:bg-slate-100"
            >
              <ArrowLeft className="size-4 mr-2" />
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {step === totalSteps ? "Complete" : "Next"}
              <ArrowRight className="size-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
