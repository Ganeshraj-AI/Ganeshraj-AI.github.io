"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ClusterTone,
  topographyEdges,
  topographyNodeMap,
  topographyNodes,
  TopographyNode,
} from "@/data/topography";

interface KnowledgeTopographyProps {
  initialNodeId?: string;
}

const CLUSTER_COLORS: Record<ClusterTone, string> = {
  blue: "#111111",
  green: "#52525B",
  amber: "#8A8A93",
};

const VIEW_W = 1360;
const VIEW_H = 860;

const CLUSTER_CENTERS: Record<
  string,
  { cx: number; cy: number; rx: number; ry: number; startAngle: number }
> = {
  "programming-cs": { cx: 250, cy: 185, rx: 135, ry: 85, startAngle: -2.4 },
  "ai-ml": { cx: 680, cy: 175, rx: 155, ry: 88, startAngle: -2.6 },
  "mathematical-foundations": { cx: 1110, cy: 185, rx: 135, ry: 85, startAngle: -2.2 },
  "computer-systems": { cx: 240, cy: 455, rx: 140, ry: 88, startAngle: -2.5 },
  "ai-inference-domain": { cx: 680, cy: 435, rx: 160, ry: 92, startAngle: -2.6 },
  "data-backend": { cx: 1120, cy: 455, rx: 140, ry: 88, startAngle: -2.3 },
  infrastructure: { cx: 680, cy: 685, rx: 175, ry: 72, startAngle: -2.8 },
};

function computeClusterPositions(): Record<string, { x: number; y: number }> {
  const result: Record<string, { x: number; y: number }> = {};
  const conceptsByDomain: Record<string, TopographyNode[]> = {};

  for (const node of topographyNodes) {
    if (node.kind === "domain") {
      const center = CLUSTER_CENTERS[node.id];
      result[node.id] = center
        ? { x: center.cx, y: center.cy }
        : { x: node.x, y: node.y };
    } else {
      if (!conceptsByDomain[node.parentDomainId]) {
        conceptsByDomain[node.parentDomainId] = [];
      }
      conceptsByDomain[node.parentDomainId].push(node);
    }
  }

  for (const [domainId, concepts] of Object.entries(conceptsByDomain)) {
    const cfg = CLUSTER_CENTERS[domainId];
    if (!cfg) {
      for (const c of concepts) result[c.id] = { x: c.x, y: c.y };
      continue;
    }
    const count = concepts.length;
    concepts.forEach((concept, idx) => {
      const angle = cfg.startAngle + (2 * Math.PI * idx) / count;
      const radialScale = count >= 8 && idx % 2 === 1 ? 1.12 : 0.96;
      result[concept.id] = {
        x: Math.round(cfg.cx + Math.cos(angle) * cfg.rx * radialScale),
        y: Math.round(cfg.cy + Math.sin(angle) * cfg.ry * radialScale),
      };
    });
  }

  return result;
}

const INITIAL_POSITIONS = computeClusterPositions();

export function KnowledgeTopography({ initialNodeId }: KnowledgeTopographyProps) {
  const validInitial =
    initialNodeId && topographyNodeMap[initialNodeId] ? initialNodeId : null;

  const [positions, setPositions] = useState<
    Record<string, { x: number; y: number }>
  >(() => ({ ...INITIAL_POSITIONS }));

  const [selectedId, setSelectedId] = useState<string | null>(validInitial);

  useEffect(() => {
    if (validInitial) return;
    const nodeParam = new URLSearchParams(window.location.search).get("node");
    if (nodeParam && topographyNodeMap[nodeParam]) {
      requestAnimationFrame(() => setSelectedId(nodeParam));
    }
  }, [validInitial]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);

  const svgRef = useRef<SVGSVGElement>(null);
  const panRef = useRef(pan);
  const zoomRef = useRef(zoom);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchState = useRef<{
    initialDist: number;
    initialZoom: number;
    midSvgX: number;
    midSvgY: number;
  } | null>(null);

  const dragState = useRef<{
    kind: "node" | "pan";
    nodeId?: string;
    startClientX: number;
    startClientY: number;
    startOriginX: number;
    startOriginY: number;
    moved: boolean;
  } | null>(null);

  // Non-passive wheel listener for smooth cursor-centered zoom & trackpad pinch-to-zoom
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const sensitivity = e.ctrlKey ? 0.012 : 0.0018;
      const factor = Math.exp(-e.deltaY * sensitivity);
      const prevZoom = zoomRef.current;
      const nextZoom = Math.max(0.4, Math.min(4.5, +(prevZoom * factor).toFixed(4)));
      if (nextZoom === prevZoom) return;

      const rect = svg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const prevW = VIEW_W / prevZoom;
        const prevH = VIEW_H / prevZoom;
        const nextW = VIEW_W / nextZoom;
        const nextH = VIEW_H / nextZoom;

        const prevViewX = panRef.current.x + (VIEW_W - prevW) / 2;
        const prevViewY = panRef.current.y + (VIEW_H - prevH) / 2;
        const cursorSvgX = prevViewX + nx * prevW;
        const cursorSvgY = prevViewY + ny * prevH;

        const nextViewX = cursorSvgX - nx * nextW;
        const nextViewY = cursorSvgY - ny * nextH;

        setPan({
          x: nextViewX - (VIEW_W - nextW) / 2,
          y: nextViewY - (VIEW_H - nextH) / 2,
        });
      }
      setZoom(nextZoom);
    };

    svg.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      svg.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const activeFocusId = hoveredId ?? selectedId;

  const neighborIds = useMemo(() => {
    if (!activeFocusId) return null;
    const set = new Set<string>([activeFocusId]);
    for (const edge of topographyEdges) {
      if (edge.source === activeFocusId) set.add(edge.target);
      if (edge.target === activeFocusId) set.add(edge.source);
    }
    return set;
  }, [activeFocusId]);

  const getSvgScale = () => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 1;
    return VIEW_W / zoomRef.current / rect.width;
  };

  const startPinchIfTwoPointers = () => {
    const pts = Array.from(activePointers.current.values());
    if (pts.length !== 2) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    const midClientX = (pts[0].x + pts[1].x) / 2;
    const midClientY = (pts[0].y + pts[1].y) / 2;
    const nx = (midClientX - rect.left) / rect.width;
    const ny = (midClientY - rect.top) / rect.height;

    const curW = VIEW_W / zoomRef.current;
    const curH = VIEW_H / zoomRef.current;
    const curViewX = panRef.current.x + (VIEW_W - curW) / 2;
    const curViewY = panRef.current.y + (VIEW_H - curH) / 2;

    dragState.current = null;
    pinchState.current = {
      initialDist: Math.max(dist, 1),
      initialZoom: zoomRef.current,
      midSvgX: curViewX + nx * curW,
      midSvgY: curViewY + ny * curH,
    };
  };

  const onCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);

    if (activePointers.current.size === 2) {
      startPinchIfTwoPointers();
      return;
    }

    if ((e.target as Element).closest("[data-node-id]")) return;

    dragState.current = {
      kind: "pan",
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOriginX: panRef.current.x,
      startOriginY: panRef.current.y,
      moved: false,
    };
  };

  const onNodePointerDown = (
    e: React.PointerEvent<SVGGElement>,
    node: TopographyNode
  ) => {
    e.stopPropagation();
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    svgRef.current?.setPointerCapture(e.pointerId);

    if (activePointers.current.size === 2) {
      startPinchIfTwoPointers();
      return;
    }

    const pos = positions[node.id] ?? INITIAL_POSITIONS[node.id];
    dragState.current = {
      kind: "node",
      nodeId: node.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOriginX: pos.x,
      startOriginY: pos.y,
      moved: false,
    };
  };

  const onCanvasPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activePointers.current.has(e.pointerId)) {
      activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Handle 2-finger pinch-to-zoom on touchscreens
    if (activePointers.current.size === 2 && pinchState.current) {
      const pts = Array.from(activePointers.current.values());
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const nextZoom = Math.max(
        0.4,
        Math.min(
          4.5,
          +(pinchState.current.initialZoom * (dist / pinchState.current.initialDist)).toFixed(4)
        )
      );

      const midClientX = (pts[0].x + pts[1].x) / 2;
      const midClientY = (pts[0].y + pts[1].y) / 2;
      const nx = (midClientX - rect.left) / rect.width;
      const ny = (midClientY - rect.top) / rect.height;

      const nextW = VIEW_W / nextZoom;
      const nextH = VIEW_H / nextZoom;
      const nextViewX = pinchState.current.midSvgX - nx * nextW;
      const nextViewY = pinchState.current.midSvgY - ny * nextH;

      setPan({
        x: nextViewX - (VIEW_W - nextW) / 2,
        y: nextViewY - (VIEW_H - nextH) / 2,
      });
      setZoom(nextZoom);
      return;
    }

    const drag = dragState.current;
    if (!drag) return;

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true;

    const scale = getSvgScale();
    if (drag.kind === "node" && drag.nodeId) {
      const targetId = drag.nodeId;
      setPositions((prev) => ({
        ...prev,
        [targetId]: {
          x: drag.startOriginX + dx * scale,
          y: drag.startOriginY + dy * scale,
        },
      }));
    } else if (drag.kind === "pan") {
      setPan({
        x: drag.startOriginX - dx * scale,
        y: drag.startOriginY - dy * scale,
      });
    }
  };

  const onCanvasPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointers.current.delete(e.pointerId);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (activePointers.current.size < 2) {
      pinchState.current = null;
    }

    const drag = dragState.current;
    if (drag) {
      if (drag.kind === "node" && drag.nodeId && !drag.moved) {
        const clickedId = drag.nodeId;
        setSelectedId((prev) => (prev === clickedId ? null : clickedId));
      } else if (drag.kind === "pan" && !drag.moved) {
        setSelectedId(null);
      }
    }
    dragState.current = null;
  };

  const viewBoxStr = `${pan.x + (VIEW_W - VIEW_W / zoom) / 2} ${
    pan.y + (VIEW_H - VIEW_H / zoom) / 2
  } ${VIEW_W / zoom} ${VIEW_H / zoom}`;

  return (
    <div className="h-full w-full bg-[var(--fa-bg)]">
      <svg
        ref={svgRef}
        viewBox={viewBoxStr}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onCanvasPointerDown}
        onPointerMove={onCanvasPointerMove}
        onPointerUp={onCanvasPointerUp}
        onPointerCancel={onCanvasPointerUp}
        className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
        role="img"
        aria-label="Interactive Knowledge Map"
      >
        {/* Intra-domain cluster tethers */}
        <g>
          {topographyNodes
            .filter((n) => n.kind === "concept")
            .map((concept) => {
              const p1 = positions[concept.parentDomainId];
              const p2 = positions[concept.id];
              if (!p1 || !p2) return null;
              const isDimmed =
                activeFocusId && neighborIds && !neighborIds.has(concept.id);

              return (
                <line
                  key={`tether-${concept.id}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="rgba(24,24,27,0.12)"
                  strokeWidth={0.9}
                  strokeDasharray="2.5 3"
                  strokeOpacity={isDimmed ? 0.14 : 0.68}
                />
              );
            })}
        </g>

        {/* All 44 Cross-Concept Relationship Edges */}
        <g>
          {topographyEdges.map((edge) => {
            const p1 = positions[edge.source];
            const p2 = positions[edge.target];
            if (!p1 || !p2) return null;

            const isHighlighted =
              activeFocusId &&
              (edge.source === activeFocusId || edge.target === activeFocusId);

            const sourceCluster =
              topographyNodeMap[edge.source]?.cluster ?? "blue";

            return (
              <line
                key={`${edge.source}-${edge.target}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={
                  isHighlighted
                    ? CLUSTER_COLORS[sourceCluster]
                    : "rgba(24,24,27,0.28)"
                }
                strokeWidth={isHighlighted ? 2 : 1.05}
                strokeOpacity={
                  activeFocusId ? (isHighlighted ? 0.92 : 0.12) : 0.56
                }
              />
            );
          })}
        </g>

        {/* All 55 Nodes */}
        <g>
          {topographyNodes.map((node) => {
            const pos = positions[node.id] ?? INITIAL_POSITIONS[node.id];
            const color = CLUSTER_COLORS[node.cluster];
            const isSelected = selectedId === node.id;
            const isHovered = hoveredId === node.id;
            const isNeighbor = neighborIds ? neighborIds.has(node.id) : true;
            const isHub = node.kind === "domain";
            const radius = isHub ? 9.5 : 5.5;

            return (
              <g
                key={node.id}
                data-node-id={node.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onPointerDown={(e) => onNodePointerDown(e, node)}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  cursor: "pointer",
                  opacity: activeFocusId ? (isNeighbor ? 1 : 0.2) : 1,
                }}
              >
                <circle r={isHub ? 24 : 16} fill="transparent" />

                {(isHub || isSelected || isHovered) && (
                  <circle
                    r={isHub ? 15.5 : 11}
                    fill="none"
                    stroke={color}
                    strokeWidth={isSelected ? 1.8 : 1.1}
                    strokeDasharray={isSelected ? undefined : "2.5 2.5"}
                    opacity={isSelected ? 0.95 : 0.65}
                  />
                )}

                {isHub ? (
                  <rect
                    x={-7}
                    y={-7}
                    width={14}
                    height={14}
                    rx={3.5}
                    fill={color}
                    stroke="var(--fa-surface)"
                    strokeWidth="1.6"
                  />
                ) : (
                  <circle
                    r={radius}
                    fill={
                      isSelected || isHovered ? color : "var(--fa-surface)"
                    }
                    stroke={color}
                    strokeWidth="1.9"
                  />
                )}

                <text
                  y={isHub ? -19 : -12}
                  textAnchor="middle"
                  fill="var(--fa-fg1)"
                  fontSize={isHub ? 13 : 10.75}
                  fontWeight={isHub || isSelected ? 600 : 500}
                  style={{
                    pointerEvents: "none",
                    paintOrder: "stroke",
                    stroke: "var(--fa-bg)",
                    strokeWidth: "3.5px",
                    strokeLinejoin: "round",
                  }}
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
