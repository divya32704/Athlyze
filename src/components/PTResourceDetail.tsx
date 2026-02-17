import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  ClipboardList,
  Activity,
  Heart,
  Stethoscope,
  AlertCircle,
  ChevronRight,
} from "lucide-react";

interface PTResourceDetailProps {
  resourceId: number;
  onBack: () => void;
}

export function PTResourceDetail({ resourceId, onBack }: PTResourceDetailProps) {
  const resources = [
    {
      id: 1,
      title: "Assessment Protocols",
      description: "Comprehensive ACL injury assessment and evaluation guidelines",
      icon: ClipboardList,
      color: "teal",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Initial Assessment Components",
            items: [
              "Patient history: mechanism of injury, audible pop, immediate swelling",
              "Pain scale assessment (0-10) at rest and with movement",
              "Observation: swelling patterns, gait abnormalities, guarding",
              "Range of motion: active and passive flexion/extension",
              "Palpation: joint line tenderness, effusion, warmth",
              "Neurovascular assessment: distal pulses, sensation, motor function",
            ],
          },
          {
            title: "Special Tests for ACL Integrity",
            items: [
              "Lachman Test (most sensitive): 85% sensitivity, knee at 20-30° flexion",
              "Anterior Drawer Test: 55% sensitivity, knee at 90° flexion",
              "Pivot Shift Test (most specific): 98% specificity, requires relaxation",
              "KT-1000/2000 Arthrometer: objective measurement of anterior tibial translation",
              "Note: Tests may be falsely negative with acute swelling/guarding",
            ],
          },
          {
            title: "Functional Assessment Batteries",
            items: [
              "Single-leg hop for distance (>90% of uninvolved limb)",
              "Triple hop for distance (>90% of uninvolved limb)",
              "Crossover hop for distance (>90% of uninvolved limb)",
              "6-meter timed hop (>90% of uninvolved limb)",
              "Single-leg squat assessment: knee valgus, trunk lean, balance",
              "Y-Balance Test: anterior, posteromedial, posterolateral reach",
            ],
          },
          {
            title: "Strength Testing Protocols",
            items: [
              "Isokinetic testing: quadriceps/hamstring ratio (H:Q ratio target >60%)",
              "Limb Symmetry Index (LSI): >90% between limbs for RTS clearance",
              "Manual muscle testing: hip abductors, extensors, external rotators",
              "Core strength assessment: plank holds, side planks, dynamic stability",
            ],
          },
          {
            title: "Imaging and Diagnostic Considerations",
            items: [
              "MRI: gold standard for ACL diagnosis (>95% accuracy)",
              "Look for concurrent injuries: meniscus (40-50%), MCL (20-30%), bone bruising",
              "X-rays: rule out fractures, assess alignment, Segond fracture",
              "Ottawa Knee Rules: guide need for radiographs post-injury",
            ],
          },
        ],
      },
    },
    {
      id: 2,
      title: "Rehabilitation Programs",
      description: "Evidence-based ACL rehabilitation protocols and progressions",
      icon: Activity,
      color: "blue",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Phase 1: Pre-Op/Immediate Post-Op (Weeks 0-2)",
            items: [
              "Goals: Reduce swelling, restore ROM, minimize quad inhibition",
              "Cryotherapy: 20min every 2 hours with compression",
              "Ankle pumps, quad sets, straight leg raises (SLR)",
              "Heel slides to restore flexion (target: 0-90° by week 2)",
              "Weight bearing as tolerated with crutches/brace per surgeon",
              "Electrical stimulation for quad activation if needed",
            ],
          },
          {
            title: "Phase 2: Early Rehabilitation (Weeks 2-6)",
            items: [
              "Goals: Full ROM, normalize gait, begin strengthening",
              "Progress flexion to 120-130°, full extension (0-5° hyperextension)",
              "Closed-chain exercises: mini squats, step-ups, leg press",
              "Proprioception: single-leg balance on stable/unstable surfaces",
              "Bike (when >110° flexion), swimming (no breaststroke kick)",
              "Avoid: open-chain quad exercises 0-45° until 12 weeks post-op",
            ],
          },
          {
            title: "Phase 3: Intermediate Strengthening (Weeks 6-12)",
            items: [
              "Goals: Progressive strengthening, improve neuromuscular control",
              "Single-leg squats, lunges (forward, lateral, backward)",
              "Hamstring emphasis: Nordic curls, RDLs, leg curls",
              "Hip strengthening: clamshells, monster walks, hip thrusts",
              "Begin light plyometrics: double-leg hops, box steps",
              "Introduce sport-specific movements in controlled manner",
            ],
          },
          {
            title: "Phase 4: Advanced Strengthening (Weeks 12-20)",
            items: [
              "Goals: Achieve >90% LSI, sport-specific conditioning",
              "Progressive plyometrics: single-leg hops, bounding, depth jumps",
              "Agility drills: cutting at 45°, 90°, figure-8 patterns",
              "Deceleration training: proper landing mechanics emphasis",
              "Sport-specific drills at submaximal intensity",
              "Running progression: straight-line → curves → sprints",
            ],
          },
          {
            title: "Phase 5: Return to Sport (Months 6-9+)",
            items: [
              "Must pass comprehensive RTS testing battery",
              "Full participation in practice before games",
              "Consider ACL injury prevention program (FIFA 11+, PEP)",
              "Monitor training load, avoid rapid spikes in volume/intensity",
              "Psychological readiness assessment (ACL-RSI scale)",
              "Minimum 9 months post-op recommended for competitive sports",
            ],
          },
        ],
      },
    },
    {
      id: 3,
      title: "Female Athlete Considerations",
      description: "Gender-specific considerations for ACL rehabilitation",
      icon: Heart,
      color: "pink",
      isImportant: true,
      content: {
        sections: [
          {
            title: "Understanding the Gender Disparity",
            items: [
              "Female athletes: 2-8x higher ACL injury rate vs males in same sports",
              "Peak risk: adolescence (14-18 years) during growth spurts",
              "Anatomical factors: wider pelvis (Q-angle), narrow intercondylar notch",
              "Smaller ACL cross-sectional area relative to body size",
              "Neuromuscular patterns: quad-dominant, reduced hamstring activation",
              "Hormonal influences: estrogen affects ligament laxity",
            ],
          },
          {
            title: "Biomechanical Risk Factors",
            items: [
              "Knee valgus (knock-knee) during landing and cutting",
              "Reduced knee flexion angles during deceleration",
              "Hip adduction and internal rotation patterns",
              "Upright trunk posture during dynamic movements",
              "Lateral trunk displacement over support leg",
              "Asymmetric landing patterns and force absorption",
            ],
          },
          {
            title: "Hormonal Cycle Considerations",
            items: [
              "Ovulation phase (days 10-14): HIGHEST injury risk",
              "Estrogen peak: increased ligament laxity, reduced neuromuscular control",
              "Consider tracking cycles for high-risk athletes",
              "May adjust training intensity during high-risk phases",
              "Oral contraceptives: may stabilize risk but research mixed",
              "Education: normalize conversations about menstrual cycles and injury",
            ],
          },
          {
            title: "Rehabilitation Modifications",
            items: [
              "Extra emphasis on hamstring strengthening (H:Q ratio >70%)",
              "Focus on hip abductor/external rotator strength",
              "Landing mechanics: 'soft landings', increased hip/knee flexion",
              "Core and trunk stability: reduce lateral trunk motion",
              "Single-leg control: address knee valgus patterns",
              "Visual and tactile feedback during functional activities",
            ],
          },
          {
            title: "Prevention Program Integration",
            items: [
              "FIFA 11+: 15-min warm-up, proven 30-50% injury reduction",
              "PEP Program: neuromuscular training 3x/week minimum",
              "Sportsmetrics: first ACL prevention program, plyometric focus",
              "Emphasize proper technique before increasing intensity",
              "Year-round implementation, not just pre-season",
              "Maintenance: continued 1-2x/week during competitive season",
            ],
          },
        ],
      },
    },
    {
      id: 4,
      title: "Return to Sport Testing",
      description: "Criteria and testing protocols for safe return to activity",
      icon: Stethoscope,
      color: "purple",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Time-Based Criteria",
            items: [
              "Minimum 9 months post-op for competitive athletes",
              "Research shows: RTS <9 months = 7x higher re-injury risk",
              "Consider 12 months for high-level/cutting sports",
              "Adolescent athletes: may need additional time (skeletal maturity)",
              "Don't rush: healing continues beyond when athlete 'feels ready'",
            ],
          },
          {
            title: "Strength Testing Requirements",
            items: [
              "Limb Symmetry Index (LSI) >90% for all strength measures",
              "Isokinetic testing: quadriceps and hamstring strength",
              "Hamstring:Quadriceps ratio >0.60-0.70 (functional H:Q)",
              "Hip abductor strength: >90% LSI",
              "Single-leg press: >90% LSI at body weight or greater",
              "Passing strength alone is insufficient - must pass ALL criteria",
            ],
          },
          {
            title: "Hop Testing Battery (>90% LSI Required)",
            items: [
              "Single hop for distance: power and confidence",
              "Triple hop for distance: power endurance and control",
              "Crossover hop for distance: lateral control and stability",
              "6-meter timed hop: speed and coordination",
              "Vertical jump: bilateral and unilateral comparison",
              "Quality assessment: landing mechanics, knee valgus, balance",
            ],
          },
          {
            title: "Functional Movement Assessment",
            items: [
              "Single-leg squat: depth, knee alignment, trunk control",
              "Landing mechanics: double and single-leg, various heights",
              "Deceleration tasks: running to stop, proper technique",
              "Cutting at 45° and 90°: controlled, no apprehension",
              "Sport-specific tasks: performed with confidence and proper form",
              "Fatigue testing: maintain quality through repeated trials",
            ],
          },
          {
            title: "Psychological Readiness",
            items: [
              "ACL-RSI (Return to Sport after Injury) scale: >56 indicates readiness",
              "Tampa Scale of Kinesiophobia: assess fear of re-injury",
              "Athlete self-reports confidence in knee during sport activities",
              "No avoidance behaviors or compensatory movement patterns",
              "Comfortable with full-intensity practice before games",
              "Psychological factors predict RTS better than physical tests alone",
            ],
          },
          {
            title: "Clearance Decision Making",
            items: [
              "All criteria must be met - time, strength, hops, function, psychology",
              "Surgeon clearance: structural healing confirmed",
              "PT clearance: functional testing passed",
              "Gradual return: practice → non-contact → contact → competition",
              "Consider prophylactic brace for contact sports (evidence mixed)",
              "Continue ACL prevention exercises throughout career",
            ],
          },
        ],
      },
    },
    {
      id: 5,
      title: "Complications & Red Flags",
      description: "Warning signs and management of post-operative complications",
      icon: AlertCircle,
      color: "orange",
      isImportant: false,
      content: {
        sections: [
          {
            title: "Immediate Post-Op Concerns (0-2 Weeks)",
            items: [
              "Excessive swelling/pain not controlled by medication",
              "Signs of DVT: calf pain, warmth, swelling, positive Homan's sign",
              "Fever >101°F, chills, signs of infection at incision sites",
              "Severe knee stiffness, inability to achieve any flexion",
              "Neurovascular compromise: numbness, tingling, weak pulses",
              "REFER IMMEDIATELY: Any suspected DVT, infection, or NV compromise",
            ],
          },
          {
            title: "Arthrofibrosis (Excessive Scar Tissue)",
            items: [
              "Incidence: 3-5% of ACL reconstructions",
              "Symptoms: limited ROM (especially extension), patella infera",
              "Risk factors: delayed surgery, infection, poor ROM pre-op",
              "Treatment: aggressive PT, manipulation under anesthesia if severe",
              "Prevention: early ROM exercises, avoid immobilization",
              "Refer to surgeon if plateau in ROM progress by week 8-12",
            ],
          },
          {
            title: "Quadriceps Inhibition/Atrophy",
            items: [
              "Common complication: persistent quad weakness despite exercises",
              "Arthrogenic muscle inhibition: reflexive shutdown from joint swelling",
              "Management: E-stim, biofeedback, blood flow restriction training",
              "Measure thigh girth bilaterally: >2cm difference is significant",
              "May persist >12 months if not addressed early and aggressively",
              "Critical for functional outcomes and re-injury risk",
            ],
          },
          {
            title: "Graft Complications",
            items: [
              "Graft failure/rupture: sudden giving way, pop, increased laxity",
              "Cyclops lesion: focal arthrofibrosis, extension block, catching",
              "Tunnel widening: may affect future revision if needed",
              "Donor site morbidity: patella pain (BTB), hamstring weakness",
              "If positive Lachman or pivot shift develops: immediate surgeon referral",
            ],
          },
          {
            title: "Patellofemoral Pain Syndrome",
            items: [
              "Very common: 20-40% of ACL reconstruction patients",
              "Causes: altered mechanics, quad weakness, scar tissue",
              "Symptoms: anterior knee pain with stairs, squatting, prolonged sitting",
              "Management: VMO strengthening, patellar mobilization, taping",
              "Address hip weakness: often contributing factor",
              "May limit functional progression if not addressed",
            ],
          },
          {
            title: "When to Refer Back to Surgeon",
            items: [
              "Lack of ROM progress: not achieving expected milestones",
              "Suspected infection: redness, warmth, drainage, fever",
              "New instability or giving way episodes",
              "Severe pain not improving with conservative management",
              "Hardware concerns: palpable irritation, possible migration",
              "Failure to progress: not meeting expected functional milestones",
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
      purple: {
        bg: "from-purple-50 to-pink-50",
        icon: "text-purple-600",
        border: "border-purple-200",
        header: "from-purple-600 via-pink-600 to-purple-600",
      },
      orange: {
        bg: "from-orange-50 to-red-50",
        icon: "text-orange-600",
        border: "border-orange-200",
        header: "from-orange-600 via-red-600 to-orange-600",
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
              This information is for professional reference. Always follow evidence-based practice
              guidelines and consult with the surgical team for patient-specific treatment
              decisions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
