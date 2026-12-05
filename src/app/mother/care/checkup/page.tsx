import Link from "next/link";
import { AppHead } from "@/components/AppBits";
import { lastCheckup } from "@/lib/data";

export default function Checkup() {
  const c = lastCheckup;
  return (
    <>
      <AppHead title="Last check up" sub={`${c.date}, week ${c.week}`} back="/mother/care" sos />
      <div className="app__scroll">
        <section className="tray tray--sand" aria-labelledby="c-h">
          <h2 id="c-h">{c.title}</h2>
          <p className="small">
            {c.doctor}, {c.place}
          </p>
        </section>

        <section className="stack" aria-labelledby="r-h">
          <h2 id="r-h">Your readings</h2>
          <ul className="rows">
            {c.readings.map((r) => (
              <li key={r.label}>
                <div className="row">
                  <span className="row__main">
                    <b>{r.label}</b>
                    <span>{r.note}</span>
                  </span>
                  <span className="row__end">
                    <span className="mono">
                      {r.value} {r.unit}
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="a-h">
          <h2 id="a-h">What the doctor asked you to do</h2>
          <ul className="bullets">
            {c.advice.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <Link href="/mother/care/reports" className="btn btn--quiet">
          See the reports from this visit
        </Link>
      </div>
    </>
  );
}
