import { useEffect, useRef } from "react";
import "../../styles/MatrixHover.css";

export type MatrixIntensity = "subtle" | "medium" | "strong" | "evervault";

type MatrixHoverProps = {
  intensity?: MatrixIntensity;
};

type MatrixPreset = {
  cell: number;
  speed: number;
  trail: number;
  baseAlpha: number;
  pointerAlpha: number;
  radius: number;
  density: number;
  glow: number;
  headAlpha: number;
  throttle: number;
};

const PRESETS: Record<MatrixIntensity, MatrixPreset> = {
  subtle: {
    cell: 17,
    speed: 28,
    trail: 4,
    baseAlpha: 0.05,
    pointerAlpha: 0.2,
    radius: 130,
    density: 0.5,
    glow: 0.05,
    headAlpha: 0.16,
    throttle: 1000 / 30,
  },
  medium: {
    cell: 14,
    speed: 42,
    trail: 6,
    baseAlpha: 0.08,
    pointerAlpha: 0.3,
    radius: 160,
    density: 0.68,
    glow: 0.09,
    headAlpha: 0.26,
    throttle: 1000 / 45,
  },
  strong: {
    cell: 12,
    speed: 58,
    trail: 8,
    baseAlpha: 0.11,
    pointerAlpha: 0.4,
    radius: 190,
    density: 0.9,
    glow: 0.14,
    headAlpha: 0.38,
    throttle: 0,
  },
  evervault: {
    cell: 12,
    speed: 64,
    trail: 9,
    baseAlpha: 0.14,
    pointerAlpha: 0.62,
    radius: 230,
    density: 0.98,
    glow: 0.22,
    headAlpha: 0.6,
    throttle: 0,
  },
};

const GLYPHS =
  "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン<>/[]{}#$%";

type Column = {
  x: number;
  y: number;
  speed: number;
  active: boolean;
};

const randomGlyph = () =>
  GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const MatrixHover = ({ intensity = "medium" }: MatrixHoverProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    if (!canvas || !surface) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const preset = PRESETS[intensity];
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let columns: Column[] = [];
    let accent = "#b7f36b";
    let accentMuted = "rgba(183, 243, 107, 0.16)";
    let head = "#e0e0e0";
    let boost = 1;
    let pointer = { x: -9999, y: -9999 };
    let hovering = false;
    let frame = 0;
    let lastFrame = 0;
    let fade = 1;
    let fadeAt = 0;

    const readPalette = () => {
      const styles = getComputedStyle(surface);
      accent =
        styles.getPropertyValue("--color-accent").trim() || accent;
      accentMuted =
        styles.getPropertyValue("--color-accent-muted").trim() ||
        accentMuted;
      head =
        styles.getPropertyValue("--color-matrix-head").trim() || head;

      const storedBoost = Number.parseFloat(
        styles.getPropertyValue("--matrix-boost")
      );
      boost = Number.isFinite(storedBoost) && storedBoost > 0 ? storedBoost : 1;
    };

    const resetColumns = () => {
      const count = Math.max(1, Math.floor(width / preset.cell));
      columns = Array.from({ length: count }, (_, index) => ({
        x: index * preset.cell + preset.cell / 2,
        y: Math.random() * height,
        speed: preset.speed * (0.55 + Math.random() * 0.9),
        active: Math.random() < preset.density,
      }));
    };

    const resize = () => {
      const rect = surface.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pixelWidth = Math.max(1, Math.round(width * dpr));
      const pixelHeight = Math.max(1, Math.round(height * dpr));

      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = `${Math.round(preset.cell * 0.82)}px "Courier New", ui-monospace, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      resetColumns();
    };

    const draw = (now: number) => {
      if (!width || !height) resize();
      if (!width || !height) {
        frame = 0;
        return;
      }

      const delta = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
      lastFrame = now;

      if (!hovering && fade <= 0) {
        context.clearRect(0, 0, width, height);
        // Release the backing store so idle cards cost nothing.
        canvas.width = 1;
        canvas.height = 1;
        width = 0;
        height = 0;
        columns = [];
        frame = 0;
        return;
      }

      if (!hovering) {
        fade = Math.max(0, 1 - (now - fadeAt) / 260);
      } else {
        fade = Math.min(1, fade + delta * 6);
      }

      context.clearRect(0, 0, width, height);

      if (preset.glow > 0 && pointer.x > -1000) {
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          preset.radius * 1.5
        );
        glow.addColorStop(0, accentMuted);
        glow.addColorStop(1, "transparent");

        context.save();
        context.globalAlpha = preset.glow * fade * boost;
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
        context.restore();
      }

      context.fillStyle = accent;

      for (const column of columns) {
        column.y += column.speed * delta;

        if (column.y - preset.trail * preset.cell > height) {
          column.y = -Math.random() * height * 0.4;
          column.speed = preset.speed * (0.55 + Math.random() * 0.9);
          column.active = Math.random() < preset.density;
        }

        if (!column.active) continue;

        const distance = Math.hypot(
          column.x - pointer.x,
          column.y - pointer.y
        );
        const influence =
          distance < preset.radius
            ? Math.pow(1 - distance / preset.radius, 2)
            : 0;
        const alpha =
          (preset.baseAlpha + influence * preset.pointerAlpha) * boost;

        if (alpha < 0.012) continue;

        for (let trail = 0; trail < preset.trail; trail += 1) {
          const y = column.y - trail * preset.cell;
          if (y < -preset.cell || y > height + preset.cell) continue;

          const trailAlpha =
            alpha * (1 - trail / (preset.trail + 1)) * fade;

          if (trailAlpha < 0.01) continue;

          context.globalAlpha = trailAlpha;
          context.fillText(randomGlyph(), column.x, y);
        }

        if (column.y >= -preset.cell && column.y <= height + preset.cell) {
          context.globalAlpha = Math.min(
            1,
            preset.headAlpha * fade * Math.max(1, boost * 0.85)
          );
          context.fillStyle = head;
          context.fillText(randomGlyph(), column.x, column.y);
          context.fillStyle = accent;
        }
      }

      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame) return;
      lastFrame = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      const rect = surface.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      if (!hovering) {
        hovering = true;
        readPalette();
        start();
      }
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      hovering = true;
      fade = Math.max(fade, 0.2);
      readPalette();
      resize();
      start();
    };

    const onPointerLeave = () => {
      if (!hovering) return;
      hovering = false;
      fadeAt = performance.now();
    };

    const onReducedMotionChange = () => {
      if (!reducedMotion?.matches) return;
      hovering = false;
      fade = 0;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      context.clearRect(0, 0, width, height);
    };

    canvas.width = 1;
    canvas.height = 1;
    readPalette();

    if (!reducedMotion?.matches) {
      surface.addEventListener("pointerenter", onPointerEnter);
      surface.addEventListener("pointermove", onPointerMove);
      surface.addEventListener("pointerleave", onPointerLeave);

      const resizeObserver = new ResizeObserver(() => {
        if (hovering && width && height) resize();
      });
      resizeObserver.observe(surface);

      const themeObserver = new MutationObserver(readPalette);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      reducedMotion?.addEventListener?.(
        "change",
        onReducedMotionChange
      );

      return () => {
        surface.removeEventListener("pointerenter", onPointerEnter);
        surface.removeEventListener("pointermove", onPointerMove);
        surface.removeEventListener("pointerleave", onPointerLeave);
        reducedMotion?.removeEventListener?.(
          "change",
          onReducedMotionChange
        );
        resizeObserver.disconnect();
        themeObserver.disconnect();
        if (frame) cancelAnimationFrame(frame);
        context.clearRect(0, 0, width, height);
      };
    }

    return () => context.clearRect(0, 0, width, height);
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-hover"
      data-intensity={intensity}
      aria-hidden="true"
    />
  );
};

export default MatrixHover;
