"use client";

import Link from "next/link";
import { Bar, RiskChip } from "@/components/AppBits";
import { ancDone, logFor, patients } from "@/lib/data";
import { useDemo } from "@/lib/store";

function Meter({ label, value, max, text, tone }: { label: string; value: number; max: number; text: string; tone?: "high" | "watch" | "ok" }) {
  return (
    <div className={`meter${tone ? ` meter--${tone}` : ""}`}>
      <span>{label}</span>
      <Bar value={value} max={max} label={`${label}: ${text}`} />
      <b>{text}</b>
    </div>
  );
}

/** The caseload at a glance, counted from the same sample mothers the rest of the dashboard shows. */
export default function Caseload() {
  const s = useDemo();
  const n = patients.length;
  const riskOf = (id: string, base: "high" | "watch" | "normal") => s.risk[id] ?? base;
  const count = (r: string) => patients.filter((p) => riskOf(p.id, p.risk) === r).length;
  const tri = [
    { label: "First, to week 13", n: patients.filter((p) => p.week <= 13).length },
    { label: "Second, weeks 14 to 27", n: patients.filter((p) => p.week > 13 && p.week <= 27).length },
    { label: "Third, week 28 on", n: patients.filter((p) => p.week > 27).length },
  ];
  const adherence = patients.map((p) => {
    const log = logFor(p);
    const due = log.reduce((t, d) => t + d.medsDue, 0);
    const taken = log.reduce((t, d) => t + d.medsTaken, 0);
    return { p, pct: Math.round((taken / due) * 100) };
  });
  const dueSoon = patients.filter((p) => p.week >= 36).sort((a, b) => b.week - a.week);

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Caseload</h1>
          <p>{n} mothers in your care. Counted from their records over the last six days.</p>
        </div>
      </div>

      <div className="cols cols--even">
        <section className="panel" aria-labelledby="c-risk">
          <div className="panel__head">
            <h2 id="c-risk">By risk</h2>
            <p>Your own changes included</p>
          </div>
          <div className="panel__body meters">
            <Meter label="High risk" value={count("high")} max={n} text={`${count("high")} of ${n}`} tone="high" />
            <Meter label="Watch" value={count("watch")} max={n} text={`${count("watch")} of ${n}`} tone="watch" />
            <Meter label="Normal" value={count("normal")} max={n} text={`${count("normal")} of ${n}`} tone="ok" />
          </div>
        </section>

        <section className="panel" aria-labelledby="c-tri">
          <div className="panel__head">
            <h2 id="c-tri">By trimester</h2>
          </div>
          <div className="panel__body meters">
            {tri.map((t) => (
              <Meter key={t.label} label={t.label} value={t.n} max={n} text={`${t.n} of ${n}`} />
            ))}
          </div>
        </section>
      </div>

      <div className="cols cols--even">
        <section className="panel" aria-labelledby="c-anc">
          <div className="panel__head">
            <h2 id="c-anc">Antenatal visits completed</h2>
            <p>Out of four</p>
          </div>
          <div className="panel__body meters">
            {patients.map((p) => (
              <Meter key={p.id} label={p.name} value={ancDone[p.id] ?? 0} max={4} text={`${ancDone[p.id] ?? 0} of 4`} tone={(ancDone[p.id] ?? 0) < 2 && p.week > 26 ? "watch" : undefined} />
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="c-med">
          <div className="panel__head">
            <h2 id="c-med">Medicine taken, last six days</h2>
            <p>From what each mother ticked</p>
          </div>
          <div className="panel__body meters">
            {adherence.map(({ p, pct }) => (
              <Meter key={p.id} label={p.name} value={pct} max={100} text={`${pct}%`} tone={pct < 70 ? "watch" : undefined} />
            ))}
          </div>
        </section>
      </div>

      <section className="panel" aria-labelledby="c-due">
        <div className="panel__head">
          <h2 id="c-due">Due within four weeks</h2>
          <p>Week 36 and later</p>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Mother</th>
                <th>Week</th>
                <th>Due date</th>
                <th>Risk</th>
                <th>Blood group</th>
                <th>Area</th>
              </tr>
            </thead>
            <tbody>
              {dueSoon.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link href={`/doctor/patients/${p.id}`}>{p.name}</Link>
                  </td>
                  <td className="mono">{p.week}</td>
                  <td className="mono">{p.dueDate}</td>
                  <td>
                    <RiskChip risk={riskOf(p.id, p.risk)} />
                  </td>
                  <td>{p.bloodGroup}</td>
                  <td>{p.area}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
