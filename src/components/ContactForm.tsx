"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fields = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-gold/20 bg-bg-secondary p-12 text-center"
      >
        <p className="eyebrow mb-4">Message Received</p>
        <h3 className="font-display text-2xl text-ivory md:text-3xl">
          Thank you. Our concierge will reply within 24 hours.
        </h3>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {fields.map((field) => (
        <div key={field.name} className="relative">
          <label className="mb-2 block text-[11px] tracking-[0.2em] text-muted uppercase">
            {field.label}
          </label>
          <input
            type={field.type}
            required
            onFocus={() => setFocused(field.name)}
            onBlur={() => setFocused(null)}
            className="w-full border-b border-gold/30 bg-transparent py-3 text-ivory transition-colors focus:border-gold focus:outline-none"
          />
          <AnimatePresence>
            {focused === field.name && (
              <motion.span
                layoutId="focus-line"
                className="absolute -bottom-px left-0 h-px w-full bg-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>
        </div>
      ))}

      <div>
        <label className="mb-2 block text-[11px] tracking-[0.2em] text-muted uppercase">
          Message
        </label>
        <textarea
          required
          rows={4}
          className="w-full border-b border-gold/30 bg-transparent py-3 text-ivory transition-colors focus:border-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gold py-4 text-[11px] tracking-[0.25em] text-bg uppercase transition-colors hover:bg-champagne sm:w-auto sm:px-10"
      >
        Send Message
      </button>
    </form>
  );
}
