"use client";

import Link from "next/link";
import { ArrowLeft, Siren, X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

/** The header of a phone screen: an optional back arrow, the title, and the SOS shortcut. */
export function AppHead({
  title,
  sub,
  back,
  sos = false,
  children,
}: {
  title: string;
  sub?: string;
  back?: string;
  sos?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="app-head">
      {back && (
        <Link href={back} className="iconbtn" aria-label="Back">
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
      )}
      <div className="app-head__text">
        <h1>{title}</h1>
        {sub && <span>{sub}</span>}
      </div>
      {children}
      {sos && (
        <Link href="/mother/sos" className="sos-pill">
          <Siren size={16} aria-hidden="true" />
          SOS
        </Link>
      )}
    </header>
  );
}

/** A panel that rises from the bottom of the phone screen. Escape or the close button dismisses it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="sheet__panel" onClick={(e) => e.stopPropagation()}>
        <div className="between">
          <h2>{title}</h2>
          <button type="button" className="iconbtn" onClick={onClose} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const v = Math.max(0, Math.min(1, value / max));
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}>
      <i style={{ ["--v" as string]: v }} />
    </div>
  );
}

export function RiskChip({ risk }: { risk: "high" | "watch" | "normal" }) {
  if (risk === "high") return <span className="chip chip--high">High risk</span>;
  if (risk === "watch") return <span className="chip chip--watch">Watch</span>;
  return <span className="chip chip--ok">Normal</span>;
}

/** An on/off setting. */
export function Switch({ on, onChange, label, disabled = false }: { on: boolean; onChange: () => void; label: string; disabled?: boolean }) {
  return <button type="button" className="switch" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onChange} />;
}

/** A progress ring with a figure in the middle (the pregnancy week on the home screens). */
export function Ring({ value, max, label, children }: { value: number; max: number; label: string; children: ReactNode }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value / max));
  return (
    <div className="ring" role="img" aria-label={label}>
      <svg viewBox="0 0 84 84" aria-hidden="true">
        <circle className="ring__track" cx="42" cy="42" r={r} />
        <circle className="ring__val" cx="42" cy="42" r={r} strokeDasharray={`${c * v} ${c}`} transform="rotate(-90 42 42)" />
      </svg>
      <div className="ring__in">{children}</div>
    </div>
  );
}
