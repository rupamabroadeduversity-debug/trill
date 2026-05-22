"use client";

import Image from "next/image";
import { ArrowDown, CalendarHeart, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Equalizer from "@/components/equalizer";
import MagneticButton from "@/components/magnetic-button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0">
        <div className="grid-lights absolute inset-0" />
        <div className="absolute -left-16 top-20 h-56 w-56 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-pink-500/18 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-amber-400/12 blur-3xl" />
      </div>

      <div className="section-shell section-gap relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div variants={item} className="eyebrow">
            Baguiati&apos;s Music &amp; Coffee Escape
          </motion.div>

          <motion.h1 variants={item} className="mt-6 font-display text-[clamp(3.2rem,10vw,7rem)] font-black leading-[0.9] tracking-[-0.08em]">
            <span className="text-gradient">Coffee,</span>
            <br />
            Conversations
            <br />
            &amp; Live Vibes
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            An aesthetic cafe experience built for music lovers, creators, night
            owls, and unforgettable hangouts around Baguiati and New Town.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#reserve" className="cta-shadow bg-gradient-to-r from-violet-500 to-pink-500">
              Reserve a Table
            </MagneticButton>
            <MagneticButton href="#menu" className="bg-white/5">
              Explore Menu
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-[1.6rem] p-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-violet-200/85">
                <CalendarHeart className="h-4 w-4" />
                Weekend mood
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Open-mic energy, direct reservations, and late-night comfort food.
              </p>
            </div>
            <div className="glass-panel rounded-[1.6rem] p-4" data-parallax>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-pink-200/85">
                <Sparkles className="h-4 w-4" />
                Social-first
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Built to feel immersive on mobile, memorable in person, and strong for local discovery.
              </p>
            </div>
            <div className="glass-panel rounded-[1.6rem] p-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-amber-200/85">
                <MapPin className="h-4 w-4" />
                Taltala, Baguiati
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Near New Town, with a concept tailored to night ambience and youth hangout culture.
              </p>
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-4 text-white/60">
            <Equalizer />
            <span className="text-xs uppercase tracking-[0.34em]">
              Mood synced to conversations and live sessions
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
          className="relative"
        >
          <div className="absolute inset-x-10 -top-8 h-24 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="glass-panel glow-border relative overflow-hidden rounded-[2.2rem] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_35%)]" />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10">
              <Image
                src="/trill-signage-crop.jpg"
                alt="Trill public signage with neon styling"
                width={760}
                height={380}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,10,0.82)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/72">
                  <span className="rounded-full border border-white/12 bg-black/30 px-3 py-2">
                    Public signage reference
                  </span>
                  <span className="rounded-full border border-white/12 bg-black/30 px-3 py-2">
                    Moody interior identity
                  </span>
                </div>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/78">
                  A nightlife-infused cafe presence with neon personality, cozy depth,
                  and enough edge to feel current without losing warmth.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel absolute -left-4 top-10 rounded-[1.6rem] px-4 py-3"
            data-parallax
          >
            <div className="text-xs uppercase tracking-[0.28em] text-pink-200/80">
              Tonight
            </div>
            <div className="mt-2 font-display text-2xl font-bold">Acoustic Lounge</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel absolute -bottom-6 right-0 rounded-[1.8rem] px-5 py-4"
            data-parallax
          >
            <div className="text-xs uppercase tracking-[0.28em] text-violet-200/80">
              Direct booking
            </div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              Phone + WhatsApp conversion flow
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#menu"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.36em] text-white/52 md:inline-flex"
      >
        Scroll to explore
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
