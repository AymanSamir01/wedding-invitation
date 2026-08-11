import { useEffect, useState } from "react";

const target = new Date("2026-08-15T21:00:00+03:00").getTime();

function diff() {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown() {
  const [left, setLeft] = useState<ReturnType<typeof diff>>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLeft(diff());
    const id = window.setInterval(() => setLeft(diff()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!mounted || !left) return null;

  const units = [
    { label: "Days", value: left.days },
    { label: "Hours", value: left.hours },
    { label: "Minutes", value: left.minutes },
    { label: "Seconds", value: left.seconds },
  ];

  return (
    <div className="mx-auto grid w-full max-w-100 grid-cols-4 gap-2 sm:max-w-lg sm:gap-6">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-sm border border-gold/40 bg-card/60 px-1 py-3 text-center backdrop-blur-sm sm:px-6 sm:py-4"
        >
          <div className="font-display text-3xl font-light tabular-nums text-foreground sm:text-5xl">
            {String(unit.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[9px] uppercase tracking-widest text-muted-foreground sm:text-xs sm:tracking-[0.32em]">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
