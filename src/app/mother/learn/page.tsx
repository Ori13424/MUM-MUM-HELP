"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { AppHead, Sheet } from "@/components/AppBits";
import { articles, baby, mother, type Article } from "@/lib/data";

export default function Learn() {
  const [open, setOpen] = useState<Article | null>(null);
  return (
    <>
      <AppHead title="Learn" sub={`Chosen for week ${mother.week}`} back="/mother" sos />
      <div className="app__scroll">
        <section className="tray" aria-labelledby="l-week">
          <span className="label">This week</span>
          <h2 id="l-week">{baby.headline}</h2>
          <ul className="bullets small">
            {baby.thisWeek.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <ul className="rows">
          {articles.map((a) => (
            <li key={a.id}>
              <button type="button" className="row" onClick={() => setOpen(a)}>
                <span className="row__main">
                  <b>{a.title}</b>
                  <span>
                    {a.topic}, {a.minutes} minute read
                  </span>
                </span>
                <span className="row__end">
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <Sheet title={open.title} onClose={() => setOpen(null)}>
          <div className="read">
            {open.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="small">General guidance. Your own doctor&rsquo;s advice comes first.</p>
        </Sheet>
      )}
    </>
  );
}
