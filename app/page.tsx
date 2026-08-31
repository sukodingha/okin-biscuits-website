import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { CommunityWall } from '@/components/CommunityWall';
import { DistributorPortal } from '@/components/DistributorPortal';
import { Hero } from '@/components/Hero';
import { HistoryTimeline } from '@/components/HistoryTimeline';
import { Navbar } from '@/components/Navbar';
import { ProductShowcase } from '@/components/ProductShowcase';

const highlights = [
  'Founder-led heritage since 1980',
  'Market-tested nostalgia and quality',
  'Built for today’s retailers and families',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <Navbar />
      <Hero />

      <section className="brand-shell py-16 md:py-20">
        <div className="rounded-[2rem] border border-brand-royal/10 bg-white/70 p-5 shadow-brand backdrop-blur-sm md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">A legacy reborn</p>
              <h2 className="mt-4 text-3xl font-black uppercase leading-tight text-brand-royal sm:text-4xl">
                The story behind the crunch
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-brand-royal/10 bg-brand-cream p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="mb-3 inline-flex rounded-full bg-brand-blue/20 p-2 text-brand-red">
                    <Star className="h-5 w-5" />
                  </div>
                  <p className="text-base font-semibold text-brand-royal">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProductShowcase />
      <HistoryTimeline />

      <section className="brand-shell py-16 md:py-20">
        <div className="rounded-[2rem] bg-gradient-to-r from-brand-blue to-brand-royal p-8 text-white shadow-brand">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-cream/80">Distributor opportunity</p>
              <h3 className="mt-3 text-3xl font-black uppercase sm:text-4xl">Grow with the legend</h3>
            </div>
            <Link href="/distributors" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 text-base font-bold text-white transition hover:bg-brand-crimson">
              Apply Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <DistributorPortal />
      <CommunityWall />

      <footer className="border-t border-brand-royal/10 bg-brand-royal py-10 text-white">
        <div className="brand-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-blue">Okin</p>
            <p className="mt-2 text-2xl font-black uppercase tracking-tight">Biscuits</p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/75">
            <Link href="/our-story" className="transition hover:text-white">Our Story</Link>
            <Link href="/products" className="transition hover:text-white">Products</Link>
            <Link href="/distributors" className="transition hover:text-white">Distributors</Link>
            <Link href="/community" className="transition hover:text-white">Community</Link>
            <a href="mailto:hello@okinbiscuits.com" className="transition hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
