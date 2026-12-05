"use client";

import { AppHead } from "@/components/AppBits";
import { mother, nusratLog, TODAY } from "@/lib/data";
import { medsTakenCount, useDemo } from "@/lib/store";

export default function FamilyActivity() {
  const s = useDemo();
  const today = {
    day: `${TODAY}, today`,
    kicks: s.kicks,
    water: s.water,
    medsTaken: medsTakenCount(s, ["iron", "calcium"]),
    medsDue: 2,
    bp: "118/76",
    note: s.sos.active ? `Pressed SOS at ${s.sos.at}` : "Day still going",
    live: true,
  };
  const days = [today, ...[...nusratLog].reverse().map((d) => ({ ...d, live: false }))];

  return (
    <>
      <AppHead title="Her week" sub={`What ${mother.first} logged, day by day`} />
      <div className="app__scroll">
        {days.map((d) => (
          <section key={d.day} className={d.live ? "tray" : "card"} aria-label={d.day}>
            <div className="between">
              <h2>{d.day}</h2>
              {d.live ? <span className="chip chip--plum">Live</span> : d.kicks < 10 || d.medsTaken < d.medsDue ? <span className="chip chip--watch">Check</span> : <span className="chip chip--ok">Good day</span>}
            </div>
            <dl className="facts">
              <div>
                <dt>Kicks</dt>
                <dd className="mono">{d.kicks}</dd>
              </div>
              <div>
                <dt>Water</dt>
                <dd className="mono">{d.water} glasses</dd>
              </div>
              <div>
                <dt>Medicine</dt>
                <dd className="mono">
                  {d.medsTaken} of {d.medsDue}
                </dd>
              </div>
              <div>
                <dt>Blood pressure</dt>
                <dd className="mono">{d.bp}</dd>
              </div>
            </dl>
            <p className="small">{d.note}</p>
          </section>
        ))}
      </div>
    </>
  );
}
