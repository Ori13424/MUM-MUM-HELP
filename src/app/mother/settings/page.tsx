"use client";

import Link from "next/link";
import { AppHead, Switch } from "@/components/AppBits";
import { demo, useDemo } from "@/lib/store";

const REMIND = [
  { id: "medicine", title: "Medicine", sub: "At the time each one is due" },
  { id: "kicks", title: "Kick count", sub: "After lunch, when she is active" },
  { id: "water", title: "Water", sub: "Every two hours in the day" },
  { id: "visits", title: "Visits", sub: "The day before and the morning of" },
  { id: "family", title: "Notes from family", sub: "When Tanvir or your mother writes" },
];

export default function MotherSettings() {
  const s = useDemo();
  return (
    <>
      <AppHead title="Settings" sub="Language, reminders, privacy" back="/mother/profile" sos />
      <div className="app__scroll">
        <section className="card" aria-labelledby="st-lang">
          <h2 id="st-lang">Language</h2>
          <div className="picks" role="group" aria-label="App language">
            {(["English", "Bangla"] as const).map((l) => (
              <button key={l} type="button" className="pick" aria-pressed={s.language === l} onClick={() => demo.setLanguage(l)}>
                {l === "Bangla" ? "বাংলা" : l}
              </button>
            ))}
          </div>
          <p className="small" role="status" aria-live="polite">
            {s.language === "Bangla" ? "The Bangla text and voice arrive with the full app. This prototype stays in English." : "The app will speak and read Bangla as well."}
          </p>
        </section>

        <section className="stack" aria-labelledby="st-rem">
          <h2 id="st-rem">Reminders</h2>
          <ul className="rows">
            {REMIND.map((r) => (
              <li key={r.id}>
                <div className="row">
                  <span className="row__main">
                    <b>{r.title}</b>
                    <span>{r.sub}</span>
                  </span>
                  <Switch on={!!s.motherNotif[r.id]} onChange={() => demo.toggle("motherNotif", r.id)} label={`${r.title} reminders`} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="stack" aria-labelledby="st-priv">
          <h2 id="st-priv">Privacy</h2>
          <ul className="rows">
            <li>
              <Link href="/mother/family" className="row">
                <span className="row__main">
                  <b>What your family sees</b>
                  <span>{Object.values(s.sharing).filter(Boolean).length} of 6 things shared</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/mother/onboarding" className="row">
                <span className="row__main">
                  <b>Go through set up again</b>
                  <span>Your details, doctor and family</span>
                </span>
              </Link>
            </li>
          </ul>
          <button type="button" className="btn btn--quiet" onClick={() => demo.reset()}>
            Reset the demo data
          </button>
        </section>
      </div>
    </>
  );
}
