/** The product name. Change the spelling here and every logo, label and page title follows. */
export const BRAND = "MumMum Help";

const [lead, ...rest] = BRAND.split(" ");
const tail = rest.join(" ");

/** The mark: a mother's heart holding a smaller one. Colours come from the --mark-* tokens in site.css. */
export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect className="brand-mark__tile" width="32" height="32" rx="9" />
      <g transform="translate(16 16) scale(1.12) translate(-16 -16)">
        <path className="brand-mark__mum" d="M16 24.2c-5.6-3.6-9.2-7-9.2-11.2a5 5 0 0 1 9.2-2.8 5 5 0 0 1 9.2 2.8c0 4.2-3.6 7.6-9.2 11.2z" />
        <path className="brand-mark__baby" d="M16 19.6c-2.3-1.5-3.8-2.9-3.8-4.6a2.05 2.05 0 0 1 3.8-1.15 2.05 2.05 0 0 1 3.8 1.15c0 1.7-1.5 3.1-3.8 4.6z" />
      </g>
    </svg>
  );
}

/** The mark and the name together. Put it inside a link or a span with the class "brand". */
export function Brand({ mark = 32 }: { mark?: number }) {
  return (
    <>
      <BrandMark size={mark} />
      <span className="wordmark">
        {lead}
        <b>{tail}</b>
      </span>
    </>
  );
}
