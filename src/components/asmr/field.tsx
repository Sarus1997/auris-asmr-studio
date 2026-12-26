import { useEffect, useRef, type PointerEvent } from "react";
import { engine } from "@/lib/asmr/engine";
import { clamp, type SpatialMode } from "@/lib/asmr/types";

const CX = 160;
const CY = 112;
const RADIUS = 78;

type FieldProps = {
  spatial: SpatialMode;
  interactive?: boolean;
  onStroke?: (energy: number, side: number) => void;
};

export function Field({ spatial, interactive = false, onStroke }: FieldProps) {
  const glowRef = useRef<SVGCircleElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const strokeRef = useRef(onStroke);
  strokeRef.current = onStroke;
  const activeRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const glow = glowRef.current;
    const dots = dotsRef.current;
    if (!glow || !dots) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const level = engine.getLevel();
      glow.setAttribute("stroke-opacity", (0.28 + level * 0.72).toFixed(3));
      glow.setAttribute("r", (52 + level * 8).toFixed(1));

      const points = engine.getPoints();
      const seen = new Set<string>();
      for (const point of points) {
        seen.add(point.id);
        const x = CX + Math.sin(point.angle) * RADIUS * point.depth;
        const y = CY - Math.cos(point.angle) * RADIUS * point.depth;
        let dot = dots.querySelector(`[data-id="${CSS.escape(point.id)}"]`);
        if (!dot) {
          dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          dot.setAttribute("data-id", point.id);
          dot.setAttribute("r", "5");
          dot.setAttribute("fill", "var(--color-copper)");
          dots.appendChild(dot);
        }
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));

        if (!reduce) {
          let trail = dots.querySelector(`[data-trail="${CSS.escape(point.id)}"]`);
          if (!trail) {
            trail = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
            trail.setAttribute("data-trail", point.id);
            trail.setAttribute("fill", "none");
            trail.setAttribute("stroke", "var(--color-copper)");
            trail.setAttribute("stroke-opacity", "0.35");
            trail.setAttribute("stroke-width", "1.5");
            dots.insertBefore(trail, dots.firstChild);
          }
          const prev = trail.getAttribute("points") ?? "";
          const next = `${prev} ${x.toFixed(1)},${y.toFixed(1)}`.trim();
          const parts = next.split(" ").slice(-14);
          trail.setAttribute("points", parts.join(" "));
        }
      }

      dots.querySelectorAll("[data-id]").forEach((node) => {
        const id = node.getAttribute("data-id");
        if (id && !seen.has(id)) node.remove();
      });
      dots.querySelectorAll("[data-trail]").forEach((node) => {
        const id = node.getAttribute("data-trail");
        if (id && !seen.has(id)) node.remove();
      });
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [spatial]);

  const pointFromEvent = (event: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return null;
    const x = ((event.clientX - rect.left) / rect.width) * 320;
    const y = ((event.clientY - rect.top) / rect.height) * 220;
    return { x, y };
  };

  const emit = (x: number, y: number, force = 0.2) => {
    const side = clamp((x - CX) / RADIUS, -1, 1);
    const dx = x - lastRef.current.x;
    const dy = y - lastRef.current.y;
    lastRef.current = { x, y };
    const speed = Math.hypot(dx, dy);
    const energy = clamp(Math.max(force, speed / 14), 0, 1);
    strokeRef.current?.(energy, side);
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 320 220"
      className={interactive ? "h-48 w-full touch-none select-none sm:h-56" : "h-48 w-full sm:h-56"}
      aria-hidden="true"
      onPointerDown={(event) => {
        if (!interactive) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        const point = pointFromEvent(event);
        if (!point) return;
        activeRef.current = true;
        lastRef.current = point;
        emit(point.x, point.y, 0.35);
      }}
      onPointerMove={(event) => {
        if (!interactive || !activeRef.current) return;
        const point = pointFromEvent(event);
        if (!point) return;
        emit(point.x, point.y, 0);
      }}
      onPointerUp={() => {
        activeRef.current = false;
      }}
      onPointerCancel={() => {
        activeRef.current = false;
      }}
    >
      <circle cx={CX} cy={CY} r={RADIUS} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {spatial === "8d" ? (
        <circle cx={CX} cy={CY} r="72" fill="none" stroke="var(--color-copper)" strokeOpacity="0.45" />
      ) : null}
      <circle
        ref={glowRef}
        cx={CX}
        cy={CY}
        r="52"
        fill="none"
        stroke="var(--color-copper)"
        strokeOpacity="0.35"
      />
      <circle cx={CX} cy={CY} r="20" fill="none" stroke="var(--color-fg)" strokeOpacity="0.5" />
      <ellipse cx="132" cy={CY} rx="6" ry="10" fill="none" stroke="var(--color-fg)" strokeOpacity="0.5" />
      <ellipse cx="188" cy={CY} rx="6" ry="10" fill="none" stroke="var(--color-fg)" strokeOpacity="0.5" />
      <text
        x={CX}
        y="24"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="12"
        fontFamily="Sarabun, sans-serif"
      >
        {interactive ? "ลากได้" : "หน้า"}
      </text>
      <g ref={dotsRef} />
    </svg>
  );
}