import { useState } from "react";
import { AclChatbot } from "./AclChatbot";
import { CoachResourceDetail } from "./CoachResourceDetail";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  MessageCircle,
  BookOpen,
  Heart,
  AlertCircle,
  MapPin,
  ChevronRight,
  Info,
} from "lucide-react";

export function CoachResources() {
  const [showChat, setShowChat] = useState(false);
  const [selectedResourceId, setSelectedResourceId] = useState<number | null>(null);

  const sections = {
    emergencyProtocol: {
      title: "Emergency Protocol",
      description:
        "For suspected serious injuries, activate your emergency action plan immediately. Call 911 for severe injuries or transport to nearest emergency facility.",
      icon: AlertCircle,
      color: "bg-cyan-50 border-cyan-300",
      iconColor: "text-cyan-600",
      iconBg: "bg-cyan-100",
    },
    aclBasics: {
      title: "ACL Injury Basics",
      description: "Understanding causes, symptoms, and prevention strategies",
      icon: BookOpen,
      color: "border-teal-200 hover:border-teal-400",
      iconColor: "text-teal-600",
      iconBg: "bg-teal-100",
      content: {
        causes: [
          "Sudden stops or changes in direction",
          "Direct impact or collision",
          "Landing awkwardly from a jump",
          "Pivoting with foot firmly planted",
          "Hyperextension of the knee",
        ],
        symptoms: [
          "Loud 'pop' sound at time of injury",
          "Severe pain and immediate swelling",
          "Loss of range of motion",
          "Instability or 'giving way' feeling",
          "Difficulty bearing weight",
        ],
        prevention: [
          "Neuromuscular training programs",
          "Proper landing techniques",
          "Hip and core strengthening",
          "Balance and proprioception training",
          "Adequate warm-up routines",
        ],
      },
    },
    femaleConsiderations: {
      title: "Female Athlete Considerations",
      description: "Why female athletes face higher ACL injury risk",
      icon: Heart,
      isImportant: true,
      color: "border-pink-200 hover:border-pink-400 bg-pink-50/30",
      iconColor: "text-pink-600",
      iconBg: "bg-pink-100",
      content: {
        riskFactors: [
          "Anatomical differences (wider pelvis, narrower intercondylar notch)",
          "Hormonal influences on ligament laxity",
          "Neuromuscular control patterns",
          "Knee valgus (knock-knee) landing patterns",
          "Quadriceps dominance over hamstrings",
        ],
        strategies: [
          "Implement targeted neuromuscular training",
          "Focus on hamstring strengthening",
          "Teach proper landing mechanics",
          "Monitor training during menstrual cycle",
          "Regular screening and assessment",
        ],
        statistics:
          "Female athletes are 2-8 times more likely to suffer ACL injuries than male athletes in comparable sports.",
      },
    },
    injuryResponse: {
      title: "Injury Response Guide",
      description: "What to do if you experience pain or suspect an injury",
      icon: AlertCircle,
      color: "border-orange-200 hover:border-orange-400 bg-orange-50/30",
      iconColor: "text-orange-600",
      iconBg: "bg-orange-100",
      content: {
        immediateSteps: [
          "Stop activity immediately - do not continue playing",
          "Apply R.I.C.E. protocol (Rest, Ice, Compression, Elevation)",
          "Assess severity and mechanism of injury",
          "Document incident details for medical evaluation",
          "Contact medical professional for assessment",
        ],
        redFlags: [
          "Heard/felt a 'pop' in the knee",
          "Severe pain or immediate swelling",
          "Inability to bear weight",
          "Knee instability or giving way",
          "Locked knee or inability to fully extend",
        ],
        returnToPlay: [
          "Never same-day return for suspected ACL injury",
          "Require medical clearance before return",
          "Progressive rehabilitation protocol",
          "Functional testing before sports return",
          "Psychological readiness assessment",
        ],
      },
    },
    rehabCenters: {
      title: "Local Rehab Centers",
      description: "Find sports medicine and physical therapy facilities nearby",
      icon: MapPin,
      color: "border-blue-200 hover:border-blue-400 bg-blue-50/30",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
      content: {
        findingCenters: [
          "Search for CAQSM certified sports medicine physicians",
          "Look for PT clinics specializing in sports injuries",
          "Check credentials and ACL rehabilitation experience",
          "Verify insurance coverage and accessibility",
          "Read reviews from other athletes/coaches",
        ],
        questionsToAsk: [
          "What is your experience with ACL rehabilitation?",
          "Do you use evidence-based protocols?",
          "Can you provide athlete outcome data?",
          "Do you offer return-to-sport testing?",
          "What is the typical recovery timeline?",
        ],
      },
    },
  };

  if (showChat) {
    return (
      <div className="h-screen w-full overflow-hidden">
        <AclChatbot role="coach" onBack={() => setShowChat(false)} />
      </div>
    );
  }

  // Show detail view if a resource is selected
  if (selectedResourceId !== null) {
    return (
      <CoachResourceDetail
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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Coach Resources</h1>
          <p className="text-slate-600 mb-4">
            Essential guides for injury prevention and athlete safety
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

        {/* Emergency Protocol - Full Width Banner */}
        <Card className={`${sections.emergencyProtocol.color} border-2 shadow-sm`}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.emergencyProtocol.iconBg} rounded-xl flex-shrink-0`}>
                <sections.emergencyProtocol.icon
                  className={`size-6 ${sections.emergencyProtocol.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {sections.emergencyProtocol.title}
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  {sections.emergencyProtocol.description}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ACL Injury Basics */}
        <Card
          className={`${sections.aclBasics.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(1)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.aclBasics.iconBg} rounded-xl flex-shrink-0`}>
                <sections.aclBasics.icon className={`size-6 ${sections.aclBasics.iconColor}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">{sections.aclBasics.title}</h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-teal-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600 mb-4">{sections.aclBasics.description}</p>

                {/* Expandable content preview */}
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-slate-700 mb-1">Common Causes:</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      {sections.aclBasics.content.causes.slice(0, 3).map((cause, idx) => (
                        <li key={idx}>{cause}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Female Athlete Considerations */}
        <Card
          className={`${sections.femaleConsiderations.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group relative`}
          onClick={() => setSelectedResourceId(2)}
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
                <p className="text-slate-600 mb-4">{sections.femaleConsiderations.description}</p>

                <div className="bg-pink-100 border border-pink-200 rounded-lg p-3">
                  <p className="text-sm text-pink-900 font-medium">
                    {sections.femaleConsiderations.content.statistics}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Injury Response Guide */}
        <Card
          className={`${sections.injuryResponse.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(3)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.injuryResponse.iconBg} rounded-xl flex-shrink-0`}>
                <sections.injuryResponse.icon
                  className={`size-6 ${sections.injuryResponse.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.injuryResponse.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-orange-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600 mb-4">{sections.injuryResponse.description}</p>

                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-semibold text-slate-700 mb-1">Immediate Action Steps:</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      {sections.injuryResponse.content.immediateSteps
                        .slice(0, 3)
                        .map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Local Rehab Centers */}
        <Card
          className={`${sections.rehabCenters.color} border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group`}
          onClick={() => setSelectedResourceId(4)}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 ${sections.rehabCenters.iconBg} rounded-xl flex-shrink-0`}>
                <sections.rehabCenters.icon
                  className={`size-6 ${sections.rehabCenters.iconColor}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {sections.rehabCenters.title}
                  </h2>
                  <ChevronRight className="size-5 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-slate-600">{sections.rehabCenters.description}</p>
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
                  Contact your regional sports medicine association or athletic training
                  organization for additional resources, certification programs, and continuing
                  education opportunities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
