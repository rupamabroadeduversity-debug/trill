"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import StatCounter from "@/components/stat-counter";

const statVisuals = {
  "Weekly Visitors": {
    image: "/images/group-hangout.jpg",
    alt: "Friends hanging out inside a stylish cafe",
    note: "Social energy",
  },
  "Live Sessions Hosted": {
    image: "/images/live-music.jpg",
    alt: "Live music performance in an intimate venue",
    note: "Weekend pulse",
  },
  "Signature Dishes": {
    image: "/images/group-platters.jpg",
    alt: "Signature sharing platter served on a wooden table",
    note: "Crowd favorites",
  },
  "Happy Customers": {
    image: "/images/cafe-ambience.jpg",
    alt: "Warm cafe interior with ambient lighting",
    note: "Atmosphere first",
  },
};

export default function AboutCafe({ stats }) {
  return (
    <section className="section-gap">
      <div className="section-shell balanced-grid grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-12">
        <div className="glass-panel glow-border copy-stack relative overflow-hidden rounded-[2.4rem] p-7 text-left md:p-9 lg:pr-12">
          <div className="absolute -right-14 top-0 h-48 w-48 rounded-full bg-violet-500/18 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="relative">
            <div className="eyebrow">About The Cafe</div>
            <h2 className="section-title">Built For Late Conversations &amp; Good Music</h2>
            <p className="section-copy">
              Trill is imagined here as a place for creators, friends, couples, and
              casual night owls who want more atmosphere than a routine coffee stop.
              It blends warm hosting, youthful social energy, and a music-forward identity.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-white/68">
              The storytelling stays rooted in Baguiati and the New Town catchment,
              but frames the space like a modern culture venue: premium without feeling stiff,
              artistic without becoming inaccessible, and cinematic without sacrificing clarity.
            </p>

            <div className="media-frame media-frame--photo relative mt-7 aspect-[16/9]">
              <Image
                src="/images/cafe-ambience.jpg"
                alt="Warm cafe ambience with cozy lighting and premium seating"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-full w-full"
              />
              <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/30 px-3 py-2 text-[0.65rem] uppercase tracking-[0.28em] text-white/72">
                Real venue visual
              </div>
              <div className="absolute bottom-4 left-4 max-w-xs">
                <div className="font-display text-2xl font-bold">Youth-focused, music-lit, and locally rooted.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="glass-panel group relative flex h-full min-h-[220px] flex-col justify-end overflow-hidden rounded-[1.8rem] p-6 text-left"
            >
              {statVisuals[stat.label] ? (
                <>
                  <Image
                    src={statVisuals[stat.label].image}
                    alt={statVisuals[stat.label].alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 24vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/58 to-black/12" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.22),transparent_42%)]" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/12 bg-black/35 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.26em] text-white/72">
                    {statVisuals[stat.label].note}
                  </div>
                </>
              ) : null}

              <div className="relative font-display text-5xl font-black text-gradient">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="relative mt-3 text-sm uppercase tracking-[0.24em] text-white/72">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
