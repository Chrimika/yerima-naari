/**
 * Original illustrations of the site, drawn in SVG (nothing to download for the visitor).
 * The geometric motifs are inspired by the weaving and calabash decoration of the Grand Nord.
 */

/** Woven border: diamonds and triangles. `id` must be unique in the page. */
export function WovenStrip({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden className={`block w-full h-4 ${className}`}>
      <defs>
        <pattern id={id} width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 1 L23 8 L16 15 L9 8 Z" fill="var(--orange-light)" />
          <path d="M16 5 L19 8 L16 11 L13 8 Z" fill="var(--sand)" />
          <path d="M0 1 L7 8 L0 15 Z M32 1 L25 8 L32 15 Z" fill="var(--teal)" />
          <path d="M5 2 L8 0 L11 2 M21 14 L24 16 L27 14" stroke="var(--sand)" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Hand-drawn underline, placed under a word. */
export function Swoosh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} aria-hidden fill="none" strokeLinecap="round">
      <path className="draw" pathLength="1" d="M5 17 C66 6 160 3 295 10" stroke="var(--orange-light)" strokeWidth="7" />
      <path className="draw" pathLength="1" d="M44 21 C120 14 196 14 262 18" stroke="var(--teal)" strokeWidth="3" style={{ animationDelay: "0.85s" }} />
    </svg>
  );
}

export type MotifName = "weave" | "sun" | "growth" | "steps" | "circles";

/** Corner decoration of a card, drawn in the current text colour. */
export function Motif({ name, className = "" }: { name: MotifName; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      {name === "weave" &&
        [0, 1, 2, 3].flatMap((row) =>
          [0, 1, 2, 3].map((col) => {
            const x = 25 + col * 50;
            const y = 25 + row * 50;
            return (
              <g key={`${row}-${col}`}>
                <path d={`M${x} ${y - 25} L${x + 25} ${y} L${x} ${y + 25} L${x - 25} ${y} Z`} />
                <path d={`M${x} ${y - 10} L${x + 10} ${y} L${x} ${y + 10} L${x - 10} ${y} Z`} fill={(row + col) % 2 === 0 ? "currentColor" : "none"} />
              </g>
            );
          }),
        )}
      {name === "sun" && (
        <>
          <circle cx="100" cy="100" r="22" fill="currentColor" />
          {[40, 58, 76, 94].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} strokeDasharray={r % 36 === 4 ? "3 8" : undefined} />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d="M100 2 V14" transform={`rotate(${i * 22.5} 100 100)`} />
          ))}
        </>
      )}
      {name === "growth" && (
        <>
          {[0, 1, 2, 3].map((col) =>
            Array.from({ length: col * 2 + 2 }, (_, i) => (
              <ellipse key={`${col}-${i}`} cx={34 + col * 46} cy={180 - i * 18} rx="20" ry="7" />
            )),
          )}
        </>
      )}
      {name === "steps" && (
        <>
          <path d="M8 188 H52 V150 H96 V112 H140 V74 H184 V36" />
          <path d="M8 168 H32 V130 H76 V92 H120 V54 H164 V16" strokeDasharray="3 8" />
          <path d="M168 40 L184 22 L200 40" />
        </>
      )}
      {name === "circles" && (
        <>
          <circle cx="100" cy="66" r="48" />
          <circle cx="66" cy="126" r="48" />
          <circle cx="134" cy="126" r="48" />
          <circle cx="100" cy="106" r="14" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/** The same weave, standing up: the seam between a photo and a panel. `id` must be unique. */
export function WovenStripVertical({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden className={`h-full w-4 bg-night ${className}`}>
      <defs>
        <pattern id={id} width="16" height="32" patternUnits="userSpaceOnUse">
          <path d="M1 16 L8 9 L15 16 L8 23 Z" fill="var(--orange-light)" />
          <path d="M5 16 L8 13 L11 16 L8 19 Z" fill="var(--sand)" />
          <path d="M1 0 L8 7 L15 0 Z M1 32 L8 25 L15 32 Z" fill="var(--teal)" />
          <path d="M2 5 L0 8 L2 11 M14 21 L16 24 L14 27" stroke="var(--sand)" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
