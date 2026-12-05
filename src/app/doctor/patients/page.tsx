"use client";

import Link from "next/link";
import { useState } from "react";
import { RiskChip } from "@/components/AppBits";
import { patients, type Risk } from "@/lib/data";

const FILTERS: { key: "all" | Risk; label: string }[] = [
  { key: "all", label: "All" },
  { key: "high", label: "High risk" },
  { key: "watch", label: "Watch" },
  { key: "normal", label: "Normal" },
];

export default function Patients() {
  const [filter, setFilter] = useState<"all" | Risk>("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = patients.filter((p) => (filter === "all" || p.risk === filter) && (!q || `${p.name} ${p.area}`.toLowerCase().includes(q)));

  return (
    <>
      <div className="doc-head">
        <div>
          <h1>Mothers</h1>
          <p>{patients.length} in your care. Open one to read her daily record.</p>
        </div>
        <div className="doc-head__actions">
          <input className="input" type="search" aria-label="Search by name or area" placeholder="Search by name or area" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <section className="panel">
        <div className="tabs" role="tablist" aria-label="Filter by risk">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label} ({f.key === "all" ? patients.length : patients.filter((p) => p.risk === f.key).length})
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="panel__body">
            <h2>No mother matches</h2>
            <p className="muted">Nothing fits &ldquo;{query}&rdquo; in this group. Clear the search or choose All.</p>
            <div>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
              >
                Show everyone
              </button>
            </div>
          </div>
        ) : (
          <div className="tbl-wrap" role="tabpanel">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Mother</th>
                  <th>Week</th>
                  <th>Risk</th>
                  <th>Why</th>
                  <th>Last BP</th>
                  <th>Blood</th>
                  <th>Due</th>
                  <th>Last seen</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="who">
                        <span className="avatar" aria-hidden="true">
                          {p.name
                            .split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                        <div>
                          <Link href={`/doctor/patients/${p.id}`}>{p.name}</Link>
                          <span className="sub">
                            {p.age} years, {p.area}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="mono">{p.week}</td>
                    <td>
                      <RiskChip risk={p.risk} />
                    </td>
                    <td>{p.reason}</td>
                    <td className="mono">{p.bp}</td>
                    <td>{p.bloodGroup}</td>
                    <td className="mono">{p.dueDate}</td>
                    <td className="mono">{p.lastSeen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
