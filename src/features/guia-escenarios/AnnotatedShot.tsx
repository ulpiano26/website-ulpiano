"use client";

import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { CalloutItem } from "./content";

interface AnnotatedShotProps {
  src: string;
  alt: string;
  callouts: CalloutItem[];
  zoomLabel: string;
  closeLabel: string;
}

export default function AnnotatedShot({
  src,
  alt,
  callouts,
  zoomLabel,
  closeLabel,
}: AnnotatedShotProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="ge-visual">
      <figure className="ge-shot">
        <button
          type="button"
          className="ge-shot__trigger"
          onClick={() => setOpen(true)}
          aria-label={`${zoomLabel}: ${alt}`}
        >
          <img src={src} alt={alt} loading="lazy" />
          <span className="ge-shot__zoom" aria-hidden="true">
            <Maximize2 size={14} strokeWidth={2.2} />
            {zoomLabel}
          </span>
        </button>
      </figure>

      <ol className="ge-callouts">
        {callouts.map((item) => (
          <li key={item.num} className="ge-callout">
            <span className="ge-callout__badge" aria-hidden="true">
              {item.num}
            </span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {open ? (
        <div
          className="ge-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <div className="ge-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ge-lightbox__close"
              onClick={() => setOpen(false)}
              aria-label={closeLabel}
            >
              <X size={20} strokeWidth={2.2} />
            </button>
            <img src={src} alt={alt} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
