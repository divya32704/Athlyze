import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Video,
  FileText,
  Plus,
  Send,
  Play,
  X,
  Award,
  Heart,
  TrendingUp,
  Image as ImageIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Reply {
  id: string;
  author: string;
  authorInitials: string;
  content: string;
  timestamp: string;
  userType?: "athlete" | "coach" | "pt";
}

interface Story {
  id: string;
  author: string;
  authorInitials: string;
  timestamp: string;
  type: "video" | "text" | "image";
  title: string;
  content: string;
  videoUrl?: string;
  imageUrl?: string;
  category: "prevention" | "recovery" | "mistakes" | "inspiration";
  upvotes: number;
  downvotes: number;
  userVote?: "up" | "down" | null;
  replies: Reply[];
  tags: string[];
  verified?: boolean;
}

export function Stories() {
  const [stories, setStories] = useState<Story[]>([
    {
      id: "1",
      author: "Sarah Johnson",
      authorInitials: "SJ",
      timestamp: "2 days ago",
      type: "text",
      title: "My ACL Recovery Journey - 6 Months Post-Surgery",
      content:
        "I tore my ACL during a basketball game last year. The injury was devastating, but recovery taught me so much. Here's what helped me most: 1) Started prehab exercises BEFORE surgery 2) Religiously followed PT protocols 3) Used mental visualization daily 4) Didn't rush return to sport. I'm now back on the court, stronger and smarter about my movement patterns. Trust the process!",
      category: "recovery",
      upvotes: 156,
      downvotes: 2,
      userVote: null,
      replies: [
        {
          id: "r1",
          author: "Coach Mike",
          authorInitials: "CM",
          content: "Great insights Sarah! Mental preparation is often overlooked but so crucial.",
          timestamp: "1 day ago",
          userType: "coach",
        },
      ],
      tags: ["Basketball", "Surgery", "Mental Health"],
      verified: true,
    },
    {
      id: "2",
      author: "Alex Chen",
      authorInitials: "AC",
      timestamp: "5 days ago",
      type: "image",
      title: "From Injury to Inspiration: My Road Back to the Court",
      content:
        "Two years ago, I tore my ACL during a pickup game. I thought my basketball days were over. But through dedication, proper rehab, and the support of amazing coaches and teammates, I made it back stronger than ever. This photo was taken at my first game back - you can see the joy and determination in my eyes. To anyone recovering from an ACL injury: it's not the end, it's just a new beginning. Stay patient, trust the process, and never give up on your dreams. Your comeback story is waiting to be written!",
      imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80",
      category: "inspiration",
      upvotes: 289,
      downvotes: 3,
      userVote: null,
      replies: [
        {
          id: "r2",
          author: "Dr. Martinez",
          authorInitials: "DM",
          content:
            "Such an inspiring journey, Alex! Your dedication to recovery is a great example for all athletes.",
          timestamp: "4 days ago",
          userType: "pt",
        },
        {
          id: "r3",
          author: "Emma Wilson",
          authorInitials: "EW",
          content: "This gives me so much hope! I'm 3 months post-op and needed to see this today.",
          timestamp: "3 days ago",
        },
        {
          id: "r4",
          author: "Coach Ryan",
          authorInitials: "CR",
          content: "Proud to have been part of your journey. You're an inspiration to the whole team!",
          timestamp: "3 days ago",
          userType: "coach",
        },
      ],
      tags: ["Inspiration", "Recovery", "Basketball"],
      verified: true,
    },
    {
      id: "3",
      author: "Jordan Lee",
      authorInitials: "JL",
      timestamp: "3 days ago",
      type: "text",
      title: "Common Landing Mistakes That Led to My ACL Tear",
      content:
        "I wish I had known about proper landing mechanics before my injury. Looking back at old game footage, I can now see all the mistakes I was making:\n\n1. Knee valgus (knees caving inward) on every landing\n2. Landing with stiff, straight legs instead of bending at hips and knees\n3. Landing too upright with my chest high instead of leaning slightly forward\n4. Not engaging my core during jumps\n5. Ignoring fatigue - most injuries happen when you're tired\n\nDon't make the same mistakes I did! Work with a coach or PT to assess your landing mechanics. It could save you from months of rehab.",
      category: "mistakes",
      upvotes: 234,
      downvotes: 4,
      userVote: null,
      replies: [
        {
          id: "r5",
          author: "Dr. Martinez",
          authorInitials: "DM",
          content:
            "Excellent breakdown! These are exactly the biomechanical errors we look for in movement assessments. Thanks for sharing your experience to help others.",
          timestamp: "2 days ago",
          userType: "pt",
        },
        {
          id: "r6",
          author: "Coach Taylor",
          authorInitials: "CT",
          content:
            "This is why video analysis is so important. Athletes often don't realize their movement patterns until they see it on camera.",
          timestamp: "2 days ago",
          userType: "coach",
        },
      ],
      tags: ["Mistakes", "Prevention", "Biomechanics"],
      verified: true,
    },
    {
      id: "4",
      author: "Marcus Taylor",
      authorInitials: "MT",
      timestamp: "1 week ago",
      type: "text",
      title: "How Athlyze Prevented My Second ACL Injury",
      content:
        "After tearing my right ACL two years ago, I was terrified of injuring my left. Started using Athlyze 6 months ago and it's been a game-changer. The AI caught movement patterns I didn't even know were risky. Made corrections, worked with my coach, and now my risk score is consistently low. If you're worried about injury, this app is worth it.",
      category: "prevention",
      upvotes: 189,
      downvotes: 1,
      userVote: null,
      replies: [],
      tags: ["Prevention", "Technology", "Success Story"],
      verified: false,
    },
    {
      id: "5",
      author: "Jessica Ramirez",
      authorInitials: "JR",
      timestamp: "2 weeks ago",
      type: "text",
      title: "For Female Athletes: Tracking Your Cycle Matters",
      content:
        "I never understood the connection between menstrual cycle and injury risk until I tore my ACL during my luteal phase. Research shows we're more susceptible during certain phases. Now I adjust my training intensity based on my cycle and use Athlyze's tracking feature. Ladies - this is NOT something to ignore!",
      category: "prevention",
      upvotes: 267,
      downvotes: 8,
      userVote: null,
      replies: [
        {
          id: "r7",
          author: "Coach Sarah",
          authorInitials: "CS",
          content:
            "Thank you for sharing this! More female athletes need to understand this connection.",
          timestamp: "2 weeks ago",
          userType: "coach",
        },
      ],
      tags: ["Female Athletes", "Prevention", "Cycle Tracking"],
      verified: true,
    },
  ]);

  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isCreateSheetOpen, setIsCreateSheetOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const handleVote = (storyId: string, voteType: "up" | "down") => {
    setStories(
      stories.map((story) => {
        if (story.id === storyId) {
          let newUpvotes = story.upvotes;
          let newDownvotes = story.downvotes;
          let newUserVote: "up" | "down" | null = voteType;

          // If clicking the same vote, remove it
          if (story.userVote === voteType) {
            newUserVote = null;
            if (voteType === "up") newUpvotes--;
            else newDownvotes--;
          } else {
            // Remove previous vote if exists
            if (story.userVote === "up") newUpvotes--;
            else if (story.userVote === "down") newDownvotes--;

            // Add new vote
            if (voteType === "up") newUpvotes++;
            else newDownvotes++;
          }

          return {
            ...story,
            upvotes: newUpvotes,
            downvotes: newDownvotes,
            userVote: newUserVote,
          };
        }
        return story;
      })
    );
  };

  const handleReply = (storyId: string) => {
    if (!replyText.trim()) return;

    setStories(
      stories.map((story) => {
        if (story.id === storyId) {
          const newReply: Reply = {
            id: `r${Date.now()}`,
            author: "You",
            authorInitials: "YO",
            content: replyText,
            timestamp: "Just now",
          };
          return {
            ...story,
            replies: [...story.replies, newReply],
          };
        }
        return story;
      })
    );

    setReplyText("");
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "prevention":
        return "bg-teal-100 text-teal-700 border-teal-200";
      case "recovery":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "mistakes":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "inspiration":
        return "bg-pink-100 text-pink-700 border-pink-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "prevention":
        return TrendingUp;
      case "recovery":
        return Heart;
      case "inspiration":
        return Award;
      default:
        return FileText;
    }
  };

  const filteredStories =
    filterCategory === "all" ? stories : stories.filter((s) => s.category === filterCategory);

  return (
    <div className="pb-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
              Community Stories
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Real experiences from ACL warriors
            </p>
          </div>
          <Button
            onClick={() => setIsCreateSheetOpen(true)}
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white"
            size="sm"
          >
            <Plus className="size-4 mr-1" />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {[
            { value: "all", label: "All Stories" },
            { value: "prevention", label: "Prevention" },
            { value: "recovery", label: "Recovery" },
            { value: "mistakes", label: "Mistakes" },
            { value: "inspiration", label: "Inspiration" },
          ].map((category) => (
            <Button
              key={category.value}
              variant={filterCategory === category.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterCategory(category.value)}
              className={
                filterCategory === category.value
                  ? "bg-teal-600 hover:bg-teal-700 text-white border-0"
                  : "bg-white"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Stories Feed */}
      <div className="px-4 sm:px-6 lg:px-8 space-y-4">
        {filteredStories.map((story) => {
          const CategoryIcon = getCategoryIcon(story.category);

          return (
            <Card
              key={story.id}
              className="bg-white border border-slate-200 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4">
                {/* Author Header */}
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white">
                      {story.authorInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-slate-900">{story.author}</p>
                      {story.verified && (
                        <div className="w-4 h-4 rounded-full bg-teal-500 flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2.5 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-slate-500">{story.timestamp}</p>
                      <Badge className={`text-xs border ${getCategoryColor(story.category)}`}>
                        <CategoryIcon className="size-3 mr-1" />
                        {story.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {story.type === "video" ? (
                      <Video className="size-5 text-teal-600" />
                    ) : story.type === "image" ? (
                      <ImageIcon className="size-5 text-pink-600" />
                    ) : (
                      <FileText className="size-5 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="mb-3">
                  <h3 className="text-slate-900 mb-2">{story.title}</h3>
                  {story.type === "image" && story.imageUrl && (
                    <div className="mb-3 rounded-lg aspect-video relative overflow-hidden">
                      <img
                        src={story.imageUrl}
                        alt={story.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {story.type === "video" && story.videoUrl && (
                    <div className="mb-3 rounded-lg aspect-video relative overflow-hidden group">
                      {playingVideo === story.id ? (
                        <video
                          src={story.videoUrl}
                          controls
                          autoPlay
                          className="w-full h-full object-cover"
                          onEnded={() => setPlayingVideo(null)}
                        />
                      ) : (
                        <div
                          className="cursor-pointer w-full h-full"
                          onClick={() => setPlayingVideo(story.id)}
                        >
                          <video
                            src={story.videoUrl}
                            className="w-full h-full object-cover pointer-events-none"
                            muted
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Play className="size-8 text-teal-600 ml-1" fill="currentColor" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <p className="text-sm text-slate-700 line-clamp-3">{story.content}</p>
                </div>

                {/* Tags */}
                {story.tags.length > 0 && (
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {story.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4 pt-3 border-t border-slate-100">
                  {/* Upvote */}
                  <button
                    onClick={() => handleVote(story.id, "up")}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${
                      story.userVote === "up"
                        ? "bg-teal-100 text-teal-700"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <ThumbsUp
                      className={`size-4 ${story.userVote === "up" ? "fill-current" : ""}`}
                    />
                    <span className="text-sm">{story.upvotes}</span>
                  </button>

                  {/* Downvote */}
                  <button
                    onClick={() => handleVote(story.id, "down")}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${
                      story.userVote === "down"
                        ? "bg-red-100 text-red-700"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <ThumbsDown
                      className={`size-4 ${story.userVote === "down" ? "fill-current" : ""}`}
                    />
                    <span className="text-sm">{story.downvotes}</span>
                  </button>

                  {/* Reply */}
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <MessageCircle className="size-4" />
                    <span className="text-sm">{story.replies.length}</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Story Detail Sheet with Replies */}
      <Sheet open={!!selectedStory} onOpenChange={() => setSelectedStory(null)}>
        <SheetContent side="bottom" className="h-[85vh]">
          <SheetHeader>
            <SheetTitle>Story & Comments</SheetTitle>
            <SheetDescription>Read the full story and join the conversation</SheetDescription>
          </SheetHeader>

          {selectedStory && (
            <div className="mt-4 overflow-y-auto h-[calc(85vh-180px)]">
              {/* Full Story */}
              <div className="mb-6">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white">
                      {selectedStory.authorInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-slate-900">{selectedStory.author}</p>
                      {selectedStory.verified && (
                        <div className="w-4 h-4 rounded-full bg-teal-500 flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2.5 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{selectedStory.timestamp}</p>
                  </div>
                </div>
                <h2 className="text-slate-900 mb-2">{selectedStory.title}</h2>
                {selectedStory.type === "image" && selectedStory.imageUrl && (
                  <div className="mb-3 rounded-lg aspect-video relative overflow-hidden">
                    <img
                      src={selectedStory.imageUrl}
                      alt={selectedStory.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {selectedStory.type === "video" && selectedStory.videoUrl && (
                  <div className="mb-3 rounded-lg aspect-video relative overflow-hidden group">
                    {playingVideo === `detail-${selectedStory.id}` ? (
                      <video
                        src={selectedStory.videoUrl}
                        controls
                        autoPlay
                        className="w-full h-full object-cover"
                        onEnded={() => setPlayingVideo(null)}
                      />
                    ) : (
                      <div
                        className="cursor-pointer w-full h-full"
                        onClick={() => setPlayingVideo(`detail-${selectedStory.id}`)}
                      >
                        <video
                          src={selectedStory.videoUrl}
                          className="w-full h-full object-cover pointer-events-none"
                          muted
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="size-10 text-teal-600 ml-1" fill="currentColor" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                <p className="text-slate-700 whitespace-pre-wrap">{selectedStory.content}</p>
              </div>

              {/* Replies */}
              <div className="space-y-4">
                <h3 className="text-slate-900">Comments ({selectedStory.replies.length})</h3>
                {selectedStory.replies.map((reply) => (
                  <div key={reply.id} className="flex gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback
                        className={`text-white text-xs ${
                          reply.userType === "coach"
                            ? "bg-purple-500"
                            : reply.userType === "pt"
                              ? "bg-blue-500"
                              : "bg-slate-400"
                        }`}
                      >
                        {reply.authorInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-slate-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm text-slate-900">{reply.author}</p>
                        {reply.userType && (
                          <Badge className="text-xs border-0" variant="secondary">
                            {reply.userType === "coach"
                              ? "Coach"
                              : reply.userType === "pt"
                                ? "PT"
                                : ""}
                          </Badge>
                        )}
                        <span className="text-xs text-slate-500">• {reply.timestamp}</span>
                      </div>
                      <p className="text-sm text-slate-700">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reply Input */}
          {selectedStory && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Add a comment..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="min-h-[44px] max-h-[88px]"
                  rows={1}
                />
                <Button
                  onClick={() => handleReply(selectedStory.id)}
                  disabled={!replyText.trim()}
                  className="bg-teal-600 hover:bg-teal-700 text-white"
                >
                  <Send className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Create Story Sheet */}
      <Sheet open={isCreateSheetOpen} onOpenChange={setIsCreateSheetOpen}>
        <SheetContent side="bottom" className="h-[90vh]">
          <SheetHeader>
            <SheetTitle>Share Your Story</SheetTitle>
            <SheetDescription>
              Help others by sharing your ACL journey, prevention tips, or recovery insights
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6">
            <p className="text-sm text-slate-600 mb-4">Coming soon! You'll be able to share:</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-teal-600">•</span>
                <span>Prevention tips and techniques that worked for you</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600">•</span>
                <span>Recovery milestones and what helped you heal faster</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600">•</span>
                <span>Mistakes you made so others can avoid them</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600">•</span>
                <span>Inspirational videos showing your progress</span>
              </li>
            </ul>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
