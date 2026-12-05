"use client";

import { Check, MapPin } from "lucide-react";
import { AppHead, Bar, Switch } from "@/components/AppBits";
import { ancVisits, lastCheckup, medicines, mother, myDoctor, nextAppointment } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function FamilyCare() {
  const s = useDemo();
  const done = ancVisits.filter((v) => v.state === "done").length;

  return (
    <>
      <AppHead title="Visits and medicine" sub={`${mother.first}'s care with ${myDoctor.name}`} />
      <div className="app__scroll">
        <section className="tray tray--sand" aria-labelledby="fc-next">
          <div className="tray__top">
            <span className="label">Next visit</span>
            <span className="chip chip--plum">In {nextAppointment.inDays} days</span>
          </div>
          <h2 id="fc-next">{nextAppointment.title}</h2>
          <p className="mono">
            {nextAppointment.date}, {nextAppointment.time}
          </p>
          <p className="label">
            <MapPin size={16} aria-hidden="true" /> {nextAppointment.place}
          </p>
          <div className="between">
            <span className="small">{s.accompany ? "She has been told you will join by video call." : "Join this visit by video call"}</span>
            <Switch on={s.accompany} onChange={() => demo.setAccompany(!s.accompany)} label="Join the visit by video call" />
          </div>
        </section>

        <section className="card" aria-labelledby="fc-anc">
          <div className="between">
            <h2 id="fc-anc">Antenatal visits</h2>
            <span className="mono">
              {done} of {ancVisits.length}
            </span>
          </div>
          <Bar value={done} max={ancVisits.length} label="Antenatal visits done" />
          <p className="small">
            Last visit {lastCheckup.date}: blood pressure <span className="mono">118/76</span>, haemoglobin a little low, scan normal.
          </p>
        </section>

        {s.sent.length > 0 && (
          <section className="stack" aria-labelledby="fc-new">
            <h2 id="fc-new">New from the doctor</h2>
            <ul className="rows">
              {s.sent.map((d) => (
                <li key={d.id}>
                  <div className="row">
                    <span className="row__main">
                      <b>{d.title}</b>
                      <span>{d.lines.map((l) => l.label).join(", ")}</span>
                    </span>
                    <span className="row__end mono">{d.at}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="stack" aria-labelledby="fc-med">
          <h2 id="fc-med">Her medicine</h2>
          <ul className="rows">
            {medicines.map((m) => (
              <li key={m.id}>
                <div className="row">
                  <span className="row__main">
                    <b>{m.name}</b>
                    <span>
                      <span className="mono">{m.dose}</span>, {m.when.toLowerCase()}
                    </span>
                  </span>
                  <span className="row__end">
                    {s.meds[m.id] ? (
                      <span className="chip chip--ok">
                        <Check size={14} aria-hidden="true" /> Taken
                      </span>
                    ) : m.id === "vitd" ? (
                      <span className="chip">Fridays</span>
                    ) : (
                      <span className="chip">Not yet</span>
                    )}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
