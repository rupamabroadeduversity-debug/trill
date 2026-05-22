"use client";

import { Quote, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

export default function ReviewsSection({ reviews }) {
  return (
    <section id="reviews" className="section-gap">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Customer Reviews</div>
          <h2 className="section-title">Real local signals, elevated into a warmer social proof story.</h2>
          <p className="section-copy">
            Review language here is adapted from public platform sentiment so the
            page feels more grounded than a purely invented testimonial block.
          </p>
        </div>

        <div className="mt-10">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 1.5 },
              1120: { slidesPerView: 2.2 },
            }}
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.name} className="h-auto">
                <article className="glass-panel glow-border flex h-full flex-col rounded-[2rem] p-6 text-left">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-2xl font-bold">{review.name}</div>
                      <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/54">
                        {review.role}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-violet-500/12 p-3 text-violet-200">
                      <Quote className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2 text-amber-300">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={`${review.name}-${index}`} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <p className="mt-6 flex-1 text-base leading-8 text-white/74">{review.quote}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
