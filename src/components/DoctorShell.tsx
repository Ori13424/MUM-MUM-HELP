"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bell, BellRing, CalendarDays, FileText, LayoutDashboard, MapPinned, MessageSquare, Search, Settings, Users } from "lucide-react";
import { useState, type ReactNode } from "react";
import { clinicAlerts, doctorProfile, otherThreads, patients, TODAY_LONG } from "@/lib/data";
import { Brand, BRAND } from "@/components/Brand";
import { useDemo } from "@/lib/store";

const GROUPS = [
  {
    label: "Clinic",
    items: [
      { href: "/doctor", label: "Today", icon: LayoutDashboard },
      { href: "/doctor/alerts", label: "Alerts", icon: BellRing },
      { href: "/doctor/appointments", label: "Appointments", icon: CalendarDays },
    ],
  },
  {
    label: "Mothers",
    items: [
      { href: "/doctor/patients", label: "All mothers", icon: Users },
      { href: "/doctor/messages", label: "Messages", icon: MessageSquare },
      { href: "/doctor/reports", label: "Reports", icon: FileText },
      { href: "/doctor/map", label: "Emergency map", icon: MapPinned },
    ],
  },
  {
    label: "Practice",
    items: [
      { href: "/doctor/analytics", label: "Caseload", icon: BarChart3 },
      { href: "/doctor/settings", label: "Settings", icon: Settings },
    ],
  },
];

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/** The doctor's website: a navigation rail, a top bar with search, and the page. */
export function DoctorShell({ children }: { children: ReactNode }) {
  const path = clean(usePathname() ?? "/doctor");
  const s = useDemo();
  const [q, setQ] = useState("");
  const current = (href: string) => (href === "/doctor" ? path === href : path === href || path.startsWith(href + "/"));

  const openAlerts = clinicAlerts.filter((a) => !s.alertsDone[a.id]).length + (s.sos.active ? 1 : 0);
  const unread = otherThreads.reduce((n, t) => n + t.unread, 0);
  const counts: Record<string, number> = { "/doctor/alerts": openAlerts, "/doctor/messages": unread, "/doctor/map": s.sos.active ? 1 : 0 };
  const term = q.trim().toLowerCase();
  const found = term ? patients.filter((p) => `${p.name} ${p.area} ${p.phone}`.toLowerCase().includes(term)) : [];

  return (
    <div className="doc">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="doc-rail">
        <Link href="/" className="doc-brand" aria-label={`${BRAND}, back to the start page`}>
          <Brand mark={40} />
          <span>Clinician workspace</span>
        </Link>
        <nav className="doc-nav" aria-label="Doctor dashboard">
          {GROUPS.map((g) => (
            <div className="doc-nav__group" key={g.label}>
              <span>{g.label}</span>
              {g.items.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} aria-current={current(href) ? "page" : undefined}>
                  <Icon size={18} aria-hidden="true" />
                  {label}
                  {counts[href] ? (
                    <span className={`count${href !== "/doctor/messages" ? " count--hot" : ""}`} aria-label={`${counts[href]} open`}>
                      {counts[href]}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <Link href="/doctor/settings" className="doc-me">
          <span className="avatar" aria-hidden="true">
            {doctorProfile.initials}
          </span>
          <div>
            <b>{doctorProfile.name}</b>
            <span>{doctorProfile.place}</span>
          </div>
        </Link>
      </aside>

      <div className="doc-body">
        <header className="doc-top">
          <div className="search" role="search">
            <Search size={18} aria-hidden="true" />
            <input className="input" type="search" aria-label="Find a mother by name, area or phone" placeholder="Find a mother by name, area or phone" value={q} onChange={(e) => setQ(e.target.value)} />
            {term && (
              <ul className="search__list">
                {found.length === 0 && (
                  <li>
                    <span>No mother matches &ldquo;{q}&rdquo;.</span>
                  </li>
                )}
                {found.map((p) => (
                  <li key={p.id}>
                    <Link href={`/doctor/patients/${p.id}`} onClick={() => setQ("")}>
                      <span>
                        {p.name}, week {p.week}
                      </span>
                      <span className="muted">{p.area}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="doc-top__end">
            <span className="doc-top__date">{TODAY_LONG}</span>
            <Link href="/doctor/alerts" className="bell" aria-label={`${openAlerts} open alerts`}>
              <Bell size={18} aria-hidden="true" />
              {openAlerts > 0 && <i>{openAlerts}</i>}
            </Link>
            <Link href="/doctor/reports" className="btn">
              Write a prescription
            </Link>
          </div>
        </header>
        <main className="doc-main" id="main">
          {children}
        </main>
      </div>
    </div>
  );
}
