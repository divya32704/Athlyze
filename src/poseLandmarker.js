// src/poseLandmarker.js
import { PoseLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

let lm = null;

/** Initialize once and reuse the same instance */
export async function ensurePoseReady(
  wasmRoot = "/wasm",
  modelPath = "/models/pose_landmarker_full.task"
) {
  if (lm) return lm;
  const files = await FilesetResolver.forVisionTasks(wasmRoot);
  lm = await PoseLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: modelPath },
    runningMode: "VIDEO",
    numPoses: 1,
    minPoseDetectionConfidence: 0.5,
    minPosePresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
    outputSegmentationMasks: false,
  });
  return lm;
}

/** Get the initialized instance */
export function getPose() {
  // Return the initialized landmarker or null if not yet ready.
  // Callers should check for null and call ensurePoseReady() when needed.
  return lm;
}

/* ---------- Back-compat exports (so old imports still work) ---------- */
export const initPoseLandmarker = ensurePoseReady;
export function analyzeFrame(videoElement, timestampMs) {
  if (!lm) return null;
  return lm.detectForVideo(videoElement, timestampMs);
}
