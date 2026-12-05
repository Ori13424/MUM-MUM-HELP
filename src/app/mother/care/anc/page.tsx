import { Check } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { ancVisits } from "@/lib/data";

const stateLabel = { done: "Done", next: "Next", later: "Later" } as const;
const stateChip = { done: "chip chip--ok", next: "chip chip--watch", later: "chip" } as const;

export default function Anc() {
  return (
    <>
      <AppHead title="Antenatal visits" sub="Four check ups before the birth" back="/mother/care" sos />
      <div className="app__scroll">
        <ol className="tl">
          {ancVisits.map((v) => (
            <li key={v.n} data-state={v.state}>
              <span className="tl__mark" aria-hidden="true">
                {v.state === "done" ? <Check size={16} /> : v.n}
              </span>
              <div className="tl__body">
                <div className="between">
                  <h2>
                    Visit {v.n}, week {v.week}
                  </h2>
                  <span className={stateChip[v.state]}>{stateLabel[v.state]}</span>
                </div>
                <p className="mono small">{v.date}</p>
                <ul className="bullets small">
                  {v.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                {v.result && <p className="note note--ok">{v.result}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
