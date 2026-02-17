import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Lock, X } from "lucide-react";
import { toast } from "sonner";

interface PINModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PINModal({ isOpen, onClose, onSuccess }: PINModalProps) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const CORRECT_PIN = "1995";

  useEffect(() => {
    if (isOpen) {
      // Reset PIN and focus first input when modal opens
      setPin(["", "", "", ""]);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handlePinChange = (index: number, value: string) => {
    // Only allow numbers
    if (value !== "" && !/^\d$/.test(value)) {
      return;
    }

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value !== "" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if PIN is complete
    if (index === 3 && value !== "") {
      const enteredPin = newPin.join("");
      if (enteredPin === CORRECT_PIN) {
        toast.success("Access granted!");
        onSuccess();
        setPin(["", "", "", ""]);
      } else {
        toast.error("Incorrect PIN. Please try again.");
        setPin(["", "", "", ""]);
        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 100);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && pin[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    if (/^\d+$/.test(pastedData)) {
      const newPin = pastedData.split("").concat(["", "", "", ""]).slice(0, 4);
      setPin(newPin);

      if (pastedData.length === 4) {
        if (pastedData === CORRECT_PIN) {
          toast.success("Access granted!");
          onSuccess();
          setPin(["", "", "", ""]);
        } else {
          toast.error("Incorrect PIN. Please try again.");
          setPin(["", "", "", ""]);
          setTimeout(() => {
            inputRefs.current[0]?.focus();
          }, 100);
        }
      } else {
        inputRefs.current[Math.min(pastedData.length, 3)]?.focus();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center">
                <Lock className="size-5 text-white" />
              </div>
              <CardTitle>Enter PIN</CardTitle>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="size-5 text-slate-600" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600 mb-6">Enter your 4-digit PIN to access Thoughts</p>

          <div className="flex justify-center gap-3 mb-6">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-14 h-14 text-center text-2xl font-bold border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            ))}
          </div>

          <div className="flex gap-2">
            <Button onClick={onClose} variant="outline" className="flex-1">
              Cancel
            </Button>
          </div>

          <p className="text-xs text-slate-500 text-center mt-4">
            Your thoughts are protected. Enter the correct PIN to continue.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
