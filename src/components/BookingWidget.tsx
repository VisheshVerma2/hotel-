"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Users, BedDouble, CheckCircle2 } from "lucide-react";
import rooms from "@/data/rooms.json";

export default function BookingWidget() {
  const [confirmed, setConfirmed] = useState(false);
  const [roomChoice, setRoomChoice] = useState(rooms[0].slug);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setConfirmed(true);
  }

  return (
    <div className="relative mx-auto max-w-3xl border border-gold/15 bg-bg-secondary/60 p-8 backdrop-blur md:p-12">
      <AnimatePresence mode="wait">
        {confirmed ? (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
            >
              <CheckCircle2 size={56} className="mb-6 text-gold" />
            </motion.div>
            <p className="eyebrow mb-3">Request Received</p>
            <h3 className="font-display text-3xl text-ivory md:text-4xl">
              Your stay is being prepared
            </h3>
            <p className="mt-4 max-w-md text-sm text-muted">
              A member of our reservations team will confirm availability and
              finalise your booking within a few hours.
            </p>
            <button
              onClick={() => setConfirmed(false)}
              className="mt-8 text-[11px] tracking-[0.2em] text-gold uppercase"
            >
              Make Another Request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase">
                  <CalendarDays size={14} className="text-gold" /> Check In
                </span>
                <input
                  type="date"
                  required
                  className="w-full border-b border-gold/30 bg-transparent py-3 text-ivory focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase">
                  <CalendarDays size={14} className="text-gold" /> Check Out
                </span>
                <input
                  type="date"
                  required
                  className="w-full border-b border-gold/30 bg-transparent py-3 text-ivory focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase">
                  <Users size={14} className="text-gold" /> Guests
                </span>
                <select className="w-full border-b border-gold/30 bg-bg-secondary py-3 text-ivory focus:border-gold focus:outline-none">
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase">
                  <BedDouble size={14} className="text-gold" /> Room
                </span>
                <select
                  value={roomChoice}
                  onChange={(e) => setRoomChoice(e.target.value)}
                  className="w-full border-b border-gold/30 bg-bg-secondary py-3 text-ivory focus:border-gold focus:outline-none"
                >
                  {rooms.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-6 border-t border-gold/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-lg text-gold">
                {rooms.find((r) => r.slug === roomChoice)?.price}
              </p>
              <button
                type="submit"
                className="bg-gold px-10 py-4 text-[11px] tracking-[0.25em] text-bg uppercase transition-colors hover:bg-champagne"
              >
                Confirm Request
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
