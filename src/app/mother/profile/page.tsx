"use client";

import Link from "next/link";
import { Bell, ChevronRight, ClipboardCheck, EyeOff, Settings, Users } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { family, mother, myDoctor } from "@/lib/data";
import { demo } from "@/lib/store";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

const LINKS = [
  { href: "/mother/family", icon: Users, title: "Family and sharing", sub: "Who sees your day, and what" },
  { href: "/mother/community", icon: EyeOff, title: "Mothers circle", sub: "Ask and share, anonymously" },
  { href: "/mother/plan", icon: ClipboardCheck, title: "Birth plan", sub: "Hospital, transport, blood donors" },
  { href: "/mother/notifications", icon: Bell, title: "Notifications", sub: "Reminders and news" },
  { href: "/mother/settings", icon: Settings, title: "Settings", sub: "Language, reminders, privacy" },
];

export default function Profile() {
  return (
    <>
      <AppHead title="Profile" sub="Your details and your people" sos />
      <div className="app__scroll">
        <section className="hero-card" aria-labelledby="me-h">
          <div className="person">
            <span className="avatar avatar--lg" aria-hidden="true">
              {initials(mother.name)}
            </span>
            <div>
              <h2 id="me-h">{mother.name}</h2>
              <span>
                {mother.age} years, {mother.area}
              </span>
            </div>
          </div>
          <dl className="hero-card__stats">
            <div>
              <dt>Week</dt>
              <dd>{mother.week}</dd>
            </div>
            <div>
              <dt>Due</dt>
              <dd>{mother.dueDate}</dd>
            </div>
            <div>
              <dt>Blood</dt>
              <dd>{mother.bloodGroup}</dd>
            </div>
          </dl>
        </section>

        <ul className="rows">
          {LINKS.map(({ href, icon: Icon, title, sub }) => (
            <li key={href}>
              <Link href={href} className="row">
                <Icon size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>{title}</b>
                  <span>{sub}</span>
                </span>
                <span className="row__end">
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="card" aria-labelledby="p1">
          <h2 id="p1">About you</h2>
          <dl className="facts">
            <div>
              <dt>Phone</dt>
              <dd className="mono">{mother.phone}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{mother.address}</dd>
            </div>
            <div>
              <dt>Height</dt>
              <dd>{mother.heightCm} cm</dd>
            </div>
            <div>
              <dt>First pregnancy</dt>
              <dd>{mother.firstPregnancy ? "Yes" : "No"}</dd>
            </div>
          </dl>
        </section>

        <section className="card" aria-labelledby="p3">
          <h2 id="p3">Health record</h2>
          <dl className="facts">
            <div>
              <dt>Conditions</dt>
              <dd className="tags">
                {mother.conditions.map((c) => (
                  <span key={c} className="chip chip--watch">
                    {c}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Allergies</dt>
              <dd className="tags">
                {mother.allergies.map((a) => (
                  <span key={a} className="chip chip--high">
                    {a}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Weight before pregnancy</dt>
              <dd>{mother.prePregnancyKg} kg</dd>
            </div>
          </dl>
        </section>

        <section className="card" aria-labelledby="p2">
          <h2 id="p2">Your doctor</h2>
          <Link href="/mother/messages" className="person">
            <span className="avatar" aria-hidden="true">
              FR
            </span>
            <div>
              <b>{myDoctor.name}</b>
              <span>
                {myDoctor.title}, {myDoctor.place}
              </span>
            </div>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section className="card" aria-labelledby="p4">
          <div className="between">
            <h2 id="p4">Your people</h2>
            <Link href="/mother/family" className="label">
              Manage <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {family.map((f) => (
            <div className="person" key={f.id}>
              <span className="avatar" aria-hidden="true">
                {initials(f.name)}
              </span>
              <div>
                <b>{f.name}</b>
                <span>
                  {f.relation}, in {f.place}
                </span>
              </div>
              {f.alerts ? <span className="chip chip--plum">SOS alerts</span> : <span className="chip">Updates</span>}
            </div>
          ))}
          <p className="small">They never see your messages with the doctor.</p>
        </section>

        <div className="stack">
          <Link href="/mother/onboarding" className="btn btn--quiet">
            Go through set up again
          </Link>
          <button type="button" className="btn btn--quiet" onClick={() => demo.reset()}>
            Reset the demo data
          </button>
        </div>
      </div>
    </>
  );
}
