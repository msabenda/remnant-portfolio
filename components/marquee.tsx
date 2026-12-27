/** Two tilted, counter-scrolling tapes of keywords. Pauses on hover. */
export function Marquee({ items, secondary }: { items: readonly string[]; secondary: readonly string[] }) {
  const row = (words: readonly string[], hidden = false) => words.map((word, index) => <span key={`${word}-${index}`} aria-hidden={hidden || undefined}>{word}<b aria-hidden="true">✦</b></span>);
  return <div className="tape" aria-label="Focus areas">
    <div className="tape-row"><div className="tape-track">{row(items)}{row(items, true)}</div></div>
    <div className="tape-row tape-row--rev" aria-hidden="true"><div className="tape-track">{row(secondary, true)}{row(secondary, true)}</div></div>
  </div>;
}
