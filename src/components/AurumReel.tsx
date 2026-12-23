"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * ORVA AURUM product reel with custom controls.
 *
 * - Autoplays WITH SOUND once half the player is on screen; pauses when it leaves.
 *   Browsers refuse sound until the visitor has clicked, tapped or pressed a key on the page.
 *   Then it plays muted and turns sound on at their first interaction anywhere.
 *   A pause or mute by the visitor is respected: no auto-resume / auto-unmute after that.
 * - No autoplay for prefers-reduced-motion or Save-Data visitors; they get a play button.
 * - Custom controls only: play/pause, seek bar, time, mute. No download, fullscreen,
 *   picture-in-picture or casting, and the context menu is blocked. (This deters saving;
 *   it can't fully prevent it, since the file is publicly served.)
 * - Any link to #aurum-reel on the page plays the reel (with sound: it's a user gesture).
 */
const SRC = "/ORVA%20AURUM%20product.mp4";
const POSTER = "/orva-aurum-poster.jpg";

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

const Icon = {
  play: <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" />,
  pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />,
  soundOn: <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor" />,
  soundOff: <path d="M4 9v6h4l5 4V5L8 9H4zm12.6 3 2.2-2.2-1.1-1.1-2.2 2.2-2.2-2.2-1.1 1.1 2.2 2.2-2.2 2.2 1.1 1.1 2.2-2.2 2.2 2.2 1.1-1.1z" fill="currentColor" />,
};
const Svg = ({ children, size = 18 }: { children: React.ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
);

export default function AurumReel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);  // visitor pressed pause: don't auto-resume
  const userMuted = useRef(false);   // visitor pressed mute: don't auto-unmute
  const blockedRef = useRef(false);  // browser refused sound (no interaction yet): muted until first gesture

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);          // sound on by default
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(60);

  const setBlocked = (b: boolean) => { blockedRef.current = b; setSoundBlocked(b); };
  const applyMute = (v: HTMLVideoElement, m: boolean) => { v.muted = m; setMuted(m); };

  /**
   * Start playback with sound unless the visitor muted it. Browsers refuse sound before the
   * visitor has clicked, tapped or pressed a key on the page; in that case play muted and
   * turn the sound on at their first interaction (see the gesture listener below).
   */
  const play = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    userPaused.current = false;
    setStarted(true);
    const wantSound = !userMuted.current;
    applyMute(v, !wantSound);
    v.play()
      .then(() => { if (wantSound) setBlocked(false); })
      .catch((err: DOMException) => {
        if (wantSound && err?.name === "NotAllowedError") {
          setBlocked(true);
          applyMute(v, true);
          v.play().catch(() => {});
        }
      });
  }, []);

  const unmute = () => {
    const v = videoRef.current;
    if (!v) return;
    userMuted.current = false;
    setBlocked(false);
    applyMute(v, false);
    if (v.paused) play();
  };

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) play();
    else if (blockedRef.current) unmute();   // first tap on a muted autoplay turns sound on
    else { userPaused.current = true; v.pause(); }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.muted) unmute();
    else { userMuted.current = true; setBlocked(false); applyMute(v, true); }
  };

  const seek = (value: number) => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration)) return;
    v.currentTime = (value / 1000) * v.duration;
    setTime(v.currentTime);
  };

  // Setup: hardening attributes, autoplay on scroll, #aurum-reel links
  useEffect(() => {
    const v = videoRef.current;
    const wrap = wrapRef.current;
    if (!v || !wrap) return;

    v.setAttribute("controlsList", "nodownload nofullscreen noremoteplayback");
    v.setAttribute("disablePictureInPicture", "");
    v.setAttribute("disableRemotePlayback", "");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

    let io: IntersectionObserver | undefined;
    if (!reduce && !saveData) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= 0.5) {
            if (!userPaused.current && v.paused) play();
          } else if (!v.paused) {
            v.pause(); // automatic pause, not the visitor's
          }
        },
        { threshold: [0, 0.5] },
      );
      io.observe(wrap);
    }

    const onLinkClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href="#aurum-reel"]');
      if (!a) return;
      e.preventDefault();
      wrap.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      userMuted.current = false;
      play();
    };
    document.addEventListener("click", onLinkClick);

    // Sound was refused before any interaction: turn it on at the visitor's first click, tap or
    // key press anywhere on the page. (Gestures inside the player are handled by its own buttons.)
    const onGesture = (e: Event) => {
      if (!blockedRef.current || userMuted.current) return;
      if (e.target instanceof Node && wrap.contains(e.target)) return;
      setBlocked(false);
      applyMute(v, false);
    };
    const gestureEvents = ["pointerup", "touchend", "keydown"] as const;
    gestureEvents.forEach(t => document.addEventListener(t, onGesture, true));

    return () => {
      io?.disconnect();
      document.removeEventListener("click", onLinkClick);
      gestureEvents.forEach(t => document.removeEventListener(t, onGesture, true));
    };
  }, [play]);

  // Smooth progress while playing
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v) setTime(v.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const progress = duration > 0 ? Math.min(1000, (time / duration) * 1000) : 0;

  return (
    <div
      ref={wrapRef}
      id="aurum-reel"
      className={`home-reel${started ? " is-started" : ""}${playing ? " is-playing" : ""}`}
      onContextMenu={e => e.preventDefault()}
    >
      <video
        ref={videoRef}
        src={SRC}
        poster={POSTER}
        preload="none"
        loop
        playsInline
        tabIndex={-1}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onCanPlay={() => setLoading(false)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration || 60)}
        onVolumeChange={e => setMuted(e.currentTarget.muted)}
        aria-label="ORVA AURUM product reel"
      />

      {/* Big play button + caption until the reel has started */}
      {!started && (
        <button type="button" className="home-reel-cover" onClick={() => { userMuted.current = false; play(); }} aria-label="Play the ORVA AURUM reel with sound (1 minute)">
          <span className="home-reel-play"><Svg size={22}>{Icon.play}</Svg></span>
          <span className="home-reel-caption">
            <strong>Watch the reel</strong>
            <span>See it in action · {fmt(duration)}</span>
          </span>
        </button>
      )}

      {started && loading && <span className="home-reel-spinner" aria-hidden="true" />}

      {/* Only when the browser forced mute (no interaction yet); hidden if the visitor muted it */}
      {started && soundBlocked && playing && (
        <button type="button" className="home-reel-sound" onClick={unmute}>
          <Svg size={16}>{Icon.soundOff}</Svg> Tap for sound
        </button>
      )}

      {started && (
        <div className="home-reel-bar">
          <button type="button" className="home-reel-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            <Svg>{playing ? Icon.pause : Icon.play}</Svg>
          </button>
          <span className="home-reel-time" aria-hidden="true">{fmt(time)} / {fmt(duration)}</span>
          <input
            type="range"
            className="home-reel-seek"
            min={0}
            max={1000}
            step={1}
            value={progress}
            onChange={e => seek(Number(e.target.value))}
            style={{ "--p": `${progress / 10}%` } as React.CSSProperties}
            aria-label="Seek"
            aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
          />
          <button type="button" className="home-reel-btn" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
            <Svg>{muted ? Icon.soundOff : Icon.soundOn}</Svg>
          </button>
        </div>
      )}
    </div>
  );
}
