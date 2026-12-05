"use client";

import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { family, HOTLINE, mother, viewer } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const past = [
  { when: "Fri 4 Dec, 21:10", title: "Fewer kicks than usual", body: "9 movements in 58 minutes. Her doctor messaged her the next morning.", chip: "chip chip--watch", label: "Watch" },
  { when: "Wed 2 Dec, 22:00", title: "Calcium not taken", body: "One of two medicines was missed.", chip: "chip", label: "Missed" },
  { when: "Sat 21 Nov, 11:40", title: "Second antenatal visit done", body: "Scan normal. Haemoglobin a little low, iron continued.", chip: "chip chip--ok", label: "Visit" },
];

export default function FamilyAlerts() {
  const s = useDemo();
  const me = viewer.name.split(" ")[0];
  const seen = s.sosAck.includes(me);
  return (
    <>
      <AppHead title="Alerts" sub="What the app has told you" back="/family" />
      <div className="app__scroll">
        {s.sos.active && (
          <section className="alert" aria-live="assertive">
            <h2>
              SOS, today at <span className="mono">{s.sos.at}</span>
            </h2>
            <p>
              {mother.first} asked for help. Her location is {mother.address}.
            </p>
            <a href={`tel:${mother.phone.replace(/\s/g, "")}`} className="btn btn--quiet">
              <Phone size={18} aria-hidden="true" /> Call {mother.first}
            </a>
            <a href={`tel:${HOTLINE}`} className="btn btn--quiet">
              <Phone size={18} aria-hidden="true" /> Call {HOTLINE}
            </a>
            <Link href="/family/location" className="btn btn--quiet">
              <MapPin size={18} aria-hidden="true" /> See where she is
            </Link>
            <button type="button" className="btn btn--quiet" onClick={() => demo.ackSos(me)} disabled={seen}>
              <Check size={18} aria-hidden="true" /> {seen ? "She knows you have seen it" : "Tell her I have seen it"}
            </button>
          </section>
        )}

        {!s.sos.active && (
          <div className="card">
            <h2>No emergency</h2>
            <p className="small">If {mother.first} presses SOS, this phone rings and her location appears here.</p>
          </div>
        )}

        <section className="stack" aria-labelledby="fa-past">
          <h2 id="fa-past">Earlier</h2>
          <ul className="rows">
            {past.map((p) => (
              <li key={p.when}>
                <div className="row">
                  <span className="row__main">
                    <b>{p.title}</b>
                    <span className="mono">{p.when}</span>
                    <span>{p.body}</span>
                  </span>
                  <span className="row__end">
                    <span className={p.chip}>{p.label}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="stack" aria-labelledby="fa-who">
          <h2 id="fa-who">Who else is told</h2>
          <ul className="rows">
            {family.map((f) => (
              <li key={f.id}>
                <div className="row">
                  <span className="row__main">
                    <b>
                      {f.name}
                      {f.id === viewer.id ? " (you)" : ""}
                    </b>
                    <span>
                      {f.relation}, in {f.place}
                    </span>
                  </span>
                  <span className="row__end">{f.alerts ? <span className="chip chip--plum">SOS alerts</span> : <span className="chip">Updates only</span>}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
