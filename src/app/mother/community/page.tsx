"use client";

import { useState } from "react";
import { EyeOff, Heart, MessageCircle, PenLine, Send, ShieldCheck } from "lucide-react";
import { AppHead, Sheet } from "@/components/AppBits";
import { circlePosts, circleTopics, mother, type CirclePost } from "@/lib/data";

const ME = `A mum, week ${mother.week}`;

export default function Community() {
  const [posts, setPosts] = useState<CirclePost[]>(circlePosts);
  const [topic, setTopic] = useState("All");
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<string | null>("c1");
  const [reply, setReply] = useState("");
  const [writing, setWriting] = useState(false);
  const [draft, setDraft] = useState("");
  const [draftTopic, setDraftTopic] = useState(circleTopics[2]);

  const list = posts.filter((p) => topic === "All" || p.topic === topic);

  const publish = () => {
    const text = draft.trim();
    if (!text) return;
    const id = `me${posts.length}`;
    setPosts((p) => [{ id, who: ME, topic: draftTopic, text, at: "Just now", meToo: 0, replies: [] }, ...p]);
    setDraft("");
    setWriting(false);
    setTopic("All");
    setOpen(id);
  };

  const sendReply = (id: string) => {
    const text = reply.trim();
    if (!text) return;
    setPosts((p) => p.map((x) => (x.id === id ? { ...x, replies: [...x.replies, { id: `${id}r${x.replies.length}`, who: ME, text, at: "Just now" }] } : x)));
    setReply("");
  };

  return (
    <>
      <AppHead title="Mothers&rsquo; circle" sub="Anonymous. Nobody sees your name." back="/mother" sos />
      <div className="app__scroll">
        <section className="hero-card" aria-labelledby="cc-h">
          <div className="person">
            <span className="avatar avatar--lg" aria-hidden="true">
              <EyeOff size={24} />
            </span>
            <div>
              <h2 id="cc-h">Here you are &ldquo;{ME}&rdquo;</h2>
              <span>No name, photo or number. Not even your doctor or family can tell it is you.</span>
            </div>
          </div>
          <button type="button" className="btn btn--light" onClick={() => setWriting(true)}>
            <PenLine size={18} aria-hidden="true" /> Ask or share something
          </button>
        </section>

        <div className="picks" role="group" aria-label="Filter by topic">
          {["All", ...circleTopics].map((t) => (
            <button key={t} type="button" className="pick" aria-pressed={topic === t} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>

        {list.length === 0 && (
          <section className="card">
            <h2>Nothing here yet</h2>
            <p className="small">Be the first to ask about {topic.toLowerCase()}.</p>
          </section>
        )}

        {list.map((p) => {
          const mine = liked[p.id];
          const shown = open === p.id;
          return (
            <article className="card post" key={p.id} aria-label={`${p.who}, about ${p.topic.toLowerCase()}`}>
              <div className="post__meta">
                <span className="post__face" aria-hidden="true">
                  <EyeOff size={16} />
                </span>
                <div>
                  <b>{p.who}</b>
                  <span>{p.at}</span>
                </div>
                <span className="chip chip--plum">{p.topic}</span>
              </div>
              <p>{p.text}</p>
              <div className="post__acts">
                <button type="button" className="pick" aria-pressed={!!mine} onClick={() => setLiked((l) => ({ ...l, [p.id]: !l[p.id] }))}>
                  <Heart size={16} aria-hidden="true" /> Me too, {p.meToo + (mine ? 1 : 0)}
                </button>
                <button
                  type="button"
                  className="pick"
                  aria-expanded={shown}
                  onClick={() => {
                    setOpen(shown ? null : p.id);
                    setReply("");
                  }}
                >
                  <MessageCircle size={16} aria-hidden="true" /> {p.replies.length} {p.replies.length === 1 ? "reply" : "replies"}
                </button>
              </div>
              {shown && (
                <div className="post__thread">
                  {p.replies.map((r) => (
                    <div className="reply" key={r.id}>
                      <b>{r.who}</b>
                      <p>{r.text}</p>
                      <span>{r.at}</span>
                    </div>
                  ))}
                  <form
                    className="post__form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendReply(p.id);
                    }}
                  >
                    <input className="input" aria-label={`Reply to ${p.who}`} placeholder="Reply kindly, without names" value={reply} onChange={(e) => setReply(e.target.value)} />
                    <button type="submit" className="iconbtn" aria-label="Send reply" disabled={!reply.trim()}>
                      <Send size={18} aria-hidden="true" />
                    </button>
                  </form>
                </div>
              )}
            </article>
          );
        })}

        <p className="note note--ok">
          <ShieldCheck size={20} aria-hidden="true" />
          Posts are checked before others see them. This is mothers helping mothers, not medical advice. If something feels wrong, press SOS.
        </p>
      </div>

      {writing && (
        <Sheet title="Share with the circle" onClose={() => setWriting(false)}>
          <div className="field">
            <label htmlFor="cc-text">What is on your mind?</label>
            <textarea id="cc-text" className="input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="A question, a worry, or something that helped you" />
            <small>Leave out names, phone numbers and addresses.</small>
          </div>
          <div className="field">
            <span className="legend" id="cc-topic">
              Topic
            </span>
            <div className="picks" role="group" aria-labelledby="cc-topic">
              {circleTopics.map((t) => (
                <button key={t} type="button" className="pick" aria-pressed={draftTopic === t} onClick={() => setDraftTopic(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="btn" onClick={publish} disabled={!draft.trim()}>
            <EyeOff size={18} aria-hidden="true" /> Post as &ldquo;{ME}&rdquo;
          </button>
        </Sheet>
      )}
    </>
  );
}
