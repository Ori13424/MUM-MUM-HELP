"use client";

import Link from "next/link";
import { Check, ChevronRight, FileText, FlaskConical, ScanLine, ScanText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppHead, Sheet } from "@/components/AppBits";
import { medicines, myDoctor, reports } from "@/lib/data";
import { demo, useDemo, type RxMed } from "@/lib/store";

type Doc = { id: string; kind: string; title: string; date: string; from: string; summary: string; lines: { label: string; value: string }[]; isNew?: boolean };

const icons = { Scan: ScanLine, "Lab test": FlaskConical, Prescription: FileText, Report: FileText } as const;

const SLOTS = [
  { key: "after breakfast", when: "After breakfast", time: "09:00" },
  { key: "morning", when: "In the morning", time: "08:00" },
  { key: "after lunch", when: "After lunch", time: "13:30" },
  { key: "after dinner", when: "After dinner", time: "21:00" },
  { key: "night", when: "At night", time: "22:00" },
  { key: "friday", when: "Every Friday", time: "09:00" },
];
const bare = (name: string) =>
  name
    .replace(/\s*\d+\s*mg/i, "")
    .trim()
    .toLowerCase();

/** Pulls each medicine, its time and its duration out of a prescription's lines. */
function readPrescription(d: Doc): RxMed[] {
  return d.lines
    .filter((l) => /\b(tablet|capsule|spoon|drop)s?\b/i.test(l.value))
    .map((l) => {
      const lower = l.value.toLowerCase();
      const slot = SLOTS.find((s) => lower.includes(s.key));
      const dur = lower.match(/for (\d+ (?:day|week|month)s?)/);
      const dose = l.value.match(/^\S+\s+\S+/)?.[0] ?? l.value;
      return {
        id: `${d.id}-${bare(l.label).replace(/\W+/g, "-")}`,
        name: l.label,
        dose,
        when: slot?.when ?? "As your doctor wrote",
        time: slot?.time ?? "",
        duration: dur ? `For ${dur[1]}` : "Until your doctor says stop",
        from: d.title,
      };
    });
}

export default function Reports() {
  const s = useDemo();
  const [open, setOpen] = useState<Doc | null>(null);
  const [scan, setScan] = useState<"idle" | "reading" | "done" | "added">("idle");
  const [found, setFound] = useState<RxMed[]>([]);
  const [skip, setSkip] = useState<Record<string, boolean>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const fromDoctor: Doc[] = s.sent.map((d) => ({
    id: d.id,
    kind: d.kind,
    title: d.title,
    date: `Today, ${d.at}`,
    from: myDoctor.name,
    summary: d.note || "Sent from the doctor's dashboard.",
    lines: d.lines,
    isNew: true,
  }));
  const all: Doc[] = [...fromDoctor, ...reports];

  const have = (m: RxMed) => medicines.some((x) => x.name.toLowerCase() === bare(m.name)) || s.rxMeds.some((x) => x.id === m.id);
  const fresh = found.filter((m) => !have(m));
  const chosen = fresh.filter((m) => !skip[m.id]);

  const show = (d: Doc | null) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(d);
    setScan("idle");
    setFound([]);
    setSkip({});
  };
  const read = () => {
    if (!open) return;
    const doc = open;
    setScan("reading");
    timer.current = setTimeout(() => {
      setFound(readPrescription(doc));
      setScan("done");
    }, 1100);
  };
  const add = () => {
    demo.addRxMeds(chosen);
    setScan("added");
  };

  return (
    <>
      <AppHead title="My reports" sub={`${all.length} documents`} back="/mother/care" sos />
      <div className="app__scroll">
        <ul className="rows">
          {all.map((d) => {
            const Icon = icons[d.kind as keyof typeof icons] ?? FileText;
            return (
              <li key={d.id}>
                <button type="button" className="row" onClick={() => show(d)}>
                  <Icon size={20} aria-hidden="true" />
                  <span className="row__main">
                    <b>{d.title}</b>
                    <span>
                      {d.kind}, <span className="mono">{d.date}</span>
                    </span>
                    <span>{d.summary}</span>
                  </span>
                  <span className="row__end">
                    {d.isNew && <span className="chip chip--watch">New</span>}
                    <ChevronRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="small">Open a prescription and the app can read it and add each medicine, with its time, to your medicine list.</p>
      </div>

      {open && (
        <Sheet title={open.title} onClose={() => show(null)}>
          <p className="small">
            {open.kind} from {open.from}, <span className="mono">{open.date}</span>
          </p>

          {(scan === "idle" || scan === "reading") && (
            <>
              <dl className="facts">
                {open.lines.map((l) => (
                  <div key={l.label}>
                    <dt>{l.label}</dt>
                    <dd>{l.value}</dd>
                  </div>
                ))}
              </dl>
              <p>{open.summary}</p>
            </>
          )}

          {open.kind === "Prescription" && scan === "idle" && (
            <div className="stack">
              <button type="button" className="btn" onClick={read}>
                <ScanText size={18} aria-hidden="true" /> Read and add to my medicine
              </button>
              <p className="small">Finds each medicine, when to take it and for how long. You choose what to add.</p>
            </div>
          )}

          {scan === "reading" && (
            <p className="note" role="status">
              <ScanText size={20} aria-hidden="true" />
              <span>
                Reading the prescription
                <span className="typing" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            </p>
          )}

          {(scan === "done" || scan === "added") && (
            <div className="stack" aria-live="polite">
              <h3 className="label">
                {found.length ? `Found ${found.length} ${found.length === 1 ? "medicine" : "medicines"}` : "No medicine found in this document"}
              </h3>
              {found.length > 0 && (
                <ul className="rows">
                  {found.map((m) => {
                    const old = have(m);
                    return (
                      <li key={m.id}>
                        <div className="row">
                          <span className="row__main">
                            <b>{m.name}</b>
                            <span>
                              <span className="mono">{m.dose}</span>, {m.when.toLowerCase()}
                              {m.time && (
                                <>
                                  , <span className="mono">{m.time}</span>
                                </>
                              )}
                            </span>
                            <span>{m.duration}</span>
                          </span>
                          {old || scan === "added" ? (
                            <span className="chip chip--ok">{scan === "added" && !skip[m.id] ? "Added" : old ? "In your list" : "Skipped"}</span>
                          ) : (
                            <button type="button" className="tick" aria-pressed={!skip[m.id]} aria-label={`Add ${m.name}`} onClick={() => setSkip((k) => ({ ...k, [m.id]: !k[m.id] }))}>
                              <Check size={22} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
              {scan === "done" && fresh.length > 0 && (
                <button type="button" className="btn" onClick={add} disabled={chosen.length === 0}>
                  Add {chosen.length} to my medicine
                </button>
              )}
              {scan === "done" && found.length > 0 && fresh.length === 0 && <p className="small">All of these are already in your medicine list.</p>}
              {scan === "added" && (
                <>
                  <p className="note note--ok">
                    <Check size={20} aria-hidden="true" />
                    Added, with a reminder at each time. Your family and doctor will see when you tick them.
                  </p>
                  <Link href="/mother/care/medicine" className="btn btn--quiet">
                    Open my medicine
                  </Link>
                </>
              )}
              <p className="small">Check the list against the paper. If anything looks different, ask your doctor.</p>
            </div>
          )}
        </Sheet>
      )}
    </>
  );
}
