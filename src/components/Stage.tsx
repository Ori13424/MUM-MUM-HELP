"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { Brand, BRAND } from "@/components/Brand";
import { demo } from "@/lib/store";

export type StageScreen = { href: string; label: string };
export type StageTab = { href: string; label: string; icon: ReactNode; also?: string[] };

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const noop = () => () => {};
const inFrame = () => window.self !== window.top;

function isCurrent(path: string, tab: StageTab, root: string) {
  const starts = (base: string) => path === base || path.startsWith(base + "/");
  if (tab.href === root) return path === root || (tab.also ?? []).some(starts);
  return starts(tab.href) || (tab.also ?? []).some(starts);
}

/**
 * Shows a phone app inside a phone frame on a desktop browser, with an index of its
 * screens beside it. On a real phone the frame goes away and the app fills the screen.
 */
export function Stage({
  root,
  title,
  blurb,
  screens,
  tabs,
  noTabs = [],
  others,
  children,
}: {
  root: string;
  title: string;
  blurb: string;
  screens: StageScreen[];
  tabs: StageTab[];
  noTabs?: string[];
  others: StageScreen[];
  children: ReactNode;
}) {
  const path = clean(usePathname() ?? root);
  const embedded = useSyncExternalStore(noop, inFrame, () => false);

  const showTabs = !noTabs.includes(path);

  return (
    <div className="stage" data-embedded={embedded}>
      <aside className="stage__panel">
        <Link href="/" className="brand" aria-label={`${BRAND}, back to the start page`}>
          <Brand mark={32} />
        </Link>
        <div className="stage__title">
          <h1>{title}</h1>
          <p>{blurb}</p>
        </div>
        <nav className="stage__nav" aria-label={`${title} screens`}>
          <strong>Screens</strong>
          {screens.map((s) => (
            <Link key={s.href} href={s.href} aria-current={path === s.href ? "page" : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>
        <nav className="stage__nav" aria-label="Other portals">
          <strong>Other portals</strong>
          {others.map((s) => (
            <Link key={s.href} href={s.href}>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="stage__foot">
          <p>Sample data. What you do here shows up in the other two portals.</p>
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => demo.reset()}>
            Reset the demo
          </button>
        </div>
      </aside>

      <div className="stage__bar">
        <span>{BRAND} prototype</span>
        <Link href="/">All portals</Link>
      </div>

      <main className="stage__main" id="main">
        <div className="phone">
          <div className="phone__screen">
            <div className="app" key={path}>{children}</div>
            {showTabs && (
              <nav className="tabbar" aria-label="App sections">
                {tabs.map((t) => (
                  <Link key={t.href} href={t.href} aria-current={isCurrent(path, t, root) ? "page" : undefined}>
                    {t.icon}
                    {t.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
