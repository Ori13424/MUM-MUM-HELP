"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RiskChip } from "@/components/AppBits";
import { mother, patientById, patients, type Patient } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

// Leaflet needs the browser, so the map loads on the client only.
const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => <p className="panel__body muted">Loading the map…</p>,
});

export default function EmergencyMap() {
  const s = useDemo();
  const [focus, setFocus] = useState<Patient | null>(null);
  const nusrat = patientById("nusrat") ?? null;

  useEffect(() => {
    if (s.sos.active && nusrat) setFocus(nusrat);
  }, [s.sos.active, nusrat]);

  const ordered = [...patients].sort((a, b) => ({ high: 0, watch: 1, normal: 2 })[a.risk] - { high: 0, watch: 1, normal: 2 }[b.risk]);

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Emergency map</h1>
          <p>Where each mother lives, coloured by risk. An SOS shows her live location.</p>
        </div>
        <div className="legend" aria-label="Map key">
          <span>
            <i className="pin pin--high" /> High risk
          </span>
          <span>
            <i className="pin pin--watch" /> Watch
          </span>
          <span>
            <i className="pin" /> Normal
          </span>
          <span>
            <i className="pin pin--home" /> Health complex
          </span>
        </div>
      </div>

      {s.sos.active ? (
        <section className="sos-bar" aria-live="assertive">
          <div>
            <h2>
              {mother.name} pressed SOS at <span className="mono">{s.sos.at}</span>
            </h2>
            <p>
              {mother.address}, 1.2 km from the health complex. Phone <span className="mono">{mother.phone}</span>
            </p>
          </div>
          <div className="sos-bar__acts">
            <a href={`tel:${mother.phone.replace(/\s/g, "")}`} className="btn btn--quiet">
              Call her
            </a>
            <Link href="/doctor/patients/nusrat" className="btn btn--quiet">
              Open her record
            </Link>
            <button type="button" className="btn btn--quiet" onClick={() => demo.clearSos()}>
              Mark as handled
            </button>
          </div>
        </section>
      ) : null}

      <div className="cols cols--side">
        <div className="map">
          <MapView focus={focus} sosId={s.sos.active ? "nusrat" : null} />
        </div>
        <section className="panel" aria-labelledby="map-list">
          <div className="panel__head">
            <h2 id="map-list">Mothers on the map</h2>
          </div>
          <ul className="queue">
            {ordered.map((p) => {
              const sos = s.sos.active && p.id === "nusrat";
              return (
                <li key={p.id} style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
                  <div className="queue__who">
                    <Link href={`/doctor/patients/${p.id}`}>{p.name}</Link>
                    <span>
                      {p.area}, week {p.week}
                    </span>
                    <span>{sos ? <span className="chip chip--high">SOS active</span> : <RiskChip risk={p.risk} />}</span>
                  </div>
                  <button type="button" className="btn btn--quiet" onClick={() => setFocus(p)}>
                    Show
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {!s.sos.active && (
        <p className="muted">
          No SOS is active. To see one arrive, open the <Link href="/mother/sos" className="textlink">mother app</Link> and press SOS.
        </p>
      )}
    </>
  );
}
