import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { UserPlus, Save, X, AlertCircle, Search } from "lucide-react";
import { toast } from "sonner";

interface PTAddPatientSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPatientAdded?: (patient: any) => void;
}

export function PTAddPatientSheet({ open, onOpenChange, onPatientAdded }: PTAddPatientSheetProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState<"referral" | "manual">("referral");

  // Form state for manual entry
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [sport, setSport] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [referringCoach, setReferringCoach] = useState("");
  const [referralReason, setReferralReason] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");

  // Mock available referrals from coaches
  const availableReferrals = [
    {
      id: "1",
      name: "Sarah Kim",
      age: 17,
      gender: "Female",
      sport: "Soccer",
      coach: "Coach Martinez",
      reason: "Knee valgus collapse during practice",
      date: "Today",
    },
    {
      id: "2",
      name: "Emma Davis",
      age: 16,
      gender: "Female",
      sport: "Volleyball",
      coach: "Coach Thompson",
      reason: "Post-ACL injury rehab needed",
      date: "Yesterday",
    },
    {
      id: "3",
      name: "Michael Brown",
      age: 18,
      gender: "Male",
      sport: "Basketball",
      coach: "Coach Johnson",
      reason: "High LESS score (8/5), needs assessment",
      date: "2 days ago",
    },
  ];

  const filteredReferrals = availableReferrals.filter(
    (ref) =>
      ref.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.coach.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAcceptReferral = (referral: any) => {
    const newPatient = {
      name: referral.name,
      initials: referral.name
        .split(" ")
        .map((n: string) => n[0])
        .join(""),
      age: referral.age,
      gender: referral.gender,
      sport: referral.sport,
      referringCoach: referral.coach,
      referralReason: referral.reason,
      riskLevel: "moderate" as const,
      compliance: 0,
      location: "Louisiana",
      isRural: false,
    };

    onPatientAdded?.(newPatient);
    toast.success(`${referral.name} added to your patient list`);
    resetForm();
    onOpenChange(false);
  };

  const handleManualAdd = () => {
    if (!firstName || !lastName || !age || !gender || !sport) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newPatient = {
      name: `${firstName} ${lastName}`,
      initials: `${firstName[0]}${lastName[0]}`,
      age: parseInt(age),
      gender,
      sport,
      email,
      phone,
      location: location || "Louisiana",
      referringCoach,
      referralReason,
      medicalHistory,
      riskLevel: "moderate" as const,
      compliance: 0,
      isRural: false,
    };

    onPatientAdded?.(newPatient);
    toast.success(`${firstName} ${lastName} added to your patient list`);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setAge("");
    setGender("");
    setSport("");
    setEmail("");
    setPhone("");
    setLocation("");
    setReferringCoach("");
    setReferralReason("");
    setMedicalHistory("");
    setSearchQuery("");
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[90vh] p-0">
        <SheetHeader className="px-4 pt-4 pb-3 border-b">
          <SheetTitle className="flex items-center gap-2">
            <UserPlus className="size-5 text-teal-600" />
            Add New Patient
          </SheetTitle>
          <SheetDescription>
            Accept referrals from coaches or manually add a patient to your caseload
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(90vh-88px)]">
          <div className="p-4 space-y-4">
            {/* Source Selection */}
            <div className="flex gap-2">
              <Button
                variant={selectedSource === "referral" ? "default" : "outline"}
                onClick={() => setSelectedSource("referral")}
                className={
                  selectedSource === "referral" ? "bg-gradient-to-r from-teal-600 to-cyan-600" : ""
                }
                size="sm"
              >
                Coach Referrals
              </Button>
              <Button
                variant={selectedSource === "manual" ? "default" : "outline"}
                onClick={() => setSelectedSource("manual")}
                className={
                  selectedSource === "manual" ? "bg-gradient-to-r from-teal-600 to-cyan-600" : ""
                }
                size="sm"
              >
                Manual Entry
              </Button>
            </div>

            {/* Coach Referrals View */}
            {selectedSource === "referral" && (
              <div className="space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    placeholder="Search referrals by name, sport, or coach..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* Referral Cards */}
                <div className="space-y-2">
                  {filteredReferrals.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <AlertCircle className="size-12 text-slate-300 mx-auto mb-2" />
                        <p className="text-slate-500 text-sm">No pending referrals</p>
                      </CardContent>
                    </Card>
                  ) : (
                    filteredReferrals.map((referral) => (
                      <Card key={referral.id} className="border-2 border-teal-200">
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white">
                                  {referral.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <div>
                                  <p className="text-slate-900">{referral.name}</p>
                                  <p className="text-sm text-slate-500">
                                    {referral.age}y • {referral.gender} • {referral.sport}
                                  </p>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {referral.date}
                              </Badge>
                            </div>

                            <Separator />

                            <div className="space-y-2 text-sm">
                              <div className="flex items-start gap-2">
                                <span className="text-slate-500 min-w-[80px]">Referred by:</span>
                                <span className="text-slate-900">{referral.coach}</span>
                              </div>
                              <div className="flex items-start gap-2">
                                <span className="text-slate-500 min-w-[80px]">Reason:</span>
                                <span className="text-slate-900">{referral.reason}</span>
                              </div>
                            </div>

                            <Button
                              onClick={() => handleAcceptReferral(referral)}
                              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                            >
                              <UserPlus className="size-4 mr-2" />
                              Accept Referral
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Manual Entry Form */}
            {selectedSource === "manual" && (
              <div className="space-y-4">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="e.g., Sarah"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="e.g., Kim"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="age">Age *</Label>
                        <Input
                          id="age"
                          type="number"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="17"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select value={gender} onValueChange={setGender}>
                          <SelectTrigger id="gender">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sport">Sport *</Label>
                        <Input
                          id="sport"
                          value={sport}
                          onChange={(e) => setSport(e.target.value)}
                          placeholder="Soccer"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="athlete@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location / ZIP Code</Label>
                      <Input
                        id="location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., New Orleans, LA or 70001"
                      />
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label htmlFor="referringCoach">Referring Coach (Optional)</Label>
                      <Input
                        id="referringCoach"
                        value={referringCoach}
                        onChange={(e) => setReferringCoach(e.target.value)}
                        placeholder="Coach Name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="referralReason">Referral Reason</Label>
                      <Textarea
                        id="referralReason"
                        value={referralReason}
                        onChange={(e) => setReferralReason(e.target.value)}
                        placeholder="Why is this athlete being referred for PT?"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="medicalHistory">Medical History Notes</Label>
                      <Textarea
                        id="medicalHistory"
                        value={medicalHistory}
                        onChange={(e) => setMedicalHistory(e.target.value)}
                        placeholder="Previous injuries, surgeries, relevant medical conditions..."
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
                    <X className="size-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleManualAdd}
                    className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    <Save className="size-4 mr-2" />
                    Add Patient
                  </Button>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
