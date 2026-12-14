"use client";

import { useEffect, useState } from "react";

// A tiny debugging story told in ASCII faces, looping.
const FACES = [
  "(・_・)", // hmm?
  "(°ロ°) !", // a bug!
  "(╯°□°)╯︵ ┻━┻", // flip the table
  "(¬_¬ )", // thinking…
  "( •_•)>⌐■-■", // got it
  "(⌐■_■)", // solved
  "ヽ(•‿•)ノ", // celebrate
];

const INTERVAL_MS = 2200;

export default function FaceCycle() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FACES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <p className="face" aria-hidden>
      {/* key change remounts the span, replaying the entry animation */}
      <span key={i}>{FACES[i]}</span>
    </p>
  );
}
