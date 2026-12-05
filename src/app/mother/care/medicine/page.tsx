"use client";

import Link from "next/link";
import { Check, ScanText, X } from "lucide-react";
import { AppHead, Bar } from "@/components/AppBits";
import { medicines } from "@/lib/data";
import { demo, medsTakenCount, useDemo } from "@/lib/store";

const dueToday = ["iron", "calcium"];

export default function Medicine() {
  const s = useDemo();
  const due = [...dueToday, ...s.rxMeds.map((m) => m.id)];
  const taken = medsTakenCount(s, due);
  const today = medicines.filter((m) => dueToday.includes(m.id));
  const other = medicines.filter((m) => !dueToday.includes(m.id));

  return (
    <>
      <AppHead title="Medicine" sub="Tick each one when you take it" back="/mother/care" sos />
      <div className="app__scroll">
        <section className="tray tray--sage" aria-labelledby="m-h">
          <span className="label" id="m-h">
            Today
          </span>
          <p className="fig" aria-live="polite">
            {taken}
            <small>of {due.length} taken</small>
          </p>
          <Bar value={taken} max={due.length} label="Medicines taken today" />
        </section>

        <ul className="rows">
          {today.map((m) => (
            <li key={m.id}>
              <div className="row">
                <span className="row__main">
                  <b>{m.name}</b>
                  <span>
                    <span className="mono">{m.dose}</span>, {m.when.toLowerCase()}, <span className="mono">{m.time}</span>
                  </span>
                  <span>
                    {m.purpose}. {m.left}.
                  </span>
                </span>
                <button type="button" className="tick" aria-pressed={!!s.meds[m.id]} aria-label={`${m.name} taken`} onClick={() => demo.toggleMed(m.id)}>
                  <Check size={22} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {s.rxMeds.length > 0 && (
          <section className="stack" aria-labelledby="rx-h">
            <h2 id="rx-h">Added from your reports</h2>
            <ul className="rows">
              {s.rxMeds.map((m) => (
                <li key={m.id}>
                  <div className="row">
                    <span className="row__main">
                      <b>{m.name}</b>
                      <span>
                        <span className="mono">{m.dose}</span>, {m.when.toLowerCase()}
                        {m.time && (
                          <>
                            , <span className="mono">{m.time}</span>
                          </>
                        )}
                      </span>
                      <span>{m.duration}</span>
                    </span>
                    <button type="button" className="iconbtn" aria-label={`Remove ${m.name}`} onClick={() => demo.removeRxMed(m.id)}>
                      <X size={18} aria-hidden="true" />
                    </button>
                    <button type="button" className="tick" aria-pressed={!!s.meds[m.id]} aria-label={`${m.name} taken`} onClick={() => demo.toggleMed(m.id)}>
                      <Check size={22} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link href="/mother/care/reports" className="btn btn--quiet">
          <ScanText size={18} aria-hidden="true" /> Add medicine from a prescription
        </Link>

        <section className="stack" aria-labelledby="o-h">
          <h2 id="o-h">Not due today</h2>
          <ul className="rows">
            {other.map((m) => (
              <li key={m.id}>
                <div className="row">
                  <span className="row__main">
                    <b>{m.name}</b>
                    <span>
                      <span className="mono">{m.dose}</span>, {m.when.toLowerCase()}
                    </span>
                    <span>{m.left}.</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <p className="small">Prescribed by Dr. Farhana Rahman on 21 Nov 2026. Your family and your doctor can see what you have ticked.</p>
      </div>
    </>
  );
}
