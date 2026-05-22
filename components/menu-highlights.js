"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function MenuHighlights({ items }) {
  return (
    <section id="menu" className="section-gap">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Signature Menu Highlights</div>
          <h2 className="section-title">Cravings tuned for long nights and louder tables.</h2>
          <p className="section-copy">
            These highlight cards balance cafe comfort with social-share energy,
            giving Trill a more distinctive digital menu story than a typical delivery listing.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -10, rotateX: 5, rotateY: -4 }}
              className="glass-panel glow-border group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-3"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80`} />
              <div
                className={`media-frame relative aspect-[16/11] ${
                  item.image.endsWith(".svg") ? "media-frame--poster" : "media-frame--photo"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={720}
                  unoptimized={item.image.endsWith(".svg")}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-full w-full transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="relative flex flex-1 flex-col p-2 pt-5 text-left">
                <div className="text-xs uppercase tracking-[0.3em] text-white/55">{item.subtitle}</div>
                <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">{item.description}</p>
                <div className="mt-auto pt-5">
                  <div className="inline-flex rounded-full border border-amber-300/18 bg-amber-200/8 px-4 py-2 text-sm font-semibold text-amber-200">
                  {item.price}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
