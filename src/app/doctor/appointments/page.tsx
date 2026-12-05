"use client";

import Link from "next/link";
import { useState } from "react";
import { RiskChip } from "@/components/AppBits";
import { appointments, patientById, type Appointment } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const DAYS: Appointment["day"][] = ["Today", "Tomorrow", "Mon 7 Dec"];
const stateChip = { Seen: "chip chip--ok", Waiting: "chip chip--watch", Booked: "chip", Missed: "chip chip--high" } as const;

export default function Appointments() {
  const [day, setDay] = useState<Appointment["day"]>("Today");
  const s = useDemo();
  const list = appointments.filter((a) => a.day === day);

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Appointments</h1>
          <p>
            {appointments.length} visits over the next three clinic days
          </p>
        </div>
      </div>

      <section className="panel">
        <div className="tabs" role="tablist" aria-label="Clinic day">
          {DAYS.map((d) => (
            <button key={d} type="button" role="tab" aria-selected={day === d} onClick={() => setDay(d)}>
              {d} ({appointments.filter((a) => a.day === d).length})
            </button>
          ))}
        </div>
        <div className="tbl-wrap" role="tabpanel">
          <table className="tbl">
            <thead>
              <tr>
                <th>Time</th>
                <th>Mother</th>
                <th>Week</th>
                <th>Visit</th>
                <th>Risk</th>
                <th>Status</th>
                <th>
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => {
                const p = patientById(a.patientId);
                if (!p) return null;
                const st = (s.visits[a.id] ?? a.state) as Appointment["state"];
                return (
                  <tr key={a.id}>
                    <td className="mono">{a.time}</td>
                    <td>
                      <Link href={`/doctor/patients/${p.id}`}>{p.name}</Link>
                      <span className="sub">
                        {p.age} years, {p.area}
                      </span>
                    </td>
                    <td className="mono">{p.week}</td>
                    <td>{a.type}</td>
                    <td>
                      <RiskChip risk={p.risk} />
                    </td>
                    <td>
                      <span className={stateChip[st]}>{st}</span>
                    </td>
                    <td className="end">
                      {st === "Seen" ? (
                        <Link href={`/doctor/patients/${p.id}`} className="textlink">
                          Open record
                        </Link>
                      ) : st === "Missed" ? (
                        <Link href={`/doctor/messages?to=${p.id}`} className="btn btn--quiet">
                          Message her
                        </Link>
                      ) : (
                        <button type="button" className="btn btn--quiet" onClick={() => demo.setVisit(a.id, "Seen")}>
                          Mark as seen
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
