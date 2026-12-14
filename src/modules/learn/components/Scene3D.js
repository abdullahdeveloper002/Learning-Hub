"use client";

import { Rotate3d } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { AmbientLight, Color, DirectionalLight, Group, HemisphereLight, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";
import { SCENES } from "@/modules/learn/components/scenes";

// A 3D picture you can turn with your finger or mouse, with sliders that change it.
// three.js draws it; it only draws while it is on screen and something moves.

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// The site colours (they change with the theme), as three.js colours.
function readColors() {
  const css = getComputedStyle(document.documentElement);
  const read = (name) => css.getPropertyValue(name).trim();
  const pick = (name) => new Color(read(name));
  return {
    brand: pick("--brand"),
    muted: pick("--muted"),
    fg: pick("--foreground"),
    fgMuted: pick("--fg-muted"),
    c1: pick("--chart-1"),
    c2: pick("--chart-2"),
    c3: pick("--chart-3"),
    brandHex: read("--brand"),
    c1Hex: read("--chart-1"),
    c2Hex: read("--chart-2"),
    c3Hex: read("--chart-3"),
    c4Hex: read("--chart-4"),
    c5Hex: read("--chart-5"),
    contrastHex: read("--brand-contrast"),
    dark: document.documentElement.classList.contains("dark"),
  };
}

export default function Scene3D({ scene: name }) {
  const t = useTranslations("visual");
  const def = SCENES[name];
  const stage = useRef(null);
  const overlay = useRef(null);
  const rig = useRef(null);
  const valuesRef = useRef(null); // the newest slider values, for when the scene is built
  const [values, setValues] = useState(() => Object.fromEntries(def.controls.map((c) => [c.key, c.value])));
  const [ready] = useState(supportsWebGL);
  const [touched, setTouched] = useState(false);
  valuesRef.current ??= values;

  useEffect(() => {
    if (!ready) return;
    const el = stage.current;
    const tags = overlay.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = "absolute inset-0 size-full";
    el.prepend(renderer.domElement);

    const world = new Scene();
    const camera = new PerspectiveCamera(32, 1.6, 0.1, 100);
    const root = new Group();
    root.rotation.order = "YXZ";
    world.add(root, new HemisphereLight(0xffffff, 0x8a9690, 1.6), new AmbientLight(0xffffff, 0.35));
    const sun = new DirectionalLight(0xffffff, 1.9);
    sun.position.set(3, 5, 7);
    world.add(sun);

    const instance = def.build({ root, colors: readColors() });
    const view = { yaw: def.view.yaw, pitch: def.view.pitch, sway: !reduce };

    // Name tags: small HTML pills that follow points in the 3D picture.
    const tagEls = instance.labels.map(() => {
      const tag = document.createElement("span");
      tag.className =
        "absolute left-0 top-0 whitespace-nowrap rounded-full border border-brand bg-surface px-2 py-px text-[0.6875rem] font-semibold leading-4 text-brand-fg";
      tags.append(tag);
      return tag;
    });

    let latest = valuesRef.current;
    let frameId = 0;
    let visible = true;
    let size = { w: 1, h: 1 };
    const place = new Vector3();

    function draw(now) {
      frameId = 0;
      const sway = view.sway ? Math.sin(now / 1400) * 0.22 : 0;
      root.rotation.set(view.pitch, view.yaw + sway, 0);
      renderer.render(world, camera);
      root.updateMatrixWorld();
      instance.labels.forEach((label, i) => {
        const tag = tagEls[i];
        if (!label.visible) {
          tag.hidden = true;
          return;
        }
        tag.hidden = false;
        if (tag.textContent !== label.text) tag.textContent = label.text;
        place.copy(label.position);
        root.localToWorld(place);
        place.project(camera);
        const x = (place.x * 0.5 + 0.5) * size.w;
        const y = (-place.y * 0.5 + 0.5) * size.h;
        tag.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      });
      if (view.sway && visible) frameId = requestAnimationFrame(draw);
    }
    const invalidate = () => {
      if (!frameId && visible) frameId = requestAnimationFrame(draw);
    };

    function resize() {
      size = { w: el.clientWidth, h: el.clientHeight };
      if (!size.w || !size.h) return;
      renderer.setSize(size.w, size.h, false);
      camera.aspect = size.w / size.h;
      aim();
      invalidate();
    }

    // The camera. A narrow screen needs it further back, so the whole picture fits. A scene
    // can move it (the cube's perspective); the field of view then changes too, so the
    // flat middle of the picture keeps the same size and only the depth looks different.
    function aim() {
      const fit = Math.max(1, 1.55 / camera.aspect);
      const distance = (def.camera?.(latest).distance ?? def.distance) * fit;
      const height = 2 * def.distance * fit * Math.tan((16 * Math.PI) / 180);
      camera.fov = (2 * Math.atan(height / 2 / distance) * 180) / Math.PI;
      camera.position.set(0, 0, distance);
      camera.updateProjectionMatrix();
    }
    const resizeWatcher = new ResizeObserver(resize);
    resizeWatcher.observe(el);
    resize();

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      invalidate();
    });
    seen.observe(el);

    const themeWatcher = new MutationObserver(() => {
      instance.recolor(readColors());
      invalidate();
    });
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // Turning it: a drag. On a phone only sideways drags turn it, so the page still scrolls.
    let from = null;
    const turn = (dx, dy, touch) => {
      view.sway = false;
      view.yaw += dx * 0.009;
      if (!touch) view.pitch = Math.max(-1.2, Math.min(1.2, view.pitch + dy * 0.009));
      setTouched(true);
      invalidate();
    };
    const down = (event) => {
      if (event.button !== 0) return;
      from = { x: event.clientX, y: event.clientY };
      el.setPointerCapture(event.pointerId);
    };
    const move = (event) => {
      if (!from) return;
      turn(event.clientX - from.x, event.clientY - from.y, event.pointerType === "touch");
      from = { x: event.clientX, y: event.clientY };
    };
    const up = () => {
      from = null;
    };
    const keys = (event) => {
      const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
      if (!step) return;
      event.preventDefault();
      turn(step[0], step[1], false);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("keydown", keys);

    instance.apply(valuesRef.current);
    rig.current = {
      apply: (values) => {
        latest = values;
        instance.apply(values);
        aim();
      },
      invalidate,
    };
    invalidate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeWatcher.disconnect();
      seen.disconnect();
      themeWatcher.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("keydown", keys);
      instance.dispose();
      tagEls.forEach((tag) => tag.remove());
      renderer.dispose();
      renderer.domElement.remove();
      rig.current = null;
    };
  }, [def, ready]);

  useEffect(() => {
    valuesRef.current = values;
    rig.current?.apply(values);
    rig.current?.invalidate();
  }, [values]);

  if (!ready) return <p className="py-8 text-center text-sm text-fg-subtle">{t("noWebgl")}</p>;

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={stage}
        role="img"
        aria-label={def.label}
        tabIndex={0}
        className="relative aspect-[4/3] w-full sm:aspect-[16/10] cursor-grab touch-pan-y select-none overflow-hidden rounded-lg border border-border bg-muted/40 outline-none focus-visible:ring-2 focus-visible:ring-brand active:cursor-grabbing"
      >
        <div ref={overlay} aria-hidden className="pointer-events-none absolute inset-0" />
        {!touched && (
          <span className="pointer-events-none absolute bottom-2 left-3 flex items-center gap-1.5 text-xs text-fg-subtle">
            <Rotate3d aria-hidden className="size-4" />
            {t("turn")}
          </span>
        )}
      </div>

      {def.legend && (
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-fg-muted">
          {def.legend(values).map(([name, colour, text]) => (
            <li key={name} className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-sm" style={{ background: colour }} />
              <span className="font-mono">{name}</span>
              <span className="font-mono text-foreground">{text}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {def.controls.map((control) => (
          <label key={control.key} className="flex items-center gap-3 text-sm text-fg-muted">
            <span className="w-24 shrink-0 font-mono text-xs">{control.label}</span>
            <input
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={values[control.key]}
              onChange={(event) => setValues((v) => ({ ...v, [control.key]: Number(event.target.value) }))}
              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-brand"
            />
            <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-foreground">
              {values[control.key]}
              {control.unit}
            </span>
          </label>
        ))}
      </div>

      <pre className="overflow-x-auto rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-[0.8125rem] leading-6 text-foreground">{def.css(values)}</pre>
    </div>
  );
}
