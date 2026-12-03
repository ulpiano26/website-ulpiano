"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { FileSignature, ScanLine } from "lucide-react";
import type { HomeContent } from "../content";

type Visual = HomeContent["how"]["visual"];

/** Tramo [a, b] del progreso convertido a 0..1. */
function useSlice(progress: MotionValue<number>, a: number, b: number) {
  return useTransform(progress, [a, b], [0, 1], { clamp: true });
}

/* ---------- 1 · DNI leído por la IA ---------- */

function Field({ k, v, index, total, progress }: { k: string; v: string; index: number; total: number; progress: MotionValue<number> }) {
  const a = 0.1 + (index / total) * 0.6;
  const t = useSlice(progress, a, a + 0.18);
  const x = useTransform(t, [0, 1], [-12, 0]);
  return (
    <div className="hm-field">
      <span className="hm-field__key">{k}</span>
      <m.span className="hm-field__val" style={{ opacity: t, x }}>
        {v}
      </m.span>
    </div>
  );
}

export function DocVisual({ visual, progress }: { visual: Visual; progress: MotionValue<number> }) {
  const scanY = useTransform(progress, [0.05, 0.85], [0, 168]);
  const scanOpacity = useTransform(progress, [0, 0.1, 0.8, 0.95], [0, 1, 1, 0]);
  return (
    <div className="hm-card">
      <div className="hm-card__head">
        <span className="inline-flex items-center gap-2">
          <ScanLine size={16} strokeWidth={2} className="text-ulpiano-green" />
          {visual.docTitle}
        </span>
      </div>
      <div className="hm-card__body relative">
        <m.div className="hm-scanline absolute left-4 right-4 top-[18px]" style={{ y: scanY, opacity: scanOpacity }} />
        {visual.docFields.map((f, i) => (
          <Field key={f.key} k={f.key} v={f.value} index={i} total={visual.docFields.length} progress={progress} />
        ))}
      </div>
    </div>
  );
}

/* ---------- 2 · Árbol familiar que se dibuja ---------- */

// Coordenadas del árbol (viewBox 520 x 345).
const NODES: Record<string, { x: number; y: number }> = {
  causante: { x: 150, y: 52 },
  conyuge: { x: 370, y: 52 },
  h1: { x: 90, y: 170 },
  h2: { x: 260, y: 170 },
  h3: { x: 430, y: 170 },
  n1: { x: 430, y: 285 },
};
const W = 132;
const H = 50;

const LINES = [
  // pareja
  { d: "M216 52 H304", at: 0.05 },
  // bajada común
  { d: "M260 52 V112", at: 0.18 },
  // horizontal de hijos
  { d: "M90 112 H430", at: 0.28 },
  // a cada hijo
  { d: "M90 112 V145", at: 0.4 },
  { d: "M260 112 V145", at: 0.45 },
  { d: "M430 112 V145", at: 0.5 },
  // nieta por representación
  { d: "M430 195 V260", at: 0.62 },
];

function TreeLine({ d, at, progress }: { d: string; at: number; progress: MotionValue<number> }) {
  const pathLength = useSlice(progress, at, at + 0.14);
  return <m.path d={d} className="hm-tree__line" style={{ pathLength }} />;
}

function TreeNode({
  id,
  name,
  role,
  tag,
  at,
  progress,
}: {
  id: string;
  name: string;
  role: string;
  tag?: string;
  at: number;
  progress: MotionValue<number>;
}) {
  const t = useSlice(progress, at, at + 0.1);
  const scale = useTransform(t, [0, 1], [0.85, 1]);
  const tagT = useSlice(progress, 0.78, 0.92);
  const p = NODES[id];
  const cls =
    "hm-tree__node" + (id === "causante" ? " hm-tree__node--main" : "") + (role.includes("·") ? " hm-tree__node--dead" : "");
  return (
    <m.g className={cls} style={{ opacity: t, scale }}>
      <rect x={p.x - W / 2} y={p.y - H / 2} width={W} height={H} rx={10} strokeWidth={1.5} />
      <text x={p.x - W / 2 + 14} y={p.y - 3} className="hm-tree__name">
        {name}
      </text>
      <text x={p.x - W / 2 + 14} y={p.y + 14} className="hm-tree__role">
        {role}
      </text>
      {tag ? (
        <m.g className="hm-tree__tag" style={{ opacity: tagT }}>
          <rect x={p.x - W / 2 + 8} y={p.y + H / 2 + 6} width={tag.length * 6.4 + 16} height={18} rx={9} />
          <text x={p.x - W / 2 + 16} y={p.y + H / 2 + 18.5}>
            {tag}
          </text>
        </m.g>
      ) : null}
    </m.g>
  );
}

const NODE_AT: Record<string, number> = { causante: 0, conyuge: 0.12, h1: 0.5, h2: 0.55, h3: 0.6, n1: 0.72 };

export function TreeVisual({ visual, progress }: { visual: Visual; progress: MotionValue<number> }) {
  return (
    <div className="hm-card">
      <div className="hm-card__head">
        <span>{visual.treeCaption}</span>
      </div>
      <div className="hm-card__body">
        <svg viewBox="0 0 520 345" className="hm-tree" role="presentation">
          {LINES.map((l) => (
            <TreeLine key={l.d} d={l.d} at={l.at} progress={progress} />
          ))}
          {visual.people.map((p) => (
            <TreeNode key={p.id} id={p.id} name={p.name} role={p.role} tag={p.tag} at={NODE_AT[p.id] ?? 0.5} progress={progress} />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ---------- 3 · Inventario con titularidades ---------- */

function Segment({ pct, tone, at, progress }: { pct: number; tone: string; at: number; progress: MotionValue<number> }) {
  const scaleX = useSlice(progress, at, at + 0.2);
  return <m.span className={`hm-asset__seg hm-tone-${tone}`} style={{ width: `${pct}%`, scaleX }} />;
}

export function InventoryVisual({ visual, progress }: { visual: Visual; progress: MotionValue<number> }) {
  return (
    <div className="hm-card">
      <div className="hm-card__head">
        <span>{visual.inventoryTitle}</span>
      </div>
      <div className="hm-card__body">
        {visual.assets.map((asset, i) => (
          <div key={asset.name} className="hm-asset">
            <div className="hm-asset__top">
              <span>{asset.name}</span>
              <span className="hm-asset__value">{asset.value}</span>
            </div>
            <div className="hm-asset__bar">
              {asset.split.map((s, j) => (
                <Segment key={s.label} pct={s.pct} tone={s.tone} at={0.1 + i * 0.18 + j * 0.08} progress={progress} />
              ))}
            </div>
            <div className="hm-asset__legend">
              {asset.split.map((s) => (
                <span key={s.label}>
                  <i className={`hm-tone-${s.tone}`} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 4 · Reparto y escritura ---------- */

function ShareBar({ pct, at, progress }: { pct: number; at: number; progress: MotionValue<number> }) {
  const scaleX = useSlice(progress, at, at + 0.25);
  return (
    <div className="hm-share__bar">
      <m.span style={{ width: `${pct}%`, scaleX }} />
    </div>
  );
}

export function ShareVisual({ visual, progress }: { visual: Visual; progress: MotionValue<number> }) {
  const deed = useSlice(progress, 0.7, 0.88);
  const deedY = useTransform(deed, [0, 1], [14, 0]);
  return (
    <div className="hm-card">
      <div className="hm-card__head">
        <span>{visual.shareTitle}</span>
      </div>
      <div className="hm-card__body">
        {visual.shares.map((s, i) => (
          <div key={s.name} className="hm-share">
            <span>{s.name}</span>
            <ShareBar pct={s.pct} at={0.1 + i * 0.14} progress={progress} />
            <span className="hm-share__label">{s.label}</span>
          </div>
        ))}
        <m.div className="hm-deed" style={{ opacity: deed, y: deedY }}>
          <FileSignature size={18} strokeWidth={2} />
          {visual.deedLabel}
        </m.div>
      </div>
    </div>
  );
}

export const HOW_VISUALS = [DocVisual, TreeVisual, InventoryVisual, ShareVisual];
