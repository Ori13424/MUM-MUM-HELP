"use client";

import { AppHead } from "@/components/AppBits";
import { dangerSigns, HOTLINE, mother, partnerGuide } from "@/lib/data";

export default function FamilyLearn() {
  return (
    <>
      <AppHead title="How to help" sub={`Week ${mother.week}, from far away`} back="/family/more" />
      <div className="app__scroll">
        {partnerGuide.map((g, i) => (
          <section key={g.title} className={i === 0 ? "tray" : "card"}>
            <h2>{g.title}</h2>
            <p className="small">{g.body}</p>
          </section>
        ))}

        <section className="card" aria-labelledby="fl-signs">
          <h2 id="fl-signs">Danger signs</h2>
          <ul className="bullets">
            {dangerSigns.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <a href={`tel:${HOTLINE}`} className="btn btn--quiet">
            Call {HOTLINE} for her
          </a>
        </section>
      </div>
    </>
  );
}
