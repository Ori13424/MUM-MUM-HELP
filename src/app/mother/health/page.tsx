"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { moods, myDoctor, nusratLog, redFlagSymptoms, symptomList } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function HealthLog() {
  const s = useDemo();
  const flags = s.symptoms.filter((x) => redFlagSymptoms.includes(x));
  const last = nusratLog[nusratLog.length - 1];

  return (
    <>
      <AppHead title="Health log" sub="How you are today" back="/mother" sos />
      <div className="app__scroll">
        <section className="card" aria-labelledby="h-mood">
          <h2 id="h-mood">How do you feel?</h2>
          <div className="picks" role="group" aria-label="Mood today">
            {moods.map((m) => (
              <button key={m} type="button" className="pick" aria-pressed={s.mood === m} onClick={() => demo.setMood(m)}>
                {m}
              </button>
            ))}
          </div>
        </section>

        <section className="card" aria-labelledby="h-sym">
          <h2 id="h-sym">Anything bothering you?</h2>
          <div className="picks" role="group" aria-label="Symptoms today">
            {symptomList.map((x) => (
              <button key={x} type="button" className="pick" aria-pressed={s.symptoms.includes(x)} onClick={() => demo.toggleSymptom(x)}>
                {x}
              </button>
            ))}
          </div>
          <p className="small">{myDoctor.name} sees what you choose here.</p>
        </section>

        {flags.length > 0 && (
          <section className="note" aria-live="polite">
            <TriangleAlert size={20} aria-hidden="true" />
            <div className="stack">
              <p>
                {flags.join(" and ")} can be a sign of high blood pressure. {myDoctor.name} has been told.
              </p>
              <Link href="/mother/messages" className="textlink">
                Message her now
              </Link>
            </div>
          </section>
        )}

        <section className="card" aria-labelledby="h-vit">
          <h2 id="h-vit">Readings, if you took them</h2>
          <div className="grid2">
            <div className="field">
              <label htmlFor="bp">Blood pressure</label>
              <input id="bp" className="input mono" inputMode="numeric" placeholder={last.bp} value={s.vitals.bp} onChange={(e) => demo.setVitals({ bp: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="wt">Weight, kg</label>
              <input id="wt" className="input mono" inputMode="decimal" placeholder={String(last.weightKg)} value={s.vitals.weight} onChange={(e) => demo.setVitals({ weight: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="sl">Hours slept last night</label>
            <input id="sl" className="input mono" inputMode="decimal" placeholder={String(last.sleepHours)} value={s.vitals.sleep} onChange={(e) => demo.setVitals({ sleep: e.target.value })} />
            <small>Saved as you type. Leave empty what you did not measure.</small>
          </div>
        </section>

        <section className="stack" aria-labelledby="h-past">
          <h2 id="h-past">Last three days</h2>
          <ul className="rows">
            {[...nusratLog]
              .reverse()
              .slice(0, 3)
              .map((d) => (
                <li key={d.day}>
                  <div className="row">
                    <span className="row__main">
                      <b>{d.day}</b>
                      <span>{d.note}</span>
                    </span>
                    <span className="row__end mono">
                      {d.bp}, {d.weightKg} kg
                    </span>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      </div>
    </>
  );
}
