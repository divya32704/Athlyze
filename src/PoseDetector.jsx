import React, { useEffect, useRef } from "react";
import { initPoseLandmarker, analyzeFrame } from "./poseLandmarker";

export default function PoseDetector() {
  const videoRef = useRef(null);

  useEffect(() => {
    (async () => {
      await initPoseLandmarker();
      startLoop();
    })();
  }, []);

  const startLoop = () => {
    let lastTime = -1;
    const loop = async () => {
      const video = videoRef.current;
      if (video && video.currentTime !== lastTime) {
        const result = await analyzeFrame(video, performance.now());
        console.log(result.worldLandmarks?.[0]);
        lastTime = video.currentTime;
      }
      requestAnimationFrame(loop);
    };
    loop();
  };

  return <video ref={videoRef} autoPlay muted playsInline id="video" />;
}
