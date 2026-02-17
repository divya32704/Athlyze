import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "./ui/sheet";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { ArrowLeft, Moon, Sun, Bell, Lock, Globe, Smartphone } from "lucide-react";

interface SettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onThemeChange: (isDark: boolean) => void;
}

export function SettingsSheet({
  isOpen,
  onClose,
  isDarkMode,
  onThemeChange,
}: SettingsSheetProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    pushNotifications: false,
    autoUpload: false,
    dataSync: true,
  });

  const handleToggle = (key: string, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto" hideCloseButton>
        <SheetHeader className="relative pt-2 pb-4">
          <SheetClose className="absolute left-0 top-0 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
            <ArrowLeft className="size-5 text-slate-600" />
          </SheetClose>
          <SheetTitle className="text-center pt-1">Settings</SheetTitle>
          <SheetDescription className="sr-only">Manage your app settings</SheetDescription>
        </SheetHeader>

        <div className="space-y-8 pb-20">
          <div className="space-y-8 px-1">
            {/* Appearance */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                {isDarkMode ? (
                  <Moon className="size-5 text-slate-600" />
                ) : (
                  <Sun className="size-5 text-slate-600" />
                )}
                <h3 className="text-lg font-semibold text-slate-900">Appearance</h3>
              </div>

              <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                <div className="flex-1">
                  <Label htmlFor="darkMode" className="text-base font-medium text-slate-900 cursor-pointer">
                    Dark Mode
                  </Label>
                  <p className="text-sm text-slate-500 mt-1">
                    {isDarkMode ? "Dark theme enabled" : "Light theme enabled"}
                  </p>
                </div>
                <Switch
                  id="darkMode"
                  checked={isDarkMode}
                  onCheckedChange={onThemeChange}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>

              <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
                <p className="text-sm text-teal-900">
                  💡 <strong>Tip:</strong> Dark mode reduces eye strain during evening workouts and
                  saves battery life on OLED screens.
                </p>
              </div>
            </div>

            {/* Notifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <Bell className="size-5 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-900">Notifications</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="flex-1">
                    <Label htmlFor="notifications" className="text-base font-medium text-slate-900 cursor-pointer">
                      All Notifications
                    </Label>
                    <p className="text-sm text-slate-500 mt-1">Enable all app notifications</p>
                  </div>
                  <Switch
                    id="notifications"
                    checked={settings.notifications}
                    onCheckedChange={(checked) => handleToggle("notifications", checked)}
                    className="data-[state=checked]:bg-teal-600"
                  />
                </div>

                <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="flex-1">
                    <Label htmlFor="emailNotifications" className="text-base font-medium text-slate-900 cursor-pointer">
                      Email Notifications
                    </Label>
                    <p className="text-sm text-slate-500 mt-1">Receive updates via email</p>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleToggle("emailNotifications", checked)}
                    className="data-[state=checked]:bg-teal-600"
                    disabled={!settings.notifications}
                  />
                </div>

                <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="flex-1">
                    <Label htmlFor="pushNotifications" className="text-base font-medium text-slate-900 cursor-pointer">
                      Push Notifications
                    </Label>
                    <p className="text-sm text-slate-500 mt-1">Receive push notifications</p>
                  </div>
                  <Switch
                    id="pushNotifications"
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => handleToggle("pushNotifications", checked)}
                    className="data-[state=checked]:bg-teal-600"
                    disabled={!settings.notifications}
                  />
                </div>
              </div>
            </div>

            {/* Data & Storage */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <Smartphone className="size-5 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-900">Data & Storage</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="flex-1">
                    <Label htmlFor="autoUpload" className="text-base font-medium text-slate-900 cursor-pointer">
                      Auto-Upload Videos
                    </Label>
                    <p className="text-sm text-slate-500 mt-1">Upload videos automatically</p>
                  </div>
                  <Switch
                    id="autoUpload"
                    checked={settings.autoUpload}
                    onCheckedChange={(checked) => handleToggle("autoUpload", checked)}
                    className="data-[state=checked]:bg-teal-600"
                  />
                </div>

                <div className="flex items-center justify-between p-5 bg-white rounded-xl border-2 border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="flex-1">
                    <Label htmlFor="dataSync" className="text-base font-medium text-slate-900 cursor-pointer">
                      Cloud Sync
                    </Label>
                    <p className="text-sm text-slate-500 mt-1">Sync data across devices</p>
                  </div>
                  <Switch
                    id="dataSync"
                    checked={settings.dataSync}
                    onCheckedChange={(checked) => handleToggle("dataSync", checked)}
                    className="data-[state=checked]:bg-teal-600"
                  />
                </div>
              </div>
            </div>

            {/* Language & Region */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <Globe className="size-5 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-900">Language & Region</h3>
              </div>

              <div className="p-5 bg-white rounded-xl border-2 border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-900">Language</p>
                    <p className="text-sm text-slate-500 mt-1">English (US)</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Change
                  </Button>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <h3 className="text-lg font-semibold text-slate-900">About</h3>
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between p-4 bg-white rounded-lg border border-slate-200">
                  <span>App Version</span>
                  <span className="text-slate-900 font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between p-4 bg-white rounded-lg border border-slate-200">
                  <span>Build Number</span>
                  <span className="text-slate-900 font-medium">100</span>
                </div>
              </div>

              <div className="space-y-2 pt-3">
                <Button variant="outline" className="w-full justify-start h-12 text-base border-2">
                  Privacy Policy
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 text-base border-2">
                  Terms of Service
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 text-base border-2">
                  Licenses
                </Button>
              </div>
            </div>

            {/* Clear Cache */}
            <div className="pt-2">
              <Button variant="outline" className="w-full h-12 text-base text-red-600 hover:bg-red-50 hover:text-red-700 border-2 border-red-200 hover:border-red-300">
                Clear Cache
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
