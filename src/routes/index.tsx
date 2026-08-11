import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { Countdown } from "@/components/wedding/Countdown";
import { MessageForm } from "@/components/wedding/MessageForm";
import { MusicToggle } from "@/components/wedding/MusicToggle";
import { PhotoSlider } from "@/components/wedding/PhotoSlider";
import { Reveal } from "@/components/wedding/Reveal";
import { supabase } from "@/integrations/supabase/client";
import couple2 from "@/assets/couple2.jpeg";
import couple3 from "@/assets/couple3.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayman & Sagda — Wedding Invitation" },
      {
        name: "description",
        content:
          "Ayman & Sagda invite you to celebrate their wedding on Saturday, August 15, 2026 at 9 PM, Galila Hall, Shebin El-Kom.",
      },
      { property: "og:title", content: "Ayman & Sagda — Wedding Invitation" },
      {
        property: "og:description",
        content: "Saturday, August 15, 2026 · 9 PM · Galila Hall, Shebin El-Kom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className="gold-rule w-16 sm:w-28" />
      <span className="text-gold" aria-hidden="true">
        ✦
      </span>
      <span className="gold-rule w-16 sm:w-28" />
    </div>
  );
}

function Invitation() {
  useEffect(() => {
    if (sessionStorage.getItem("visit-logged")) return;
    sessionStorage.setItem("visit-logged", "1");
    void supabase.from("site_visits").insert({
      path: window.location.pathname,
      referrer: document.referrer || null,
    });
  }, []);

  return (
    <main className="bg-background">
      <MusicToggle />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-8 text-center sm:px-10">
        <PhotoSlider />
        <div className="relative z-10 mx-auto max-w-2xl py-24">
          <p
            className="animate-rise text-[11px] uppercase tracking-[0.3em] text-gold-soft sm:tracking-[0.5em]"
            style={{ animationDelay: "200ms" }}
          >
            Together with their families
          </p>
          <h1
            className="animate-rise mt-8 font-script text-[clamp(2.25rem,10vw,3.25rem)] leading-tight text-background sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "500ms" }}
          >
            Ayman
            <span className="mx-2 gold-text align-middle text-3xl sm:mx-3 sm:text-5xl md:text-6xl">
              &amp;
            </span>
            Sagda
          </h1>
          <div className="animate-rise mt-8" style={{ animationDelay: "900ms" }}>
            <Ornament />
          </div>
          <p
            className="animate-rise mt-8 text-balance font-display text-lg font-light tracking-[0.15em] text-background sm:text-2xl sm:tracking-[0.2em]"
            style={{ animationDelay: "1100ms" }}
          >
            SATURDAY · 15 AUGUST 2026
          </p>
          <p
            className="animate-rise mt-3 text-balance text-xs uppercase tracking-[0.2em] text-gold-soft sm:tracking-[0.35em]"
            style={{ animationDelay: "1300ms" }}
          >
            Nine o'clock in the evening · Galila Hall
          </p>
        </div>
        <div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-gold-soft"
          style={{ animation: "shimmer 2.6s ease-in-out infinite" }}
        >
          Scroll
        </div>
      </section>

      {/* Invitation words */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-24 md:py-32">
        <Reveal>
          <Ornament />
          <h2 className="mt-10 font-display text-3xl font-light leading-relaxed sm:text-4xl">
            We invite you to share in our joy
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-display text-lg font-light leading-relaxed text-muted-foreground">
            As we begin our life together, your presence would make our evening complete. Join us
            for an evening of celebrationl love.
          </p>
        </Reveal>
      </section>

      {/* Countdown */}
      <section className="bg-secondary px-6 py-14 text-center sm:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            Counting the moments
          </p>
          <div className="mt-8 sm:mt-10">
            <Countdown />
          </div>
        </Reveal>
      </section>

      {/* Details + photos */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24 md:py-32">
        <div className="grid items-center gap-10 sm:gap-14 md:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={couple3}
                alt="The couple seated beside a bouquet of red roses"
                className="w-full object-cover shadow-[var(--shadow-soft)]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-ink/25" />
              <div className="pointer-events-none absolute -inset-3 border border-gold/50" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="space-y-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.4em] text-gold">When</p>
                <p className="mt-3 font-display text-3xl font-light">Saturday, 15 August 2026</p>
                <p className="mt-1 font-display text-xl font-light text-muted-foreground">
                  Nine o'clock in the evening
                </p>
              </div>
              <span className="gold-rule block w-full" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.4em] text-gold">Where</p>
                <p className="mt-3 font-display text-3xl font-light">Galila Hall</p>
                <p className="mt-1 font-display text-xl font-light leading-relaxed text-muted-foreground">
                  Shebin El-Kom — 200 m after the Liver Institute, next to the Faculty of Usul
                  al-Din
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Cafe+Galila+Shebin+El+Kom"
                target="_blank"
                rel="noreferrer"
                className="inline-block border border-gold px-8 py-3 text-[11px] uppercase tracking-[0.35em] text-primary transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
              >
                Open in maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-secondary py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="px-6 text-[11px] uppercase tracking-[0.4em] text-muted-foreground sm:px-0">
              Find your way
            </p>
            <h2 className="mt-4 px-6 font-display text-3xl font-light sm:px-0">The Location</h2>
            {/* Edge-to-edge on phones: only the horizontal rules remain, the
                full frame comes back once the section regains side padding. */}
            <div className="mt-8 border-y border-gold/40 sm:mt-10 sm:border sm:p-2">
              <iframe
                title="Galila Hall location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3434.856609843374!2d31.0166169831382!3d30.58159301335278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f7d6c8ecc2bc49%3A0xf7aba7d1b91ac3cc!2sCafe%20Galila!5e0!3m2!1sar!2seg!4v1786442026943!5m2!1sar!2seg"
                className="block h-80 w-full sm:h-110"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Messages */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24 md:py-32">
        <div className="grid items-center gap-10 sm:gap-14 md:grid-cols-2">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold">Say a word</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-snug">
              Send us a private message
            </h2>
            <p className="mt-5 font-display text-lg font-light leading-relaxed text-muted-foreground">
              Blessings, wishes or a memory — write it here and it will reach us directly.
            </p>
            <img
              src={couple2}
              alt="The couple holding hands, wedding ring in focus"
              className="mt-10 hidden w-full object-cover shadow-[var(--shadow-soft)] md:block"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={150}>
            <MessageForm />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-gold/30 px-6 py-14 text-center">
        <p className="font-script text-4xl gold-text">Ayman &amp; Sagda</p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
          15 · 08 · 2026
        </p>
      </footer>
    </main>
  );
}
