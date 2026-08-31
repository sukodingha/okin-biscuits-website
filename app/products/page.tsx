import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';

const products = [
  {
    name: 'Coaster',
    tag: 'Classic favorite',
    description: 'A golden, comforting biscuit that evokes the original Okin experience with a modern, shelf-ready finish.',
    details: ['Crisp bite', 'Classic biscuit finish', 'Perfect for tea-time and after-school packs'],
    color: 'from-brand-red via-brand-amber to-brand-gold',
  },
  {
    name: 'Digestive',
    tag: 'Heritage staple',
    description: 'A robust and wholesome biscuit made for daily snacking, gifting, and family sharing across multiple occasions.',
    details: ['Balanced texture', 'Snack-ready format', 'Built for family and retail distribution'],
    color: 'from-brand-royal via-brand-blue to-brand-red',
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <section className="brand-shell py-16 md:py-20">
        <PageHeader
          eyebrow="Products"
          title="The classics, revived for today"
          description="Okin’s revival brings back the beloved textures, warmth, and nostalgia customers remember—now presented for modern retail and family consumption."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {products.map((product) => (
            <article key={product.name} className="overflow-hidden rounded-[2rem] border border-brand-royal/10 bg-white shadow-sm">
              <div className={`flex h-52 items-center justify-center bg-gradient-to-br ${product.color}`}>
                <div className="rounded-[1.4rem] border border-white/20 bg-brand-cream/90 px-6 py-4 text-center shadow-xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-red">Okin</p>
                  <div className="mt-3 text-4xl font-black uppercase text-brand-royal">{product.name}</div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-red">{product.tag}</p>
                <h2 className="mt-4 text-3xl font-black uppercase text-brand-royal">{product.name}</h2>
                <p className="mt-4 text-base leading-relaxed text-brand-royal/75">{product.description}</p>

                <ul className="mt-6 space-y-3">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-3 text-brand-royal/80">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-xs font-black text-white">✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-royal py-16 text-white">
        <div className="brand-shell">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-blue">B2B ready</p>
            <h3 className="mt-3 text-3xl font-black uppercase sm:text-4xl">Looking for bulk supply or wholesale partnerships?</h3>
            <div className="mt-6">
              <Link href="/distributors" className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-base font-bold text-white transition hover:bg-brand-crimson">
                Become a distributor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
