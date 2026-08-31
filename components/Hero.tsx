import Link from 'next/link';
import { ArrowRight, BadgeCheck, Boxes } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-blue">
      <div className="absolute inset-0 bg-mesh-pattern opacity-90" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/20 to-transparent" />

      <div className="brand-shell relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-royal/20 bg-white/20 px-4 py-2 text-sm font-semibold text-brand-royal backdrop-blur-sm">
            <BadgeCheck className="h-4 w-4 text-brand-red" />
            Back by popular demand
          </div>

          <h1 className="text-4xl font-black uppercase leading-none tracking-tight text-brand-royal sm:text-5xl lg:text-7xl">
            THE TASTE OF <span className="text-brand-red">LEGEND</span> IS BACK.
          </h1>

          <p className="mt-6 max-w-lg text-lg text-brand-royal/80">
            From childhood memories to every modern snack shelf, Okin biscuits are returning with the same golden crunch and heartfelt nostalgia that defined a generation.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-crimson"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/distributors"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-royal bg-white/60 px-6 py-3.5 text-base font-bold text-brand-royal transition hover:bg-white/80"
            >
              Become a Distributor
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-brand-royal/75">
            <div className="flex items-center gap-2">
              <Boxes className="h-4 w-4 text-brand-gold" />
              1980 heritage
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-brand-red" />
              Faithfully revived
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-brand-gold/40 blur-3xl" />
          <div className="absolute -right-8 bottom-8 h-36 w-36 rounded-full bg-brand-red/25 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/40 bg-white/25 p-5 shadow-brand backdrop-blur-sm">
            <div className="rounded-[1.5rem] border border-brand-royal/15 bg-brand-cream p-5">
              <div className="rounded-[1.25rem] bg-brand-royal p-5 text-white shadow-xl shadow-brand-royal/20">
                <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
                  <span>Okin</span>
                  <span>Biscuits</span>
                </div>

                <div className="rounded-[1.1rem] bg-gradient-to-br from-brand-red via-brand-amber to-brand-gold p-5 text-brand-royal">
                  <div className="rounded-[1rem] border border-brand-royal/25 bg-brand-cream/90 p-4 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-red">Since 1980</p>
                    <div className="mt-4 rounded-full bg-brand-red px-3 py-2 text-xs font-black uppercase tracking-[0.2em] text-white">
                      Coaster Classic
                    </div>
                    <div className="mt-6 text-5xl font-black leading-none text-brand-royal">OKIN</div>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.32em] text-brand-royal/75">
                      Crunch • Heritage • Joy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
