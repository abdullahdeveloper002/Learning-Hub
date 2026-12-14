"use client";

import { animate } from "framer-motion";
import { Move, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useMemo, useRef, useState } from "react";
import Node from "@/modules/learn/components/NodeShape";
import Scroller from "@/modules/learn/components/Scroller";
import { edgeBetween, layoutGraph } from "@/modules/learn/lib/diagram";

// A graph whose circles you can drag. The lines follow, so you can see that only the
// connections matter, not where the circles sit.
export default function MovableGraph({ graph, label }) {
  const t = useTranslations("visual");
  const arrow = useId();
  const { nodes, edges, width, height } = useMemo(() => layoutGraph(graph), [graph]);
  const home = useMemo(() => Object.fromEntries(nodes.map((n) => [n.label, { x: n.x, y: n.y }])), [nodes]);
  const [spots, setSpots] = useState(home);
  const [moved, setMoved] = useState(false);
  const svg = useRef(null);
  const holding = useRef(null);

  const live = nodes.map((n) => ({ ...n, ...spots[n.label] }));
  const byLabel = Object.fromEntries(live.map((n) => [n.label, n]));
  const lines = edges.map((edge, i) => {
    const [from, to] = graph.edges[i];
    return { ...edge, ...edgeBetween(byLabel[from], byLabel[to]) };
  });

  const pointer = (event) => {
    const box = svg.current.getScreenCTM().inverse();
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(box);
    return { x: point.x, y: point.y };
  };
  const down = (node) => (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = pointer(event);
    holding.current = { label: node.label, dx: at.x - spots[node.label].x, dy: at.y - spots[node.label].y, width: node.width };
  };
  const move = (event) => {
    const grab = holding.current;
    if (!grab) return;
    const at = pointer(event);
    const x = Math.max(grab.width / 2 + 2, Math.min(width - grab.width / 2 - 2, at.x - grab.dx));
    const y = Math.max(19, Math.min(height - 19, at.y - grab.dy));
    setSpots((s) => ({ ...s, [grab.label]: { x, y } }));
    setMoved(true);
  };
  const up = () => {
    holding.current = null;
  };
  const putBack = () => {
    const start = spots;
    animate(0, 1, {
      duration: 0.45,
      ease: "easeOut",
      onUpdate: (p) =>
        setSpots(Object.fromEntries(Object.keys(home).map((k) => [k, { x: start[k].x + (home[k].x - start[k].x) * p, y: start[k].y + (home[k].y - start[k].y) * p }]))),
      onComplete: () => setMoved(false),
    });
  };

  return (
    <>
      <Scroller>
        <svg
          ref={svg}
          role="img"
          aria-label={label}
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto block h-auto w-full touch-none font-mono"
          style={{ maxWidth: width, minWidth: width * 0.68 }}
        >
          <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0 0 8 4 0 8Z" className="fill-fg-subtle" />
          </marker>
          {lines.map(({ x1, y1, x2, y2 }, i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-fg-subtle" markerEnd={graph.directed ? `url(#${arrow})` : undefined} />
          ))}
          {lines.map(
            ({ x1, y1, x2, y2, weight }, i) =>
              weight !== undefined && (
                <g key={i} pointerEvents="none">
                  <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={10} className="fill-surface" />
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dy="0.35em" textAnchor="middle" fontSize={12} className="fill-fg-muted">
                    {weight}
                  </text>
                </g>
              ),
          )}
          {live.map((node) => (
            <g key={node.label} onPointerDown={down(node)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="cursor-grab active:cursor-grabbing">
              <Node {...node} marked={graph.mark?.includes(node.label)} round />
            </g>
          ))}
        </svg>
      </Scroller>
      <div className="mt-2 flex items-center justify-center gap-2 text-xs text-fg-subtle">
        {moved ? (
          <button type="button" onClick={putBack} className="flex items-center gap-1.5 rounded-md border border-border-strong px-2 py-1 transition-colors hover:bg-muted">
            <RotateCcw aria-hidden className="size-3.5" />
            {t("putBack")}
          </button>
        ) : (
          <span className="flex items-center gap-1.5">
            <Move aria-hidden className="size-3.5" />
            {t("moveNodes")}
          </span>
        )}
      </div>
    </>
  );
}
