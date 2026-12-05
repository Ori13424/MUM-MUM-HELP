"use client";

import Link from "next/link";
import { ChevronRight, Heart, X } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { motherNotices } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function Notifications() {
  const s = useDemo();
  return (
    <>
      <AppHead title="Notifications" sub="Reminders and news" back="/mother" sos />
      <div className="app__scroll">
        {s.nudges.map((n) => (
          <div className="nudge" key={n.id}>
            <Heart size={20} aria-hidden="true" />
            <div>
              <b>{n.text}</b>
              <span>
                From {n.from}, <span className="mono">{n.at}</span>
              </span>
            </div>
            <button type="button" className="iconbtn" aria-label="Dismiss" onClick={() => demo.dismissNudge(n.id)}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        ))}

        {s.sent.length > 0 && (
          <ul className="rows">
            {s.sent.map((d) => (
              <li key={d.id}>
                <Link href="/mother/care/reports" className="row">
                  <span className="row__main">
                    <b>New {d.kind.toLowerCase()} from your doctor</b>
                    <span>{d.title}</span>
                  </span>
                  <span className="row__end">
                    <span className="mono">{d.at}</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <ul className="rows">
          {motherNotices.map((n) => (
            <li key={n.id}>
              <Link href={n.href} className="row">
                <span className="row__main">
                  <b>{n.title}</b>
                  <span>{n.body}</span>
                </span>
                <span className="row__end">
                  <span className="mono">{n.when}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/mother/settings" className="textlink">
          Choose what reminds you
        </Link>
      </div>
    </>
  );
}
