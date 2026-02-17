export class PoseLandmarker {
  static async createFromOptions() {
    return new PoseLandmarker();
  }
  detectForVideo(video: HTMLVideoElement, t: number) {
    // Return both image-space (landmarks) and worldLandmarks
    // Minimal 33-keypoint arrays with x,y,z
    const mk = (x: number, y: number, z = 0) => ({ x, y, z, visibility: 1, presence: 1 });
    const L = Array.from({ length: 33 }, (_, i) => mk(0.5 + i * 0.0001, 0.5, 0));
    // Put knees/hips/ankles to simulate valgus on some frames
    const frame = (video as any).__frame__ ?? 0;
    const bump = frame > 5 && frame < 12 ? 0.08 : 0.0; // valgus window
    L[25] = mk(0.5 + bump, 0.6, 0); // left knee
    L[27] = mk(0.5 + bump, 0.8, 0); // left ankle
    L[23] = mk(0.5, 0.5, 0);        // left hip

    const WL = L.map(p => ({ ...p })); // pretend same in "world"
    (video as any).__frame__ = frame + 1;
    return { landmarks: [L], worldLandmarks: [WL] };
  }
}

export class FilesetResolver {
  static async forVisionTasks() { return {}; }
}