// Small SVG charts for the doctor's record view. Colours come from the stylesheet (doctor.css).

const W = 300;
const H = 132;
const PAD = { l: 8, r: 8, t: 18, b: 22 };

function xs(n: number) {
  const span = W - PAD.l - PAD.r;
  return (i: number) => PAD.l + (span / n) * (i + 0.5);
}

/** One bar per day. Bars under `lowBelow` are drawn in the warning colour; the last bar is today. */
export function Bars({ values, labels, lowBelow, title }: { values: number[]; labels: string[]; lowBelow?: number; title: string }) {
  const max = Math.max(...values, lowBelow ?? 0, 1);
  const x = xs(values.length);
  const bw = Math.min(26, (W - PAD.l - PAD.r) / values.length - 8);
  const y = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} />
      {values.map((v, i) => {
        const low = lowBelow !== undefined && v < lowBelow;
        const now = i === values.length - 1;
        return (
          <g key={i}>
            <rect className={`cbar${low ? " cbar--low" : now ? " cbar--now" : ""}`} x={x(i) - bw / 2} y={y(v)} width={bw} height={Math.max(1, H - PAD.b - y(v))} rx={3} />
            <text className="val" x={x(i)} y={y(v) - 5} textAnchor="middle">
              {v}
            </text>
            <text x={x(i)} y={H - 6} textAnchor="middle">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Two lines over the same days (systolic and diastolic pressure). */
export function Lines({ a, b, labels, title }: { a: number[]; b: number[]; labels: string[]; title: string }) {
  const all = [...a, ...b];
  const min = Math.min(...all) - 8;
  const max = Math.max(...all) + 8;
  const x = xs(a.length);
  const y = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - (v - min) / (max - min));
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} />
      <path className="line" d={path(a)} />
      <path className="line line--2" d={path(b)} />
      {a.map((v, i) => (
        <g key={i}>
          <circle className="dot" cx={x(i)} cy={y(v)} r={3} />
          <circle className="dot dot--2" cx={x(i)} cy={y(b[i])} r={3} />
          {i === a.length - 1 && (
            <>
              <text className="val" x={x(i)} y={y(v) - 7} textAnchor="middle">
                {v}
              </text>
              <text className="val" x={x(i)} y={y(b[i]) + 14} textAnchor="middle">
                {b[i]}
              </text>
            </>
          )}
          <text x={x(i)} y={H - 6} textAnchor="middle">
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** A ring split by share. Segment colours come from the stylesheet (seg--high, seg--watch, seg--normal). */
export function Donut({ parts, title, children }: { parts: { key: string; value: number }[]; title: string; children: React.ReactNode }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((t, p) => t + p.value, 0) || 1;
  let at = 0;
  return (
    <div className="donut" role="img" aria-label={title}>
      <svg viewBox="0 0 132 132" aria-hidden="true">
        <circle className="seg--track" cx="66" cy="66" r={r} />
        {parts.map((p) => {
          const len = (p.value / total) * c;
          const el = <circle key={p.key} className={`seg--${p.key}`} cx="66" cy="66" r={r} strokeDasharray={`${Math.max(0, len - 3)} ${c}`} strokeDashoffset={-at} />;
          at += len;
          return el;
        })}
      </svg>
      <div className="donut__in">{children}</div>
    </div>
  );
}
