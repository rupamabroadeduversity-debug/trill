"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music2 } from "lucide-react";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function PageEffects() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const parallaxItems = document.querySelectorAll("[data-parallax]");
    parallaxItems.forEach((item) => {
      gsap.fromTo(
        item,
        { y: 0 },
        {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };

    const handleMouse = (event) => setCursor({ x: event.clientX, y: event.clientY });

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouse);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        className="pointer-events-none fixed z-[5] hidden h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-3xl lg:block"
        style={{ left: cursor.x, top: cursor.y }}
      />

      <button
        type="button"
        onClick={() => setSoundOn((value) => !value)}
        className="fixed bottom-6 left-6 z-30 hidden rounded-full border border-white/10 bg-black/45 px-4 py-3 text-xs uppercase tracking-[0.28em] text-white/68 backdrop-blur-xl lg:inline-flex"
      >
        <span className="inline-flex items-center gap-2">
          <Music2 className="h-4 w-4" />
          {soundOn ? "Ambient mood on" : "Ambient mood off"}
        </span>
      </button>

      <AnimatePresence>
        {loading ? (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08080b]"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.92, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
                className="font-display text-5xl font-black uppercase tracking-[0.35em] text-gradient"
              >
                Trill
              </motion.div>
              <div className="mt-3 text-xs uppercase tracking-[0.42em] text-white/46">
                Live Upto A Cuppa
              </div>
              <div className="mt-6 flex justify-center">
                <div className="equalizer">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
