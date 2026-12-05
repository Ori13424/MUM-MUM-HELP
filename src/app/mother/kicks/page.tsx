"use client";

import { Check, Info } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { nusratLog } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function KickCounter() {
  const s = useDemo();
  const reached = s.kicks >= 10;

  return (
    <>
      <AppHead title="Kick counter" sub="Tap each time your baby moves" back="/mother" sos />
      <div className="app__scroll">
        <section className="tray tray--peach" style={{ justifyItems: "center", textAlign: "center" }}>
          <p className="fig fig--xl" aria-live="polite">
            {s.kicks}
          </p>
          <p className="small">movements today. Ten within two hours is the usual sign she is well.</p>
          <button type="button" className="kick" onClick={() => demo.addKick()}>
            Tap
            <span className="small" style={{ color: "inherit" }}>
              I felt a kick
            </span>
          </button>
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => demo.resetKicks()} disabled={s.kicks === 0}>
            Start a new count
          </button>
        </section>

        {reached ? (
          <p className="note note--ok">
            <Check size={20} aria-hidden="true" />
            Ten movements counted. Your family and your doctor can see today&rsquo;s count.
          </p>
        ) : (
          <p className="note">
            <Info size={20} aria-hidden="true" />
            Fewer than ten in two hours? Drink something cold, lie on your left side and count again. Still few? Message your doctor or press SOS.
          </p>
        )}

        {s.kickTimes.length > 0 && (
          <section className="card" aria-labelledby="times-h">
            <h2 id="times-h">Today&rsquo;s movements</h2>
            <ul className="times">
              {s.kickTimes.map((t, i) => (
                <li key={`${t}-${i}`} className="chip mono">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="stack" aria-labelledby="past-h">
          <h2 id="past-h">Earlier this week</h2>
          <ul className="rows">
            {[...nusratLog].reverse().map((d) => (
              <li key={d.day}>
                <div className="row">
                  <span className="row__main">
                    <b>{d.day}</b>
                    <span>Counted in {d.kickMinutes} minutes</span>
                  </span>
                  <span className="row__end">
                    <span className="mono">{d.kicks} kicks</span>
                    {d.kicks < 10 && <span className="chip chip--watch">Fewer</span>}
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
