"use client";

import Link from "next/link";
import { Bell, BookOpen, ChevronRight, ClipboardCheck, MapPin, UserPlus } from "lucide-react";
import { useState } from "react";
import { AppHead, Sheet, Switch } from "@/components/AppBits";
import { family, mother, viewer } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const LINKS = [
  { href: "/family/plan", icon: ClipboardCheck, title: "Birth plan", sub: "Transport, donors, money, the bag" },
  { href: "/family/location", icon: MapPin, title: "Where she is", sub: "Her address and the nearest care" },
  { href: "/family/learn", icon: BookOpen, title: "How to help", sub: "What matters this week" },
  { href: "/family/alerts", icon: Bell, title: "Alerts and SOS", sub: "What the app has told you" },
];

const NOTIF = [
  { id: "sos", title: "SOS", sub: "Rings even when your phone is silent" },
  { id: "kicks", title: "Fewer kicks than usual", sub: "When a day falls under ten" },
  { id: "medicine", title: "Medicine missed", sub: "At nine in the evening, her time" },
  { id: "visits", title: "Visits", sub: "The day before, and the result after" },
  { id: "daily", title: "A summary every evening", sub: "Kicks, water and medicine in one message" },
];

export default function FamilyMore() {
  const s = useDemo();
  const [invite, setInvite] = useState(false);
  const [invited, setInvited] = useState("");
  const [name, setName] = useState("");

  return (
    <>
      <AppHead title="More" sub={`${viewer.name}, ${viewer.relation.toLowerCase()}`} />
      <div className="app__scroll">
        <ul className="rows">
          {LINKS.map(({ href, icon: Icon, title, sub }) => (
            <li key={href}>
              <Link href={href} className="row">
                <Icon size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>{title}</b>
                  <span>{sub}</span>
                </span>
                <span className="row__end">
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="stack" aria-labelledby="fm-circle">
          <div className="sect">
            <h2 id="fm-circle">{mother.first}&rsquo;s family circle</h2>
            <button type="button" className="textlink" style={{ background: "none", border: 0, cursor: "pointer" }} onClick={() => setInvite(true)}>
              Invite
            </button>
          </div>
          <ul className="rows">
            {family.map((f) => (
              <li key={f.id}>
                <div className="row">
                  <span className="avatar" aria-hidden="true">
                    {f.name[0]}
                  </span>
                  <span className="row__main">
                    <b>
                      {f.name}
                      {f.id === viewer.id ? " (you)" : ""}
                    </b>
                    <span>
                      {f.relation}, in {f.place}
                    </span>
                  </span>
                  <span className="row__end">{f.alerts ? <span className="chip chip--plum">SOS alerts</span> : <span className="chip">Updates only</span>}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="small" role="status" aria-live="polite">
            {invited ? `Invitation sent to ${invited}. ${mother.first} has to approve it before they see anything.` : `${mother.first} decides who is in the circle and what each person sees.`}
          </p>
        </section>

        <section className="stack" aria-labelledby="fm-notif">
          <h2 id="fm-notif">What this phone tells you</h2>
          <ul className="rows">
            {NOTIF.map((n) => (
              <li key={n.id}>
                <div className="row">
                  <span className="row__main">
                    <b>{n.title}</b>
                    <span>{n.sub}</span>
                  </span>
                  <Switch on={!!s.familyNotif[n.id]} onChange={() => demo.toggle("familyNotif", n.id)} label={n.title} disabled={n.id === "sos"} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {invite && (
        <Sheet title="Invite a family member" onClose={() => setInvite(false)}>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              setInvited(name.trim());
              setName("");
              setInvite(false);
            }}
          >
            <div className="field">
              <label htmlFor="inv-name">Their name</label>
              <input id="inv-name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" required />
            </div>
            <div className="field">
              <label htmlFor="inv-phone">Their mobile number</label>
              <input id="inv-phone" className="input" inputMode="tel" autoComplete="off" placeholder="01XXX XXX XXX" required />
              <small>They get a text with a link to the family app.</small>
            </div>
            <button type="submit" className="btn">
              <UserPlus size={18} aria-hidden="true" /> Send the invitation
            </button>
          </form>
        </Sheet>
      )}
    </>
  );
}
