"use client";

import SectionTransition from "./SectionTransition";
import TextReveal from "./TextReveal";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative px-6 py-24 md:px-12 md:py-32 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <TextReveal>
          <h2 className="font-heading text-4xl font-light text-ivory md:text-6xl lg:text-7xl">
            Our Philosophy
          </h2>
        </TextReveal>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {/* Large pull quote */}
          <SectionTransition>
            <blockquote className="border-l-2 border-gold/40 pl-6 md:ml-12 md:pl-10">
              <p className="font-heading text-3xl font-light italic leading-snug text-ivory/90 md:text-4xl lg:text-5xl">
                We do not seek silence to escape the world. We practice stillness
                to meet it fully.
              </p>
            </blockquote>
          </SectionTransition>

          {/* Paragraphs with alternating alignment */}
          <SectionTransition delay={0.1}>
            <div className="max-w-2xl">
              <p className="font-body text-base leading-relaxed text-stone md:text-lg">
                Stillness Collective was born from a simple observation: in a world that
                prizes constant motion, the deepest transformations happen in moments of
                profound rest. We create containers for those moments, spaces where
                silence becomes a shared language.
              </p>
            </div>
          </SectionTransition>

          <SectionTransition delay={0.15}>
            <div className="ml-auto max-w-2xl text-right">
              <p className="font-body text-base leading-relaxed text-stone md:text-lg">
                Our gatherings are intentionally small. We believe that the quality of
                presence in a room is inversely proportional to its size. Twelve people
                breathing together in silence can generate more collective awareness than
                a stadium full of noise.
              </p>
            </div>
          </SectionTransition>

          {/* Second pull quote */}
          <SectionTransition delay={0.1}>
            <blockquote className="md:mr-12">
              <p className="text-right font-heading text-2xl font-light italic leading-snug text-gold/80 md:text-3xl lg:text-4xl">
                &ldquo;The space between breaths holds everything we need to know.&rdquo;
              </p>
            </blockquote>
          </SectionTransition>

          <SectionTransition delay={0.15}>
            <div className="max-w-2xl">
              <p className="font-body text-base leading-relaxed text-stone md:text-lg">
                Every location we choose is selected for its capacity to hold stillness.
                From glass pavilions overlooking river valleys to ancient stone chapels
                in Brooklyn, the space itself becomes a teacher. Architecture and nature
                conspire to draw awareness inward.
              </p>
            </div>
          </SectionTransition>

          <SectionTransition delay={0.2}>
            <div className="ml-auto max-w-2xl text-right">
              <p className="font-body text-base leading-relaxed text-stone md:text-lg">
                We welcome practitioners of all traditions and none. Whether you have
                sat in meditation for decades or are simply curious about what happens
                when a group of people decides, together, to be still, there is a place
                for you here.
              </p>
            </div>
          </SectionTransition>
        </div>
      </div>
    </section>
  );
}
