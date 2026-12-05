"use client";

import Link from "next/link";
import { Bell, BellRing, CalendarDays, Check, ChevronRight, ClipboardCheck, Droplets, Eye, EyeOff, Footprints, Heart, MapPin, Phone, Pill, Smile } from "lucide-react";
import { useState } from "react";
import { AppHead, Bar, Ring, Sheet } from "@/components/AppBits";
import { baby, birthPlan, facility, HOTLINE, mother, myDoctor, nextAppointment, nusratLog, quickNotes, reminderNotes, viewer } from "@/lib/data";
import { demo, medsTakenCount, useDemo } from "@/lib/store";

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
const me = viewer.name.split(" ")[0];

export default function FamilyToday() {
  const s = useDemo();
  const [sheet, setSheet] = useState<"note" | "remind" | null>(null);
  const [sent, setSent] = useState("");
  const taken = medsTakenCount(s, ["iron", "calcium"]);
  const yesterday = nusratLog[nusratLog.length - 1];
  const watching = yesterday.kicks < 10 && s.kicks < 10;
  const planDone = birthPlan.filter((i) => s.plan[i.id]).length;
  const seen = s.sosAck.includes(me);

  const send = (text: string) => {
    demo.nudge(me, text);
    if (sheet === "note") demo.sendFamily("family", text);
    setSent(text);
    setSheet(null);
  };

  return (
    <>
      <AppHead title={`${mother.first} today`} sub={`You are ${me}, in ${viewer.place}`}>
        <Link href="/family/alerts" className="iconbtn" aria-label="Alerts">
          <Bell size={20} aria-hidden="true" />
        </Link>
      </AppHead>
      <div className="app__scroll">
        {s.sos.active && (
          <section className="alert" aria-live="assertive">
            <h2>
              {mother.first} pressed SOS at <span className="mono">{s.sos.at}</span>
            </h2>
            <p className="label" style={{ color: "inherit" }}>
              <MapPin size={16} aria-hidden="true" /> {mother.address}
            </p>
            <p>
              {myDoctor.name} has been told and can see her record. Nearest care is {facility.name}.
            </p>
            <a href={tel(mother.phone)} className="btn btn--quiet">
              <Phone size={18} aria-hidden="true" /> Call {mother.first}
            </a>
            <Link href="/family/location" className="btn btn--quiet">
              <MapPin size={18} aria-hidden="true" /> See where she is
            </Link>
            <button type="button" className="btn btn--quiet" onClick={() => demo.ackSos(me)} disabled={seen}>
              <Check size={18} aria-hidden="true" /> {seen ? "She knows you have seen it" : "Tell her I have seen it"}
            </button>
          </section>
        )}

        <section className="hero-card" aria-labelledby="f-baby">
          <div className="hero-card__top">
            <Ring value={baby.week} max={40} label={`Week ${baby.week} of 40`}>
              {baby.week}
              <small>of 40</small>
            </Ring>
            <div>
              <h2 id="f-baby">{baby.headline.replace("Your baby", "The baby")}</h2>
              <p>{baby.note.replace("you may", `${mother.first} may`)}</p>
            </div>
          </div>
          <dl className="hero-card__stats">
            <div>
              <dt>Due date</dt>
              <dd>{mother.dueDate}</dd>
            </div>
            <div>
              <dt>To go</dt>
              <dd>{mother.weeksLeft} weeks</dd>
            </div>
            <div>
              <dt>Baby now</dt>
              <dd>{baby.weight.replace("about ", "")}</dd>
            </div>
          </dl>
        </section>

        {!s.sos.active &&
          (watching ? (
            <p className="note">
              <Eye size={20} aria-hidden="true" />
              The baby was quieter yesterday. {myDoctor.name} asked {mother.first} to count again today.
            </p>
          ) : (
            <p className="note note--ok">
              <Check size={20} aria-hidden="true" />
              {mother.first} is doing well today. Nothing needs you.
            </p>
          ))}

        <div className="quick">
          <button type="button" onClick={() => setSheet("note")}>
            <i>
              <Heart size={20} aria-hidden="true" />
            </i>
            Send a note
          </button>
          <button type="button" onClick={() => setSheet("remind")}>
            <i style={{ ["--t" as string]: "var(--tint-peach)" }}>
              <BellRing size={20} aria-hidden="true" />
            </i>
            Remind her
          </button>
          <a href={tel(mother.phone)}>
            <i style={{ ["--t" as string]: "var(--tint-sage)" }}>
              <Phone size={20} aria-hidden="true" />
            </i>
            Call her
          </a>
          <Link href="/family/location">
            <i style={{ ["--t" as string]: "var(--tint-sky)" }}>
              <MapPin size={20} aria-hidden="true" />
            </i>
            Where she is
          </Link>
        </div>
        <p className="small" role="status" aria-live="polite">
          {sent ? `Sent to her phone: "${sent}"` : ""}
        </p>

        <div className="grid2">
          <section className="tray tray--peach" aria-labelledby="f-kicks">
            <h2 className="label" id="f-kicks">
              <Footprints size={16} aria-hidden="true" /> Kicks today
            </h2>
            {s.sharing.kicks ? (
              <>
                <p className="fig" aria-live="polite">
                  {s.kicks}
                  <small>of 10</small>
                </p>
                <Bar value={s.kicks} max={10} label="Kicks counted towards ten" />
                <p className="small">
                  Last at <span className="mono">{s.kickTimes[s.kickTimes.length - 1] ?? "none yet"}</span>
                </p>
              </>
            ) : (
              <p className="small">
                <EyeOff size={14} aria-hidden="true" /> She is not sharing this now.
              </p>
            )}
          </section>
          <section className="tray tray--sky" aria-labelledby="f-water">
            <h2 className="label" id="f-water">
              <Droplets size={16} aria-hidden="true" /> Water today
            </h2>
            {s.sharing.water ? (
              <>
                <p className="fig" aria-live="polite">
                  {s.water}
                  <small>of 8</small>
                </p>
                <Bar value={s.water} max={8} label="Glasses of water towards eight" />
                <p className="small">glasses so far</p>
              </>
            ) : (
              <p className="small">
                <EyeOff size={14} aria-hidden="true" /> She is not sharing this now.
              </p>
            )}
          </section>
        </div>

        <ul className="rows">
          {s.sharing.health && (s.mood || s.symptoms.length > 0) && (
            <li>
              <div className="row">
                <Smile size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>How she feels</b>
                  <span>{[s.mood, ...s.symptoms].filter(Boolean).join(", ")}</span>
                </span>
              </div>
            </li>
          )}
          {s.sharing.medicine && (
            <li>
              <Link href="/family/care" className="row">
                <Pill size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>Medicine</b>
                  <span>{taken} of 2 taken today</span>
                </span>
                <span className="row__end">
                  {taken === 2 ? <span className="chip chip--ok">Done</span> : <span className="chip">{2 - taken} to go</span>}
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          )}
          <li>
            <Link href="/family/care" className="row">
              <CalendarDays size={20} aria-hidden="true" />
              <span className="row__main">
                <b>{nextAppointment.title}</b>
                <span>
                  {nextAppointment.date}, {nextAppointment.time}
                </span>
              </span>
              <span className="row__end">
                In {nextAppointment.inDays} days <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/family/plan" className="row">
              <ClipboardCheck size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Birth plan</b>
                <span>
                  {planDone} of {birthPlan.length} ready
                </span>
              </span>
              <span className="row__end">
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>

        <p className="small">{mother.first} chooses what you see. You get it the moment she logs it.</p>
      </div>

      {sheet && (
        <Sheet title={sheet === "note" ? `A note for ${mother.first}` : `Remind ${mother.first}`} onClose={() => setSheet(null)}>
          <p className="small">{sheet === "note" ? "It appears on her home screen and in your chat." : "It appears on her home screen as a reminder from you."}</p>
          <div className="stack">
            {(sheet === "note" ? quickNotes : reminderNotes).map((t) => (
              <button key={t} type="button" className="btn btn--quiet" onClick={() => send(t)}>
                {t}
              </button>
            ))}
          </div>
          <a href={`tel:${HOTLINE}`} className="textlink">
            Something urgent? Call {HOTLINE} for her
          </a>
        </Sheet>
      )}
    </>
  );
}
