"use client";

import { useRef } from "react";
import { m, useTransform, type MotionValue } from "motion/react";
import { FileText, FolderOpen } from "lucide-react";
import { useScrollProgress } from "../motion/useScrollProgress";

/** Posición dispersa de cada documento (px desde el centro y grados). */
const SCATTER = [
  { x: -150, y: -140, r: -14 },
  { x: 140, y: -150, r: 10 },
  { x: -175, y: 10, r: 8 },
  { x: 170, y: 20, r: -9 },
  { x: -120, y: 150, r: 12 },
  { x: 130, y: 145, r: -6 },
];

function Doc({ label, index, progress }: { label: string; index: number; progress: MotionValue<number> }) {
  const s = SCATTER[index % SCATTER.length];
  // Cada documento llega un poco más tarde que el anterior: se apilan en orden.
  const start = 0.05 + index * 0.06;
  const end = Math.min(start + 0.55, 0.92);
  const x = useTransform(progress, [start, end], [s.x, 0]);
  const y = useTransform(progress, [start, end], [s.y, -60 - index * 5]);
  const rotate = useTransform(progress, [start, end], [s.r, (index - 2.5) * 1.5]);
  const scale = useTransform(progress, [start, end], [1, 0.86]);
  return (
    <m.div className="hm-doc" style={{ x, y, rotate, scale, zIndex: index + 1 }}>
      <FileText size={16} strokeWidth={2} />
      {label}
    </m.div>
  );
}

/**
 * Los documentos de una herencia, dispersos, se recogen en una carpeta «Expediente»
 * a medida que la sección sube por la pantalla.
 */
export default function DocsConverge({
  docs,
  folder,
  folderDetail,
}: {
  docs: string[];
  folder: string;
  folderDetail: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref, ["start end", "center 0.45"]);
  const folderOpacity = useTransform(progress, [0.72, 0.95], [0, 1]);
  const folderY = useTransform(progress, [0.72, 0.95], [40, 30]);

  return (
    <div ref={ref} className="hm-docs" aria-hidden="true">
      <div className="hm-docs__inner">
      {docs.map((label, i) => (
        <Doc key={label} label={label} index={i} progress={progress} />
      ))}
      <m.div className="hm-folder" style={{ opacity: folderOpacity, y: folderY, zIndex: 20 }}>
        <span className="hm-folder__icon">
          <FolderOpen size={20} strokeWidth={2} />
        </span>
        <p className="hm-folder__title">{folder}</p>
        <p className="hm-folder__detail">{folderDetail}</p>
      </m.div>
      </div>
    </div>
  );
}
