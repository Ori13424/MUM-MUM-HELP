"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Conversation } from "@/components/Conversation";
import { otherThreads, patientById, type Message } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

const seeded: Record<string, Message[]> = Object.fromEntries(
  otherThreads.map((t) => [t.patientId, [{ id: "seed", from: t.unread ? "mother" : "doctor", text: t.last, at: t.at, day: "Earlier" } as Message]]),
);

export default function DoctorMessages() {
  const s = useDemo();
  const [to, setTo] = useState("nusrat");
  const [local, setLocal] = useState(seeded);

  // The patient to open can come from a link elsewhere in the dashboard (?to=sharmin).
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("to");
    if (want && patientById(want)) setTo(want);
  }, []);

  const ids = ["nusrat", ...otherThreads.map((t) => t.patientId)];
  if (!ids.includes(to)) ids.push(to);
  const threadOf = (id: string) => (id === "nusrat" ? s.messages : (local[id] ?? []));
  const thread = threadOf(to);
  const p = patientById(to);

  const send = (text: string) => {
    if (!text.trim()) return;
    if (to === "nusrat") demo.send("doctor", text);
    else setLocal((cur) => ({ ...cur, [to]: [...(cur[to] ?? []), { id: String(Date.now()), from: "doctor", text: text.trim(), at: "now", day: "Today" }] }));
  };

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Messages</h1>
          <p>Follow up with a mother between visits. She reads it in her app.</p>
        </div>
      </div>

      <section className="panel inbox">
        <ul className="inbox__list" aria-label="Conversations">
          {ids.map((id) => {
            const who = patientById(id);
            const t = threadOf(id);
            const last = t[t.length - 1];
            const unread = otherThreads.find((o) => o.patientId === id)?.unread ?? 0;
            return (
              <li key={id}>
                <button type="button" className="inbox__item" aria-current={to === id} onClick={() => setTo(id)}>
                  <b>
                    {who?.name}
                    <small className="mono">{last?.at ?? ""}</small>
                  </b>
                  <span>{last ? `${last.from === "doctor" ? "You: " : ""}${last.text}` : "No messages yet"}</span>
                  {unread > 0 && to !== id && (
                    <span>
                      <span className="chip chip--watch">{unread} unread</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="inbox__pane">
          <div className="panel__head">
            <div>
              <h2>{p?.name}</h2>
              <p>
                Week {p?.week}, {p?.area}. <span className="mono">{p?.phone}</span>
              </p>
            </div>
            <Link href={`/doctor/patients/${to}`} className="btn btn--quiet">
              Open her record
            </Link>
          </div>
          {thread.length === 0 && (
            <div className="panel__body">
              <p className="muted">No messages with {p?.name} yet. Write below to start.</p>
            </div>
          )}
          <Conversation messages={thread} me="doctor" onSend={send} placeholder={`Write to ${p?.name.split(" ")[0]}`} />
        </div>
      </section>
    </>
  );
}
