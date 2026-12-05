"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CalendarHeart, Check, Footprints, ShieldCheck, Siren, Stethoscope } from "lucide-react";
import { Bar, Switch } from "@/components/AppBits";
import { BRAND } from "@/components/Brand";
import { family } from "@/lib/data";
import { mother } from "@/lib/data";
import { demo } from "@/lib/store";

const STEPS = ["About you", "Your pregnancy", "Your health", "Your family"];
const HINTS = ["So your doctor knows who you are", "We work out your week and due date", "What a doctor should know in a hurry", "Who is told when you need help"];
const CONDITIONS = ["Anaemia", "High blood pressure", "Diabetes", "Asthma", "Thyroid"];
const BLOOD = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const DAY = 86400000;
const TODAY = Date.UTC(2026, 11, 5);

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** Week of pregnancy and due date from the first day of the last period (280 days). */
function fromLmp(lmp: string) {
  const t = Date.parse(lmp);
  if (Number.isNaN(t)) return null;
  const days = Math.floor((TODAY - t) / DAY);
  if (days < 0 || days > 300) return null;
  const due = new Date(t + 280 * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return { week: Math.floor(days / 7), day: days % 7, due, left: Math.max(0, 40 - Math.floor(days / 7)) };
}

export default function Onboarding() {
  const router = useRouter();
  // 0 is the welcome, 1 to 4 are the steps, 5 is the summary.
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [name, setName] = useState(mother.name);
  const [age, setAge] = useState(String(mother.age));
  const [phone, setPhone] = useState(mother.phone);
  const [lmp, setLmp] = useState("2026-05-23");
  const [first, setFirst] = useState(true);
  const [blood, setBlood] = useState<string>(mother.bloodGroup);
  const [conds, setConds] = useState<string[]>(["Anaemia"]);
  const [allergy, setAllergy] = useState(mother.allergies.join(", "));
  const [share, setShare] = useState(true);

  const preg = fromLmp(lmp);
  const errors = {
    name: name.trim().length < 2 ? "Please write your name." : "",
    age: Number(age) >= 13 && Number(age) <= 55 ? "" : "Please give your age in years.",
    phone: phone.replace(/\D/g, "").length >= 10 ? "" : "Please give a mobile number we can reach you on.",
    lmp: preg ? "" : "Pick a date within the last ten months.",
  };
  const blocked = (step === 1 && !!(errors.name || errors.age || errors.phone)) || (step === 2 && !!errors.lmp);
  const show = (k: keyof typeof errors) => (tried ? errors[k] : "");

  const next = () => {
    if (blocked) return setTried(true);
    setTried(false);
    setStep(step + 1);
  };
  const back = () => {
    setTried(false);
    setStep(step - 1);
  };
  const finish = () => {
    demo.setOnboarded(true);
    router.push("/mother");
  };
  const toggleCond = (c: string) => setConds((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]));

  if (step === 0) {
    return (
      <>
        <div className="app__scroll">
          <section className="welcome" aria-labelledby="o0">
            <span className="ai-mark ai-mark--lg" aria-hidden="true">
              <CalendarHeart size={26} />
            </span>
            <div className="stack">
              <h2 id="o0">{BRAND} walks beside you until your baby is born</h2>
              <p className="small">Four short steps, about two minutes. You can change any answer later.</p>
            </div>
            <ul className="benefits">
              <li>
                <i style={{ ["--t" as string]: "var(--tint-peach)" }} aria-hidden="true">
                  <Footprints size={20} />
                </i>
                <div>
                  <b>Your day, counted</b>
                  <span>Kicks, water and medicine</span>
                </div>
              </li>
              <li>
                <i style={{ ["--t" as string]: "var(--tint-sage)" }} aria-hidden="true">
                  <Stethoscope size={20} />
                </i>
                <div>
                  <b>Your care, in one place</b>
                  <span>Visits, reports and your doctor</span>
                </div>
              </li>
              <li>
                <i aria-hidden="true">
                  <Siren size={20} />
                </i>
                <div>
                  <b>Help in one press</b>
                  <span>SOS tells your family and your doctor</span>
                </div>
              </li>
            </ul>
          </section>
        </div>
        <div className="app-foot">
          <button type="button" className="btn" onClick={() => setStep(1)}>
            Start set up
          </button>
        </div>
      </>
    );
  }

  const summary = step === 5;

  return (
    <>
      <header className="app-head">
        <button type="button" className="iconbtn" aria-label="Back" onClick={back}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <div className="app-head__text">
          <h1>{summary ? "All set" : STEPS[step - 1]}</h1>
          <span>{summary ? "Check it over" : `Step ${step} of ${STEPS.length}. ${HINTS[step - 1]}`}</span>
        </div>
      </header>
      {!summary && (
        <div className="step-head">
          <Bar value={step} max={STEPS.length} label="Set up progress" />
        </div>
      )}

      <div className="app__scroll">
        {step === 1 && (
          <section className="card">
            <div className="field">
              <label htmlFor="o-name">Your name</label>
              <input id="o-name" className="input" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!show("name")} aria-describedby="o-name-e" />
              <small id="o-name-e" role="alert">
                {show("name")}
              </small>
            </div>
            <div className="field">
              <label htmlFor="o-age">Your age</label>
              <input id="o-age" className="input" name="age" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} aria-invalid={!!show("age")} aria-describedby="o-age-e" />
              <small id="o-age-e" role="alert">
                {show("age")}
              </small>
            </div>
            <div className="field">
              <label htmlFor="o-phone">Mobile number</label>
              <input id="o-phone" className="input" name="tel" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!show("phone")} aria-describedby="o-phone-e" />
              <small id="o-phone-e" role="alert">
                {show("phone") || "Your doctor and family reach you on this number."}
              </small>
            </div>
          </section>
        )}

        {step === 2 && (
          <>
            <section className="card">
              <div className="field">
                <label htmlFor="o-lmp">First day of your last period</label>
                <input id="o-lmp" className="input" name="lmp" type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} aria-invalid={!!show("lmp")} aria-describedby="o-lmp-e" />
                <small id="o-lmp-e" role="alert">
                  {show("lmp") || "A close guess is fine. Your doctor can correct it."}
                </small>
              </div>
              <div className="field">
                <span className="legend" id="o-first">
                  Is this your first pregnancy?
                </span>
                <div className="picks" role="group" aria-labelledby="o-first">
                  <button type="button" className="pick" aria-pressed={first} onClick={() => setFirst(true)}>
                    Yes
                  </button>
                  <button type="button" className="pick" aria-pressed={!first} onClick={() => setFirst(false)}>
                    No
                  </button>
                </div>
              </div>
            </section>
            {preg && (
              <section className="hero-card" aria-live="polite" aria-labelledby="o-calc">
                <div className="hero-card__top">
                  <div className="datebox" aria-hidden="true">
                    <b>{preg.week}</b>
                    <span>weeks</span>
                  </div>
                  <div>
                    <h2 id="o-calc">
                      You are {preg.week} weeks{preg.day ? ` and ${preg.day} ${preg.day === 1 ? "day" : "days"}` : ""} pregnant
                    </h2>
                    <p>
                      Due around {preg.due}, {preg.left} weeks to go.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {step === 3 && (
          <section className="card">
            <div className="field">
              <span className="legend" id="o-blood">
                Blood group, if you know it
              </span>
              <div className="picks picks--grid" role="group" aria-labelledby="o-blood">
                {BLOOD.map((b) => (
                  <button key={b} type="button" className="pick" aria-pressed={blood === b} onClick={() => setBlood(b)}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="legend" id="o-cond">
                Has a doctor told you that you have any of these?
              </span>
              <div className="picks" role="group" aria-labelledby="o-cond">
                {CONDITIONS.map((c) => (
                  <button key={c} type="button" className="pick" aria-pressed={conds.includes(c)} onClick={() => toggleCond(c)}>
                    {c}
                  </button>
                ))}
                <button type="button" className="pick" aria-pressed={conds.length === 0} onClick={() => setConds([])}>
                  None of these
                </button>
              </div>
            </div>
            <div className="field">
              <label htmlFor="o-al">Medicines you are allergic to</label>
              <input id="o-al" className="input" name="allergies" placeholder="Leave empty if none" value={allergy} onChange={(e) => setAllergy(e.target.value)} />
            </div>
          </section>
        )}

        {step === 4 && (
          <>
            <section className="card" aria-labelledby="o-fam">
              <h2 id="o-fam">Told at once if you press SOS</h2>
              {family.map((f) => (
                <div className="person" key={f.id}>
                  <span className="avatar" aria-hidden="true">
                    {initials(f.name)}
                  </span>
                  <div>
                    <b>{f.name}</b>
                    <span>
                      {f.relation}, <span className="mono">{f.phone}</span>
                    </span>
                  </div>
                  {f.alerts && <span className="chip chip--plum">SOS</span>}
                </div>
              ))}
            </section>
            <section className="card">
              <div className="person">
                <div>
                  <b>Share my day with them</b>
                  <span>{share ? "They see your kicks, water, medicine and visits." : "They hear from the app only when you press SOS."}</span>
                </div>
                <Switch on={share} onChange={() => setShare(!share)} label="Share my day with my family" />
              </div>
            </section>
            <p className="note note--ok">
              <ShieldCheck size={20} aria-hidden="true" />
              Your messages with the doctor stay between the two of you.
            </p>
          </>
        )}

        {summary && (
          <>
            <section className="hero-card" aria-labelledby="o5">
              <div className="person">
                <span className="avatar avatar--lg" aria-hidden="true">
                  <Check size={26} />
                </span>
                <div>
                  <h2 id="o5">You are set, {name.trim().split(" ")[0] || "Mum"}</h2>
                  <span>Here is what we will work from.</span>
                </div>
              </div>
              <dl className="hero-card__stats">
                <div>
                  <dt>Week</dt>
                  <dd>{preg?.week ?? mother.week}</dd>
                </div>
                <div>
                  <dt>Due</dt>
                  <dd>{preg?.due ?? mother.dueDate}</dd>
                </div>
                <div>
                  <dt>Blood</dt>
                  <dd>{blood}</dd>
                </div>
              </dl>
            </section>
            <section className="card">
              <dl className="facts">
                <div>
                  <dt>Phone</dt>
                  <dd className="mono">{phone}</dd>
                </div>
                <div>
                  <dt>Conditions</dt>
                  <dd>{conds.length ? conds.join(", ") : "None"}</dd>
                </div>
                <div>
                  <dt>Allergies</dt>
                  <dd>{allergy.trim() || "None"}</dd>
                </div>
                <div>
                  <dt>Told in an emergency</dt>
                  <dd>{family.filter((f) => f.alerts).length} people</dd>
                </div>
                <div>
                  <dt>Family sees your day</dt>
                  <dd>{share ? "Yes" : "SOS only"}</dd>
                </div>
              </dl>
            </section>
          </>
        )}
      </div>

      <div className="app-foot">
        {summary ? (
          <button type="button" className="btn" onClick={finish}>
            Open my home screen
          </button>
        ) : (
          <button type="button" className="btn" onClick={next}>
            {step === STEPS.length ? "Finish" : "Continue"}
          </button>
        )}
      </div>
    </>
  );
}
