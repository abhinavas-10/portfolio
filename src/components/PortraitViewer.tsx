import { useEffect, useRef, useState } from "react";

export function PortraitViewer() {
  const host = useRef<HTMLDivElement>(null);
  const reset = useRef<() => void>(() => {});
  const rotate = useRef<(x: number, y: number) => void>(() => {});
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};
    async function initialize() {
      try {
        const [THREE, { GLTFLoader }] = await Promise.all([
          import("three"),
          import("three/addons/loaders/GLTFLoader.js"),
        ]);
        if (disposed || !el) return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(0, 0.1, 5.3);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        el.appendChild(renderer.domElement);
        const group = new THREE.Group();
        scene.add(group);
        scene.add(new THREE.AmbientLight(0xffffff, 1.8));
        const key = new THREE.DirectionalLight(0xfff3e6, 3);
        key.position.set(2, 3, 4);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xbafb60, 3);
        rim.position.set(-3, 1, -2);
        scene.add(rim);
        let frame = 0;
        let dragging = false;
        let lastX = 0,
          lastY = 0;
        const resize = () => {
          const w = el.clientWidth,
            h = el.clientHeight;
          if (!w || !h) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        resize();
        const initial = () => {
          group.rotation.set(0, 0.25, 0);
        };
        reset.current = initial;
        initial();
        rotate.current = (x, y) => {
          group.rotation.y += x;
          group.rotation.x = Math.max(-0.85, Math.min(0.85, group.rotation.x + y));
        };
        const down = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          el.setPointerCapture(e.pointerId);
        };
        const move = (e: PointerEvent) => {
          if (!dragging) return;
          rotate.current((e.clientX - lastX) * 0.012, (e.clientY - lastY) * 0.012);
          lastX = e.clientX;
          lastY = e.clientY;
        };
        const up = () => {
          dragging = false;
        };
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("lostpointercapture", up);
        const release = (obj: import("three").Object3D) => {
          obj.traverse((o) => {
            if ("geometry" in o) (o.geometry as import("three").BufferGeometry).dispose();
            if ("material" in o) {
              const materials = Array.isArray(o.material) ? o.material : [o.material];
              materials.forEach((m) => (m as import("three").Material).dispose());
            }
          });
        };
        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          el.removeEventListener("pointerdown", down);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          el.removeEventListener("lostpointercapture", up);
          release(group);
          renderer.dispose();
          renderer.domElement.remove();
          rotate.current = () => {};
          reset.current = () => {};
        };
        new GLTFLoader().load(
          "/portrait.glb",
          (gltf) => {
            if (disposed) {
              release(gltf.scene);
              return;
            }
            const box = new THREE.Box3().setFromObject(gltf.scene);
            const center = box.getCenter(new THREE.Vector3());
            gltf.scene.position.sub(center);
            group.add(gltf.scene);
            setStatus("ready");
          },
          undefined,
          () => {
            if (!disposed) setStatus("error");
          },
        );
        const draw = () => {
          frame = requestAnimationFrame(draw);
          renderer.render(scene, camera);
        };
        draw();
      } catch {
        if (!disposed) setStatus("error");
      }
    }
    void initialize();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div className="portrait-viewer">
      <div className="portrait-stage">
        <div
          ref={host}
          className="portrait-canvas"
          tabIndex={0}
          role="application"
          aria-label="Interactive stylized 3D portrait. Use arrow keys to rotate."
          onKeyDown={(e) => {
            const keys: Record<string, [number, number]> = {
              ArrowLeft: [-0.18, 0],
              ArrowRight: [0.18, 0],
              ArrowUp: [0, -0.15],
              ArrowDown: [0, 0.15],
            };
            const delta = keys[e.key];
            if (delta) {
              e.preventDefault();
              rotate.current(...delta);
            }
            if (e.key === "Home") reset.current();
          }}
        />
        {status !== "ready" && (
          <p className="portrait-message" role="status">
            {status === "loading"
              ? "Loading 3D portrait…"
              : "3D preview unavailable on this device."}
          </p>
        )}
      </div>
      <div className="portrait-controls">
        <span>Drag to rotate · ↑ ↓ ← →</span>
        <button type="button" onClick={() => reset.current()} disabled={status !== "ready"}>
          Reset view
        </button>
      </div>
    </div>
  );
}
