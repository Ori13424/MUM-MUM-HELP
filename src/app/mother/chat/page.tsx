"use client";

import Link from "next/link";
import { Apple, ArrowRight, Baby, Droplets, Footprints, Moon, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppHead } from "@/components/AppBits";
import { chatScript, dangerWords, mother } from "@/lib/data";

type Turn = { id: number; me: boolean; text: string; link?: { href: string; label: string } };

const ICONS = [Footprints, Apple, Baby, Moon, Droplets, Sparkles];

function answer(q: string): Omit<Turn, "id" | "me"> {
  const lower = q.toLowerCase();
  if (dangerWords.some((w) => lower.includes(w))) {
    return {
      text: "That can be a danger sign. Please do not wait for me. Press SOS now so your family and your doctor are told, or call 16263.",
      link: { href: "/mother/sos", label: "Open SOS" },
    };
  }
  const scripted = chatScript.find((c) => c.q === q);
  if (scripted) return { text: scripted.a, link: scripted.link };
  return {
    text: "In this prototype I can answer the suggested questions. In the full app I will answer from your own record and national antenatal guidance, and I will always say when you should see your doctor.",
  };
}

export default function Chat() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [turns, thinking]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean || thinking) return;
    setTurns((t) => [...t, { id: t.length, me: true, text: clean }]);
    setText("");
    setThinking(true);
    timer.current = setTimeout(() => {
      setTurns((t) => [...t, { id: t.length, me: false, ...answer(clean) }]);
      setThinking(false);
    }, 650);
  };

  const asked = new Set(turns.filter((t) => t.me).map((t) => t.text));
  const left = chatScript.filter((c) => !asked.has(c.q));
  const fresh = turns.length === 0;

  return (
    <>
      <AppHead title="Assistant" sub="Not a doctor. It tells you when to see one." sos />
      <div className="app__scroll">
        {fresh ? (
          <>
            <section className="ai-hello" aria-labelledby="ai-h">
              <span className="ai-mark ai-mark--lg" aria-hidden="true">
                <Sparkles size={26} />
              </span>
              <h2 id="ai-h">Assalamu alaikum, {mother.first}</h2>
              <p className="small">
                Ask about week {mother.week} in your own words. If anything sounds urgent I will tell you to get help straight away.
              </p>
            </section>
            <div className="sect">
              <h2>Mothers at your week often ask</h2>
            </div>
            <div className="asks">
              {chatScript.map((c, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <button key={c.q} type="button" className="ask" onClick={() => ask(c.q)}>
                    <Icon size={20} aria-hidden="true" />
                    {c.q}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="thread" aria-live="polite">
              {turns.map((t) =>
                t.me ? (
                  <div key={t.id} className="bubble bubble--me">
                    <p>{t.text}</p>
                  </div>
                ) : (
                  <div key={t.id} className="ai-row">
                    <span className="ai-mark" aria-hidden="true">
                      <Sparkles size={16} />
                    </span>
                    <div className="bubble">
                      <p>{t.text}</p>
                      {t.link && (
                        <p>
                          <Link href={t.link.href} className="label">
                            {t.link.label} <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        </p>
                      )}
                    </div>
                  </div>
                ),
              )}
              {thinking && (
                <div className="ai-row">
                  <span className="ai-mark" aria-hidden="true">
                    <Sparkles size={16} />
                  </span>
                  <div className="bubble" role="status" aria-label="The assistant is writing">
                    <span className="typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                </div>
              )}
            </div>
            {!thinking && left.length > 0 && (
              <div className="prompts" aria-label="More questions">
                {left.map((c) => (
                  <button key={c.q} type="button" className="prompt" onClick={() => ask(c.q)}>
                    {c.q}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        <div ref={end} />
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          ask(text);
        }}
      >
        <input className="input" name="question" aria-label="Your question" placeholder="Ask about your pregnancy" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="iconbtn" aria-label="Send" disabled={!text.trim() || thinking}>
          <Send size={20} aria-hidden="true" />
        </button>
      </form>
    </>
  );
}
