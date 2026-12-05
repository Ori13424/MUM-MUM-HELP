"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { AppHead, Sheet } from "@/components/AppBits";
import { doctors, type Doctor } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function FindDoctor() {
  const { booking } = useDemo();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Doctor | null>(null);
  const [slot, setSlot] = useState("");

  const q = query.trim().toLowerCase();
  const shown = doctors.filter((d) => !q || `${d.name} ${d.title} ${d.place}`.toLowerCase().includes(q));

  const choose = (d: Doctor) => {
    setOpen(d);
    setSlot(d.slots[0]);
  };

  return (
    <>
      <AppHead title="Find a doctor" sub="Nearest first" back="/mother/care" sos />
      <div className="app__scroll">
        <div className="field">
          <label htmlFor="doc-q">Search by name, place or kind of care</label>
          <input id="doc-q" className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="For example, midwife" />
        </div>

        {shown.length === 0 && (
          <div className="card">
            <h2>No one matches &ldquo;{query}&rdquo;</h2>
            <p className="small">Try a place name such as Savar or Ashulia, or clear the search to see everyone nearby.</p>
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => setQuery("")}>
              Clear the search
            </button>
          </div>
        )}

        {shown.map((d) => {
          const mine = booking?.doctorId === d.id;
          return (
            <section key={d.id} className="card" aria-labelledby={`d-${d.id}`}>
              <div className="between">
                <h2 id={`d-${d.id}`}>{d.name}</h2>
                <span className="chip mono">{d.distance}</span>
              </div>
              <p className="small">{d.title}</p>
              <p className="label">
                <MapPin size={16} aria-hidden="true" /> {d.place}
              </p>
              <dl className="facts">
                <div>
                  <dt>Sees patients</dt>
                  <dd>{d.days}</dd>
                </div>
                <div>
                  <dt>Fee</dt>
                  <dd>{d.fee}</dd>
                </div>
                <div>
                  <dt>{mine ? "Your visit" : "Next free time"}</dt>
                  <dd className="mono">{mine ? booking?.slot : d.nextSlot}</dd>
                </div>
              </dl>
              {mine ? (
                <button type="button" className="btn btn--quiet btn--sm" onClick={() => demo.cancelBooking()}>
                  Cancel this visit
                </button>
              ) : (
                <button type="button" className="btn btn--sm" onClick={() => choose(d)}>
                  Book a visit
                </button>
              )}
            </section>
          );
        })}
      </div>

      {open && (
        <Sheet title={`Book ${open.name}`} onClose={() => setOpen(null)}>
          <p className="small">{open.place}</p>
          <fieldset className="seg">
            <legend>Choose a time</legend>
            {open.slots.map((sl, i) => (
              <span key={sl}>
                <input type="radio" name="slot" id={`slot-${i}`} value={sl} checked={slot === sl} onChange={() => setSlot(sl)} />
                <label htmlFor={`slot-${i}`} className="mono">
                  {sl}
                </label>
              </span>
            ))}
          </fieldset>
          <button
            type="button"
            className="btn"
            onClick={() => {
              demo.book(open.id, slot);
              setOpen(null);
            }}
          >
            Book {slot}
          </button>
        </Sheet>
      )}
    </>
  );
}
