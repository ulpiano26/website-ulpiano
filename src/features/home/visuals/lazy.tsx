"use client";

/**
 * Ilustraciones animadas de la home con carga diferida: su código (y el de `motion`) no va
 * en la primera carga; se descarga cuando la sección se acerca a la pantalla. Cada hueco
 * tiene la altura de la ilustración (clases .hm-slot-* en home.css) para no provocar saltos.
 * Son decorativas: el contenido indexable está en el HTML de cada sección.
 */
import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import Deferred from "./Deferred";
import type DocsConvergeT from "./DocsConverge";
import type LiquidationCardT from "./LiquidationCard";
import type DeadlineTimelineT from "./DeadlineTimeline";
import type ChatDemoT from "./ChatDemo";
import type { HowInlineVisual as HowInlineVisualT, HowStageLayers as HowStageLayersT } from "./HowLayers";

const DocsConvergeImpl = dynamic(() => import("./DocsConverge"), { ssr: false });
const LiquidationCardImpl = dynamic(() => import("./LiquidationCard"), { ssr: false });
const DeadlineTimelineImpl = dynamic(() => import("./DeadlineTimeline"), { ssr: false });
const ChatDemoImpl = dynamic(() => import("./ChatDemo"), { ssr: false });
const HowStageLayersImpl = dynamic(() => import("./HowLayers").then((mod) => mod.HowStageLayers), { ssr: false });
const HowInlineVisualImpl = dynamic(() => import("./HowLayers").then((mod) => mod.HowInlineVisual), { ssr: false });

export function DocsConvergeLazy(props: ComponentProps<typeof DocsConvergeT>) {
  return (
    <Deferred className="hm-docs">
      <DocsConvergeImpl {...props} />
    </Deferred>
  );
}

export function LiquidationCardLazy(props: ComponentProps<typeof LiquidationCardT>) {
  return (
    <Deferred className="hm-slot-calc" rootMargin="200px 0px">
      <LiquidationCardImpl {...props} />
    </Deferred>
  );
}

export function DeadlineTimelineLazy(props: ComponentProps<typeof DeadlineTimelineT>) {
  return (
    <Deferred className="hm-slot-timeline">
      <DeadlineTimelineImpl {...props} />
    </Deferred>
  );
}

export function ChatDemoLazy(props: ComponentProps<typeof ChatDemoT>) {
  return (
    <Deferred className="hm-slot-chat" decorative={false} rootMargin="200px 0px">
      <ChatDemoImpl {...props} />
    </Deferred>
  );
}

/** Capas de la columna fija de «Cómo funciona» (la columna ya tiene altura fija). */
export function HowStageLayersLazy(props: ComponentProps<typeof HowStageLayersT>) {
  return (
    <Deferred className="hm-slot-stage">
      <HowStageLayersImpl {...props} />
    </Deferred>
  );
}

export function HowInlineVisualLazy(props: ComponentProps<typeof HowInlineVisualT>) {
  return (
    <Deferred className="hm-how__inline hm-slot-inline">
      <HowInlineVisualImpl {...props} />
    </Deferred>
  );
}
