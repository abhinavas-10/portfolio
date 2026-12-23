import { useEffect, useRef, useState } from "react";
import type { mountPortrait } from "@/lib/portrait";

const keys: Record<string, [number, number]> = {
  ArrowLeft: [-0.055, 0],
  ArrowRight: [0.055, 0],
  ArrowUp: [0, -0.04],
  ArrowDown: [0, 0.04],
};

export function PortraitViewer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof mountPortrait> | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = canvas.current;
    if (!el || !window.WebGL2RenderingContext) return;
    let disposed = false;
    const photo = new Image();
    photo.src = "/portrait-texture.webp";
    const fallback = () => {
      setReady(false);
      viewer.current?.dispose();
      viewer.current = null;
    };
    el.addEventListener("webglcontextlost", fallback);
    Promise.all([import("@/lib/portrait"), photo.decode()])
      .then(([{ mountPortrait }]) => {
        if (disposed) return;
        viewer.current = mountPortrait(el, photo);
        setReady(true);
      })
      .catch(() => {
        if (!disposed) fallback();
      });
    return () => {
      disposed = true;
      el.removeEventListener("webglcontextlost", fallback);
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, []);
  return (
    <div className="portrait-viewer">
      <div className="portrait-stage">
        {!ready && (
          <img
            src="/portrait-poster.webp"
            alt="Abhinav A S in a black suit"
            width="800"
            height="864"
            fetchPriority="high"
          />
        )}
        <canvas
          ref={canvas}
          className="portrait-canvas"
          aria-hidden={!ready}
          tabIndex={ready ? 0 : -1}
          role="application"
          aria-label="3D portrait of Abhinav A S. Drag or use the arrow keys to rotate. Press Home to reset."
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            const prev = drag.current;
            if (!prev || prev.id !== e.pointerId) return;
            viewer.current?.rotate(
              ((e.clientX - prev.x) * 1.05) / e.currentTarget.clientWidth,
              ((e.clientY - prev.y) * 0.72) / e.currentTarget.clientHeight,
            );
            prev.x = e.clientX;
            prev.y = e.clientY;
          }}
          onLostPointerCapture={(e) => {
            if (drag.current?.id === e.pointerId) drag.current = null;
          }}
          onDoubleClick={() => viewer.current?.reset()}
          onKeyDown={(e) => {
            const delta = keys[e.key];
            if (delta) {
              e.preventDefault();
              viewer.current?.rotate(...delta);
            }
            if (e.key === "Home") {
              e.preventDefault();
              viewer.current?.reset();
            }
          }}
        />
      </div>
      <div className="portrait-controls" style={{ visibility: ready ? "visible" : "hidden" }}>
        <span>Drag to rotate · ↑ ↓ ← →</span>
        <button type="button" onClick={() => viewer.current?.reset()} disabled={!ready}>
          Reset view
        </button>
      </div>
    </div>
  );
}
