"use client";

import dynamic from "next/dynamic";
import { EyeOff, Phone } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { facility, family, HOTLINE, mother, viewer } from "@/lib/data";
import { useDemo } from "@/lib/store";

const MiniMap = dynamic(() => import("@/components/MiniMap"), { ssr: false, loading: () => <p className="small">Loading the map…</p> });
const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export default function FamilyLocation() {
  const s = useDemo();
  const near = family.filter((f) => f.id !== viewer.id && f.place === "Savar");

  return (
    <>
      <AppHead title="Where she is" sub={s.sos.active ? `Live since ${s.sos.at}` : "Her home address"} back="/family" />
      <div className="app__scroll">
        {s.sos.active && (
          <section className="alert" aria-live="assertive">
            <h2>SOS is active</h2>
            <p>Her phone is sending its position until she or her doctor ends the SOS.</p>
          </section>
        )}

        {s.sharing.location ? (
          <>
            <div className="minimap">
              <MiniMap sos={s.sos.active} />
            </div>
            <section className="card" aria-labelledby="loc-h">
              <h2 id="loc-h">{mother.address}</h2>
              <dl className="facts">
                <div>
                  <dt>Nearest care</dt>
                  <dd>{facility.name}</dd>
                </div>
                <div>
                  <dt>Distance</dt>
                  <dd>1.2 km, about 8 minutes by CNG</dd>
                </div>
                <div>
                  <dt>Transport arranged</dt>
                  <dd>Rafiq, 01719 000 455</dd>
                </div>
              </dl>
            </section>
          </>
        ) : (
          <section className="card">
            <h2>
              <EyeOff size={18} aria-hidden="true" /> Location is not shared
            </h2>
            <p className="small">{mother.first} has turned location sharing off. It turns on by itself if she presses SOS.</p>
          </section>
        )}

        <section className="stack" aria-labelledby="near-h">
          <h2 id="near-h">People who can reach her</h2>
          <ul className="rows">
            <li>
              <a href={tel(mother.phone)} className="row">
                <Phone size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>Call {mother.first}</b>
                  <span className="mono">{mother.phone}</span>
                </span>
              </a>
            </li>
            {near.map((f) => (
              <li key={f.id}>
                <a href={tel(f.phone)} className="row">
                  <Phone size={20} aria-hidden="true" />
                  <span className="row__main">
                    <b>
                      {f.name}, her {f.relation.toLowerCase()}
                    </b>
                    <span>Lives in {f.place}, minutes away</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={`tel:${HOTLINE}`} className="row">
                <Phone size={20} aria-hidden="true" />
                <span className="row__main">
                  <b>Call {HOTLINE} for her</b>
                  <span>The national health hotline, any hour</span>
                </span>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
