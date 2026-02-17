import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// requestVideoFrameCallback polyfill
if (!HTMLVideoElement.prototype.requestVideoFrameCallback) {
  Object.defineProperty(HTMLVideoElement.prototype, "requestVideoFrameCallback", {
    writable: true,
    value(cb: (now: number, meta?: any) => void) {
      // call roughly next frame
      return setTimeout(() => cb(performance.now(), {}), 16) as any;
    },
  });
}

// Default video duration
Object.defineProperty(HTMLVideoElement.prototype, "duration", {
  configurable: true,
  get() { return (this as any).__duration__ ?? 0.6; },
  set(v: number) { (this as any).__duration__ = v; },
});

// Default video currentTime
Object.defineProperty(HTMLVideoElement.prototype, "currentTime", {
  configurable: true,
  get() { return (this as any).__currentTime__ ?? 0; },
  set(v: number) { (this as any).__currentTime__ = v; },
});

Object.defineProperty(HTMLMediaElement.prototype, "play", {
  writable: true,
  value: vi.fn().mockResolvedValue(undefined),
});

Object.defineProperty(HTMLMediaElement.prototype, "pause", {
  writable: true,
  value: vi.fn(),
});

// URL.createObjectURL stub
global.URL.createObjectURL = vi.fn(() => "blob:mock-url");

// Minimal canvas 2D context stub so jsdom tests that call canvas.getContext('2d')
// won't throw. Provide no-op implementations for common methods used by the
// drawing utilities. Override unconditionally because jsdom's implementation
// throws "Not implemented" for getContext.
// @ts-ignore
HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, _type: string) {
  const noop = () => {};
  return {
    clearRect: noop,
    beginPath: noop,
    moveTo: noop,
    lineTo: noop,
    stroke: noop,
    arc: noop,
    fill: noop,
    fillText: noop,
    measureText: (_text: string) => ({ width: 0 }),
    setLineDash: noop,
    getImageData: (_x: number, _y: number, _w: number, _h: number) => ({ data: new Uint8ClampedArray(0) }),
    putImageData: noop,
    translate: noop,
    save: noop,
    restore: noop,
    rotate: noop,
    scale: noop,
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
  } as any;
};

// Swallow expected WASM load rejections in tests to avoid causing the
// runner to treat them as unhandled rejections. Tests that assert error
// handling should still explicitly check component behavior.
process.on('unhandledRejection', (reason) => {
  try {
    const msg = (reason && (reason as any).message) || '';
    if (msg.includes && msg.includes('WASM failed')) {
      // swallow this expected test rejection
      return;
    }
  } catch (e) {}
  // rethrow so other unexpected rejections still fail tests
  throw reason as any;
});