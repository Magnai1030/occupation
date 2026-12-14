"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { content, defaultLang, langs, type Lang, type Content } from "@/content";
import { buildSlides, type Mode, type Slide } from "./slides";
import Reveal from "./Reveal";
import Progress from "./Progress";

const LANG_KEY = "lang";

function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(defaultLang);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const saved = fromUrl ?? localStorage.getItem(LANG_KEY);
    if (saved && (langs as string[]).includes(saved)) setLangState(saved as Lang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(LANG_KEY, l);
    setLangState(l);
  };
  return [lang, setLang];
}

function Toolbar({ mode, lang, setLang, c }: { mode: Mode; lang: Lang; setLang: (l: Lang) => void; c: Content }) {
  return (
    <div className="toolbar">
      <div className="lang-toggle" role="group" aria-label="Language">
        {langs.map((l) => (
          <button key={l} className={l === lang ? "on" : ""} aria-pressed={l === lang} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      {mode === "scroll" ? (
        <Link className="tool-btn" href="/present">
          {c.ui.present}
        </Link>
      ) : (
        <Link className="tool-btn" href="/">
          {c.ui.exit}
        </Link>
      )}
    </div>
  );
}

function ScrollView({ slides }: { slides: Slide[] }) {
  return (
    <main className="scroll-view">
      <Progress />
      {slides.map((s) => (
        <section key={s.id} id={s.id} className={`s-${s.kind}`}>
          <Reveal className="inner">{s.content}</Reveal>
        </section>
      ))}
    </main>
  );
}

function Deck({ slides, c }: { slides: Slide[]; c: Content }) {
  const router = useRouter();
  const n = slides.length;
  const [i, setI] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((d: number) => setI((x) => Math.max(0, Math.min(n - 1, x + d))), [n]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  // Start on the slide in the URL hash (#1 … #n), keep the hash in sync.
  useEffect(() => {
    const k = parseInt(window.location.hash.slice(1), 10);
    if (k >= 1 && k <= n) setI(k - 1);
  }, [n]);
  useEffect(() => {
    history.replaceState(null, "", `#${i + 1}`);
    const el = document.querySelector<HTMLElement>(".slide.active");
    if (el) el.scrollTop = 0;
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
        case "Enter":
          e.preventDefault();
          go(1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          e.preventDefault();
          go(-1);
          break;
        case "Home":
          setI(0);
          break;
        case "End":
          setI(n - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "Escape":
          if (!document.fullscreenElement) router.push("/");
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, n, router, toggleFullscreen]);

  // Mouse wheel / trackpad: one gesture = one slide.
  const wheel = useRef({ acc: 0, last: 0, navAt: 0, consumed: false });
  useEffect(() => {
    const TRANSITION_MS = 750; // ignore input while a slide is moving
    const GESTURE_GAP_MS = 250; // a pause longer than this starts a new gesture
    const THRESHOLD = 40; // accumulated delta needed to change slides

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;

      const w = wheel.current;
      const now = performance.now();
      const gap = now - w.last;
      w.last = now;

      // A tall slide scrolls through its own content first.
      const el = document.querySelector<HTMLElement>(".slide.active");
      if (el && e.deltaY !== 0) {
        const canDown = el.scrollTop + el.clientHeight < el.scrollHeight - 2;
        const canUp = el.scrollTop > 2;
        if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) {
          w.acc = 0;
          w.consumed = true; // reaching the edge needs a fresh gesture
          return;
        }
      }

      if (now - w.navAt < TRANSITION_MS) return;
      if (w.consumed && gap < GESTURE_GAP_MS) return; // trackpad momentum tail
      if (gap >= GESTURE_GAP_MS) w.acc = 0;
      w.consumed = false;

      w.acc += delta;
      if (Math.abs(w.acc) >= THRESHOLD) {
        go(w.acc > 0 ? 1 : -1);
        w.acc = 0;
        w.navAt = now;
        w.consumed = true;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [go]);

  return (
    <main
      className="deck"
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="progress" style={{ transform: `scaleX(${(i + 1) / n})` }} aria-hidden />
      {slides.map((s, k) => (
        <section
          key={s.id}
          className={`slide s-${s.kind} ${k === i ? "active" : k < i ? "past" : "future"}`}
          aria-hidden={k !== i}
        >
          <div className="inner">{s.content}</div>
        </section>
      ))}
      <nav className="deck-nav" aria-label="Slides">
        <button onClick={() => go(-1)} disabled={i === 0} aria-label="Previous">
          ←
        </button>
        <span className="count">
          {i + 1} / {n}
        </span>
        <button onClick={() => go(1)} disabled={i === n - 1} aria-label="Next">
          →
        </button>
        <button onClick={toggleFullscreen} aria-label={c.ui.fullscreen} title={c.ui.fullscreen}>
          ⛶
        </button>
      </nav>
    </main>
  );
}

export default function Story({ mode }: { mode: Mode }) {
  const [lang, setLang] = useLang();
  const c = content[lang];
  const slides = buildSlides(c, mode);

  return (
    <>
      <Toolbar mode={mode} lang={lang} setLang={setLang} c={c} />
      {mode === "present" ? <Deck slides={slides} c={c} /> : <ScrollView slides={slides} />}
    </>
  );
}
