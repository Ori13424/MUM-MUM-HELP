"use client";

import Link from "next/link";
import { ChevronRight, MessageCircleHeart } from "lucide-react";
import { AppHead, Switch } from "@/components/AppBits";
import { family } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const SHARE = [
  { id: "kicks", title: "Kick counts", sub: "Today's count and the last time" },
  { id: "water", title: "Water", sub: "Glasses so far today" },
  { id: "medicine", title: "Medicine", sub: "Taken or not, never the reason" },
  { id: "health", title: "How I feel", sub: "Mood and symptoms from the health log" },
  { id: "visits", title: "Visits and results", sub: "Dates and what the doctor found" },
  { id: "location", title: "My location", sub: "Always shared during an SOS" },
];

export default function MotherFamily() {
  const s = useDemo();
  const last = s.familyChat[s.familyChat.length - 1];

  return (
    <>
      <AppHead title="Family" sub="Who sees your day, and what" back="/mother/profile" sos />
      <div className="app__scroll">
        <ul className="rows">
          <li>
            <Link href="/mother/family-chat" className="row">
              <MessageCircleHeart size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Chat with Tanvir</b>
                <span>{last ? last.text.slice(0, 48) : "Say hello"}</span>
              </span>
              <span className="row__end">
                {last && <span className="mono">{last.at}</span>}
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>

        <section className="stack" aria-labelledby="mf-circle">
          <h2 id="mf-circle">Your circle</h2>
          <ul className="rows">
            {family.map((f) => (
              <li key={f.id}>
                <div className="row">
                  <span className="avatar" aria-hidden="true">
                    {f.name[0]}
                  </span>
                  <span className="row__main">
                    <b>{f.name}</b>
                    <span>
                      {f.relation}, in {f.place}
                    </span>
                  </span>
                  <span className="row__end">{f.alerts ? <span className="chip chip--plum">SOS alerts</span> : <span className="chip">Updates only</span>}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="stack" aria-labelledby="mf-share">
          <h2 id="mf-share">What they can see</h2>
          <ul className="rows">
            {SHARE.map((x) => (
              <li key={x.id}>
                <div className="row">
                  <span className="row__main">
                    <b>{x.title}</b>
                    <span>{x.sub}</span>
                  </span>
                  <Switch on={!!s.sharing[x.id]} onChange={() => demo.toggle("sharing", x.id)} label={`Share ${x.title.toLowerCase()}`} />
                </div>
              </li>
            ))}
          </ul>
          <p className="small">Your messages with the doctor are never shared with anyone.</p>
        </section>
      </div>
    </>
  );
}
