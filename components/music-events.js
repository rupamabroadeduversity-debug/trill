"use client";

import { AudioLines, CalendarRange, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import Equalizer from "@/components/equalizer";
import MagneticButton from "@/components/magnetic-button";

export default function MusicEvents({ events }) {
  return (
    <section id="events" className="section-gap relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.14),transparent_30%)]" />
      <div className="section-shell relative">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <div className="eyebrow">Music &amp; Events</div>
            <h2 className="section-title">Where the cafe becomes a weekend soundtrack.</h2>
            <p className="section-copy">
              This is the brand differentiator: Trill should feel like a place you go
              for atmosphere as much as food. The event design language leans into that identity.
            </p>

            <div className="mt-8 glass-panel rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-violet-200/80">
                    Current energy
                  </div>
                  <div className="mt-3 font-display text-3xl font-bold">Pulse-led ambience</div>
                </div>
                <Equalizer />
              </div>

              <div className="soundwave-line mt-8" />
            </div>
          </div>

          <div className="grid gap-4">
            {events.map((event, index) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="glass-panel glow-border rounded-[2rem] p-5"
                data-parallax
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.24em] text-white/65">
                    <Ticket className="h-4 w-4 text-pink-300" />
                    Social pass
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-amber-200/78">
                    <CalendarRange className="h-4 w-4" />
                    {event.timing}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-4">
                  <div className="rounded-2xl bg-violet-500/12 p-3">
                    <AudioLines className="h-5 w-5 text-violet-200" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{event.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">{event.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/4 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white/58"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <MagneticButton
            href="#reserve"
            className="cta-shadow bg-gradient-to-r from-violet-500 to-pink-500"
          >
            Book Your Weekend Spot
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
