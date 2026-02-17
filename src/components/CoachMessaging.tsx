import { useState } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  Send,
  Video,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  Trophy,
} from "lucide-react";

interface Message {
  id: number;
  sender: "coach" | "athlete";
  content: string;
  timestamp: string;
  read: boolean;
}

interface CoachMessagingProps {
  athleteData: {
    id: number;
    name: string;
    initials: string;
    riskScore: number;
    trend: string;
    streak: number;
    color: string;
  };
  onBack: () => void;
}

export function CoachMessaging({ athleteData, onBack }: CoachMessagingProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "athlete",
      content: "Hi Coach! I just uploaded my latest training video. Can you take a look?",
      timestamp: "Yesterday, 3:45 PM",
      read: true,
    },
    {
      id: 2,
      sender: "coach",
      content:
        "Great work! I reviewed your video. Your knee alignment has improved significantly. Keep focusing on controlling your landing.",
      timestamp: "Yesterday, 4:12 PM",
      read: true,
    },
    {
      id: 3,
      sender: "athlete",
      content:
        "Thank you! I've been working on the drills you suggested. Should I increase the intensity?",
      timestamp: "Today, 9:30 AM",
      read: true,
    },
    {
      id: 4,
      sender: "coach",
      content:
        "Yes, you're ready to progress. Try adding the single-leg variations we discussed. Remember to maintain form over speed.",
      timestamp: "Today, 10:05 AM",
      read: true,
    },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: "coach",
        content: message,
        timestamp: "Just now",
        read: false,
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className="h-screen flex flex-col bg-slate-50"
      style={{ maxWidth: "430px", margin: "0 auto" }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-purple-600 sticky top-0 z-10 shadow-md">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="p-2 text-white hover:bg-white/20"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Avatar className={`${athleteData.color} w-10 h-10`}>
              <AvatarFallback className="text-white">{athleteData.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-white">{athleteData.name}</h2>
              <p className="text-xs text-white/80">Active now</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <span className={`text-sm text-white`}>{athleteData.riskScore}%</span>
                {athleteData.trend === "improving" && <TrendingUp className="size-3 text-white" />}
                {athleteData.trend === "declining" && (
                  <TrendingDown className="size-3 text-white" />
                )}
              </div>
              <p className="text-xs text-white/80">Risk Score</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <Trophy className="size-3 text-white" />
                <span className="text-sm text-white">{athleteData.streak}</span>
              </div>
              <p className="text-xs text-white/80">Day Streak</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
              <Video className="size-3 text-white mx-auto mb-0.5" />
              <p className="text-xs text-white/80">15 Videos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "coach" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] ${msg.sender === "coach" ? "order-2" : "order-1"}`}>
              <div
                className={`rounded-2xl px-4 py-3 ${
                  msg.sender === "coach"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                    : "bg-white border border-slate-200 text-slate-900"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
              <div className="flex items-center gap-2 mt-1 px-2">
                <p
                  className={`text-xs ${
                    msg.sender === "coach" ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  {msg.timestamp}
                </p>
                {msg.sender === "coach" && <CheckCircle2 className="size-3 text-teal-600" />}
              </div>
            </div>
          </div>
        ))}

        {/* Helpful Suggestions */}
        <div className="pt-4">
          <p className="text-xs text-slate-500 mb-2 px-2">Quick suggestions:</p>
          <div className="space-y-2">
            <button
              onClick={() =>
                setMessage("Great progress! Keep up the good work on your knee alignment.")
              }
              className="w-full text-left bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 hover:border-teal-500 transition-colors"
            >
              💪 Encourage progress
            </button>
            <button
              onClick={() =>
                setMessage(
                  "I noticed some areas we can improve. Let's schedule a quick call to discuss your form."
                )
              }
              className="w-full text-left bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 hover:border-teal-500 transition-colors"
            >
              📞 Request a call
            </button>
            <button
              onClick={() =>
                setMessage(
                  "Please focus on the landing mechanics in your next session. Review the tutorial video I shared."
                )
              }
              className="w-full text-left bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 hover:border-teal-500 transition-colors"
            >
              🎯 Provide specific feedback
            </button>
          </div>
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-slate-200 p-4 pb-6">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Textarea
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="min-h-[44px] max-h-32 resize-none"
              rows={1}
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 h-11 px-4"
          >
            <Send className="size-4" />
          </Button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Press Enter to send • Shift + Enter for new line
        </p>
      </div>
    </div>
  );
}
