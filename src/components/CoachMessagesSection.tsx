import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MessageCircle, Video, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { markMessageAsRead, type CoachMessage, type FlaggedVideo } from "../lib/connections";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

interface CoachMessagesSectionProps {
  athleteId: string;
  connectedCoaches?: Array<{
    id: string;
    name: string;
  }>;
}

export function CoachMessagesSection({ athleteId, connectedCoaches = [] }: CoachMessagesSectionProps) {
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [reviewedVideos, setReviewedVideos] = useState<FlaggedVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedMessage, setExpandedMessage] = useState<string | null>(null);

  // Real-time listener for messages
  useEffect(() => {
    if (!athleteId) return;

    setLoading(true);

    // Listen for messages in real-time
    const messagesRef = collection(db, "messages");
    const messagesQuery = query(
      messagesRef,
      where("athleteId", "==", athleteId)
    );

    const unsubscribeMessages = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const messagesData: CoachMessage[] = [];
        snapshot.forEach((doc) => {
          messagesData.push(doc.data() as CoachMessage);
        });
        // Sort by createdAt descending in JavaScript
        messagesData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setMessages(messagesData);
        setLoading(false);
      },
      (error) => {
        console.error("Error listening to messages:", error);
        setLoading(false);
      }
    );

    // Listen for reviewed videos in real-time
    const videosRef = collection(db, "flaggedVideos");
    const videosQuery = query(
      videosRef,
      where("athleteId", "==", athleteId),
      where("status", "==", "reviewed")
    );

    const unsubscribeVideos = onSnapshot(
      videosQuery,
      (snapshot) => {
        const videosData: FlaggedVideo[] = [];
        snapshot.forEach((doc) => {
          videosData.push(doc.data() as FlaggedVideo);
        });
        // Sort by uploadDate descending in JavaScript
        videosData.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
        setReviewedVideos(videosData);
      },
      (error) => {
        console.error("Error listening to reviewed videos:", error);
        setLoading(false);
      }
    );

    // Cleanup listeners on unmount
    return () => {
      unsubscribeMessages();
      unsubscribeVideos();
    };
  }, [athleteId]);

  const handleMarkAsRead = async (messageId: string) => {
    await markMessageAsRead(messageId);
    setMessages(messages.map(m => m.id === messageId ? { ...m, read: true } : m));
  };

  const getCoachName = (coachId: string) => {
    const coach = connectedCoaches.find(c => c.id === coachId);
    return coach?.name || "Your Coach";
  };

  const getMessageIcon = (type: CoachMessage["type"]) => {
    switch (type) {
      case "video_review":
        return <Video className="size-4 text-purple-600" />;
      case "alert":
        return <AlertCircle className="size-4 text-red-600" />;
      case "encouragement":
        return <CheckCircle className="size-4 text-green-600" />;
      default:
        return <MessageCircle className="size-4 text-teal-600" />;
    }
  };

  const getMessageBadgeColor = (type: CoachMessage["type"]) => {
    switch (type) {
      case "video_review":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "alert":
        return "bg-red-100 text-red-700 border-red-200";
      case "encouragement":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-teal-100 text-teal-700 border-teal-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else if (diffDays < 7) {
      return `${diffDays}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  if (connectedCoaches.length === 0) {
    return null; // Don't show section if no coaches connected
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Messages from Your Coach</h3>
        <Card className="p-6">
          <p className="text-slate-500 text-center">Loading messages...</p>
        </Card>
      </div>
    );
  }

  const unreadCount = messages.filter(m => !m.read).length;
  const combinedItems = [
    ...messages.map(m => ({ type: 'message' as const, data: m, date: m.createdAt })),
    ...reviewedVideos.map(v => ({ type: 'review' as const, data: v, date: v.coachReview?.reviewedAt || v.uploadDate }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">Coach Messages</h3>
        {unreadCount > 0 && (
          <Badge className="bg-red-500 text-white text-xs">
            {unreadCount} new
          </Badge>
        )}
      </div>

      {combinedItems.length === 0 ? (
        <Card className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
          <div className="text-center">
            <MessageCircle className="size-8 text-teal-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600">No messages yet</p>
            <p className="text-xs text-slate-500 mt-1">
              Your coach will send you feedback here
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-2">
          {combinedItems.slice(0, 3).map((item, index) => {
            if (item.type === 'message') {
              const message = item.data as CoachMessage;
              const isExpanded = expandedMessage === message.id;

              return (
                <Card
                  key={message.id}
                  className={`p-3 transition-all ${
                    !message.read ? 'bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-200' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <div className="mt-0.5">
                          {getMessageIcon(message.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-sm font-medium text-slate-900">
                              {getCoachName(message.coachId)}
                            </p>
                            <span className="text-xs text-slate-400">•</span>
                            <p className="text-xs text-slate-500">{formatDate(message.createdAt)}</p>
                          </div>
                        </div>
                      </div>
                      {!message.read && (
                        <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-1.5" />
                      )}
                    </div>

                    <div className={`${isExpanded ? '' : 'line-clamp-2'}`}>
                      <p className="text-sm text-slate-700">{message.message}</p>
                    </div>

                    {message.message.length > 100 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedMessage(isExpanded ? null : message.id)}
                        className="text-xs text-teal-600 hover:text-teal-700 h-6 px-2"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="size-3 mr-1" />
                            Less
                          </>
                        ) : (
                          <>
                            <ChevronDown className="size-3 mr-1" />
                            More
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </Card>
              );
            } else {
              const video = item.data as FlaggedVideo;
              const isExpanded = expandedMessage === video.id;

              return (
                <Card
                  key={video.id}
                  className="p-3 bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-200"
                >
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Video className="size-4 text-teal-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-sm font-medium text-slate-900">
                            {video.exerciseType}
                          </p>
                          <Badge variant="outline" className="text-xs bg-teal-100 text-teal-700 border-teal-200">
                            Reviewed
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500">
                          {getCoachName(video.coachReview?.coachId || '')} • {formatDate(video.coachReview?.reviewedAt || video.uploadDate)}
                        </p>
                      </div>
                    </div>

                    <div className="pl-6">
                      <div className={`${isExpanded ? '' : 'line-clamp-2'}`}>
                        <p className="text-sm text-slate-700">{video.coachReview?.comments}
                        </p>
                      </div>

                      {(video.coachReview?.comments?.length || 0) > 100 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedMessage(isExpanded ? null : video.id)}
                          className="text-xs text-teal-600 hover:text-teal-700 h-6 px-2 mt-1"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="size-3 mr-1" />
                              Less
                            </>
                          ) : (
                            <>
                              <ChevronDown className="size-3 mr-1" />
                              More
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            }
          })}
        </div>
      )}
    </div>
  );
}
