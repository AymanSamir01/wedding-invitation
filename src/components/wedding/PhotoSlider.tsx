import { useEffect, useState } from "react";

import couple1 from "@/assets/couple1.jpeg";
import couple2 from "@/assets/couple2.jpeg";
import couple3 from "@/assets/couple3.jpeg";

const slides = [
  { src: couple1, alt: "The bride resting on the groom's shoulder under the neon sign" },
  { src: couple2, alt: "The couple holding hands, wedding ring in focus" },
  { src: couple3, alt: "The couple seated together beside a bouquet of red roses" },
];

export function PhotoSlider({ interval = 5500 }: { interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [interval]);

  // The outgoing slide stays fully opaque underneath the incoming one, so the
  // crossfade never dips in brightness the way two simultaneous fades would.
  const previous = (index - 1 + slides.length) % slides.length;

  return (
    <div className="absolute inset-0 isolate overflow-hidden">
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-2600 ease-in-out"
          style={{
            opacity: i === index || i === previous ? 1 : 0,
            zIndex: i === index ? 2 : i === previous ? 1 : 0,
            // Runs continuously on every slide instead of restarting on the
            // active one, which used to snap the scale on both ends.
            animation: "slowZoom 24s ease-in-out infinite alternate",
            willChange: "opacity",
          }}
          loading="eager"
          decoding="async"
        />
      ))}
      {/* Scrims sit above the slides (which carry z-index for the crossfade)
          so the hero text keeps its contrast over any photo. */}
      <div className="absolute inset-0 z-3 bg-ink/60" />
      <div className="absolute inset-0 z-3 bg-linear-to-b from-ink/75 via-ink/30 to-ink/85" />
    </div>
  );
}
