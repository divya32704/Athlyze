import {
  Play,
  FileText,
  Dumbbell,
  Video,
  Heart,
  MessageCircle,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { useState } from "react";
import { ResourceDetail } from "./ResourceDetail";
import { AclChatbot } from "./AclChatbot";
import { Button } from "./ui/button";

interface ResourcesProps {
  onVideoUpload?: (file: File, exerciseType: string) => void;
}

export function Resources({ onVideoUpload }: ResourcesProps) {
  const [selectedResource, setSelectedResource] = useState<{
    title: string;
    category: string;
  } | null>(null);
  const [showChat, setShowChat] = useState(false);

  const resourceCategories = [
    {
      title: "Exercise Videos",
      icon: Play,
      color: "bg-teal-500",
      items: [
        {
          title: "Proper Landing Techniques",
          duration: "10m",
          level: "Intermediate",
          tags: ["landing", "jump"],
        },
        {
          title: "Hip Strengthening Exercises",
          duration: "12m",
          level: "Beginner",
          tags: ["hip", "glutes"],
        },
        {
          title: "Balance & Stability Drills",
          duration: "8m",
          level: "Beginner",
          tags: ["balance"],
        },
        { title: "Dynamic Warm-up Routine", duration: "6m", level: "All", tags: ["warmup"] },
      ],
    },
    {
      title: "Educational Content",
      icon: FileText,
      color: "bg-cyan-500",
      items: [
        {
          title: "ACL Injury Prevention Guide",
          duration: "Read 5m",
          level: "All",
          tags: ["prevention", "education"],
        },
        {
          title: "Understanding Risk Factors",
          duration: "Read 7m",
          level: "All",
          tags: ["risk", "education"],
        },
        {
          title: "Recovery Best Practices",
          duration: "Read 8m",
          level: "Intermediate",
          tags: ["recovery"],
        },
        {
          title: "Nutrition for Joint Health",
          duration: "Read 6m",
          level: "All",
          tags: ["nutrition"],
        },
      ],
    },
    {
      title: "Training Programs",
      icon: Dumbbell,
      color: "bg-blue-600",
      items: [
        {
          title: "6-Week Prevention Program",
          duration: "6 weeks",
          level: "Intermediate",
          tags: ["program"],
        },
        {
          title: "Pre-Season Conditioning",
          duration: "4 weeks",
          level: "Advanced",
          tags: ["conditioning"],
        },
        {
          title: "In-Season Maintenance",
          duration: "Ongoing",
          level: "All",
          tags: ["maintenance"],
        },
        {
          title: "Return-to-Play Protocol",
          duration: "8-12 weeks",
          level: "Advanced",
          tags: ["recovery", "return"],
        },
      ],
    },
  ];

  const riceSteps = [
    {
      letter: "R",
      title: "Rest",
      description: "General rest is necessary for healing and limits weight bearing on your knee.",
      color: "from-red-500 to-red-600",
    },
    {
      letter: "I",
      title: "Ice",
      description:
        "When you're awake, try to ice your knee at least every two hours for 20 minutes at a time.",
      color: "from-blue-500 to-blue-600",
    },
    {
      letter: "C",
      title: "Compression",
      description: "Wrap an elastic bandage or compression wrap around your knee.",
      color: "from-purple-500 to-purple-600",
    },
    {
      letter: "E",
      title: "Elevation",
      description: "Lie down with your knee propped up on pillows.",
      color: "from-teal-500 to-teal-600",
    },
  ];

  const ochsnerResources = [
    {
      title: "About Perform Plus",
      description:
        "Learn about Ochsner's comprehensive ACL injury prevention program designed for athletes of all levels.",
      icon: BookOpen,
      link: "https://footballaustralia.com.au/performance/football-australia-perform",
    },
    {
      title: "Program Overview",
      description:
        "Discover the science-backed approach to reducing ACL injury risk through targeted training and assessment.",
      icon: FileText,
      link: "https://footballaustralia.com.au/performance/football-australia-perform",
    },
    {
      title: "Training Methodology",
      description:
        "Understand the neuromuscular training principles that make Perform Plus effective for injury prevention.",
      icon: Dumbbell,
      link: "https://footballaustralia.com.au/performance/football-australia-perform",
    },
    {
      title: "Success Stories",
      description:
        "Read testimonials from athletes who have benefited from the Perform Plus program.",
      icon: Heart,
      link: "https://footballaustralia.com.au/performance/football-australia-perform",
    },
  ];

  const handleResourceClick = (title: string, category: string) => {
    // Only open detail for Exercise Videos category items
    if (category === "Exercise Videos") {
      setSelectedResource({ title, category });
    }
  };

  // Show chat fullscreen when active
  if (showChat) {
    return (
      <div className="h-screen w-full overflow-hidden">
        <AclChatbot role="athlete" onBack={() => setShowChat(false)} />
      </div>
    );
  }

  // Show detail view if a resource is selected
  if (selectedResource) {
    return (
      <ResourceDetail
        isOpen={!!selectedResource}
        onClose={() => setSelectedResource(null)}
        resourceTitle={selectedResource.title}
        category={selectedResource.category}
        onUpload={onVideoUpload || (() => {})}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="relative">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Resources</h1>
          <p className="text-slate-600 mb-4">Access training materials and educational content</p>

          {/* Chat Button - Prominent at top like Coach/PT */}
          <Button
            onClick={() => setShowChat(true)}
            className="w-full sm:w-auto bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-6 py-6 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <MessageCircle className="size-6 mr-2" />
            Chat with AI Assistant
          </Button>
        </div>

        {/* Ochsner Perform Plus Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg">
              <BookOpen className="size-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900">Ochsner Perform Plus</h3>
              <p className="text-sm text-slate-600">Evidence-based ACL prevention program</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {ochsnerResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-teal-300"
                  onClick={() => {
                    window.open(resource.link, "_blank", "noopener,noreferrer");
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex-shrink-0">
                        <Icon className="size-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <p className="text-slate-900">{resource.title}</p>
                          <ExternalLink className="size-3 text-slate-400 flex-shrink-0 ml-2" />
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Alert className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
            <BookOpen className="size-4 text-blue-600" />
            <AlertDescription className="text-sm text-blue-900">
              The Ochsner Perform Plus program combines cutting-edge research with practical
              training methods. Our AI-powered analysis is based on the same principles used by
              professional athletic trainers.
              <strong className="block mt-2">
                Want to learn more? Chat with our AI assistant!
              </strong>
            </AlertDescription>
          </Alert>
        </div>

        {/* First Aid Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg">
              <Heart className="size-5 text-white" />
            </div>
            <h3 className="text-slate-900">First Aid: R.I.C.E</h3>
          </div>

          <Alert className="mb-4 border-red-200 bg-gradient-to-br from-red-50 to-pink-50">
            <Heart className="size-4 text-red-600" />
            <AlertDescription className="text-sm text-red-900">
              Prompt first-aid care can reduce pain and swelling immediately after an injury to your
              knee. Follow the R.I.C.E. model of self-care at home:
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            {riceSteps.map((step) => (
              <Card key={step.letter} className="border-2 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-md`}
                    >
                      <span className="text-white text-xl">{step.letter}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900 mb-1">{step.title}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-600">
              <strong>Important:</strong> If you experience severe pain, significant swelling,
              inability to bear weight, or signs of a serious injury, seek immediate medical
              attention. The R.I.C.E. method is for minor injuries and initial care only.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {resourceCategories.map((category) => {
            const Icon = category.icon;
            if (category.items.length === 0) return null;
            return (
              <div key={category.title}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 ${category.color} rounded-lg`}>
                    <Icon className="size-5 text-white" />
                  </div>
                  <h3 className="text-slate-900">{category.title}</h3>
                </div>

                <div className="space-y-2">
                  {category.items.map((item, index) => (
                    <Card
                      key={index}
                      onClick={() => handleResourceClick(item.title, category.title)}
                      className="hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg">
                              <Video className="size-4 text-slate-600" />
                            </div>
                            <div>
                              <p className="text-slate-900">{item.title}</p>
                              <p className="text-xs text-slate-500">
                                {item.duration} • {item.level}
                              </p>
                            </div>
                          </div>
                          <div className="text-slate-400">→</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
