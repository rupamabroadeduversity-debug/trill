"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AmbienceShowcase({ ambienceCards }) {
  return (
    <section className="section-gap">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Cafe Ambience Showcase</div>
          <h2 className="section-title">Built from neon warmth, layered depth, and hangout-ready corners.</h2>
          <p className="section-copy">
            The visual system treats ambience as a product feature, not a backdrop.
            This helps the brand compete on experience rather than only menu thumbnails.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[220px] gap-5 lg:grid-cols-4">
          {ambienceCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`${card.span} glass-panel glow-border group relative overflow-hidden rounded-[2rem]`}
              data-parallax
            >
              {card.image ? (
                <>
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,7,10,0.92)] via-[rgba(7,7,10,0.2)] to-transparent" />
                </>
              ) : (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.tone}`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_32%)]" />
                  <div className="absolute -right-10 top-6 h-24 w-24 rounded-full border border-white/12 bg-white/5 blur-[1px]" />
                  <div className="absolute bottom-6 left-6 h-16 w-16 rounded-full border border-white/10 bg-black/10" />
                </>
              )}

              <div className="relative flex h-full flex-col justify-end p-6 text-left">
                <div className="text-xs uppercase tracking-[0.3em] text-white/55">Ambience note</div>
                <h3 className="mt-3 font-display text-2xl font-bold">{card.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/72">{card.copy}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
