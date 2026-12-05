"use client";

import Link from "next/link";
import { Check, ChevronRight, ClipboardCheck, ClipboardList, FileText, HeartPulse, MapPin, MessageCircle, Pill, Search } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { ancVisits, birthPlan, doctors, nextAppointment, reports } from "@/lib/data";
import { medsTakenCount, useDemo } from "@/lib/store";

export default function Care() {
  const s = useDemo();
  const done = ancVisits.filter((v) => v.state === "done").length;
  const booked = s.booking ? doctors.find((d) => d.id === s.booking?.doctorId) : null;
  const [, day, month] = nextAppointment.date.split(" ");
  const taken = medsTakenCount(s, ["iron", "calcium"]);
  const planReady = birthPlan.filter((i) => s.plan[i.id]).length;

  const tiles = [
    { href: "/mother/care/medicine", icon: Pill, title: "Medicine", sub: `${taken} of 2 taken today`, tint: "var(--tint-peach)", chip: "" },
    { href: "/mother/health", icon: HeartPulse, title: "Health log", sub: s.symptoms.length ? s.symptoms.join(", ") : "Mood, symptoms, readings", tint: "var(--tint-blush)", chip: "" },
    { href: "/mother/care/reports", icon: FileText, title: "My reports", sub: `${reports.length + s.sent.length} documents`, tint: "var(--tint-sky)", chip: s.sent.length ? "New" : "" },
    { href: "/mother/care/checkup", icon: ClipboardList, title: "Last check up", sub: "21 Nov, all readings", tint: "var(--tint-sage)", chip: "" },
    { href: "/mother/plan", icon: ClipboardCheck, title: "Birth plan", sub: `${planReady} of ${birthPlan.length} ready`, tint: "var(--tint-sand)", chip: "" },
    { href: "/mother/care/doctors", icon: Search, title: "Find a doctor", sub: `${doctors.length} near Savar`, tint: "var(--tint-sky)", chip: "" },
  ];

  return (
    <>
      <AppHead title="Care centre" sub="Visits, medicine and reports" sos />
      <div className="app__scroll">
        <section className="hero-card" aria-labelledby="next-h">
          <div className="hero-card__top">
            <div className="datebox" aria-hidden="true">
              <b>{day}</b>
              <span>{month}</span>
            </div>
            <div>
              <h2 id="next-h">{nextAppointment.title}</h2>
              <p>
                {nextAppointment.date}, <span className="mono">{nextAppointment.time}</span>
              </p>
            </div>
          </div>
          <dl className="hero-card__stats">
            <div>
              <dt>In</dt>
              <dd>{nextAppointment.inDays} days</dd>
            </div>
            <div>
              <dt>With</dt>
              <dd>Dr. Farhana</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>Savar UHC</dd>
            </div>
          </dl>
        </section>

        {booked && s.booking && (
          <section className="card" aria-labelledby="booked-h">
            <div className="between">
              <h2 id="booked-h">Extra visit booked</h2>
              <span className="chip chip--ok">Booked</span>
            </div>
            <p>
              {booked.name}, <span className="mono">{s.booking.slot}</span>
            </p>
            <p className="label">
              <MapPin size={16} aria-hidden="true" /> {booked.place}
            </p>
          </section>
        )}

        <section className="card" aria-labelledby="anc-h">
          <div className="between">
            <h2 id="anc-h">Your four visits</h2>
            <Link href="/mother/care/anc" className="label">
              {done} of {ancVisits.length} done <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ol className="v4">
            {ancVisits.map((v) => (
              <li key={v.n} data-state={v.state}>
                <i aria-hidden="true">{v.state === "done" ? <Check size={16} /> : v.n}</i>
                <span>
                  Week {v.week}
                  <span className="sr-only">, {v.state === "done" ? "done" : v.state === "next" ? "next" : "later"}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <Link href="/mother/messages" className="card person">
          <span className="avatar" aria-hidden="true">
            FR
          </span>
          <div>
            <b>Dr. Farhana Rahman</b>
            <span>Message your doctor</span>
          </div>
          <MessageCircle size={20} aria-hidden="true" />
        </Link>

        <div className="sect">
          <h2>Your care</h2>
        </div>
        <div className="tiles">
          {tiles.map(({ href, icon: Icon, title, sub, tint, chip }) => (
            <Link key={href} href={href} className="tile">
              <i style={{ ["--t" as string]: tint }} aria-hidden="true">
                <Icon size={20} />
              </i>
              <b>{title}</b>
              <span>{sub}</span>
              {chip && <span className="chip chip--watch">{chip}</span>}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
