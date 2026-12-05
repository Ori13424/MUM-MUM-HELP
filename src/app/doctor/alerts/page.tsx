"use client";

import Link from "next/link";
import { useState } from "react";
import { RiskChip } from "@/components/AppBits";
import { clinicAlerts, mother, patientById, redFlagSymptoms, type ClinicAlert } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

/** The triage feed: everything the apps flagged, most urgent first, until the doctor deals with it. */
export default function Alerts() {
  const s = useDemo();
  const [view, setView] = useState<"open" | "done">("open");

  const live: ClinicAlert[] = [];
  if (s.sos.active) live.push({ id: "sos", patientId: "nusrat", kind: "SOS", text: `Pressed SOS at ${s.sos.at}. ${mother.address}`, at: `Today, ${s.sos.at}`, level: "high" });
  const flags = s.symptoms.filter((x) => redFlagSymptoms.includes(x));
  if (flags.length) live.push({ id: "sym", patientId: "nusrat", kind: "Symptoms", text: `Logged today: ${s.symptoms.join(", ").toLowerCase()}`, at: "Today, from her phone", level: flags.length > 1 ? "high" : "watch" });

  const all = [...live, ...clinicAlerts];
  const order = { high: 0, watch: 1, normal: 2 };
  const list = all.filter((a) => (view === "done" ? s.alertsDone[a.id] : !s.alertsDone[a.id])).sort((a, b) => order[a.level] - order[b.level]);
  const openCount = all.filter((a) => !s.alertsDone[a.id]).length;

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Alerts</h1>
          <p>What the mothers&rsquo; phones flagged since your last clinic day. Rules are set in Settings.</p>
        </div>
      </div>

      <section className="panel">
        <div className="tabs" role="tablist" aria-label="Alert state">
          <button type="button" role="tab" aria-selected={view === "open"} onClick={() => setView("open")}>
            Open ({openCount})
          </button>
          <button type="button" role="tab" aria-selected={view === "done"} onClick={() => setView("done")}>
            Dealt with ({all.length - openCount})
          </button>
        </div>
        {list.length === 0 ? (
          <div className="panel__body">
            <h2>{view === "open" ? "Nothing open" : "Nothing dealt with yet"}</h2>
            <p className="muted">{view === "open" ? "Every alert has been dealt with. New ones arrive here as the mothers log their day." : "Alerts you mark as dealt with are kept here."}</p>
          </div>
        ) : (
          <ul className="queue" role="tabpanel">
            {list.map((a) => {
              const p = patientById(a.patientId);
              if (!p) return null;
              return (
                <li key={a.id}>
                  <RiskChip risk={a.level} />
                  <div className="queue__who">
                    <Link href={`/doctor/patients/${p.id}`}>
                      {p.name}, week {p.week}
                    </Link>
                    <span>
                      <b>{a.kind}.</b> {a.text}
                    </span>
                    <span className="muted">{a.at}</span>
                  </div>
                  <div className="queue__acts">
                    {a.id === "sos" ? (
                      <Link href="/doctor/map" className="btn btn--danger">
                        Open the map
                      </Link>
                    ) : (
                      <Link href={`/doctor/messages?to=${p.id}`} className="btn btn--quiet">
                        Message
                      </Link>
                    )}
                    <Link href={`/doctor/patients/${p.id}`} className="btn btn--quiet">
                      Record
                    </Link>
                    {a.id === "sos" ? (
                      <button type="button" className="btn btn--quiet" onClick={() => demo.clearSos()}>
                        Mark as handled
                      </button>
                    ) : (
                      <button type="button" className="btn btn--quiet" onClick={() => demo.toggle("alertsDone", a.id)}>
                        {s.alertsDone[a.id] ? "Reopen" : "Dealt with"}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
