"use client";

import Link from "next/link";
import { Bell, BookOpen, CalendarDays, ChevronRight, ClipboardCheck, Droplets, Footprints, Heart, HeartPulse, MessageCircle, Minus, Pill, Plus, Sparkles, X } from "lucide-react";
import { AppHead, Bar, Ring } from "@/components/AppBits";
import { baby, medicines, mother, myDoctor, nextAppointment } from "@/lib/data";
import { demo, medsTakenCount, useDemo } from "@/lib/store";

const dueToday = ["iron", "calcium"];

export default function MotherHome() {
  const s = useDemo();
  const taken = medsTakenCount(s, dueToday);
  const lastFromDoctor = [...s.messages].reverse().find((m) => m.from === "doctor");

  return (
    <>
      <AppHead title={`Hello, ${mother.first}`} sub={`Week ${mother.week}, day ${mother.day}`} sos>
        <Link href="/mother/notifications" className="iconbtn" aria-label="Notifications">
          <Bell size={20} aria-hidden="true" />
        </Link>
      </AppHead>
      <div className="app__scroll">
        {s.sos.active && (
          <section className="alert" aria-live="polite">
            <h2>Your SOS is active</h2>
            <p>Sent at {s.sos.at}. Your family and Dr. Farhana can see where you are.</p>
            <Link href="/mother/sos" className="btn btn--quiet btn--sm">
              Open SOS
            </Link>
          </section>
        )}

        <section className="hero-card" aria-labelledby="baby-h">
          <div className="hero-card__top">
            <Ring value={baby.week} max={40} label={`Week ${baby.week} of 40`}>
              {baby.week}
              <small>of 40</small>
            </Ring>
            <div>
              <h2 id="baby-h">{baby.headline}</h2>
              <p>{baby.note}</p>
            </div>
          </div>
          <dl className="hero-card__stats">
            <div>
              <dt>Length</dt>
              <dd>{baby.lengthCm.replace("about ", "")}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{baby.weight.replace("about ", "")}</dd>
            </div>
            <div>
              <dt>Due</dt>
              <dd>{mother.dueDate}</dd>
            </div>
          </dl>
        </section>

        {s.nudges.slice(0, 1).map((n) => (
          <div className="nudge" key={n.id} aria-live="polite">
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

        <div className="quick">
          <Link href="/mother/kicks">
            <i style={{ ["--t" as string]: "var(--tint-peach)" }}>
              <Footprints size={20} aria-hidden="true" />
            </i>
            Kicks
          </Link>
          <Link href="/mother/health">
            <i>
              <HeartPulse size={20} aria-hidden="true" />
            </i>
            Health log
          </Link>
          <Link href="/mother/plan">
            <i style={{ ["--t" as string]: "var(--tint-sand)" }}>
              <ClipboardCheck size={20} aria-hidden="true" />
            </i>
            Birth plan
          </Link>
          <Link href="/mother/learn">
            <i style={{ ["--t" as string]: "var(--tint-sage)" }}>
              <BookOpen size={20} aria-hidden="true" />
            </i>
            Learn
          </Link>
        </div>

        <Link href="/mother/community" className="circle-link">
          <i aria-hidden="true">
            <Heart size={20} />
          </i>
          <div>
            <b>Mothers&rsquo; circle</b>
            <span>Ask and share with other mums, anonymously</span>
          </div>
          <ChevronRight size={18} aria-hidden="true" />
        </Link>

        <div className="grid2">
          <section className="tray tray--peach" aria-labelledby="kicks-h">
            <h2 className="label" id="kicks-h">
              <Footprints size={16} aria-hidden="true" /> Kicks today
            </h2>
            <p className="fig" aria-live="polite">
              {s.kicks}
              <small>of 10</small>
            </p>
            <Bar value={s.kicks} max={10} label="Kicks counted towards ten" />
            <div className="tray__row">
              <button type="button" className="btn btn--sm" onClick={() => demo.addKick()}>
                <Plus size={16} aria-hidden="true" /> Kick
              </button>
              <Link href="/mother/kicks" className="iconbtn" aria-label="Open the kick counter">
                <ChevronRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="tray tray--sky" aria-labelledby="water-h">
            <h2 className="label" id="water-h">
              <Droplets size={16} aria-hidden="true" /> Water today
            </h2>
            <p className="fig" aria-live="polite">
              {s.water}
              <small>of 8 glasses</small>
            </p>
            <Bar value={s.water} max={8} label="Glasses of water towards eight" />
            <div className="stepper">
              <button type="button" className="iconbtn" onClick={() => demo.setWater(s.water - 1)} disabled={s.water === 0} aria-label="One glass less">
                <Minus size={20} aria-hidden="true" />
              </button>
              <button type="button" className="iconbtn" onClick={() => demo.setWater(s.water + 1)} aria-label="One glass more">
                <Plus size={20} aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>

        <ul className="rows">
          <li>
            <Link href="/mother/care/medicine" className="row">
              <Pill size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Medicine today</b>
                <span>
                  {taken} of {dueToday.length} taken. Next: {medicines.find((m) => dueToday.includes(m.id) && !s.meds[m.id])?.name ?? "all done"}
                </span>
              </span>
              <span className="row__end">
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/mother/care" className="row">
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
          {lastFromDoctor && (
            <li>
              <Link href="/mother/messages" className="row">
                <MessageCircle size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>{myDoctor.name}</b>
                  <span>{lastFromDoctor.text.slice(0, 64)}…</span>
                </span>
                <span className="row__end">
                  <span className="mono">{lastFromDoctor.at}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          )}
          <li>
            <Link href="/mother/chat" className="row">
              <Sparkles size={20} aria-hidden="true" />
              <span className="row__main">
                <b>Ask the assistant</b>
                <span>Swelling, food, kicks, your next visit</span>
              </span>
              <span className="row__end">
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>

        <section className="card" aria-labelledby="week-h">
          <h2 id="week-h">This week</h2>
          <ul className="bullets small">
            {baby.thisWeek.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
