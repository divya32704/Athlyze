import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowLeft, BookOpen, AlertCircle, MapPin, Heart, ChevronRight } from "lucide-react";
import { CoachRehabCenters } from "./CoachRehabCenters";

interface ResourceDetailProps {
  resourceId: number;
  onBack: () => void;
}

export function CoachResourceDetail({ resourceId, onBack }: ResourceDetailProps) {
  // If it's the Local Rehab Centers resource, show the functional component
  if (resourceId === 4) {
    return <CoachRehabCenters onBack={onBack} />;
  }
  const resources = [
    {
      id: 1,
      title: "ACL Injury Basics",
      description: "Understanding causes, symptoms, and prevention strategies",
      icon: BookOpen,
      color: "teal",
      isImportant: false,
      content: {
        sections: [
          {
            title: "What Causes ACL Injuries?",
            items: [
              "Non-contact movements: sudden stops, pivots, or direction changes",
              "Landing from jumps with poor knee alignment",
              "Direct impact or collision to the knee",
              "Overextension or twisting of the knee joint",
            ],
          },
          {
            title: "Common Symptoms",
            items: [
              "Audible 'pop' sound at time of injury",
              "Immediate severe pain and inability to continue activity",
              "Rapid swelling within hours",
              "Loss of range of motion and instability",
              "Difficulty bearing weight on affected leg",
            ],
          },
          {
            title: "Prevention Strategies",
            items: [
              "Neuromuscular training programs (FIFA 11+, PEP Program)",
              "Proper warm-up routines focusing on dynamic movements",
              "Strengthening hip abductors, glutes, and hamstrings",
              "Plyometric training for landing mechanics",
              "Regular movement screening and technique correction",
            ],
          },
          {
            title: "Key Prevention Programs",
            items: [
              "FIFA 11+ - 15-minute warm-up program proven to reduce injuries by 30-50%",
              "PEP Program - Prevent injury and Enhance Performance",
              "Sportsmetrics - First ACL injury prevention program",
              "Comprehensive neuromuscular training 2-3x per week minimum",
            ],
          },
        ],
      },
    },
    {
      id: 2,
      title: "Female Athlete Considerations",
      description: "Why female athletes face higher ACL injury risk",
      icon: Heart,
      color: "pink",
      isImportant: true,
      content: {
        sections: [
          {
            title: "Why Female Athletes Face Higher Risk",
            items: [
              "6-8x higher ACL injury rate compared to male athletes in same sports",
              "Biomechanical factors: wider pelvis (increased Q-angle), smaller ACL size",
              "Neuromuscular differences: reduced hamstring activation, quad-dominant",
              "Hormonal influences: estrogen affects ligament laxity throughout menstrual cycle",
              "Landing mechanics: tendency toward knee valgus (inward collapse)",
            ],
          },
          {
            title: "Menstrual Cycle Impact",
            items: [
              "Ovulation phase (days 10-14): HIGHEST injury risk due to peak estrogen",
              "Late follicular phase: Increased ligament laxity, reduced neuromuscular control",
              "Menstruation (days 1-5): Moderate risk, fatigue and reduced coordination",
              "Luteal phase: Elevated but more stable risk throughout",
              "Athletes on hormonal birth control may have more stable risk patterns",
            ],
          },
          {
            title: "Prevention Strategies for Female Athletes",
            items: [
              "Extra emphasis on hamstring strengthening (Nordic curls, deadlifts)",
              "Hip abductor and glute strengthening programs",
              "Plyometric training focused on proper landing mechanics",
              "Core and trunk control exercises",
              "Education about menstrual cycle tracking and high-risk phases",
              "Technique training: 'soft' landings, knees over toes alignment",
            ],
          },
          {
            title: "Coaching Female Athletes",
            items: [
              "Normalize conversations about menstrual cycles and injury risk",
              "Encourage athletes to track cycles and report high-risk days",
              "Adjust training intensity during high-risk cycle phases if needed",
              "Focus on technical proficiency before increasing training loads",
              "Address 'toughness' culture - pain is not always gain",
              "Create supportive environment for discussing women's health topics",
            ],
          },
          {
            title: "Red Flags to Watch",
            items: [
              "Knee valgus during landing (knees caving inward)",
              "Upright trunk position during cuts and landings",
              "Asymmetric landing patterns or balance issues",
              "Reports of knee instability or 'giving way' sensations",
              "Previous ACL injury (10x higher risk of second tear)",
              "Family history of ACL injuries",
            ],
          },
        ],
      },
    },
    {
      id: 3,
      title: "Injury Response Guide",
      description: "What to do if you experience pain or suspect an injury",
      icon: AlertCircle,
      color: "orange",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Immediate Response (First 24 Hours)",
            items: [
              "STOP activity immediately - do not continue playing",
              "Apply RICE protocol: Rest, Ice (20 min every 2 hours), Compression, Elevation",
              "Avoid HARM: Heat, Alcohol, Running, Massage in first 48-72 hours",
              "Monitor for severe swelling, deformity, or inability to bear weight",
              "DO NOT attempt to 'test' the injury or see if it's better",
            ],
          },
          {
            title: "When to Seek Medical Attention",
            items: [
              "Immediate: Heard a 'pop' sound, severe pain, rapid swelling, complete instability",
              "Same day: Moderate swelling, significant pain, difficulty walking",
              "Within 48 hours: Persistent pain, limited range of motion, uncertainty about severity",
              "Contact athlete's parents/guardians immediately for minors",
            ],
          },
          {
            title: "Communication Protocol",
            items: [
              "Document the incident: date, time, activity, athlete's description",
              "Notify parents/guardians within 1 hour of injury",
              "Recommend medical evaluation by sports medicine specialist",
              "Do NOT diagnose - leave that to medical professionals",
              "Follow up with athlete and family regarding medical findings",
              "Coordinate return-to-play protocol with medical team",
            ],
          },
          {
            title: "Return to Play Guidelines",
            items: [
              "ALWAYS require medical clearance before returning",
              "Follow graduated return-to-sport progression",
              "Monitor for pain, swelling, or instability during activities",
              "Start with low-intensity, controlled movements",
              "Progress only when athlete demonstrates confidence and proper mechanics",
            ],
          },
          {
            title: "Emergency Action Plan",
            items: [
              "Have emergency contacts readily available at all practices/games",
              "Know the location of nearest emergency facility",
              "Keep first aid supplies and ice readily accessible",
              "Designate a point person for calling 911 if needed",
              "Document all injuries in writing for liability protection",
            ],
          },
        ],
      },
    },
    {
      id: 4,
      title: "Local Rehab Centers",
      description: "Find sports medicine and physical therapy facilities nearby",
      icon: MapPin,
      color: "blue",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Louisiana Sports Medicine Centers",
            items: [
              "📍 New Orleans: Ochsner Sports Medicine - 1514 Jefferson Hwy, (504) 842-4083",
              "📍 Baton Rouge: Baton Rouge Orthopaedic Clinic - 7301 Hennessy Blvd, (225) 766-0050",
              "📍 Lafayette: Acadiana Sports Medicine - 4810 Ambassador Caffery Pkwy, (337) 989-7890",
              "📍 Shreveport: LSU Health Sports Medicine - 1501 Kings Hwy, (318) 675-6190",
              "📍 Metairie: East Jefferson Sports Therapy - 4228 Houma Blvd, (504) 456-5200",
            ],
          },
          {
            title: "What to Look For in a Facility",
            items: [
              "Board-certified sports medicine physicians or orthopedic surgeons",
              "Certified Athletic Trainers (ATC) and Physical Therapists (PT)",
              "Experience with ACL injuries and young athletes",
              "Modern diagnostic equipment (MRI capabilities)",
              "Post-surgical rehabilitation programs",
              "Return-to-sport testing and clearance protocols",
            ],
          },
          {
            title: "Insurance & Referral Tips",
            items: [
              "Verify insurance coverage before scheduling",
              "Some facilities accept same-day or next-day urgent appointments",
              "Primary care physician referral may be required for insurance",
              "Many centers offer free injury screenings or consultations",
              "Ask about financial assistance programs if needed",
            ],
          },
          {
            title: "Questions to Ask When Calling",
            items: [
              "Do you specialize in sports medicine and ACL injuries?",
              "What is your typical wait time for new patient appointments?",
              "Do you accept my insurance plan?",
              "Do you have experience treating young athletes in my sport?",
              "What diagnostic imaging do you have on-site?",
              "Do you offer return-to-sport testing and clearance?",
            ],
          },
        ],
      },
    },
  ];

  const resource = resources.find((r) => r.id === resourceId);
  if (!resource) return null;

  const Icon = resource.icon;

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; icon: string; border: string; header: string }> = {
      teal: {
        bg: "from-teal-50 to-cyan-50",
        icon: "text-teal-600",
        border: "border-teal-200",
        header: "from-teal-600 via-cyan-600 to-teal-600",
      },
      orange: {
        bg: "from-orange-50 to-red-50",
        icon: "text-orange-600",
        border: "border-orange-200",
        header: "from-orange-600 via-red-600 to-orange-600",
      },
      blue: {
        bg: "from-blue-50 to-cyan-50",
        icon: "text-blue-600",
        border: "border-blue-200",
        header: "from-blue-600 via-cyan-600 to-blue-600",
      },
      pink: {
        bg: "from-pink-50 to-rose-50",
        icon: "text-pink-600",
        border: "border-pink-200",
        header: "from-pink-600 via-rose-600 to-pink-600",
      },
    };
    return colorMap[color] || colorMap.teal;
  };

  const colors = getColorClasses(resource.color);

  return (
    <div
      className="h-screen flex flex-col bg-slate-50"
      style={{ maxWidth: "430px", margin: "0 auto" }}
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${colors.header} sticky top-0 z-10 shadow-md`}>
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
            <div className="flex-1">
              <h2 className="text-white">{resource.title}</h2>
              <p className="text-xs text-white/80">{resource.description}</p>
            </div>
          </div>

          {resource.isImportant && (
            <Badge className="bg-white/90 text-pink-600 hover:bg-white">Important</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
        {/* Icon Card */}
        <Card className={`border-2 ${colors.border}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.bg} flex items-center justify-center`}
              >
                <Icon className={`size-8 ${colors.icon}`} />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-900 mb-1">{resource.title}</h3>
                <p className="text-sm text-slate-600">{resource.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sections */}
        {resource.content.sections.map((section, idx) => (
          <Card key={idx} className="border-2 border-slate-200">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <div
                  className={`h-1.5 w-1.5 rounded-full ${colors.icon.replace("text-", "bg-")}`}
                />
                <h3 className="text-slate-900">{section.title}</h3>
              </div>
              <ul className="space-y-2">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <ChevronRight className={`size-4 ${colors.icon} mt-0.5 flex-shrink-0`} />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}

        {/* Footer Note */}
        <Card className="border-2 border-slate-200 bg-slate-50">
          <CardContent className="p-4">
            <p className="text-xs text-slate-600 text-center">
              This information is for educational purposes. Always consult with medical
              professionals for diagnosis and treatment of injuries.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
