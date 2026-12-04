import Image from "next/image";
import type { Shot } from "./content";

/**
 * Captura de un paso. Si aún no está subida (`ready: false`), deja un hueco con el nombre de la pantalla:
 * nunca una imagen inventada. Las capturas pendientes están en notas/CAPTURAS_PAU.md de la tarea.
 */
export default function GuideShot({ shot, pendingLabel }: { shot: Shot; pendingLabel: string }) {
  if (!shot.ready) {
    return (
      <div className="cc-shot cc-shot--pending" role="img" aria-label={`${pendingLabel}: ${shot.alt}`}>
        <span>{pendingLabel}</span>
        <strong>{shot.pending}</strong>
      </div>
    );
  }
  return (
    <figure className={`cc-shot${shot.narrow ? " cc-shot--narrow" : ""}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={shot.narrow ? "(min-width: 1024px) 380px, 90vw" : "(min-width: 1024px) 560px, 90vw"}
      />
    </figure>
  );
}
