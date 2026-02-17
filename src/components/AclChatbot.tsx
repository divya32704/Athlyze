import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Loader,
  AlertCircle,
  MessageCircle,
  Trash2,
  History,
  X,
  ArrowLeft,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { ChatMessage, sendChatMessage, getExampleQuestions } from "../utils/aclChatbot";

interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  timestamp: Date;
}

interface AclChatbotProps {
  role?: "athlete" | "coach" | "physical_therapist";
  onBack?: () => void;
}

export function AclChatbot({ role = "athlete", onBack }: AclChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load chat history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(`athlyze_chat_history_${role}`);
    if (saved) {
      try {
        const sessions = JSON.parse(saved).map((s: any) => ({
          ...s,
          timestamp: new Date(s.timestamp),
          messages: s.messages.map((m: any) => ({
            ...m,
            timestamp: new Date(m.timestamp),
          })),
        }));
        setChatSessions(sessions);
      } catch (err) {
        console.error("Error loading chat history:", err);
      }
    }
  }, [role]);

  // Save chat to localStorage
  const saveChatSession = (messagesToSave: ChatMessage[]) => {
    if (messagesToSave.length === 0) return;

    const sessionId = currentSessionId || Date.now().toString();
    const firstMessage = messagesToSave[0].content.substring(0, 50);
    const newSession: ChatSession = {
      id: sessionId,
      title: firstMessage + (firstMessage.length >= 50 ? "..." : ""),
      messages: messagesToSave,
      timestamp: new Date(),
    };

    setChatSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== sessionId);
      const updated = [newSession, ...filtered];
      localStorage.setItem(`athlyze_chat_history_${role}`, JSON.stringify(updated));
      return updated;
    });

    setCurrentSessionId(sessionId);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent | string) => {
    if (typeof e !== "string") {
      e.preventDefault();
    }

    const messageText = typeof e === "string" ? e : input.trim();
    if (!messageText) return;

    setInput("");
    setError(null);

    const userMessage: ChatMessage = {
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await sendChatMessage(messageText, messages);
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      const updatedMessages = [...newMessages, assistantMessage];
      setMessages(updatedMessages);
      saveChatSession(updatedMessages);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to get response";
      setError(errorMessage);
      console.error("Chat error:", err);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    setCurrentSessionId(null);
    inputRef.current?.focus();
  };

  const loadChatSession = (session: ChatSession) => {
    setMessages(session.messages);
    setCurrentSessionId(session.id);
    setShowHistory(false);
  };

  const deleteChatSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setChatSessions((prev) => {
      const updated = prev.filter((s) => s.id !== sessionId);
      localStorage.setItem(`athlyze_chat_history_${role}`, JSON.stringify(updated));
      return updated;
    });
    if (currentSessionId === sessionId) {
      clearChat();
    }
  };

  const exampleQuestions = getExampleQuestions(role);

  return (
    <div className="w-full h-screen flex flex-col bg-white overflow-hidden">
      {/* Chat Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat History Sidebar */}
        {showHistory && (
          <div className="w-64 border-r border-slate-200 bg-slate-50 overflow-y-auto flex flex-col">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-slate-50">
              <h2 className="font-semibold text-slate-900 flex items-center gap-2">
                <History className="size-4 text-teal-600" />
                Chat History
              </h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-slate-200 rounded transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            {chatSessions.length === 0 ? (
              <div className="flex-1 flex items-center justify-center p-4">
                <p className="text-sm text-slate-500 text-center">
                  No chat history yet. Start a conversation!
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {chatSessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => loadChatSession(session)}
                    className={`w-full text-left p-3 rounded-lg transition-all group ${
                      currentSessionId === session.id
                        ? "bg-teal-100 border border-teal-300"
                        : "bg-white hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <p className="text-sm font-medium text-slate-900 truncate">{session.title}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {session.messages.length} messages
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {session.timestamp.toLocaleDateString()}{" "}
                      {session.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    <button
                      onClick={(e) => deleteChatSession(session.id, e)}
                      className="opacity-0 group-hover:opacity-100 mt-2 p-1 text-red-600 hover:bg-red-50 rounded transition-all"
                      title="Delete chat"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Chat Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header inside chat area */}
          <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {onBack && (
                  <button
                    onClick={onBack}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Back to Resources"
                  >
                    <ArrowLeft className="size-5 text-slate-600" />
                  </button>
                )}
                <div className="p-2 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-lg">
                  <MessageCircle className="size-5 text-teal-600" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-slate-900">Athlyze Assistant</h1>
                  <p className="text-xs text-slate-500">ACL injury guidance</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  title="Chat history"
                >
                  <History className="size-5 text-slate-600" />
                </button>
                {messages.length > 0 && (
                  <button
                    onClick={clearChat}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Clear chat"
                  >
                    <Trash2 className="size-5 text-slate-600" />
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.length === 0 && !isLoading && (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-full mb-4 border border-teal-200">
                  <MessageCircle className="size-12 text-teal-600" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                  Welcome to Athlyze Assistant
                </h2>
                <p className="text-slate-600 mb-8 max-w-md">
                  Ask me anything about ACL injury prevention, recovery, rehabilitation, and return
                  to sports.
                </p>

                {/* Example Questions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                  {exampleQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(question)}
                      className="p-4 text-sm text-left bg-white hover:bg-teal-50 text-teal-700 rounded-lg border border-teal-200 hover:border-teal-400 transition-all hover:shadow-md font-medium"
                    >
                      "{question}"
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl px-4 py-3 rounded-lg ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-br-none"
                      : "bg-slate-100 text-slate-900 border border-slate-200 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                  <p
                    className={`text-xs mt-2 ${
                      msg.role === "user" ? "text-teal-100" : "text-slate-500"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Loading */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 border border-slate-300 rounded-lg rounded-bl-none">
                  <Loader className="size-5 text-slate-600 animate-spin" />
                  <span className="text-sm text-slate-600">Thinking...</span>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <Alert className="border border-red-300 bg-red-50 mx-2">
                <AlertCircle className="size-5 text-red-600" />
                <AlertDescription className="text-sm text-red-900">{error}</AlertDescription>
              </Alert>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4 shadow-lg flex-shrink-0">
            <form onSubmit={handleSendMessage} className="flex gap-3 mb-3">
              <input
                ref={inputRef}
                type="text"
                placeholder="Ask me about ACL recovery, exercises, prevention..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-slate-50 text-sm placeholder-slate-500 transition-colors disabled:bg-slate-100 disabled:text-slate-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg font-medium flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <Loader className="size-5 animate-spin" />
                ) : (
                  <Send className="size-5" />
                )}
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>

            {/* Disclaimer */}
            <p className="text-xs text-slate-500 text-center">
              This chatbot provides informational support only. Always consult with a healthcare
              professional for medical advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
