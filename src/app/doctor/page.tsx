"use client";

import Link from "next/link";
import { BellRing, CalendarCheck, CalendarClock, FileText, MapPinned, MessageSquare, PieChart, Stethoscope, Users } from "lucide-react";
import { Bar, RiskChip } from "@/components/AppBits";
import { Donut } from "@/components/Charts";
import { appointments, clinicAlerts, doctorReports, mother, otherThreads, patientById, patients } from "@/lib/data";
import { useDemo } from "@/lib/store";

const stateChip: Record<string, string> = { Seen: "chip chip--ok", Waiting: "chip chip--watch", Booked: "chip", Missed: "chip chip--high" };
const order = { high: 0, watch: 1, normal: 2 };
const initials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default function DoctorToday() {
  const s = useDemo();
  const today = appointments.filter((a) => a.day === "Today").map((a) => ({ ...a, state: s.visits[a.id] ?? a.state }));
  const riskOf = (id: string, base: "high" | "watch" | "normal") => (id === "nusrat" && s.sos.active ? "high" : (s.risk[id] ?? base));
  const needs = patients.filter((p) => riskOf(p.id, p.risk) !== "normal").sort((a, b) => order[riskOf(a.id, a.risk)] - order[riskOf(b.id, b.risk)]);
  const fromNusrat = [...s.messages].reverse().find((m) => m.from === "mother" && m.day === "Today");
  const unread = otherThreads.filter((t) => t.unread > 0);
  const openAlerts = clinicAlerts.filter((a) => !s.alertsDone[a.id]).length + (s.sos.active ? 1 : 0);
  const seen = today.filter((a) => a.state === "Seen").length;
  const waiting = today.filter((a) => a.state === "Waiting").length;
  const next = today.find((a) => a.state === "Waiting" || a.state === "Booked");
  const newReports = doctorReports.filter((r) => r.state === "New" && !s.reportsRead[r.id]).length;
  const count = (r: "high" | "watch" | "normal") => patients.filter((p) => riskOf(p.id, p.risk) === r).length;
  const split = [
    { key: "high", label: "High risk", value: count("high") },
    { key: "watch", label: "Watch", value: count("watch") },
    { key: "normal", label: "Normal", value: count("normal") },
  ];

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Good morning, Dr. Farhana</h1>
          <p>
            {next ? (
              <>
                Next in the room: {patientById(next.patientId)?.name} at <span className="mono">{next.time}</span>, {next.type.toLowerCase()}.
              </>
            ) : (
              "Every visit for today has been seen."
            )}
          </p>
        </div>
        <div className="doc-head__actions">
          <Link href="/doctor/map" className="btn btn--quiet">
            <MapPinned size={18} aria-hidden="true" /> Clinic map
          </Link>
          {next && (
            <Link href={`/doctor/patients/${next.patientId}`} className="btn">
              <Stethoscope size={18} aria-hidden="true" /> Open next record
            </Link>
          )}
        </div>
      </div>

      {s.sos.active && (
        <section className="sos-bar" aria-live="assertive">
          <div>
            <h2>
              {mother.name} pressed SOS at <span className="mono">{s.sos.at}</span>
            </h2>
            <p>
              Week {mother.week}, {mother.bloodGroup}, mild anaemia. {mother.address}. Phone <span className="mono">{mother.phone}</span>
            </p>
          </div>
          <div className="sos-bar__acts">
            <Link href="/doctor/map" className="btn btn--quiet">
              See her on the map
            </Link>
            <Link href="/doctor/patients/nusrat" className="btn btn--quiet">
              Open her record
            </Link>
          </div>
        </section>
      )}

      <div className="kpis">
        <div>
          <span className="kpi__icon" aria-hidden="true">
            <Users size={18} />
          </span>
          <b>{patients.length}</b>
          <span>mothers in your care</span>
          <small>{needs.length} need attention</small>
        </div>
        <div className={openAlerts ? "kpi--hot" : undefined}>
          <span className="kpi__icon" aria-hidden="true">
            <BellRing size={18} />
          </span>
          <b>{openAlerts}</b>
          <span>open alerts</span>
          <small>
            <Link href="/doctor/alerts" className="textlink">
              Review them
            </Link>
          </small>
        </div>
        <div>
          <span className="kpi__icon" aria-hidden="true">
            <CalendarCheck size={18} />
          </span>
          <b>
            {seen} of {today.length}
          </b>
          <span>visits seen today</span>
          <small>{waiting} waiting now</small>
        </div>
        <div className={newReports ? "kpi--warm" : undefined}>
          <span className="kpi__icon" aria-hidden="true">
            <FileText size={18} />
          </span>
          <b>{newReports}</b>
          <span>new reports to read</span>
          <small>
            <Link href="/doctor/reports" className="textlink">
              Open reports
            </Link>
          </small>
        </div>
      </div>

      <div className="cols">
        <div className="col">
          <section className="panel" aria-labelledby="q-h">
            <div className="panel__head">
              <h2 id="q-h">
                <BellRing size={18} aria-hidden="true" /> Needs you first
              </h2>
              <p>By risk, then by what changed last</p>
            </div>
            <ul className="queue">
              {needs.map((p) => {
                const risk = riskOf(p.id, p.risk);
                return (
                  <li key={p.id}>
                    <span className={`avatar avatar--${risk}`} aria-hidden="true">
                      {initials(p.name)}
                    </span>
                    <div className="queue__who">
                      <Link href={`/doctor/patients/${p.id}`}>
                        {p.name}, week {p.week}
                      </Link>
                      <span>
                        {p.id === "nusrat" && s.sos.active
                          ? `SOS pressed at ${s.sos.at}`
                          : p.id === "nusrat"
                            ? `${p.reason}. Today so far: ${s.kicks} kicks, ${s.water} glasses of water${s.symptoms.length ? `, ${s.symptoms.join(", ").toLowerCase()}` : ""}`
                            : p.reason}
                      </span>
                      <RiskChip risk={risk} />
                    </div>
                    <div className="queue__acts">
                      <Link href={`/doctor/messages?to=${p.id}`} className="btn btn--quiet">
                        Message
                      </Link>
                      <Link href={`/doctor/patients/${p.id}`} className="btn btn--quiet">
                        Record
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="panel" aria-labelledby="m-h">
            <div className="panel__head">
              <h2 id="m-h">
                <MessageSquare size={18} aria-hidden="true" /> Waiting for your reply
              </h2>
              <Link href="/doctor/messages" className="textlink">
                All messages
              </Link>
            </div>
            <ul className="queue">
              {fromNusrat && (
                <li>
                  <span className="avatar" aria-hidden="true">
                    {initials(mother.name)}
                  </span>
                  <div className="queue__who">
                    <Link href="/doctor/messages?to=nusrat">{mother.name}</Link>
                    <span>{fromNusrat.text}</span>
                  </div>
                  <span className="queue__time">{fromNusrat.at}</span>
                </li>
              )}
              {unread.map((t) => (
                <li key={t.patientId}>
                  <span className="avatar" aria-hidden="true">
                    {initials(patientById(t.patientId)?.name)}
                  </span>
                  <div className="queue__who">
                    <Link href={`/doctor/messages?to=${t.patientId}`}>{patientById(t.patientId)?.name}</Link>
                    <span>{t.last}</span>
                  </div>
                  <span className="queue__time">{t.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="col">
          <section className="panel" aria-labelledby="a-h">
            <div className="panel__head">
              <h2 id="a-h">
                <CalendarClock size={18} aria-hidden="true" /> Today&rsquo;s clinic
              </h2>
              <Link href="/doctor/appointments" className="textlink">
                All appointments
              </Link>
            </div>
            <div className="dayline">
              <Bar value={seen} max={today.length} label="Visits seen today" />
              <span>
                {seen} seen, {waiting} waiting, {today.length - seen - waiting - today.filter((a) => a.state === "Missed").length} still to come
              </span>
            </div>
            <ol className="slots">
              {today.map((a) => (
                <li key={a.id} data-state={a.state}>
                  <time>{a.time}</time>
                  <i aria-hidden="true" />
                  <div>
                    <Link href={`/doctor/patients/${a.patientId}`}>{patientById(a.patientId)?.name}</Link>
                    <span>{a.type}</span>
                  </div>
                  <span className={stateChip[a.state]}>{a.state}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel" aria-labelledby="r-h">
            <div className="panel__head">
              <h2 id="r-h">
                <PieChart size={18} aria-hidden="true" /> Caseload by risk
              </h2>
              <Link href="/doctor/analytics" className="textlink">
                Caseload
              </Link>
            </div>
            <div className="risk">
              <Donut parts={split} title={`${split[0].value} high risk, ${split[1].value} watch, ${split[2].value} normal`}>
                <b>{patients.length}</b>
                <span>mothers</span>
              </Donut>
              <ul>
                {split.map((p) => (
                  <li key={p.key}>
                    <i className={p.key} aria-hidden="true" />
                    {p.label}
                    <b>{p.value}</b>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
