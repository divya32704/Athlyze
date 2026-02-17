import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "./ui/sheet";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface EditProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  userData: {
    name: string;
    email: string;
    gender?: string;
    age?: string;
    weight?: string;
    height?: string;
    experience?: string;
    sports?: string;
    injuries?: string;
    institution?: string;
    location?: string;
  };
  onSave: (updatedData: any) => void;
}

export function EditProfileSheet({ isOpen, onClose, userData, onSave }: EditProfileSheetProps) {
  const [formData, setFormData] = useState({
    name: userData.name || "",
    email: userData.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    age: userData.age || "",
    weight: userData.weight || "",
    height: userData.height || "",
    experience: userData.experience || "",
    sports: userData.sports || "",
    injuries: userData.injuries || "",
    institution: userData.institution || "",
    location: userData.location || "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password validation (only if user is trying to change password)
    if (formData.currentPassword || formData.newPassword || formData.confirmPassword) {
      if (!formData.currentPassword) {
        newErrors.currentPassword = "Current password is required";
      }
      if (!formData.newPassword) {
        newErrors.newPassword = "New password is required";
      } else if (formData.newPassword.length < 8) {
        newErrors.newPassword = "Password must be at least 8 characters";
      }
      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords don't match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave(formData);
      onClose();
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join("");
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto" hideCloseButton>
        <SheetHeader className="relative pt-2 pb-4">
          <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
            <ArrowLeft className="size-5 text-slate-600" />
          </SheetClose>
          <SheetTitle className="text-center pt-1">Edit Profile</SheetTitle>
          <SheetDescription className="sr-only">Edit your profile information</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 pb-20">
          {/* Profile Picture */}
          <div className="flex flex-col items-center py-4">
            <Avatar className="size-24 mb-4">
              <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-2xl">
                {getInitials(formData.name)}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm">
              Change Photo
            </Button>
          </div>

          <div className="space-y-6 px-1">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Basic Information</h3>

              <div className="space-y-4">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input
                  id="institution"
                  value={formData.institution}
                  onChange={(e) => handleChange("institution", e.target.value)}
                  placeholder="School, University, or Club"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="City, State"
                />
              </div>
            </div>

            {/* Change Password */}
            <div className="space-y-4 pt-6 border-t">
              <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Change Password</h3>

              <div className="space-y-4">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) => handleChange("currentPassword", e.target.value)}
                  placeholder="Enter current password"
                />
                {errors.currentPassword && (
                  <p className="text-sm text-red-600">{errors.currentPassword}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) => handleChange("newPassword", e.target.value)}
                  placeholder="Enter new password (min 8 characters)"
                />
                {errors.newPassword && <p className="text-sm text-red-600">{errors.newPassword}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  placeholder="Confirm new password"
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-red-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Athletic Information */}
            <div className="space-y-4 pt-6 border-t">
              <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Athletic Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleChange("age", e.target.value)}
                    placeholder="Age"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleChange("weight", e.target.value)}
                    placeholder="Weight"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height</Label>
                <Input
                  id="height"
                  value={formData.height}
                  onChange={(e) => handleChange("height", e.target.value)}
                  placeholder="e.g., 5ft 10in"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  type="number"
                  value={formData.experience}
                  onChange={(e) => handleChange("experience", e.target.value)}
                  placeholder="Years"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sports">Sports Played</Label>
                <Textarea
                  id="sports"
                  value={formData.sports}
                  onChange={(e) => handleChange("sports", e.target.value)}
                  placeholder="e.g., Soccer, Basketball, Track & Field"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="injuries">Injury History (Optional)</Label>
                <Textarea
                  id="injuries"
                  value={formData.injuries}
                  onChange={(e) => handleChange("injuries", e.target.value)}
                  placeholder="Any previous injuries we should know about?"
                  rows={3}
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-8 space-y-3 sticky bottom-0 bg-white pb-4">
              <Button
                onClick={handleSave}
                className="w-full h-12 text-base bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
              >
                <Save className="size-5 mr-2" />
                Save Changes
              </Button>
              <Button onClick={onClose} variant="outline" className="w-full h-12 text-base">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
