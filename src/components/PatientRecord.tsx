"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useState } from "react";
import { RiskChip } from "@/components/AppBits";
import { Bars, Lines } from "@/components/Charts";
import { Conversation } from "@/components/Conversation";
import { doctorReports, logFor, mother, otherThreads, patientById, reports, TODAY, type DayLog, type Message } from "@/lib/data";
import { demo, medsTakenCount, useDemo } from "@/lib/store";

type Tab = "daily" | "reports" | "messages" | "notes";
const short = (day: string) => day.split(" ")[0];

/** One mother's record as her doctor reads it: her daily log, her reports and their conversation. */
export function PatientRecord({ id }: { id: string }) {
  const s = useDemo();
  const [tab, setTab] = useState<Tab>("daily");
  const [local, setLocal] = useState<Message[] | null>(null);
  const [note, setNote] = useState("");
  const p = patientById(id);
  if (!p) return null;

  const isNusrat = p.id === "nusrat";
  const past = logFor(p);
  const lastDay = past[past.length - 1];
  const today: DayLog = isNusrat
    ? { day: TODAY, kicks: s.kicks, kickMinutes: 0, water: s.water, medsTaken: medsTakenCount(s, ["iron", "calcium"]), medsDue: 2, bp: "118/76", weightKg: 61.6, sleepHours: 7, note: s.sos.active ? `SOS pressed at ${s.sos.at}` : [s.mood ? `Feels ${s.mood.toLowerCase()}` : "", ...s.symptoms].filter(Boolean).join(", ") || "Day still going" }
    : { ...lastDay, day: TODAY, kicks: Math.max(0, lastDay.kicks - 4), water: Math.max(0, lastDay.water - 3), bp: p.bp, note: "Day still going" };
  const days = [...past, today];
  const labels = days.map((d) => short(d.day));
  const sys = days.map((d) => Number(d.bp.split("/")[0]));
  const dia = days.map((d) => Number(d.bp.split("/")[1]));
  const sosNow = isNusrat && s.sos.active;
  const risk = sosNow ? "high" : (s.risk[p.id] ?? p.risk);
  const notes = s.notes.filter((n) => n.patientId === p.id);

  const seeded = otherThreads.find((t) => t.patientId === p.id);
  const fallback: Message[] = seeded ? [{ id: "seed", from: seeded.unread ? "mother" : "doctor", text: seeded.last, at: seeded.at, day: "Earlier" }] : [];
  const thread = isNusrat ? s.messages : (local ?? fallback);
  const send = (text: string) => {
    if (!text.trim()) return;
    if (isNusrat) demo.send("doctor", text);
    else setLocal([...thread, { id: String(thread.length), from: "doctor", text: text.trim(), at: "now", day: "Today" }]);
  };

  const docs = isNusrat
    ? [
        ...s.sent.map((d) => ({ id: d.id, title: d.title, kind: d.kind, date: `Today, ${d.at}`, state: "Sent by you" })),
        ...reports.map((r) => ({ id: r.id, title: r.title, kind: r.kind, date: r.date, state: r.summary })),
      ]
    : doctorReports.filter((r) => r.patientId === p.id).map((r) => ({ id: r.id, title: r.title, kind: r.kind, date: r.date, state: r.state }));

  return (
    <>
      <p className="crumb">
        <Link href="/doctor/patients">Mothers</Link> / {p.name}
      </p>
      <div className="doc-head">
        <div>
          <h1>{p.name}</h1>
          <p>
            {p.age} years, week {p.week}, due {p.dueDate}. {p.area}.
          </p>
        </div>
        <div className="doc-head__actions">
          <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="btn btn--quiet">
            <Phone size={16} aria-hidden="true" /> Call <span className="mono">{p.phone}</span>
          </a>
          <button type="button" className="btn btn--quiet" onClick={() => setTab("messages")}>
            Message her
          </button>
          <Link href={`/doctor/reports?to=${p.id}`} className="btn">
            Send a prescription
          </Link>
        </div>
      </div>

      {sosNow && (
        <section className="sos-bar" aria-live="assertive">
          <div>
            <h2>
              SOS pressed at <span className="mono">{s.sos.at}</span>
            </h2>
            <p>{mother.address}. Her family has been told.</p>
          </div>
          <div className="sos-bar__acts">
            <Link href="/doctor/map" className="btn btn--quiet">
              See her on the map
            </Link>
          </div>
        </section>
      )}

      <div className="kpis">
        <div>
          <b>
            <RiskChip risk={risk} />
          </b>
          <span>{sosNow ? "Emergency in progress" : p.reason}</span>
        </div>
        <div>
          <b>{p.bp}</b>
          <span>last blood pressure, mmHg</span>
        </div>
        <div>
          <b>{p.bloodGroup}</b>
          <span>blood group</span>
        </div>
        <div>
          <b>{p.lastSeen}</b>
          <span>last seen in clinic</span>
        </div>
      </div>

      <section className="panel">
        <div className="tabs" role="tablist" aria-label="Record sections">
          <button type="button" role="tab" aria-selected={tab === "daily"} onClick={() => setTab("daily")}>
            Daily record
          </button>
          <button type="button" role="tab" aria-selected={tab === "reports"} onClick={() => setTab("reports")}>
            Reports and prescriptions ({docs.length})
          </button>
          <button type="button" role="tab" aria-selected={tab === "messages"} onClick={() => setTab("messages")}>
            Messages ({thread.length})
          </button>
          <button type="button" role="tab" aria-selected={tab === "notes"} onClick={() => setTab("notes")}>
            Clinical notes ({notes.length})
          </button>
        </div>

        {tab === "daily" && (
          <div role="tabpanel">
            <div className="panel__body">
              <div className="charts">
                {p.week >= 24 && (
                  <figure>
                    <figcaption>
                      Kicks a day <span>fewer than 10 is flagged</span>
                    </figcaption>
                    <Bars values={days.map((d) => d.kicks)} labels={labels} lowBelow={10} title={`Kick counts for ${p.name}, last seven days`} />
                  </figure>
                )}
                <figure>
                  <figcaption>
                    Water, glasses <span>goal 8</span>
                  </figcaption>
                  <Bars values={days.map((d) => d.water)} labels={labels} title={`Water intake for ${p.name}, last seven days`} />
                </figure>
                <figure>
                  <figcaption>
                    Blood pressure <span>systolic over diastolic</span>
                  </figcaption>
                  <Lines a={sys} b={dia} labels={labels} title={`Blood pressure for ${p.name}, last seven days`} />
                </figure>
              </div>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Kicks</th>
                    <th>Water</th>
                    <th>Medicine</th>
                    <th>Blood pressure</th>
                    <th>Weight</th>
                    <th>Sleep</th>
                    <th>Her note</th>
                  </tr>
                </thead>
                <tbody>
                  {[...days].reverse().map((d) => {
                    const live = d.day === TODAY;
                    return (
                      <tr key={d.day} data-today={live}>
                        <td>
                          <b>{d.day}</b>
                          {live && <span className="sub">Today, live from her phone</span>}
                        </td>
                        <td className="mono">{p.week < 24 ? "Too early" : <span className={!live && d.kicks < 10 ? "flag" : undefined}>{d.kicks}</span>}</td>
                        <td className="mono">{d.water} glasses</td>
                        <td className="mono">
                          <span className={!live && d.medsTaken < d.medsDue ? "flag" : undefined}>
                            {d.medsTaken} of {d.medsDue}
                          </span>
                        </td>
                        <td className="mono">{d.bp}</td>
                        <td className="mono">{d.weightKg} kg</td>
                        <td className="mono">{d.sleepHours} h</td>
                        <td>{d.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reports" && (
          <div role="tabpanel">
            {docs.length === 0 ? (
              <div className="panel__body">
                <h2>No reports yet</h2>
                <p className="muted">Lab results and scans appear here when the laboratory uploads them. You can send her a prescription now.</p>
                <div>
                  <Link href={`/doctor/reports?to=${p.id}`} className="btn btn--quiet">
                    Send a prescription
                  </Link>
                </div>
              </div>
            ) : (
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Document</th>
                      <th>Kind</th>
                      <th>Date</th>
                      <th>Summary</th>
                    </tr>
                  </thead>
                  <tbody>
                    {docs.map((d) => (
                      <tr key={d.id}>
                        <td>
                          <b>{d.title}</b>
                        </td>
                        <td>{d.kind}</td>
                        <td className="mono">{d.date}</td>
                        <td>{d.state}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "notes" && (
          <div role="tabpanel" className="panel__body">
            <div className="form__row">
              <div className="field">
                <label htmlFor="risk">Risk level</label>
                <select id="risk" className="input" value={s.risk[p.id] ?? p.risk} onChange={(e) => demo.setRisk(p.id, e.target.value as "high" | "watch" | "normal")}>
                  <option value="high">High risk</option>
                  <option value="watch">Watch</option>
                  <option value="normal">Normal</option>
                </select>
                <small>Changes her place in your queue and her colour on the map list.</small>
              </div>
            </div>
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                demo.addNote(p.id, note);
                setNote("");
              }}
            >
              <div className="field">
                <label htmlFor="note">Add a note</label>
                <textarea id="note" className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Findings, plan, what to check next visit" />
                <small>Only clinicians see notes. She does not.</small>
              </div>
              <div>
                <button type="submit" className="btn" disabled={!note.trim()}>
                  Save note
                </button>
              </div>
            </form>
            {notes.length === 0 ? (
              <p className="muted">No notes yet for {p.name.split(" ")[0]}.</p>
            ) : (
              <ul className="notes">
                {notes.map((n) => (
                  <li key={n.id}>
                    <p>{n.text}</p>
                    <time>{n.at}</time>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === "messages" && (
          <div role="tabpanel" className="inbox__pane">
            {thread.length === 0 && (
              <div className="panel__body">
                <h2>No messages yet</h2>
                <p className="muted">Write below to start. She gets it in her app at once.</p>
              </div>
            )}
            <Conversation messages={thread} me="doctor" onSend={send} placeholder={`Write to ${p.name.split(" ")[0]}`} />
          </div>
        )}
      </section>
    </>
  );
}
