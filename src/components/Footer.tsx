"use client";

export default function Footer() {
  return (
    <footer className="border-t border-stone/10 bg-charcoal px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 className="font-heading text-2xl text-ivory md:text-3xl">
              Stillness Collective
            </h3>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-stone">
              An intentional community practicing the art of collective silence
              in extraordinary spaces.
            </p>
          </div>

          <nav className="flex gap-8">
            <a
              href="#sessions"
              className="font-body text-sm uppercase tracking-widest text-stone transition-colors hover:text-ivory"
            >
              Sessions
            </a>
            <a
              href="#gatherings"
              className="font-body text-sm uppercase tracking-widest text-stone transition-colors hover:text-ivory"
            >
              Gatherings
            </a>
            <a
              href="#philosophy"
              className="font-body text-sm uppercase tracking-widest text-stone transition-colors hover:text-ivory"
            >
              Philosophy
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone/10 pt-8 md:flex-row">
          <p className="font-body text-xs text-stone/60">
            &copy; {new Date().getFullYear()} Stillness Collective. All rights reserved.
          </p>
          <p className="font-body text-xs text-stone/40">
            Designed with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
