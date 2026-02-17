import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent } from "./ui/card";
import { MessageSquare, Send, Heart, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { sendCoachMessage } from "../lib/connections";

interface SendMessageSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onMessageSent?: (itemId?: string) => void;
  itemId?: string;
  coachId: string;
  coachName: string;
  athleteId: string;
  athleteName: string;
  athleteInitials: string;
}

export function SendMessageSheet({
  isOpen,
  onClose,
  onMessageSent,
  itemId,
  coachId,
  coachName,
  athleteId,
  athleteName,
  athleteInitials,
}: SendMessageSheetProps) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"general" | "encouragement" | "alert">("general");
  const [sending, setSending] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) {
      toast.error("Please enter a message before sending");
      return;
    }

    setSending(true);
    try {
      const success = await sendCoachMessage(coachId, athleteId, message.trim(), messageType);

      if (success) {
        toast.success(`Message sent to ${athleteName}!`);

        // Notify parent component that message was sent
        if (onMessageSent) {
          onMessageSent(itemId);
        }

        setMessage("");
        setMessageType("general");
        onClose();
      } else {
        toast.error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  // Quick message templates
  const quickMessages = [
    {
      emoji: "💪",
      label: "Encourage progress",
      text: "Great progress! Keep up the excellent work on your training. Your dedication is really showing in your results!",
    },
    {
      emoji: "📞",
      label: "Request a call",
      text: "Let's schedule a quick call to discuss your progress and adjust your training plan. When works best for you this week?",
    },
    {
      emoji: "🎯",
      label: "Training reminder",
      text: "Don't forget to focus on proper form during your next session. Quality over quantity - let's keep building those good movement patterns!",
    },
    {
      emoji: "⭐",
      label: "Motivation boost",
      text: "You're doing amazing! I can see real improvement in your technique. Keep pushing yourself - you're on the right track!",
    },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle className="flex items-center gap-2">
            <MessageSquare className="size-5 text-teal-600" />
            Send Message to {athleteName}
          </SheetTitle>
          <SheetDescription>Send a personalized message to your athlete</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {/* Athlete Info */}
          <Card className="border-2 border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white">
                  {athleteInitials}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900">{athleteName}</p>
                  <p className="text-xs text-slate-600">Athlete Message</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Message Templates */}
          <div className="space-y-2">
            <Label className="text-xs text-slate-600">Quick suggestions:</Label>
            <div className="space-y-2">
              {quickMessages.map((template, idx) => (
                <button
                  key={idx}
                  onClick={() => setMessage(template.text)}
                  className="w-full text-left bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 hover:border-teal-500 transition-colors"
                >
                  {template.emoji} {template.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <Label htmlFor="message">Your Message *</Label>
            <Textarea
              id="message"
              placeholder="Type your message to the athlete..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-slate-500">
              Send encouragement, training tips, or check in on your athlete's progress.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 pb-8">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={sending || !message.trim()}
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            >
              <Send className="size-4 mr-2" />
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
