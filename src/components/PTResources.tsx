import { useState } from "react";
import { AclChatbot } from "./AclChatbot";
import { PTResourceDetail } from "./PTResourceDetail";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  MessageCircle,
  Heart,
  AlertCircle,
  ClipboardList,
  ChevronRight,
  Info,
  Stethoscope,
  Activity,
} from "lucide-react";

export function PTResources() {
  const [showChat, setShowChat] = useState(false);
  const [selectedResourceId, setSelectedResourceId] = useState<number | null>(null);

  const sections = {
    assessmentProtocols: {
      title: "Assessment Protocols",
      description: "Comprehensive ACL injury assessment and evaluation guidelines",
      icon: ClipboardList,
      color: "border-teal-200 hover:border-teal-400",
      iconColor: "text-teal-600",
      iconBg: "bg-teal-100",
    },
    rehabPrograms: {
      title: "Rehabilitation Programs",
      description: "Evidence-based ACL rehabilitation protocols and progressions",
      icon: Activity,
      color: "border-blue-200 hover:border-blue-400",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
    },
    femaleConsiderations: {
      title: "Female Athlete Considerations",
      description: "Gender-specific considerations for ACL rehabilitation",
      icon: Heart,
      isImportant: true,
      color: "border-pink-200 hover:border-pink-400 bg-pink-50/30",
      iconColor: "text-pink-600",
      iconBg: "bg-pink-100",
    },
    returnToSport: {
      title: "Return to Sport Testing",
      description: "Criteria and testing protocols for safe return to activity",
      icon: Stethoscope,
      color: "border-purple-200 hover:border-purple-400 bg-purple-50/30",
      iconColor: "text-purple-600",
      iconBg: "bg-purple-100",
    },
    complications: {
      title: "Complications & Red Flags",
      description: "Warning signs and management of post-operative complications",
      icon: AlertCircle,
      color: "border-orange-200 hover:border-orange-400 bg-orange-50/30",
      iconColor: "text-orange-600",
      iconBg: "bg-orange-100",
    },
  };

  if (showChat) {
    return (
      <div className="h-screen w-full overflow-hidden">
        <AclChatbot role="physical_therapist" onBack={() => setShowChat(false)} />
      </div>
    );
  }

  // Show detail view if a resource is selected
  if (selectedResourceId !== null) {
    return (
      <PTResourceDetail
        resourceId={selectedResourceId}
        onBack={() => setSelectedResourceId(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="relative">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">PT Resources</h1>
          <p className="text-slate-600 mb-4">
            Evidence-based resources for ACL injury management and rehabilitation
          </p>

          {/* Chat Button */}
          <Button
            onClick={() => setShowChat(true)}
            className="w-full sm:w-auto bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-6 py-6 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <MessageCircle className="size-6 mr-2" />
            Chat with AI Assistant
          </Button>
        </div>

        {/* Assessment Protocols */}
        <Card
          className={`${sections.assessmentProtocols.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(1)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div
                className={`p-3 ${sections.assessmentProtocols.iconBg} rounded-xl flex-shrink-0`}
              >
                <sections.assessmentProtocols.icon
                  className={`size-6 ${sections.assessmentProtocols.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.assessmentProtocols.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-teal-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.assessmentProtocols.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rehabilitation Programs */}
        <Card
          className={`${sections.rehabPrograms.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(2)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.rehabPrograms.iconBg} rounded-xl flex-shrink-0`}>
                <sections.rehabPrograms.icon
                  className={`size-6 ${sections.rehabPrograms.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.rehabPrograms.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.rehabPrograms.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Female Athlete Considerations */}
        <Card
          className={`${sections.femaleConsiderations.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group relative`}
          onClick={() => setSelectedResourceId(3)}
        >
          <CardContent className="p-6">
            {sections.femaleConsiderations.isImportant && (
              <div className="absolute top-4 right-4">
                <span className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Important
                </span>
              </div>
            )}
            <div className="flex items-start gap-4">
              <div
                className={`p-3 ${sections.femaleConsiderations.iconBg} rounded-xl flex-shrink-0`}
              >
                <sections.femaleConsiderations.icon
                  className={`size-6 ${sections.femaleConsiderations.iconColor}`}
                />
              </div>
              <div className="flex-1 pr-16">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.femaleConsiderations.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-pink-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.femaleConsiderations.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Return to Sport Testing */}
        <Card
          className={`${sections.returnToSport.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(4)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.returnToSport.iconBg} rounded-xl flex-shrink-0`}>
                <sections.returnToSport.icon
                  className={`size-6 ${sections.returnToSport.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.returnToSport.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-purple-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.returnToSport.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Complications & Red Flags */}
        <Card
          className={`${sections.complications.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(5)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.complications.iconBg} rounded-xl flex-shrink-0`}>
                <sections.complications.icon
                  className={`size-6 ${sections.complications.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.complications.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-orange-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.complications.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Need More Information Section */}
        <Card className="bg-slate-100 border-2 border-slate-300 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Info className="size-5 text-slate-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Need More Information?</h3>
                <p className="text-slate-700 leading-relaxed">
                  Contact your professional sports medicine organization or refer to the latest
                  clinical practice guidelines from APTA, NATA, or JOSPT for additional
                  evidence-based resources and continuing education opportunities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
