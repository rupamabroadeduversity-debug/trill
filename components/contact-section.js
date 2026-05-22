import { MapPin, MessageCircleMore, Phone, Send } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";

export default function ContactSection() {
  return (
    <section id="contact" className="section-gap pt-2">
      <div className="section-shell glass-panel glow-border rounded-[2.4rem] p-6 md:p-8">
        <div className="balanced-grid grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="text-left">
            <div className="eyebrow">Contact + WhatsApp CTA</div>
            <h2 className="section-title">Keep the inquiry flow direct, warm, and friction-light.</h2>
            <p className="section-copy">
              The contact experience gives mobile visitors fast options: call now, WhatsApp, or jump to directions.
            </p>

            <div className="mt-8 space-y-4">
              <ContactLine
                icon={<Phone className="h-5 w-5 text-violet-200" />}
                title="Phone Number"
                value="8401774691"
                href="tel:+918401774691"
              />
              <ContactLine
                icon={<MessageCircleMore className="h-5 w-5 text-pink-200" />}
                title="WhatsApp"
                value="Start a reservation or event inquiry"
                href="https://wa.me/918401774691?text=Hi%20Trill%2C%20I%20would%20like%20to%20know%20more."
              />
              <ContactLine
                icon={<MapPin className="h-5 w-5 text-amber-200" />}
                title="Location"
                value="Taltala, Baguiati, Kolkata"
                href="https://maps.google.com/?q=Trill%20Live%20Upto%20A%20Cuppa%20Baguiati"
              />
            </div>
          </div>

          <div className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-black/20 p-5 text-left">
            <div className="text-xs uppercase tracking-[0.3em] text-white/54">Quick actions</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <MagneticButton href="tel:+918401774691" className="h-full bg-white/5">
                Call Now
              </MagneticButton>
              <MagneticButton
                href="https://wa.me/918401774691?text=Hi%20Trill%2C%20I%20would%20like%20to%20make%20an%20inquiry."
                target="_blank"
                rel="noreferrer"
                className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
              >
                WhatsApp
              </MagneticButton>
              <MagneticButton
                href="https://maps.google.com/?q=Trill%20Live%20Upto%20A%20Cuppa%20Baguiati"
                target="_blank"
                rel="noreferrer"
                className="h-full bg-white/5"
              >
                Get Directions
              </MagneticButton>
            </div>

            <div className="mt-6 rounded-[1.6rem] border border-white/8 bg-white/4 p-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-white/54">
                <Send className="h-4 w-4" />
                Inquiry focus
              </div>
              <p className="mt-4 text-sm leading-8 text-white/70">
                Reservations, private-event interest, creator meetups, and group-table planning all funnel cleanly through this section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLine({ icon, title, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="glass-panel flex items-center gap-4 rounded-[1.6rem] p-4 transition duration-300 hover:-translate-y-1"
    >
      <div className="rounded-2xl bg-white/5 p-3">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.28em] text-white/52">{title}</div>
        <div className="mt-2 text-sm font-medium leading-6 text-white/82">{value}</div>
      </div>
    </a>
  );
}
