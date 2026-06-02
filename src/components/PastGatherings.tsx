"use client";

import { pastEvents } from "@/data/events";
import SectionTransition from "./SectionTransition";
import TextReveal from "./TextReveal";

const gradientColors = [
  "from-gold/20 to-stone/10",
  "from-stone/20 to-fog/10",
  "from-gold/10 to-charcoal/30",
  "from-fog/10 to-gold/20",
];

export default function PastGatherings() {
  return (
    <section id="gatherings" className="relative bg-fog/5 px-6 py-24 md:px-12 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <TextReveal>
          <h2 className="font-heading text-4xl font-light text-ivory md:text-6xl lg:text-7xl">
            Past Gatherings
          </h2>
        </TextReveal>
        <TextReveal delay={0.2}>
          <p className="mt-4 max-w-lg font-body text-base text-stone md:mt-6 md:text-lg">
            A visual archive of shared stillness. Each gathering lives on
            through the transformation it sparked.
          </p>
        </TextReveal>

        {/* Asymmetric grid layout */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-2 md:gap-8 lg:gap-10">
          {pastEvents.map((event, index) => (
            <SectionTransition
              key={event.id}
              delay={index * 0.15}
              className={index % 3 === 1 ? "md:translate-y-12" : ""}
            >
              <div className="group relative overflow-hidden">
                {/* Gradient image placeholder */}
                <div
                  className={`aspect-[4/3] w-full bg-gradient-to-br ${gradientColors[index % gradientColors.length]} flex items-end rounded-sm p-6 transition-transform duration-500 group-hover:scale-[1.02] md:p-8`}
                >
                  <div className="absolute inset-0 bg-charcoal/40 transition-opacity duration-500 group-hover:opacity-30" />
                  <div className="relative z-10">
                    <h3 className="font-heading text-2xl text-ivory md:text-3xl">
                      {event.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-3 font-body text-xs uppercase tracking-widest text-stone">
                      <span>
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="text-stone/40">&#183;</span>
                      <span>{event.attendance} attendees</span>
                    </div>
                  </div>
                </div>

                {/* Testimonial quote below */}
                {event.testimonials && event.testimonials[0] && (
                  <div className="mt-4 px-1">
                    <p className="font-heading text-base italic leading-relaxed text-stone md:text-lg">
                      &ldquo;{event.testimonials[0].quote}&rdquo;
                    </p>
                    <span className="mt-2 block font-body text-xs uppercase tracking-widest text-stone/60">
                      {event.testimonials[0].name}
                    </span>
                  </div>
                )}
              </div>
            </SectionTransition>
          ))}
        </div>
      </div>
    </section>
  );
}
