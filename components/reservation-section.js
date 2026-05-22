"use client";

import { useState } from "react";
import { CalendarClock, UsersRound } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";

const initialState = {
  name: "",
  phone: "",
  guests: "",
  date: "",
  request: "",
};

export default function ReservationSection() {
  const [form, setForm] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hi Trill, I'd like to reserve a table.",
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Guests: ${form.guests || "-"}`,
      `Date & Time: ${form.date || "-"}`,
      `Special Request: ${form.request || "-"}`,
    ].join("\n");

    window.open(`https://wa.me/918401774691?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="reserve" className="section-gap">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="eyebrow">Reservation CTA</div>
          <h2 className="section-title">Reserve Your Next Hangout Night</h2>
          <p className="section-copy">
            This conversion block is designed to turn social curiosity into direct
            WhatsApp-led reservations, reducing the need to rely on aggregator flows.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="glass-panel rounded-[1.6rem] p-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-pink-200/78">
                <UsersRound className="h-4 w-4" />
                Group friendly
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Great for birthday dinners, creator circles, and after-work catch-ups.
              </p>
            </div>
            <div className="glass-panel rounded-[1.6rem] p-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-violet-200/78">
                <CalendarClock className="h-4 w-4" />
                Quick confirmation
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Form submissions hand off straight to WhatsApp for a faster booking conversation.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-panel glow-border rounded-[2.2rem] p-6 md:p-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
            <Field
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone number"
            />
            <Field
              label="Guest Count"
              name="guests"
              value={form.guests}
              onChange={handleChange}
              placeholder="2, 4, 6..."
            />
            <Field
              label="Date & Time"
              name="date"
              type="datetime-local"
              value={form.date}
              onChange={handleChange}
            />
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-white/54">
              Special Request
            </span>
            <textarea
              name="request"
              rows="5"
              value={form.request}
              onChange={handleChange}
              className="w-full rounded-[1.4rem] border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-violet-400/50"
              placeholder="Birthday setup, music-night plan, larger group, or dietary note"
            />
          </label>

          <div className="mt-6">
            <MagneticButton
              type="submit"
              className="cta-shadow w-full bg-gradient-to-r from-violet-500 to-pink-500"
            >
              Book My Table
            </MagneticButton>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-white/54">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-[1.4rem] border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-violet-400/50"
      />
    </label>
  );
}
