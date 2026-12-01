"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { IFEMA_CONTENT } from "../content";

export default function IfemaThanks() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { thanks } = IFEMA_CONTENT;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className="text-center py-4">
      <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-5">
        <ShieldCheck size={28} strokeWidth={2} />
      </div>
      <h2 ref={headingRef} tabIndex={-1} className="font-bold text-ink focus:outline-none" style={{ fontSize: 28 }}>
        {thanks.title}
      </h2>
      <p className="text-base text-slate-600 mt-2">{thanks.body}</p>
      <div className="flex flex-col gap-3 mt-7">
        <Link href={thanks.tryHref} className="btn-primary w-full py-3.5">
          {thanks.tryLabel} <ArrowRight size={16} className="ml-2" />
        </Link>
        <Link
          href={thanks.pricesHref}
          className="btn-ghost btn-ghost--dark w-full justify-center py-3 border border-slate-200 rounded-lg"
        >
          {thanks.pricesLabel}
        </Link>
      </div>
    </div>
  );
}
