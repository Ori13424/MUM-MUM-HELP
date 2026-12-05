"use client";

import { Switch } from "@/components/AppBits";
import { doctorProfile } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const DAYS = [
  ["sat", "Sat"],
  ["sun", "Sun"],
  ["mon", "Mon"],
  ["tue", "Tue"],
  ["wed", "Wed"],
  ["thu", "Thu"],
  ["fri", "Fri"],
] as const;

const RULES = [
  { id: "sos", title: "SOS from a mother", sub: "Always shown at the top of every page" },
  { id: "lowKicks", title: "Fewer than 10 kicks in two hours", sub: "From week 28 onward" },
  { id: "highBp", title: "Blood pressure at or above 140/90", sub: "From a reading she logs at home" },
  { id: "missedMeds", title: "Medicine missed two days in a row", sub: "Iron, calcium or anything you prescribed" },
];

export default function Settings() {
  const s = useDemo();
  const on = s.doctorPrefs;
  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Settings</h1>
          <p>Your profile, clinic days and what the dashboard alerts you to.</p>
        </div>
      </div>

      <div className="cols cols--even">
        <div className="col">
          <section className="panel" aria-labelledby="s-me">
            <div className="panel__head">
              <h2 id="s-me">Profile</h2>
            </div>
            <div className="panel__body">
              <div className="between" style={{ justifyContent: "flex-start", gap: "var(--space-md)" }}>
                <span className="avatar avatar--lg" aria-hidden="true">
                  {doctorProfile.initials}
                </span>
                <div>
                  <h3>{doctorProfile.name}</h3>
                  <p className="muted">{doctorProfile.title}</p>
                </div>
              </div>
              <dl className="facts">
                <div>
                  <dt>Works at</dt>
                  <dd>{doctorProfile.place}</dd>
                </div>
                <div>
                  <dt>Registration</dt>
                  <dd>{doctorProfile.reg}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd className="mono">{doctorProfile.phone}</dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="panel" aria-labelledby="s-days">
            <div className="panel__head">
              <h2 id="s-days">Clinic days</h2>
              <p>{doctorProfile.hours}</p>
            </div>
            <div className="panel__body">
              <div className="days" role="group" aria-label="Days you see mothers">
                {DAYS.map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={!!on[id]} onClick={() => demo.toggle("doctorPrefs", id)}>
                    {label}
                  </button>
                ))}
              </div>
              <p className="muted">Mothers can book a visit in their app only on the days you choose here.</p>
            </div>
          </section>
        </div>

        <div className="col">
          <section className="panel" aria-labelledby="s-rules">
            <div className="panel__head">
              <h2 id="s-rules">Alert rules</h2>
            </div>
            <ul className="settings">
              {RULES.map((r) => (
                <li key={r.id}>
                  <div>
                    <b>{r.title}</b>
                    <span>{r.sub}</span>
                  </div>
                  <Switch on={!!on[r.id]} onChange={() => demo.toggle("doctorPrefs", r.id)} label={r.title} disabled={r.id === "sos"} />
                </li>
              ))}
            </ul>
          </section>

          <section className="panel" aria-labelledby="s-notify">
            <div className="panel__head">
              <h2 id="s-notify">Outside clinic hours</h2>
            </div>
            <ul className="settings">
              <li>
                <div>
                  <b>Send high risk alerts to my phone by text</b>
                  <span>To {doctorProfile.phone}</span>
                </div>
                <Switch on={!!on.sms} onChange={() => demo.toggle("doctorPrefs", "sms")} label="Text me high risk alerts" />
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
