export type FlagLevel = "yellow" | "red";

export const ACL_POLICY = {
  // Global display units
  units: { angleDeg: "deg" },

  // 1) Hop tests: user inputs measured distances or times
  hopTests: {
    enabled: true,
    lsiCutoff: 90, // percent. Use 95 for stricter. Tune with clinician.
    // UI hints
    instructionsKeys: [
      "single_hop_distance",
      "six_meter_timed",
      "triple_hop_distance",
      "crossover_hop_distance",
    ],
  },

  // 2) Tuck Jump (10 s, 8 items 0-10 each -> total /80)
  tuckJump: {
    enabled: true,
    autoAssist: {
      // which items you will prefill from pose and let the rater adjust
      kneeAlignment: true,   // FPPA based
      thighParallel: true,   // peak hip-knee-ankle vs pelvis height proxy
      symmetry: true,        // side-to-side
      shoulderWidthFeet: true,
      nonStaggeredFeet: true,
      rocker: false,         // keep manual for now
      rapidRebound: false,   // manual
      sameFootprint: false,  // manual
    },
    // Provisional policy. The guide does not set a cutoff.
    flagRules: (totalScore: number, perItem: number[]) => {
      const hardItem = perItem.some(v => v >= 7);  // any very poor item
      if (totalScore >= 32 || hardItem) return "red";
      if (totalScore >= 24) return "yellow";
      return null;
    },
  },

  // 3) 8-inch single-leg landing (pose-derived)
  singleLegLanding: {
    enabled: true,
    holdSeconds: 5,
    thresholds: {
      fppaAbsMax: 15,    // valgus magnitude
      pelvicDropMax: 7,  // deg
      trunkLeanMax: 10,  // deg from vertical
      minKneeFlexPeak: 45, // deg
    },
    flagRules: (m: {
      fppaPeakAbs: number; pelvicDropPeak: number; trunkLeanPeak: number; kneeFlexPeak: number; heldSeconds: number;
    }): FlagLevel | null => {
      if (m.heldSeconds < 5) return "red";
      const hits = [
        m.fppaPeakAbs > 20,
        m.pelvicDropPeak > 10,
        m.trunkLeanPeak > 15,
        m.kneeFlexPeak < 45,
      ].filter(Boolean).length;
      if (m.fppaPeakAbs > 20) return "red";
      if (hits >= 2) return "yellow";
      if (m.fppaPeakAbs > 15) return "yellow";
      return null;
    }
  },

  // 4) Carioca (checkbox)
  carioca: {
    enabled: true,
    // Any negative factor can flag. Tune severities as needed.
    flagRules: (r: {
      compensations: boolean; adequatePattern: boolean; apprehension: boolean; pain: boolean;
    }): FlagLevel | null => {
      if (r.pain || r.apprehension) return "red";
      if (!r.adequatePattern || r.compensations) return "yellow";
      return null;
    }
  }
} as const;

export default ACL_POLICY;
