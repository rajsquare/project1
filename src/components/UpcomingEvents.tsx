"use client";

import { upcomingEvents } from "@/data/events";
import SectionTransition from "./SectionTransition";
import TextReveal from "./TextReveal";

interface UpcomingEventsProps {
  onRSVP: (eventId: string) => void;
}

export default function UpcomingEvents({ onRSVP }: UpcomingEventsProps) {
  return (
    <section id="sessions" className="relative px-6 py-24 md:px-12 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <TextReveal>
          <h2 className="font-heading text-4xl font-light text-ivory md:text-6xl lg:text-7xl">
            Upcoming Sessions
          </h2>
        </TextReveal>
        <TextReveal delay={0.2}>
          <p className="mt-4 max-w-lg font-body text-base text-stone md:mt-6 md:text-lg">
            Intimate gatherings in extraordinary spaces. Each session is limited
            to preserve the quality of collective stillness.
          </p>
        </TextReveal>

        <div className="mt-16 space-y-0 md:mt-24">
          {upcomingEvents.map((event, index) => (
            <SectionTransition key={event.id} delay={index * 0.1}>
              <div className="group border-t border-stone/20 py-8 transition-colors hover:border-stone/40 md:py-12">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl text-ivory transition-colors group-hover:text-gold md:text-3xl lg:text-4xl">
                      {event.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-4 font-body text-sm text-stone md:gap-6">
                      <span>
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="text-stone/40">|</span>
                      <span>{event.location}</span>
                      <span className="text-stone/40">|</span>
                      <span>{event.duration}</span>
                    </div>
                    <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-stone/80 md:text-base">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="font-body text-xs uppercase tracking-widest text-stone">
                      <span className="text-gold">{event.availableSeats}</span>{" "}
                      of {event.totalSeats} seats available
                    </div>
                    <button
                      onClick={() => onRSVP(event.id)}
                      className="border border-gold px-6 py-2.5 font-body text-xs uppercase tracking-widest text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal"
                    >
                      RSVP
                    </button>
                  </div>
                </div>
              </div>
            </SectionTransition>
          ))}
        </div>
      </div>
    </section>
  );
}
