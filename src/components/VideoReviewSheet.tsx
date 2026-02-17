import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Video, AlertCircle, Send, CheckCircle, Clock, User } from "lucide-react";
import { getCoachFlaggedVideos, submitCoachReview, type FlaggedVideo } from "../lib/connections";
import { toast } from "sonner";
import { collection, query, where, onSnapshot, getDoc, doc } from "firebase/firestore";
import { db } from "../lib/firebase";

interface VideoReviewSheetProps {
  isOpen: boolean;
  onClose: () => void;
  coachId: string;
  coachName: string;
}

export function VideoReviewSheet({ isOpen, onClose, coachId, coachName }: VideoReviewSheetProps) {
  const [flaggedVideos, setFlaggedVideos] = useState<FlaggedVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<FlaggedVideo | null>(null);
  const [reviewComment, setReviewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Real-time listener for flagged videos
  useEffect(() => {
    if (!coachId) return;

    setLoading(true);

    // First, get the coach's connected athletes
    const setupListener = async () => {
      try {
        const coachDoc = await getDoc(doc(db, "users", coachId));
        const athleteIds = coachDoc.data()?.connectedAthletes || [];

        if (athleteIds.length === 0) {
          setFlaggedVideos([]);
          setLoading(false);
          return;
        }

        // Listen for flagged videos in real-time
        const videosRef = collection(db, "flaggedVideos");
        const q = query(videosRef, where("athleteId", "in", athleteIds));

        const unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            console.log("🔔 Flagged videos listener triggered");
            console.log("📊 Snapshot size:", snapshot.size);
            const videos: FlaggedVideo[] = [];
            snapshot.forEach((doc) => {
              const videoData = doc.data() as FlaggedVideo;
              console.log("🎥 Found flagged video:", {
                id: videoData.id,
                athleteId: videoData.athleteId,
                athleteName: videoData.athleteName,
                exerciseType: videoData.exerciseType,
                status: videoData.status,
              });
              videos.push(videoData);
            });

            // Sort by most recent first
            videos.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
            console.log("✅ Setting flagged videos:", videos.length);
            setFlaggedVideos(videos);
            setLoading(false);
          },
          (error) => {
            console.error("Error listening to flagged videos:", error);
            toast.error("Failed to load flagged videos");
            setLoading(false);
          }
        );

        return unsubscribe;
      } catch (error) {
        console.error("Error setting up listener:", error);
        setLoading(false);
      }
    };

    const unsubscribePromise = setupListener();

    // Cleanup listener on unmount
    return () => {
      unsubscribePromise.then((unsubscribe) => {
        if (unsubscribe) unsubscribe();
      });
    };
  }, [coachId]);

  const handleSubmitReview = async () => {
    if (!selectedVideo || !reviewComment.trim()) {
      toast.error("Please enter your feedback");
      return;
    }

    setSubmitting(true);
    try {
      const success = await submitCoachReview(
        selectedVideo.id,
        coachId,
        coachName,
        selectedVideo.athleteId,
        reviewComment.trim()
      );

      if (success) {
        toast.success("Review sent to athlete!");
        setReviewComment("");
        setSelectedVideo(null);
        // No need to reload - real-time listener will update automatically
      } else {
        toast.error("Failed to submit review");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      toast.error("Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const pendingVideos = flaggedVideos.filter(v => v.status === "pending_review");
  const reviewedVideos = flaggedVideos.filter(v => v.status === "reviewed");

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-2xl p-0 overflow-hidden">
        <div className="h-full flex flex-col">
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-slate-200">
            <SheetTitle className="flex items-center gap-2">
              <Video className="size-5 text-purple-600" />
              Flagged Videos to Review
            </SheetTitle>
            <SheetDescription>
              Review and provide feedback on videos with detected form issues
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
                  <p className="text-slate-500">Loading videos...</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Selected Video Review Section */}
                {selectedVideo && (
                  <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-lg mb-1">
                            Reviewing: {selectedVideo.athleteName}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {selectedVideo.exerciseType} • {formatDate(selectedVideo.uploadDate)}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedVideo(null);
                            setReviewComment("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex gap-2">
                          <AlertCircle className="size-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-orange-900">Issue Detected</p>
                            <p className="text-sm text-orange-700">{selectedVideo.flaggedReason}</p>
                          </div>
                        </div>
                      </div>

                      {/* Analysis Details */}
                      {selectedVideo.analysisData && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-slate-700">AI Analysis:</p>
                          <div className="space-y-1.5">
                            {selectedVideo.analysisData.assessments?.map((assessment: any, idx: number) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between p-2 bg-white rounded border border-slate-200"
                              >
                                <span className="text-sm text-slate-700">{assessment.name}</span>
                                <Badge
                                  variant={assessment.status === "flagged" ? "destructive" : "secondary"}
                                  className="text-xs"
                                >
                                  {assessment.status}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Your Feedback for {selectedVideo.athleteName}
                        </label>
                        <Textarea
                          placeholder="Provide detailed feedback on form corrections, recommended exercises, or training advice..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          rows={6}
                          className="resize-none"
                        />
                        <p className="text-xs text-slate-500">
                          This will be sent directly to the athlete
                        </p>
                      </div>

                      <Button
                        onClick={handleSubmitReview}
                        disabled={submitting || !reviewComment.trim()}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        {submitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="size-4 mr-2" />
                            Send Review to Athlete
                          </>
                        )}
                      </Button>
                    </div>
                  </Card>
                )}

                {/* Pending Reviews */}
                {pendingVideos.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Clock className="size-5 text-orange-600" />
                      <h3 className="font-semibold text-slate-900">
                        Pending Reviews ({pendingVideos.length})
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {pendingVideos.map((video) => (
                        <Card
                          key={video.id}
                          className="p-4 hover:border-purple-300 transition-colors cursor-pointer"
                          onClick={() => setSelectedVideo(video)}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                                {video.athleteName.charAt(0)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-slate-900">{video.athleteName}</p>
                                <p className="text-sm text-slate-600">{video.exerciseType}</p>
                                <p className="text-xs text-slate-500 mt-1">
                                  {formatDate(video.uploadDate)}
                                </p>
                                <div className="mt-2 flex items-center gap-1.5">
                                  <AlertCircle className="size-3 text-orange-600" />
                                  <p className="text-xs text-orange-700">{video.flaggedReason}</p>
                                </div>
                              </div>
                            </div>
                            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                              Needs Review
                            </Badge>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reviewed Videos */}
                {reviewedVideos.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-5 text-green-600" />
                      <h3 className="font-semibold text-slate-900">
                        Recently Reviewed ({reviewedVideos.length})
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {reviewedVideos.slice(0, 5).map((video) => (
                        <Card key={video.id} className="p-4 bg-green-50 border-green-200">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                                {video.athleteName.charAt(0)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-slate-900">{video.athleteName}</p>
                                <p className="text-sm text-slate-600">{video.exerciseType}</p>
                                <p className="text-xs text-slate-500 mt-1">
                                  Reviewed {formatDate(video.coachReview?.reviewedAt || "")}
                                </p>
                                <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                                  {video.coachReview?.comments}
                                </p>
                              </div>
                            </div>
                            <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                              ✓ Reviewed
                            </Badge>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {flaggedVideos.length === 0 && (
                  <Card className="p-12">
                    <div className="text-center">
                      <Video className="size-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        No Flagged Videos Yet
                      </h3>
                      <p className="text-slate-600">
                        When your athletes upload videos with detected form issues, they'll appear here for your review.
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
