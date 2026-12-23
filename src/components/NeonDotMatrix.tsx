import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface NeonDotMatrixProps {
  className?: string;
  /** Spacing between dots in CSS pixels */
  spacing?: number;
  /** Base dot radius in CSS pixels */
  dotSize?: number;
  /** Visual intensity preset */
  variant?: "hero" | "ambient" | "band";
  /** Enable interactive cursor trail / fading glow */
  interactive?: boolean;
  /** Optional edge fade mask mode */
  fade?: "radial" | "vertical" | "bottom" | "none";
}

// Curated neon red palette (RGB tuples for smooth canvas alpha blending)
const DARK_NEON_PALETTE: [number, number, number][] = [
  [255, 23, 68],   // laser neon red
  [229, 9, 20],    // vivid crimson
  [255, 59, 92],   // electric scarlet
  [196, 0, 47],    // deep ruby red
  [255, 97, 123],  // soft neon rose
];

const LIGHT_NEON_PALETTE: [number, number, number][] = [
  [220, 38, 38],   // vivid red
  [190, 18, 60],   // rich crimson
  [225, 29, 72],   // neon rose-red
  [185, 28, 28],   // deep scarlet
  [244, 63, 94],   // bright rose
];

interface DotState {
  x: number;
  y: number;
  nx: number; // normalized 0..1
  ny: number; // normalized 0..1
  phase: number;
  colorIndex: number;
  energy: number; // cursor-triggered glow that fades smoothly over time
  edgeFade: number; // static vignette / directional fade weight 0..1
}

function computeEdgeFade(
  nx: number,
  ny: number,
  fade: NeonDotMatrixProps["fade"]
): number {
  if (fade === "none") return 1;

  if (fade === "vertical") {
    const top = Math.min(1, ny / 0.25);
    const bottom = Math.min(1, (1 - ny) / 0.25);
    return Math.sin(top * Math.PI * 0.5) * Math.sin(bottom * Math.PI * 0.5);
  }

  if (fade === "bottom") {
    const bottom = Math.max(0, Math.min(1, (1 - ny) / 0.42));
    const dx = Math.abs(nx - 0.5) * 2;
    const sides = Math.max(0, Math.min(1, (1 - dx) / 0.45 + 0.35));
    return Math.pow(bottom, 1.35) * sides;
  }

  // radial fade (brightest around upper-center/right, gracefully fading at borders)
  const dx = (nx - 0.5) * 2;
  const dy = (ny - 0.48) * 2;
  const dist = Math.sqrt(dx * dx + dy * dy);
  return Math.max(0, 1 - Math.pow(Math.min(dist / 1.25, 1), 1.85));
}

const NeonDotMatrix = ({
  className,
  spacing,
  dotSize,
  variant = "hero",
  interactive = true,
  fade = variant === "hero" ? "bottom" : variant === "band" ? "vertical" : "radial",
}: NeonDotMatrixProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const resolvedSpacing = spacing ?? (variant === "hero" ? 26 : variant === "band" ? 24 : 34);
  const resolvedDotSize = dotSize ?? (variant === "hero" ? 1.8 : variant === "band" ? 1.6 : 1.35);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: DotState[] = [];
    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");
    let startTime = performance.now();

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / resolvedSpacing) + 1;
      const rows = Math.ceil(height / resolvedSpacing) + 1;
      const offsetX = (width - (cols - 1) * resolvedSpacing) * 0.5;
      const offsetY = (height - (rows - 1) * resolvedSpacing) * 0.5;

      const nextDots: DotState[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * resolvedSpacing;
          const y = offsetY + r * resolvedSpacing;
          const nx = width > 0 ? x / width : 0;
          const ny = height > 0 ? y / height : 0;
          const edgeFade = computeEdgeFade(nx, ny, fade);
          if (edgeFade <= 0.015) continue;

          // Deterministic pseudo-random phase for organic shimmer
          const seed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const frac = seed - Math.floor(seed);

          // Color band shifts smoothly diagonally across the matrix
          const paletteShift =
            (Math.max(0, Math.min(1, nx)) * 0.7 +
              Math.max(0, Math.min(1, ny)) * 0.45 +
              frac * 0.18) *
            DARK_NEON_PALETTE.length;
          const colorIndex =
            ((Math.floor(paletteShift) % DARK_NEON_PALETTE.length) +
              DARK_NEON_PALETTE.length) %
            DARK_NEON_PALETTE.length;

          nextDots.push({
            x,
            y,
            nx,
            ny,
            phase: frac * Math.PI * 2,
            colorIndex,
            energy: 0,
            edgeFade,
          });
        }
      }
      dots = nextDots;
    };

    const drawFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const palette = isDark ? DARK_NEON_PALETTE : LIGHT_NEON_PALETTE;
      const pointer = pointerRef.current;
      const interactRadius = variant === "hero" ? 185 : 140;
      const interactRadiusSq = interactRadius * interactRadius;

      const baseDotAlpha = isDark
        ? variant === "hero"
          ? 0.2
          : variant === "band"
          ? 0.16
          : 0.11
        : variant === "hero"
        ? 0.18
        : variant === "band"
        ? 0.14
        : 0.1;

      const waveStrength =
        variant === "hero" ? 0.85 : variant === "band" ? 0.65 : 0.42;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Flowing dual diagonal neon wave that fades dots in & out
        const wave1 = Math.sin(dot.nx * 5.2 - t * 1.15 + Math.cos(dot.ny * 3.8 + t * 0.65) * 1.4);
        const wave2 = Math.cos(dot.ny * 4.4 + dot.nx * 2.8 + t * 0.8);
        const twinkle = Math.sin(t * 1.65 + dot.phase) * 0.5 + 0.5;
        const combinedWave = Math.max(0, (wave1 * 0.55 + wave2 * 0.45 + 0.15) * 0.72);
        const pulse = Math.pow(combinedWave, 1.9) * (0.65 + 0.35 * twinkle) * waveStrength;

        // Cursor-induced fading neon trail
        if (interactive && pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactRadiusSq) {
            const distFactor = 1 - Math.sqrt(distSq) / interactRadius;
            const boost = Math.pow(distFactor, 1.45);
            if (boost > dot.energy) {
              dot.energy = boost;
            }
          }
        }

        // Exponential decay so illuminated dots fade smoothly after the cursor moves away
        dot.energy *= 0.94;
        if (dot.energy < 0.004) dot.energy = 0;

        const intensity = Math.min(1, pulse + dot.energy * 1.15);
        const alpha = Math.min(
          isDark ? 0.95 : 0.78,
          (baseDotAlpha + intensity * (isDark ? 0.72 : 0.52)) * dot.edgeFade
        );

        if (alpha <= 0.01) continue;

        // Pick base or neon color smoothly interpolated by time (safe positive modulo)
        const clampedNx = Math.max(0, Math.min(1, dot.nx));
        const rawColorFloat = dot.colorIndex + t * 0.14 + clampedNx * 0.6;
        const colorFloat = ((rawColorFloat % palette.length) + palette.length) % palette.length;
        const idxA = Math.floor(colorFloat) % palette.length;
        const idxB = (idxA + 1) % palette.length;
        const blend = colorFloat - Math.floor(colorFloat);
        const cA = palette[idxA];
        const cB = palette[idxB];
        const r = Math.round(cA[0] + (cB[0] - cA[0]) * blend);
        const g = Math.round(cA[1] + (cB[1] - cA[1]) * blend);
        const b = Math.round(cA[2] + (cB[2] - cA[2]) * blend);

        const radius =
          resolvedDotSize * (0.72 + 0.28 * dot.edgeFade + intensity * (variant === "hero" ? 1.15 : 0.85));

        // Soft neon halo for brighter dots
        if (intensity > 0.34 && dot.edgeFade > 0.15) {
          const haloRadius = radius * (isDark ? 3.2 : 2.5);
          const haloAlpha = alpha * (isDark ? 0.28 : 0.18);
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, haloRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${haloAlpha.toFixed(3)})`;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        if (intensity > 0.14) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(180, 130, 140, ${alpha.toFixed(3)})`
            : `rgba(140, 100, 108, ${alpha.toFixed(3)})`;
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -60 && x <= width + 60 && y >= -60 && y <= height + 60) {
        pointerRef.current.x = x;
        pointerRef.current.y = y;
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion) drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      if (prefersReducedMotion) drawFrame(performance.now());
    });
    resizeObserver.observe(canvas);

    buildGrid();
    drawFrame(performance.now());

    if (interactive && !prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      if (interactive && !prefersReducedMotion) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [resolvedSpacing, resolvedDotSize, variant, interactive, fade]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none block h-full w-full",
        className
      )}
    />
  );
};

export default NeonDotMatrix;
