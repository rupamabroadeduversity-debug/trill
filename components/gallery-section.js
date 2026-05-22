"use client";

import Image from "next/image";
import { Heart, MessageCircle, Send } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

export default function GallerySection({ items }) {
  return (
    <section id="gallery" className="section-gap overflow-hidden">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="eyebrow">Instagram-style Gallery</div>
            <h2 className="section-title">Frames that make the vibe feel shareable before the first sip lands.</h2>
            <p className="section-copy">
              The gallery borrows from story cards, reels, and social overlays so the
              website speaks the same visual language as the audience it wants to attract.
            </p>
          </div>

          <div className="rounded-full border border-white/10 bg-white/4 px-4 py-3 text-xs uppercase tracking-[0.3em] text-white/56">
            Experience The Vibe Offline
          </div>
        </div>

        <div className="mt-10">
          <Swiper
            modules={[Autoplay, FreeMode]}
            spaceBetween={18}
            slidesPerView={1.12}
            freeMode
            autoplay={{ delay: 2800, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1.7 },
              900: { slidesPerView: 2.2 },
              1200: { slidesPerView: 3.1 },
            }}
          >
            {items.map((item) => (
              <SwiperSlide key={item.title}>
                <article className="glass-panel glow-border group flex h-full flex-col rounded-[2rem] p-3">
                  <div
                    className={`media-frame relative aspect-[4/5] ${
                      item.image.endsWith(".svg") ? "media-frame--poster" : "media-frame--photo"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={760}
                      unoptimized={item.image.endsWith(".svg")}
                      sizes="(max-width: 640px) 90vw, (max-width: 1200px) 45vw, 30vw"
                      className="h-full w-full transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-black/30 px-3 py-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/70">
                        Story cut
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/30 px-3 py-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/70">
                        Reel energy
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-white/74">{item.note}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between px-2 pb-1 text-white/60">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="inline-flex items-center gap-2">
                        <Heart className="h-4 w-4" />
                        2.4k
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4" />
                        182
                      </span>
                    </div>
                    <Send className="h-4 w-4" />
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
