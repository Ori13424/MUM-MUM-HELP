"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Baby, Check, Droplet, Eye, MapPin, MessageCircle, Phone, Siren, Thermometer, Waves, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { AppHead } from "@/components/AppBits";
import { dangerSigns, facility, family, HOTLINE, mother, myDoctor } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const MiniMap = dynamic(() => import("@/components/MiniMap"), { ssr: false, loading: () => <p className="small">Loading the map…</p> });

const COUNT_FROM = 5;
const SIGN_ICONS = [Droplet, Eye, Zap, Baby, Waves, Thermometer];
const WAIT = ["Sit or lie on your left side.", "Keep your phone in your hand and the door unlocked.", "Have your health card and reports ready."];
const R = 88;
const C = 2 * Math.PI * R;

const initials = (n: string) =>
  n
    .replace("Dr. ", "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default function Sos() {
  const s = useDemo();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (count === null) return;
    if (count === 0) {
      demo.triggerSos();
      setCount(null);
      return;
    }
    const t = window.setTimeout(() => setCount((c) => (c === null ? null : c - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [count]);

  const notified = [
    ...family.filter((f) => f.alerts).map((f) => ({ who: f.name, first: f.name.split(" ")[0], how: `${f.relation}, in ${f.place}`, phone: f.phone })),
    { who: myDoctor.name, first: "Dr. Farhana", how: myDoctor.place, phone: HOTLINE },
  ];

  if (s.sos.active) {
    return (
      <>
        <AppHead title="Help is on the way" sub={`SOS sent at ${s.sos.at}`} back="/mother" />
        <div className="app__scroll">
          <section className="alert sos-live" aria-live="assertive">
            <div className="sos-live__top">
              <span className="sos-live__icon" aria-hidden="true">
                <Siren size={24} />
              </span>
              <div>
                <h2>Stay where you are if you can</h2>
                <p>Your family and your doctor have your location and your health record.</p>
              </div>
            </div>
            <a href={`tel:${HOTLINE}`} className="btn btn--quiet">
              <Phone size={18} aria-hidden="true" /> Call {HOTLINE}, the health hotline
            </a>
          </section>

          <section className="card" aria-labelledby="told-h">
            <h2 id="told-h">Who has been told</h2>
            {notified.map((n) => {
              const seen = s.sosAck.includes(n.first);
              return (
                <div className="person" key={n.who}>
                  <span className="avatar" aria-hidden="true">
                    {initials(n.who)}
                  </span>
                  <div>
                    <b>{n.who}</b>
                    <span>
                      {n.how}. Told at <span className="mono">{s.sos.at}</span>
                    </span>
                  </div>
                  <span className={seen ? "chip chip--ok" : "chip"}>
                    {seen && <Check size={14} aria-hidden="true" />} {seen ? "Seen" : "Sent"}
                  </span>
                </div>
              );
            })}
          </section>

          <section className="stack" aria-labelledby="where-h">
            <h2 id="where-h">Your location, shared live</h2>
            <div className="minimap">
              <MiniMap sos />
            </div>
            <p className="label">
              <MapPin size={16} aria-hidden="true" /> {mother.address}
            </p>
            <p className="small">Nearest care: {facility.name}, 1.2 km away.</p>
          </section>

          <section className="card" aria-labelledby="wait-h">
            <h2 id="wait-h">While you wait</h2>
            <ol className="sos-steps">
              {WAIT.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ol>
          </section>
        </div>
        <div className="app-foot">
          <button type="button" className="btn btn--quiet" onClick={() => demo.clearSos()}>
            I am safe now, end the SOS
          </button>
        </div>
      </>
    );
  }

  if (count !== null) {
    return (
      <div className="sos-count" aria-live="assertive">
        <div className="sos-count__body">
          <h1>Sending SOS</h1>
          <div className="sos-dial" role="timer" aria-label={`${count} seconds left`}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle className="sos-dial__track" cx="100" cy="100" r={R} />
              <circle className="sos-dial__val" cx="100" cy="100" r={R} strokeDasharray={`${(C * count) / COUNT_FROM} ${C}`} transform="rotate(-90 100 100)" />
            </svg>
            <b>{count}</b>
          </div>
          <p>
            Telling {notified.length} people in {count} {count === 1 ? "second" : "seconds"}
          </p>
          <ul className="sos-faces" aria-label="People who will be told">
            {notified.map((n) => (
              <li key={n.who}>
                <span className="avatar" aria-hidden="true">
                  {initials(n.who)}
                </span>
                {n.first}
              </li>
            ))}
          </ul>
        </div>
        <button type="button" className="btn btn--light" onClick={() => setCount(null)}>
          Cancel, I pressed by mistake
        </button>
      </div>
    );
  }

  return (
    <>
      <AppHead title="Emergency" sub="One press tells everyone" back="/mother" />
      <div className="app__scroll">
        <section className="sos-hero" aria-labelledby="sos-h">
          <div className="sos-halo">
            <button type="button" className="kick kick--sos" onClick={() => setCount(COUNT_FROM)}>
              <Siren size={30} aria-hidden="true" />
              SOS
            </button>
          </div>
          <h2 id="sos-h">Press for help</h2>
          <p className="small">A {COUNT_FROM} second countdown you can cancel, then your location goes to:</p>
          <ul className="sos-faces sos-faces--ink" aria-label="People who will be told">
            {notified.map((n) => (
              <li key={n.who}>
                <span className="avatar" aria-hidden="true">
                  {initials(n.who)}
                </span>
                {n.first}
              </li>
            ))}
          </ul>
        </section>

        <section className="stack" aria-labelledby="signs-h">
          <h2 id="signs-h">Press it for any of these</h2>
          <ul className="sos-signs">
            {dangerSigns.map((d, i) => {
              const Icon = SIGN_ICONS[i % SIGN_ICONS.length];
              return (
                <li key={d}>
                  <Icon size={20} aria-hidden="true" />
                  {d}
                </li>
              );
            })}
          </ul>
        </section>

        <ul className="rows">
          <li>
            <a href={`tel:${HOTLINE}`} className="row">
              <Phone size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Call {HOTLINE}</b>
                <span>The national health hotline, any hour</span>
              </span>
            </a>
          </li>
          <li>
            <Link href="/mother/messages" className="row">
              <MessageCircle size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Not urgent? Message your doctor</b>
                <span>{myDoctor.name} usually answers within the hour</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
