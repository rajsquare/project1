"use client";

import { testimonials } from "@/data/testimonials";
import SectionTransition from "./SectionTransition";
import TextReveal from "./TextReveal";

export default function Testimonials() {
  return (
    <section className="relative bg-fog/5 px-6 py-24 md:px-12 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <TextReveal>
          <h2 className="font-heading text-4xl font-light text-ivory md:text-6xl lg:text-7xl">
            Voices
          </h2>
        </TextReveal>
        <TextReveal delay={0.2}>
          <p className="mt-4 max-w-lg font-body text-base text-stone md:mt-6 md:text-lg">
            Words from those who have shared in the practice of collective stillness.
          </p>
        </TextReveal>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {testimonials.map((testimonial, index) => (
            <SectionTransition key={testimonial.id} delay={index * 0.1}>
              <div
                className={`relative ${
                  index % 2 === 1 ? "md:ml-auto md:max-w-3xl" : "md:max-w-3xl"
                }`}
              >
                {/* Large decorative quotation mark */}
                <span className="absolute -top-6 -left-2 font-heading text-7xl leading-none text-gold/20 select-none md:-top-8 md:-left-6 md:text-9xl">
                  &ldquo;
                </span>

                <div className="relative pl-4 md:pl-8">
                  <p className="font-heading text-xl font-light italic leading-relaxed text-ivory md:text-2xl lg:text-3xl">
                    {testimonial.quote}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-px w-8 bg-gold/40" />
                    <div>
                      <span className="block font-body text-sm font-medium text-ivory">
                        {testimonial.name}
                      </span>
                      <span className="font-body text-xs uppercase tracking-widest text-stone/60">
                        {testimonial.role} &middot; {testimonial.eventAttended}
                      </span>
                    </div>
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
