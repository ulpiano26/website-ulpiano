"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Dirección del conector con botón de copiar (único dato que hay que pegar en Claude o ChatGPT). */
export default function CopyUrl({ url, copy, copied, label }: { url: string; copy: string; copied: string; label: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 2000);
    return () => window.clearTimeout(id);
  }, [done]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
    } catch {
      // Sin permiso de portapapeles: el texto sigue seleccionable a mano.
    }
  };

  return (
    <div className="cc-url">
      <code aria-label={label}>{url}</code>
      <button type="button" onClick={onCopy} className="cc-url__btn" data-faro="copiar_url_mcp">
        {done ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
