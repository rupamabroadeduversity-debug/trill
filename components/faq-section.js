"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export default function FaqSection({ faqs }) {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section-gap">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">FAQ</div>
          <h2 className="section-title">Questions answered with a direct-booking mindset.</h2>
        </div>

        <div className="mt-10 grid gap-4">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            return (
              <div key={faq.question} className="glass-panel rounded-[1.8rem] px-5 py-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left"
                  onClick={() => setActive(isOpen ? -1 : index)}
                >
                  <span className="font-display text-xl font-bold">{faq.question}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 p-2">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-sm leading-8 text-white/70">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
