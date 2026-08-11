import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function MusicToggle({ src = "/audio.mp3" }: { src?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // Once the visitor uses the button we stop auto-starting on their gestures,
  // otherwise their next tap anywhere would undo a deliberate pause.
  const userDecided = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;

    const sync = () => setPlaying(!audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);

    const tryPlay = () => void audio.play().catch(() => undefined);
    tryPlay();

    // Browsers refuse audible autoplay until the page has been interacted
    // with, so retry on the first gesture if that initial attempt was blocked.
    const onGesture = () => {
      if (!userDecided.current && audio.paused) tryPlay();
    };
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    events.forEach((event) => window.addEventListener(event, onGesture, { passive: true }));

    return () => {
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
      events.forEach((event) => window.removeEventListener(event, onGesture));
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    userDecided.current = true;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause the music" : "Play the music"}
        title={playing ? "Pause the music" : "Play the music"}
        className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ink/70 text-gold-soft shadow-[var(--shadow-soft)] backdrop-blur-sm transition-colors duration-500 hover:bg-ink/90 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:right-8 sm:bottom-8 sm:h-14 sm:w-14"
      >
        {playing ? (
          <Volume2 className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
