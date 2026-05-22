import { Clock3, Landmark, MapPinned, ParkingCircle } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";

export default function LocationSection() {
  return (
    <section className="section-gap">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="eyebrow">Location + Google Maps</div>
          <h2 className="section-title">Easy to discover, easier to revisit.</h2>
          <p className="section-copy">
            The location story is optimized for Baguiati and New Town search intent,
            helping the brand surface when people look for aesthetic cafes and music hangouts nearby.
          </p>

          <div className="mt-8 grid gap-4">
            <InfoCard
              icon={<MapPinned className="h-5 w-5 text-violet-200" />}
              title="Address"
              copy="Swapnil Apartment, Rajarhat Main Road, Taltala, Baguiati, Kolkata - 700059"
            />
            <InfoCard
              icon={<Landmark className="h-5 w-5 text-pink-200" />}
              title="Nearby landmarks"
              copy="Near New Town Nursing Home, Jyangra crossing, and Baguiati connector routes."
            />
            <InfoCard
              icon={<Clock3 className="h-5 w-5 text-amber-200" />}
              title="Operating hours"
              copy="Public listing indicates daily service from 12:00 PM to 11:00 PM."
            />
            <InfoCard
              icon={<ParkingCircle className="h-5 w-5 text-emerald-200" />}
              title="Parking"
              copy="Street-side parking convenience may vary by crowd level, so earlier evening arrivals are best."
            />
          </div>

          <div className="mt-6">
            <MagneticButton
              href="https://maps.google.com/?q=Trill%20Live%20Upto%20A%20Cuppa%20Baguiati"
              target="_blank"
              rel="noreferrer"
              className="bg-white/5"
            >
              Get Directions
            </MagneticButton>
          </div>
        </div>

        <div className="glass-panel glow-border overflow-hidden rounded-[2.2rem] p-3">
          <div className="overflow-hidden rounded-[1.8rem] border border-white/10">
            <iframe
              title="Trill location map"
              src="https://www.google.com/maps?q=Taltala%2C%20Baguiati%2C%20Kolkata&z=15&output=embed"
              className="h-[28rem] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, copy }) {
  return (
    <div className="glass-panel rounded-[1.6rem] p-5">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-white/5 p-3">{icon}</div>
        <div>
          <div className="font-display text-2xl font-bold">{title}</div>
          <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
        </div>
      </div>
    </div>
  );
}
