import clsx from "clsx";
import Image from "next/image";

export default function Logo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={clsx(
          "relative overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_0_24px_rgba(255,255,255,0.08)]",
          compact ? "h-11 w-11" : "h-14 w-14",
        )}
      >
        <Image
          src="/trill-clef-mark.png"
          alt="Trill music logo"
          fill
          priority={compact}
          sizes={compact ? "44px" : "56px"}
          className="object-cover"
        />
      </div>

      <div className="flex flex-col">
        <div
          className={clsx(
            "relative overflow-hidden",
            compact ? "h-6 w-[90px] sm:h-7 sm:w-[110px]" : "h-8 w-[118px] sm:h-9 sm:w-[132px]",
          )}
        >
          <Image
            src="/trill-client-wordmark.png"
            alt="Trill logo"
            fill
            priority={compact}
            sizes={compact ? "(max-width: 640px) 90px, 110px" : "(max-width: 640px) 118px, 132px"}
            className="object-contain object-left"
          />
        </div>
        <div
          className={clsx(
            "pl-1 font-accent text-[0.58rem] uppercase tracking-[0.34em] text-white/52",
            compact ? "hidden sm:block" : "mt-1",
          )}
        >
          Live Upto A Cuppa
        </div>
      </div>
    </div>
  );
}
