"use client";

import { Check, Phone } from "lucide-react";
import { Bar } from "@/components/AppBits";
import { birthPlan, donors } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

/** The shared birth plan. The same list in her app and the family app; either side can tick an item. */
export function BirthPlan({ intro }: { intro: string }) {
  const s = useDemo();
  const done = birthPlan.filter((i) => s.plan[i.id]).length;
  return (
    <>
      <section className="tray tray--sand" aria-labelledby="bp-h">
        <div className="tray__top">
          <h2 id="bp-h">
            {done} of {birthPlan.length} ready
          </h2>
          <span className="chip chip--plum">Needed by week 36</span>
        </div>
        <Bar value={done} max={birthPlan.length} label="Birth plan items ready" />
        <p className="small">{intro}</p>
      </section>

      <ul className="rows">
        {birthPlan.map((i) => (
          <li key={i.id}>
            <div className="row">
              <button type="button" className="tick" aria-pressed={!!s.plan[i.id]} aria-label={`${i.title}: ${s.plan[i.id] ? "ready" : "not ready"}`} onClick={() => demo.togglePlan(i.id)}>
                <Check size={20} aria-hidden="true" />
              </button>
              <span className="row__main">
                <b>{i.title}</b>
                <span>{i.detail}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>

      <section className="stack" aria-labelledby="bp-donors">
        <h2 id="bp-donors">Blood donors</h2>
        <ul className="rows">
          {donors.map((d) => (
            <li key={d.name}>
              <a href={`tel:${d.phone.replace(/\s/g, "")}`} className="row">
                <Phone size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>{d.name}</b>
                  <span>
                    {d.relation}, group {d.group}
                  </span>
                </span>
                <span className="row__end">{d.ready ? <span className="chip chip--ok">Agreed</span> : <span className="chip chip--watch">Ask</span>}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
