import React, { useEffect, useMemo, useRef, useState } from "react";

const W = 580;
const H = 500;

// Right-hand structured table geometry (8 rows × 4 columns)
const ROWS = 8;
const COLS = 4;
const CELL_W = 50;
const CELL_H = 28;
const CELL_RX = 4;
const COL_GAP = 14;
const ROW_GAP = 18;
const GRID_X = 314;
const GRID_Y = 58;
const GATE_X = 278;

// Diagonal highlighted insight cards (faithful to original layout)
const HIT_SET = new Set(["0-0", "2-3", "3-2", "4-1", "5-0", "7-3"]);

// Curated, non-cluttered raw cloud positions on the left half
// Carefully composed for balanced negative space & editorial rhythm
const RAW_SEED = [
  { x: 64,  y: 66,  w: 44, rot: -18, op: 0.96 },
  { x: 136, y: 74,  w: 38, rot: 14,  op: 0.88 },
  { x: 204, y: 68,  w: 46, rot: -8,  op: 0.94 },
  { x: 84,  y: 122, w: 48, rot: 22,  op: 0.84 },
  { x: 158, y: 126, w: 40, rot: -12, op: 0.96 },
  { x: 218, y: 134, w: 42, rot: 9,   op: 0.90 },
  { x: 56,  y: 180, w: 36, rot: -26, op: 0.82 },
  { x: 120, y: 184, w: 46, rot: 7,   op: 0.95 },
  { x: 192, y: 190, w: 44, rot: -15, op: 0.92 },
  { x: 82,  y: 238, w: 44, rot: 16,  op: 0.90 },
  { x: 154, y: 242, w: 48, rot: -6,  op: 0.98 },
  { x: 218, y: 246, w: 38, rot: 18,  op: 0.86 },
  { x: 60,  y: 296, w: 46, rot: -20, op: 0.88 },
  { x: 130, y: 300, w: 42, rot: 12,  op: 0.96 },
  { x: 196, y: 304, w: 44, rot: -11, op: 0.92 },
  { x: 86,  y: 356, w: 40, rot: 20,  op: 0.86 },
  { x: 158, y: 358, w: 46, rot: -9,  op: 0.95 },
  { x: 216, y: 362, w: 40, rot: 6,   op: 0.90 },
  { x: 62,  y: 412, w: 44, rot: -14, op: 0.92 },
  { x: 134, y: 414, w: 46, rot: 10,  op: 0.94 },
  { x: 202, y: 414, w: 42, rot: -7,  op: 0.88 },
];

function seeded(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;

// Critically-damped smooth motion curves (zero toy bounce)
const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
const easeInOutQuart = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
const easeInCubic = (t) => t * t * t;

// Cubic bezier point for graceful S-curve intake paths
function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

const CYCLE = 10.6; // seconds — unhurried, editorial pacing
const INITIAL_OFFSET = 0; // play from the start; HeroArt moves on once the table is full

export default function MessToOrder() {
  const [time, setTime] = useState(INITIAL_OFFSET);
  const [reduced, setReduced] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);

  const rafRef = useRef(null);
  const lastNowRef = useRef(null);
  const pausedRef = useRef(false);

  // Build deterministic left raw cloud records
  const rawNodes = useMemo(
    () =>
      RAW_SEED.map((item, i) => ({
        ...item,
        id: i,
        phase: seeded(i * 3 + 1) * Math.PI * 2,
        speed: 0.48 + seeded(i * 5 + 2) * 0.34,
        ampX: 2.5 + seeded(i * 7 + 3) * 3.5,
        ampY: 2.5 + seeded(i * 9 + 4) * 3.5,
        ampRot: 2 + seeded(i * 11 + 5) * 3.5,
      })),
    []
  );

  // Build deterministic 8×4 target grid records & paired intake origins
  const cells = useMemo(() => {
    const out = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const tx = GRID_X + c * (CELL_W + COL_GAP);
        const ty = GRID_Y + r * (CELL_H + ROW_GAP);

        // Pair each cell with a source row cluster on the left for natural horizontal flow
        const src = RAW_SEED[(r * 2 + c) % RAW_SEED.length];
        const sx = src.x + (seeded(idx * 13) - 0.5) * 26;
        const sy = Math.max(58, Math.min(422, src.y + (seeded(idx * 17) - 0.5) * 22));
        const sRot = src.rot + (seeded(idx * 19) - 0.5) * 16;
        const sScaleX = (src.w / CELL_W) * (0.94 + seeded(idx * 23) * 0.12);

        // Stagger cleanly row-by-row with subtle left-to-right column cascade
        const enterStart = 0.25 + r * 0.28 + c * 0.18;
        const enterDur = 1.08;

        out.push({
          id: idx,
          r,
          c,
          tx,
          ty,
          cx: tx + CELL_W / 2,
          cy: ty + CELL_H / 2,
          sx,
          sy,
          sRot,
          sScaleX,
          isHit: HIT_SET.has(`${r}-${c}`),
          enterStart,
          enterDur,
          flipStart: 4.15 + r * 0.11 + c * 0.06,
          exitStart: 8.65 + r * 0.09 + (COLS - 1 - c) * 0.05,
        });
      }
    }
    return out;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return undefined;

    const frame = (now) => {
      if (lastNowRef.current === null) lastNowRef.current = now;
      const dt = (now - lastNowRef.current) / 1000;
      lastNowRef.current = now;
      if (!pausedRef.current) {
        setTime((prev) => (prev + dt) % CYCLE);
      }
      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastNowRef.current = null;
    };
  }, [reduced]);

  // If reduced motion is preferred, show the crisp poised settled frame
  const t = reduced ? 6.2 : time;

  // Scanner glides smoothly down the center gate during ingestion (0.2s–4.2s)
  const scanP = clamp01((t - 0.15) / 3.9);
  const scanActive = t > 0.1 && t < 4.5;
  const scanY = lerp(52, 438, easeInOutQuart(scanP));
  const scanOpacity = reduced
    ? 0
    : scanActive
    ? Math.sin(clamp01((t - 0.1) / 4.4) * Math.PI) * 0.9
    : 0;

  // Count how many records are currently landed in the structured table
  const landedCount = cells.reduce((acc, cell) => {
    const enterEnd = cell.enterStart + cell.enterDur;
    if (t >= enterEnd && t < cell.exitStart + 0.15) return acc + 1;
    return acc;
  }, 0);

  // Subtle horizontal progress indicator along the bottom of the right table
  const progressRatio = clamp01(t / 8.5);
  const progressFade = t > 8.5 ? 1 - clamp01((t - 8.5) / 1.2) : 1;

  // Grid bottom coordinates
  const gridWidth = COLS * CELL_W + (COLS - 1) * COL_GAP;
  const gridBottom = GRID_Y + ROWS * CELL_H + (ROWS - 1) * ROW_GAP;

  return (
    <svg
      className="mess-svg"
      viewBox={`5 0 ${W} ${H}`}
      role="img"
      aria-label="Animated diagram showing raw scattered records flowing through a precision pipeline into a structured 8 by 4 table ready to analyse"
      onMouseLeave={() => {
        setHoveredRow(null);
        setHoveredCell(null);
      }}
    >
      {/* Subtle row guide hairlines across the precision gate */}
      {Array.from({ length: ROWS }).map((_, r) => {
        const rowY = GRID_Y + r * (CELL_H + ROW_GAP) + CELL_H / 2;
        const isRowHi = hoveredRow === r;
        return (
          <g key={`row-rail-${r}`}>
            <line
              x1={GATE_X - 10}
              y1={rowY}
              x2={GRID_X - 8}
              y2={rowY}
              stroke="#0b0b0b"
              strokeWidth={isRowHi ? 1.4 : 1}
              strokeOpacity={isRowHi ? 0.34 : 0.1}
            />
            <circle
              cx={GATE_X}
              cy={rowY}
              r={isRowHi ? 2.5 : 1.75}
              fill="#0b0b0b"
              fillOpacity={isRowHi ? 0.55 : 0.18}
            />
          </g>
        );
      })}

      {/* Center vertical parser gate */}
      <line
        x1={GATE_X}
        y1={46}
        x2={GATE_X}
        y2={446}
        stroke="#0b0b0b"
        strokeWidth="1"
        strokeDasharray="3 5"
        strokeOpacity="0.22"
      />

      {/* Precision scanner indicator sliding along the gate during ingestion */}
      {scanOpacity > 0.02 && (
        <g opacity={scanOpacity}>
          <rect
            x={GATE_X - 2.5}
            y={scanY - 18}
            width="5"
            height="36"
            rx="2.5"
            fill="#0b0b0b"
          />
          <line
            x1={GATE_X}
            y1={scanY}
            x2={GRID_X + gridWidth}
            y2={scanY}
            stroke="#0b0b0b"
            strokeWidth="1"
            strokeOpacity="0.12"
          />
        </g>
      )}

      {/* Quiet hairline slot placeholders for the 8×4 structured table */}
      {cells.map((cell) => (
        <rect
          key={`slot-${cell.id}`}
          x={cell.tx}
          y={cell.ty}
          width={CELL_W}
          height={CELL_H}
          rx={CELL_RX}
          fill="none"
          stroke="#0b0b0b"
          strokeWidth="1"
          strokeOpacity={hoveredRow === cell.r ? 0.22 : 0.09}
        />
      ))}

      {/* Subtle curved flow trails visible only while a record is gliding through */}
      {!reduced &&
        cells.map((cell) => {
          const k = (t - cell.enterStart) / cell.enterDur;
          if (k <= 0.02 || k >= 0.96) return null;
          const trailOp = Math.sin(k * Math.PI) * 0.18;
          const p0x = cell.sx + CELL_W / 2;
          const p0y = cell.sy + CELL_H / 2;
          const p1x = GATE_X - 20;
          const p1y = p0y;
          const p2x = GATE_X + 18;
          const p2y = cell.cy;
          return (
            <path
              key={`trail-${cell.id}`}
              d={`M ${p0x.toFixed(1)} ${p0y.toFixed(1)} C ${p1x.toFixed(1)} ${p1y.toFixed(1)}, ${p2x.toFixed(1)} ${p2y.toFixed(1)}, ${cell.cx.toFixed(1)} ${cell.cy.toFixed(1)}`}
              fill="none"
              stroke="#0b0b0b"
              strokeWidth="1.2"
              strokeDasharray="2 4"
              strokeOpacity={trailOp.toFixed(3)}
            />
          );
        })}

      {/* Left-hand ambient raw records cloud — gentle calm breathing, never frantic */}
      {rawNodes.map((n) => {
        const dx = reduced ? 0 : Math.sin(t * n.speed + n.phase) * n.ampX;
        const dy = reduced ? 0 : Math.cos(t * n.speed * 0.85 + n.phase) * n.ampY;
        const dr = reduced ? 0 : Math.sin(t * n.speed * 0.6 + n.phase * 1.4) * n.ampRot;
        const cx = n.x + dx;
        const cy = n.y + dy;
        const rot = n.rot + dr;
        return (
          <rect
            key={`raw-${n.id}`}
            x={-n.w / 2}
            y={-CELL_H / 2}
            width={n.w}
            height={CELL_H}
            rx={CELL_RX}
            fill="#0b0b0b"
            fillOpacity={n.op}
            transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${rot.toFixed(2)})`}
          />
        );
      })}

      {/* Active flowing & structured 8×4 grid records */}
      {cells.map((cell) => {
        const p0x = cell.sx + CELL_W / 2;
        const p0y = cell.sy + CELL_H / 2;
        const p1x = GATE_X - 20;
        const p1y = p0y;
        const p2x = GATE_X + 18;
        const p2y = cell.cy;

        let cx = cell.cx;
        let cy = cell.cy;
        let rot = 0;
        let sx = 1;
        let sy = 1;
        let op = 1;
        let hitMix = 0;

        if (t < cell.enterStart) {
          // Waiting to enter — hidden quietly behind left cloud
          op = 0;
        } else if (t < cell.enterStart + cell.enterDur) {
          // Smooth S-curve travel across the gate with zero bounce
          const rawK = clamp01((t - cell.enterStart) / cell.enterDur);
          const k = easeOutQuint(rawK);
          cx = cubicBezier(p0x, p1x, p2x, cell.cx, k);
          cy = cubicBezier(p0y, p1y, p2y, cell.cy, k);
          rot = lerp(cell.sRot, 0, easeOutQuint(rawK));
          sx = lerp(cell.sScaleX, 1, k);
          // Crisp fade in right as the record detaches from the cloud
          op = clamp01(rawK / 0.22);
        } else if (t < cell.exitStart) {
          // Locked crisply inside the table
          cx = cell.cx;
          cy = cell.cy;
          rot = 0;
          sx = 1;
          sy = 1;
          op = 1;

          // Highlight key insight cards calmly from black → crisp bordered white
          if (cell.isHit) {
            const fk = clamp01((t - cell.flipStart) / 0.42);
            hitMix = easeInOutQuart(fk);
          }
        } else {
          // Graceful rightward exit — no clunky backwards rewind!
          const ek = clamp01((t - cell.exitStart) / 0.72);
          const e = easeInCubic(ek);
          cx = cell.cx + e * 28;
          cy = cell.cy;
          op = 1 - e;
          sx = lerp(1, 0.94, e);
          sy = lerp(1, 0.94, e);
          hitMix = cell.isHit ? 1 : 0;
        }

        if (op <= 0.01) return null;

        const isHovered = hoveredCell === cell.id && op > 0.6;
        if (isHovered) {
          sx *= 1.07;
          sy *= 1.07;
        }

        // Smooth tonal crossfade (#0b0b0b → #ffffff)
        const ch = Math.round(lerp(11, 255, hitMix));
        const fill = `rgb(${ch}, ${ch}, ${ch})`;
        const strokeOp = hitMix > 0.04 ? Math.min(1, hitMix * 1.15) : 0;

        return (
          <g
            key={`cell-${cell.id}`}
            transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`}
            opacity={op.toFixed(3)}
            style={{ cursor: op > 0.7 ? "pointer" : "default" }}
            onMouseEnter={() => {
              setHoveredRow(cell.r);
              setHoveredCell(cell.id);
            }}
          >
            <rect
              x={-CELL_W / 2}
              y={-CELL_H / 2}
              width={CELL_W}
              height={CELL_H}
              rx={CELL_RX}
              fill={fill}
              stroke="#0b0b0b"
              strokeWidth="1.75"
              strokeOpacity={strokeOp.toFixed(3)}
            />
            {/* Minimal structured-data glyph inside white highlight cards */}
            {hitMix > 0.35 && (
              <g opacity={((hitMix - 0.35) / 0.65).toFixed(2)}>
                <rect x={-14} y={-5} width="18" height="2.6" rx="1.3" fill="#0b0b0b" />
                <rect x={-14} y={1.5} width="28" height="2.6" rx="1.3" fill="#0b0b0b" fillOpacity="0.45" />
                <circle cx={12} cy={-3.7} r="2.1" fill="#0b0b0b" />
              </g>
            )}
          </g>
        );
      })}

      {/* Razor-thin progress rule beneath the structured table */}
      <g opacity={progressFade.toFixed(2)}>
        <line
          x1={GRID_X}
          y1={gridBottom + 16}
          x2={GRID_X + gridWidth}
          y2={gridBottom + 16}
          stroke="#0b0b0b"
          strokeWidth="1.5"
          strokeOpacity="0.14"
        />
        <line
          x1={GRID_X}
          y1={gridBottom + 16}
          x2={GRID_X + gridWidth * progressRatio}
          y2={gridBottom + 16}
          stroke="#0b0b0b"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
      </g>

      {/* Editorial footer labels + live record counter */}
      <text className="mess-label" x="34" y="476">
        Raw records
      </text>
      <text className="mess-meta" x={GATE_X} y="476" textAnchor="middle">
        {String(landedCount).padStart(2, "0")}/32
      </text>
      <text className="mess-label" x={GRID_X + gridWidth} y="476" textAnchor="end">
        Ready to analyse
      </text>
    </svg>
  );
}
