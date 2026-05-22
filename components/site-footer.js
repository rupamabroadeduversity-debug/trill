import { Camera, MapPin, MessageCircleMore, Phone } from "lucide-react";
import Logo from "@/components/logo";

export default function SiteFooter({ items }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-black/45 pb-28 pt-10 md:pb-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/80 to-transparent" />
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_0.6fr_0.6fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-md text-sm leading-8 text-white/64">
            A cinematic concept website for Trill that reframes the cafe as a
            music-led, ambience-first youth hangout in Baguiati / New Town.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/52">Quick navigation</div>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            {items.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/52">Contact info</div>
          <div className="mt-4 space-y-3 text-sm text-white/72">
            <a href="tel:+918401774691" className="flex items-center gap-3 transition hover:text-white">
              <Phone className="h-4 w-4 text-violet-200" />
              8401774691
            </a>
            <a
              href="https://wa.me/918401774691"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <MessageCircleMore className="h-4 w-4 text-pink-200" />
              WhatsApp inquiry
            </a>
            <a
              href="https://maps.google.com/?q=Trill%20Live%20Upto%20A%20Cuppa%20Baguiati"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <MapPin className="h-4 w-4 text-amber-200" />
              Taltala, Baguiati, Kolkata
            </a>
            <div className="flex items-center gap-3">
              <Camera className="h-4 w-4 text-white/68" />
              <span>Social-first concept styling</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell mt-10 border-t border-white/8 pt-6 text-xs uppercase tracking-[0.24em] text-white/42">
        Copyright 2026 | PanTech independent concept for Trill - Live Upto A Cuppa
      </div>
    </footer>
  );
}
