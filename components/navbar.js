"use client";

import { Menu, MessageCircleMore, Phone, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import clsx from "clsx";
import Logo from "@/components/logo";
import MagneticButton from "@/components/magnetic-button";

export default function Navbar({ items }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-8 z-40 px-3 py-3 md:px-6">
        <div
          className={clsx(
            "section-shell flex items-center justify-between rounded-full border px-4 py-3 transition duration-500 md:px-6",
            scrolled
              ? "border-white/12 bg-black/50 shadow-[0_18px_60px_rgba(0,0,0,0.34)] backdrop-blur-xl"
              : "border-white/10 bg-white/4 backdrop-blur-md",
          )}
        >
          <a href="#home" className="shrink-0">
            <Logo compact />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm font-medium text-white/72 transition hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-violet-400 to-pink-400 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <MagneticButton
              href="https://wa.me/918401774691?text=Hi%20Trill%2C%20I%20would%20like%20to%20make%20an%20inquiry."
              target="_blank"
              rel="noreferrer"
              className="bg-white/5"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircleMore className="h-4 w-4" />
                WhatsApp Inquiry
              </span>
            </MagneticButton>
            <MagneticButton
              href="#reserve"
              className="cta-shadow bg-gradient-to-r from-violet-500 to-pink-500"
            >
              Reserve a Table
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <motion.div
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { opacity: 1, pointerEvents: "auto" },
          closed: { opacity: 0, pointerEvents: "none" },
        }}
        className="fixed inset-0 z-30 bg-[rgba(7,7,10,0.96)] px-4 pb-8 pt-28 lg:hidden"
      >
        <div className="section-shell glass-panel glow-border rounded-[2rem] p-6">
          <div className="space-y-4">
            {items.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ delay: index * 0.06 }}
                className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/3 px-4 py-4 text-lg font-medium"
              >
                {item.label}
                <Phone className="h-4 w-4 text-white/55" />
              </motion.a>
            ))}
          </div>

          <div className="mt-6 grid gap-3">
            <MagneticButton href="#reserve" className="bg-gradient-to-r from-violet-500 to-pink-500">
              Reserve a Table
            </MagneticButton>
            <MagneticButton
              href="https://wa.me/918401774691?text=Hi%20Trill%2C%20I%20would%20like%20to%20make%20an%20inquiry."
              target="_blank"
              rel="noreferrer"
              className="bg-white/5"
            >
              WhatsApp Inquiry
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </>
  );
}
