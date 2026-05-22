import { MapPinned, MessageCircleMore } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";

export default function MobileDock() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
      <div className="glass-panel rounded-full p-2 shadow-[0_18px_60px_rgba(0,0,0,0.36)]">
        <div className="grid grid-cols-3 gap-2">
          <MagneticButton href="#reserve" className="bg-gradient-to-r from-violet-500 to-pink-500 px-4 py-3 text-xs">
            Reserve
          </MagneticButton>
          <MagneticButton
            href="https://wa.me/918401774691?text=Hi%20Trill%2C%20I%20would%20like%20to%20make%20an%20inquiry."
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 px-4 py-3 text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp
            </span>
          </MagneticButton>
          <MagneticButton
            href="https://maps.google.com/?q=Trill%20Live%20Upto%20A%20Cuppa%20Baguiati"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 px-4 py-3 text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <MapPinned className="h-4 w-4" />
              Map
            </span>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
