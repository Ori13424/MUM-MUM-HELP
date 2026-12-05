"use client";

import { Send } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { Message } from "@/lib/data";

/** The doctor and mother conversation, used in her app and in the doctor's dashboard. */
export function Conversation({
  messages,
  me,
  onSend,
  placeholder,
  scrollClass,
}: {
  scrollClass?: string;
  messages: Message[];
  me: Message["from"];
  onSend: (text: string) => void;
  placeholder: string;
}) {
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);

  const thread = (
    <div className="thread" aria-live="polite">
      {messages.map((m, i) => (
        <Fragment key={m.id}>
          {(i === 0 || messages[i - 1].day !== m.day) && <span className="thread__day">{m.day}</span>}
          <div className={`bubble${m.from === me ? " bubble--me" : ""}`}>
            <p>{m.text}</p>
            <time className="mono">{m.at}</time>
          </div>
        </Fragment>
      ))}
      <div ref={end} />
    </div>
  );

  return (
    <>
      {scrollClass ? <div className={scrollClass}>{thread}</div> : thread}
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          onSend(text);
          setText("");
        }}
      >
        <input className="input" name="message" aria-label="Message" placeholder={placeholder} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="iconbtn" aria-label="Send message" disabled={!text.trim()}>
          <Send size={20} aria-hidden="true" />
        </button>
      </form>
    </>
  );
}
