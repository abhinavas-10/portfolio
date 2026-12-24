import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

const available =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const native =
  "input, textarea, select, [contenteditable], [role=textbox], :disabled, iframe, video, pre, code";

export function OrbitCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current!;
    const root = document.documentElement;
    const media = window.matchMedia(available);
    let x = 0,
      y = 0,
      angle = -45,
      frame = 0;
    let tracking = false;
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };

    function hide() {
      tracking = false;
      cancelAnimationFrame(frame);
      frame = 0;
      root.removeAttribute("data-orbit");
      cursor.removeAttribute("data-pressed");
    }

    function paint() {
      frame = 0;
      const target = document.elementFromPoint(x, y);
      if (!target || target.closest(native)) {
        root.removeAttribute("data-orbit");
        return;
      }
      const demo = target.closest(".project-visual");
      const action = target.closest("a[href],button,summary,[role=button]");
      const mode = demo ? "demo" : action ? "action" : "idle";
      if (root.dataset["orbit"] !== mode) root.dataset["orbit"] = mode;
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
      cursor.style.setProperty("--bearing", angle + "deg");
      if (demo) {
        cursor.style.setProperty("--label-x", x > innerWidth - 140 ? "-126px" : "22px");
        cursor.style.setProperty("--label-y", y > innerHeight - 60 ? "-50px" : "16px");
      }
    }

    // A single paint per input frame. No idle loop or React updates on mouse movement.
    function schedule() {
      if (tracking && !frame) frame = requestAnimationFrame(paint);
    }
    function move(e: PointerEvent) {
      if (!media.matches || e.pointerType !== "mouse") return hide();
      const dx = e.clientX - x,
        dy = e.clientY - y;
      if (tracking && Math.hypot(dx, dy) > 1) {
        const next = (Math.atan2(dy, dx) * 180) / Math.PI + 180;
        angle += next - angle - 360 * Math.round((next - angle) / 360);
      }
      x = e.clientX;
      y = e.clientY;
      tracking = true;
      schedule();
    }
    function press(e: PointerEvent) {
      move(e);
      if (tracking && e.button === 0) cursor.setAttribute("data-pressed", "");
    }
    function release() {
      cursor.removeAttribute("data-pressed");
    }

    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("scroll", schedule, { ...options, capture: true });
    window.addEventListener("resize", schedule, options);
    window.addEventListener("blur", hide, options);
    window.addEventListener("keydown", hide, options);
    window.addEventListener("pointercancel", hide, options);
    document.addEventListener("visibilitychange", hide, options);
    document.addEventListener("dragstart", hide, options);
    root.addEventListener("pointerleave", hide, options);
    media.addEventListener("change", hide, options);
    return () => {
      controller.abort();
      hide();
    };
  }, []);

  return (
    <div className="orbit-cursor" aria-hidden="true" ref={ref}>
      <div className="orbit-track">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle
            cx="20"
            cy="20"
            r="15"
            stroke="currentColor"
            strokeOpacity=".8"
            strokeWidth="1.1"
            strokeDasharray="82 13"
            strokeDashoffset="-6"
          />
          <path
            d="M35 15 Q35.8 19.2 40 20 Q35.8 20.8 35 25 Q34.2 20.8 30 20 Q34.2 19.2 35 15"
            fill="currentColor"
          />
        </svg>
      </div>
      <span>
        Live demo <ArrowUpRight size={14} strokeWidth={2.4} />
      </span>
    </div>
  );
}
