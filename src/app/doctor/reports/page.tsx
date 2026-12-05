"use client";

import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { doctorReports, patientById, patients } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

type Line = { label: string; value: string };

const starter: Line[] = [
  { label: "Iron and folic acid", value: "1 tablet twice a day, after food" },
  { label: "Calcium 500 mg", value: "1 tablet after dinner" },
];

export default function DoctorReports() {
  const s = useDemo();
  const [to, setTo] = useState("nusrat");
  const [kind, setKind] = useState<"Prescription" | "Report">("Prescription");
  const [title, setTitle] = useState("Iron raised after low kick count");
  const [lines, setLines] = useState<Line[]>(starter);
  const [note, setNote] = useState("Count kicks after lunch for the next three days. Come in on Monday at 10:30.");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("to");
    if (want && patientById(want)) setTo(want);
  }, []);

  const patient = patientById(to);
  const setLine = (i: number, patch: Partial<Line>) => setLines((cur) => cur.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  const filled = lines.filter((l) => l.label.trim());

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || filled.length === 0) {
      setStatus("Add a title and at least one line before sending.");
      return;
    }
    if (to === "nusrat") {
      demo.sendDoc({ kind, title: title.trim(), lines: filled, note: note.trim() });
      demo.send("doctor", `I have sent you a ${kind.toLowerCase()}: ${title.trim()}. You will find it in My reports.`);
      setStatus("Saved to Nusrat's app in this demo. Open the mother app, then Care, then My reports to see it.");
    } else {
      setStatus(`${patient?.name} is a sample patient without an app in this demo. Choose Nusrat Jahan to see it arrive.`);
    }
  };

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Reports and prescriptions</h1>
          <p>Read what the laboratory sent. Write to a mother&rsquo;s phone directly.</p>
        </div>
      </div>

      <div className="cols cols--even">
        <section className="panel" aria-labelledby="rx-h">
          <div className="panel__head">
            <h2 id="rx-h">Send to a mother&rsquo;s app</h2>
          </div>
          <form className="panel__body form" onSubmit={submit} noValidate>
            <div className="form__row">
              <div className="field">
                <label htmlFor="rx-to">Mother</label>
                <select id="rx-to" className="input" value={to} onChange={(e) => setTo(e.target.value)}>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}, week {p.week}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="rx-kind">Kind</label>
                <select id="rx-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value as "Prescription" | "Report")}>
                  <option value="Prescription">Prescription</option>
                  <option value="Report">Report or advice note</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="rx-title">Title she will see</label>
              <input id="rx-title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="legend">{kind === "Prescription" ? "Medicine and how to take it" : "Findings"}</legend>
              {lines.map((l, i) => (
                <div className="form__line" key={i}>
                  <input className="input" aria-label={`Line ${i + 1}, name`} placeholder="Name" value={l.label} onChange={(e) => setLine(i, { label: e.target.value })} />
                  <input className="input" aria-label={`Line ${i + 1}, instruction`} placeholder="Dose or value" value={l.value} onChange={(e) => setLine(i, { value: e.target.value })} />
                  <button type="button" className="iconbtn" aria-label={`Remove line ${i + 1}`} onClick={() => setLines((cur) => cur.filter((_, j) => j !== i))} disabled={lines.length === 1}>
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </div>
              ))}
              <div>
                <button type="button" className="btn btn--quiet" onClick={() => setLines((cur) => [...cur, { label: "", value: "" }])}>
                  <Plus size={16} aria-hidden="true" /> Add a line
                </button>
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="rx-note">Note to her</label>
              <textarea id="rx-note" className="input" value={note} onChange={(e) => setNote(e.target.value)} />
            </div>
            <div className="form__acts">
              <button type="submit" className="btn">
                Send to {patient?.name.split(" ")[0]}&rsquo;s app
              </button>
              {to === "nusrat" && s.sent.length > 0 && (
                <Link href="/mother/care/reports" className="textlink">
                  See it in her app
                </Link>
              )}
            </div>
            <p className="form__status" role="status">
              {status}
            </p>
          </form>
        </section>

        <div className="col">
          <section className="panel" aria-labelledby="in-h">
            <div className="panel__head">
              <h2 id="in-h">Received from the laboratory</h2>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Report</th>
                    <th>Mother</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {doctorReports.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <b>{r.title}</b>
                        <span className="sub">{r.kind}</span>
                      </td>
                      <td>
                        <Link href={`/doctor/patients/${r.patientId}`}>{patientById(r.patientId)?.name}</Link>
                      </td>
                      <td className="mono">{r.date}</td>
                      <td>{r.state === "New" ? <span className="chip chip--watch">New</span> : <span className="chip">Reviewed</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel" aria-labelledby="out-h">
            <div className="panel__head">
              <h2 id="out-h">Sent by you today</h2>
            </div>
            {s.sent.length === 0 ? (
              <div className="panel__body">
                <p className="muted">Nothing sent yet today. Use the form to send Nusrat a prescription and watch it arrive in her app.</p>
              </div>
            ) : (
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Document</th>
                      <th>Mother</th>
                      <th>Sent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.sent.map((d) => (
                      <tr key={d.id}>
                        <td>
                          <b>{d.title}</b>
                          <span className="sub">{d.kind}</span>
                        </td>
                        <td>
                          <Link href="/doctor/patients/nusrat">Nusrat Jahan</Link>
                        </td>
                        <td className="mono">{d.at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
