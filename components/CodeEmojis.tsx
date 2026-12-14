// Floating code emojis / symbols behind the hero. Pure CSS animation.
// Values are fixed (not random) so server and client render the same markup.

const ITEMS: { c: string; x: number; size: number; dur: number; delay: number; sway: number }[] = [
  { c: "💻", x: 6, size: 2.6, dur: 18, delay: 0, sway: 20 },
  { c: "</>", x: 15, size: 1.6, dur: 14, delay: -6, sway: -16 },
  { c: "☕", x: 24, size: 2.0, dur: 20, delay: -12, sway: 14 },
  { c: "{ }", x: 33, size: 1.8, dur: 16, delay: -3, sway: -22 },
  { c: "🐛", x: 42, size: 1.9, dur: 22, delay: -15, sway: 18 },
  { c: "⌨️", x: 51, size: 2.4, dur: 17, delay: -9, sway: -12 },
  { c: "=>", x: 60, size: 1.5, dur: 13, delay: -1, sway: 16 },
  { c: "🚀", x: 68, size: 2.2, dur: 19, delay: -7, sway: -20 },
  { c: "💡", x: 76, size: 2.0, dur: 15, delay: -11, sway: 12 },
  { c: "01", x: 84, size: 1.5, dur: 21, delay: -4, sway: -14 },
  { c: "⚙️", x: 91, size: 2.3, dur: 18, delay: -14, sway: 18 },
  { c: "🧑‍💻", x: 97, size: 2.4, dur: 23, delay: -18, sway: -18 },
  { c: "( )", x: 11, size: 1.4, dur: 24, delay: -20, sway: 10 },
  { c: "🔧", x: 38, size: 1.8, dur: 25, delay: -21, sway: -10 },
  { c: ";", x: 56, size: 2.0, dur: 20, delay: -17, sway: 12 },
  { c: "🖥️", x: 80, size: 2.2, dur: 26, delay: -23, sway: -16 },
];

export default function CodeEmojis() {
  return (
    <div className="emoji-field" aria-hidden>
      {ITEMS.map((it, i) => (
        <span
          key={i}
          className={/^[\x20-\x7e]+$/.test(it.c) ? "glyph" : undefined}
          style={
            {
              left: `${it.x}%`,
              "--size": it.size,
              animationDuration: `${it.dur}s`,
              animationDelay: `${it.delay}s`,
              "--sway": `${it.sway}px`,
            } as React.CSSProperties
          }
        >
          {it.c}
        </span>
      ))}
    </div>
  );
}
