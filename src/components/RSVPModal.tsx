"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { upcomingEvents } from "@/data/events";

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedEventId: string | null;
}

export default function RSVPModal({
  isOpen,
  onClose,
  selectedEventId,
}: RSVPModalProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    eventId: selectedEventId || "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const firstInputRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (selectedEventId) {
      setFormState((prev) => ({ ...prev, eventId: selectedEventId }));
    }
  }, [selectedEventId]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // Auto-focus the first input when modal opens
    setTimeout(() => {
      firstInputRef.current?.focus();
    }, 100);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      setFormState({ name: "", email: "", phone: "", eventId: "" });
      onClose();
    }, 2500);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={handleBackdropClick}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-charcoal/90 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-md border border-stone/20 bg-charcoal p-8 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="RSVP reservation"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-stone transition-colors hover:text-ivory"
              aria-label="Close modal"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>

            {!isSuccess ? (
              <>
                <h3 className="font-heading text-3xl text-ivory md:text-4xl">
                  Reserve Your Place
                </h3>
                <p className="mt-2 font-body text-sm text-stone">
                  Spaces are limited. Complete the form below to secure your seat.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {/* Event selection */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-stone">
                      Event
                    </label>
                    <select
                      ref={firstInputRef}
                      value={formState.eventId || selectedEventId || ""}
                      onChange={(e) =>
                        setFormState({ ...formState, eventId: e.target.value })
                      }
                      required
                      className="mt-2 w-full border-b border-stone/30 bg-transparent pb-2 font-body text-sm text-ivory outline-none transition-colors focus:border-gold"
                    >
                      <option value="" className="bg-charcoal text-stone">
                        Select an event
                      </option>
                      {upcomingEvents.map((event) => (
                        <option
                          key={event.id}
                          value={event.id}
                          className="bg-charcoal text-ivory"
                        >
                          {event.title} - {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-stone">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      required
                      placeholder="Your full name"
                      className="mt-2 w-full border-b border-stone/30 bg-transparent pb-2 font-body text-sm text-ivory placeholder:text-stone/40 outline-none transition-colors focus:border-gold"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-stone">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      required
                      placeholder="your@email.com"
                      className="mt-2 w-full border-b border-stone/30 bg-transparent pb-2 font-body text-sm text-ivory placeholder:text-stone/40 outline-none transition-colors focus:border-gold"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-stone">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                      className="mt-2 w-full border-b border-stone/30 bg-transparent pb-2 font-body text-sm text-ivory placeholder:text-stone/40 outline-none transition-colors focus:border-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 w-full border border-gold bg-gold py-3 font-body text-xs uppercase tracking-widest text-charcoal transition-all duration-300 hover:bg-transparent hover:text-gold disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Reserving...
                      </span>
                    ) : (
                      "Confirm Reservation"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-8 text-center"
              >
                {/* Checkmark animation */}
                <motion.svg
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2,
                  }}
                  className="h-16 w-16 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <motion.circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  />
                  <motion.path
                    d="M8 12l2.5 2.5L16 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  />
                </motion.svg>
                <h3 className="mt-6 font-heading text-2xl text-ivory">
                  You are confirmed.
                </h3>
                <p className="mt-2 font-body text-sm text-stone">
                  We look forward to sharing stillness with you.
                </p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
