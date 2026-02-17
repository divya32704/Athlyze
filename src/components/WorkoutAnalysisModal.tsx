import React, { useEffect, useState } from "react";

interface Metric {
  label: string;
  value: string | number;
  severity?: "ok" | "warning" | "flag";
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title?: string;
  subtitle?: string;
  metrics?: Metric[];
  onStartAnalysis?: () => void;
  onDownload?: () => void;
}

export default function WorkoutAnalysisModal({
  isOpen,
  onClose,
  videoUrl,
  title = "Workout Analysis",
  subtitle = "Preview and run analysis",
  metrics = [],
  onStartAnalysis,
  onDownload,
}: Props) {
  const [mounted, setMounted] = useState(false);

  // prevent background scroll while modal is open and restore previous value on close
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setMounted(true);
    return () => {
      document.body.style.overflow = prev || "";
      setMounted(false);
    };
  }, [isOpen]);

  // close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      {/* click container to allow closing when user clicks outside the modal */}
      <div
  className={`bg-white rounded-2xl shadow-xl p-6 w-[90vw] md:w-[800px] max-w-[95vw] max-h-[90vh] overflow-y-auto transform transition-all duration-200 ease-out ${
          mounted ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2"
        }`}
        onClick={(e) => e.stopPropagation()}
      >

  <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 rounded-md p-1"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4">
          <div className="w-full rounded-lg bg-black overflow-hidden aspect-video mx-auto">
            {videoUrl ? (
              <video
                src={videoUrl}
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-slate-400">
                No preview available
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <h4 className="text-sm font-medium text-slate-700">Exercise info</h4>
              <div className="mt-2 text-sm text-slate-600">
                <p>File: <span className="font-mono">{videoUrl ? videoUrl.split('/').pop() : '—'}</span></p>
                <p className="mt-1">Suggested thresholds and quick notes will appear here.</p>
              </div>
            </div>

            <div className="w-full sm:w-56 bg-slate-50 rounded-lg p-3">
              <h5 className="text-xs font-semibold text-slate-600">Analysis metrics</h5>
              <ul className="mt-2 space-y-2">
                {metrics.length === 0 && (
                  <li className="text-xs text-slate-400">No metrics yet</li>
                )}
                {metrics.map((m, i) => (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">{m.label}</span>
                    <span
                      className={
                        "font-medium ml-3 " +
                        (m.severity === 'flag'
                          ? 'text-red-600'
                          : m.severity === 'warning'
                          ? 'text-amber-600'
                          : 'text-emerald-600')
                      }
                    >
                      {m.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={onStartAnalysis}
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg shadow-sm text-sm"
            >
              Start Analysis
            </button>

            <button
              onClick={onDownload}
              className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 py-2 px-3 rounded-lg text-sm hover:bg-slate-50"
            >
              Download JSON
            </button>

            <div className="ml-auto text-xs text-slate-500">Status: ready</div>
          </div>

          <div className="mt-4 text-sm text-slate-600">
            <h6 className="font-medium text-slate-700">Notes</h6>
            <p className="mt-2">The modal will scroll if content exceeds the viewport height. This layout adapts to mobile — the modal will shrink to fit and remain centered.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
