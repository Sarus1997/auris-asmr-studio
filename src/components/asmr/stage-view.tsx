import { useEffect, useRef, type PointerEvent } from "react";
import { player } from "@/lib/asmr/play/engine";

import { MicArt, micLabels } from "./mic-art";
import type { TriggerDef, MicId } from "@/lib/asmr/play/catalog";

type Ripple = { u: number; v: number; born: number };

const W = 360;
const H = 250;
const CX = 180;
const CY = 128;

function fromEvent(svg: SVGSVGElement, event: PointerEvent) {
  const transform = svg.getScreenCTM();
  if (!transform) return null;
  const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
  return { x, y, u: (x - CX) / 108, v: (y - CY) / 108 };
}

export function StageView({
  mic,
  label,
  tool,
  onGesture,
}: {
  mic: MicId;
  label: string;
  tool: TriggerDef;
  onGesture: (kind: "down" | "move") => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const leftRef = useRef<SVGEllipseElement>(null);
  const rightRef = useRef<SVGEllipseElement>(null);
  const ripplesRef = useRef<SVGGElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const Icon = tool.icon;
  const orbitRef = useRef<SVGCircleElement>(null);
  const ripples = useRef<Ripple[]>([]);
  const last = useRef({ u: 0, v: 0, t: 0 });
  const active = useRef(false);
  const gestureRef = useRef(onGesture);
  gestureRef.current = onGesture;

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const now = performance.now();
      player.readLevels?.(player.ears);
      leftRef.current?.setAttribute("rx", String(18 + player.ears.left * 6));
      rightRef.current?.setAttribute("rx", String(18 + player.ears.right * 6));
      leftRef.current?.setAttribute("opacity", (0.28 + player.ears.left * 0.85).toFixed(3));
      rightRef.current?.setAttribute("opacity", (0.28 + player.ears.right * 0.85).toFixed(3));
      if (orbitRef.current) {
        const moving = player.spaceMode !== "3d";
        orbitRef.current.setAttribute("opacity", moving ? "0.9" : "0");
        orbitRef.current.setAttribute("cx", (CX + player.pose.u * 108).toFixed(1));
        orbitRef.current.setAttribute("cy", (CY + player.pose.v * 108).toFixed(1));
      }
      const group = ripplesRef.current;
      if (!group) return;
      ripples.current = ripples.current.filter((ripple) => now - ripple.born < 700);
      const nodes = [...group.querySelectorAll("circle")];
      ripples.current.forEach((ripple, index) => {
        const age = (now - ripple.born) / 700;
        let node = nodes[index] as SVGCircleElement | undefined;
        if (!node) {
          node = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          node.setAttribute("fill", "none");
          node.setAttribute("stroke", "var(--color-copper)");
          group.appendChild(node);
        }
        node.setAttribute("cx", (CX + ripple.u * 108).toFixed(1));
        node.setAttribute("cy", (CY + ripple.v * 108).toFixed(1));
        node.setAttribute("r", (6 + age * 36).toFixed(1));
        node.setAttribute("stroke-opacity", (1 - age).toFixed(3));
      });
      nodes.slice(ripples.current.length).forEach((node) => node.remove());
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const read = (event: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const point = fromEvent(svg, event);
    if (!point) return null;
    const now = performance.now();
    const dt = Math.max(8, now - last.current.t);
    const speed = Math.hypot(point.u - last.current.u, point.v - last.current.v) / (dt / 16);
    last.current = { u: point.u, v: point.v, t: now };
    if (dotRef.current) {
      dotRef.current.setAttribute("transform", "translate(" + point.x + " " + point.y + ")");
      const icon = dotRef.current.lastElementChild;
      icon?.setAttribute(
        "transform",
        "translate(" + (point.x > W - 38 ? -26 : 8) + " " + (point.y < 30 ? 6 : -24) + ")",
      );
      dotRef.current.setAttribute("opacity", "1");
    }
    return { ...point, speed };
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className="h-64 w-full touch-none select-none sm:h-72"
      role="application"
      aria-label={micLabels[mic] + " · " + label}
      onPointerLeave={() => {
        if (!active.current) dotRef.current?.setAttribute("opacity", "0");
      }}
      onPointerDown={(event) => {
        const point = read(event);
        if (!point) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        active.current = true;
        ripples.current.push({ u: point.u, v: point.v, born: performance.now() });
        gestureRef.current("down");
        player.press(point.u, point.v, event.pointerType === "pen" ? event.pressure : 0.5);
      }}
      onPointerMove={(event) => {
        const point = read(event);
        if (!point) return;
        const buttons = active.current || (event.buttons & 1) === 1;
        if (!buttons && point.speed < 0.01) return;
        if (buttons || point.speed > 0.02) gestureRef.current("move");
        player.move(
          point.u,
          point.v,
          point.speed,
          buttons,
          event.pointerType === "pen" ? event.pressure : undefined,
        );
      }}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse") dotRef.current?.setAttribute("opacity", "0");
        active.current = false;
        player.up();
      }}
      onPointerCancel={() => {
        dotRef.current?.setAttribute("opacity", "0");
        active.current = false;
        player.up();
      }}
    >
      <defs>
        <radialGradient id="table" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="var(--color-surface-2)" />
          <stop offset="100%" stopColor="var(--color-bg)" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} rx="28" fill="url(#table)" />
      <ellipse cx={CX} cy="193" rx="96" ry="10" fill="var(--color-bg)" opacity="0.48" />
      <MicArt mic={mic} />
      {[108, 252].map((x, i) => (
        <g key={x} pointerEvents="none">
          <ellipse
            ref={i === 0 ? leftRef : rightRef}
            cx={x}
            cy={CY}
            rx="18"
            ry="30"
            fill="var(--color-copper)"
            fillOpacity=".22"
            stroke="var(--color-copper)"
            strokeWidth="1.1"
            opacity=".28"
          />
          {!["ku100", "threedio", "canal", "silicone"].includes(mic) && (
            <g>
              <circle cx={x} cy={CY} r="10" fill="#1b1714" stroke="#997356" strokeWidth=".65" />
              <text x={x} y={CY + 3.5} fill="var(--color-copper)" textAnchor="middle" fontSize="10">
                {i === 0 ? "L" : "R"}
              </text>
            </g>
          )}
        </g>
      ))}
      <text
        x="108"
        y="222"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="13"
        fontFamily="Sarabun, sans-serif"
      >
        ซ้าย
      </text>
      <text
        x="252"
        y="222"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="13"
        fontFamily="Sarabun, sans-serif"
      >
        ขวา
      </text>
      <text
        x={CX}
        y="28"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="12"
        fontFamily="Sarabun, sans-serif"
      >
        {micLabels[mic]}
      </text>
      <g ref={ripplesRef} />
      <circle
        ref={orbitRef}
        cx={CX}
        cy={CY}
        r="7"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth="2"
        opacity="0"
      />
      <g ref={dotRef} opacity="0" pointerEvents="none">
        <circle r="3.5" fill="var(--color-fg)" />
        <g>
          <circle cx="9" cy="9" r="11" fill="var(--color-copper)" />
          <Icon x="2.5" y="2.5" size={13} color="var(--color-bg)" />
        </g>
      </g>
    </svg>
  );
}
