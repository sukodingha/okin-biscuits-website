import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

const storyPoints = [
  {
    title: 'The founder',
    text: 'Chief Emmanuel Olatunji Adesoye established Okin Biscuits in 1980 in Ijagbo, Kwara State, building a company rooted in local pride, quality ingredients, and family values.',
  },
  {
    title: 'The factory era',
    text: 'The brand quickly became a trusted name in Nigerian homes, school packs, kirana counters, and neighbourhood stores where children knew the classic biscuit by taste and texture alone.',
  },
  {
    title: 'The pause',
    text: 'After the business went silent for 17 years, the memory of Okin remained vivid in the collective imagination, creating a strong appetite for its return.',
  },
  {
    title: 'The revival',
    text: 'The 2026 revival brings back the original warmth of the brand while introducing renewed energy for modern retail, wider distribution, and a new generation of loyal fans.',
  },
];

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <section className="brand-shell py-16 md:py-20">
        <PageHeader
          eyebrow="Our story"
          title="From Ijagbo to a beloved national memory"
          description="Okin Biscuits began with a founder’s vision and grew into a nostalgic staple that shaped countless childhoodsnack moments across Nigeria."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Founder profile</p>
            <h2 className="mt-4 text-3xl font-black uppercase text-brand-royal">Chief Emmanuel Olatunji Adesoye</h2>
            <p className="mt-5 text-base leading-relaxed text-brand-royal/75">
              A visionary entrepreneur from Kwara State, Chief Adesoye turned a simple biscuit-making vision into an enduring local brand. He believed in quality, consistency, and accessibility, which is why Okin quickly became a familiar part of everyday life.
            </p>
          </div>

          <div className="rounded-[2rem] bg-brand-royal p-8 text-white shadow-brand">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-blue">1980–2026</p>
            <h3 className="mt-3 text-3xl font-black uppercase">The journey back</h3>
            <p className="mt-5 text-base leading-relaxed text-white/80">
              From the factory roots of 1980 to the 2026 reawakening, Okin’s story is one of resilience, nostalgia, and revival. The return is not a reset—it is a restoration of a cherished taste that so many Nigerians still remember with affection.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="brand-shell">
          <div className="grid gap-8 md:grid-cols-2">
            {storyPoints.map((item) => (
              <article key={item.title} className="rounded-[2rem] border border-brand-royal/10 bg-brand-cream p-6 shadow-sm">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">{item.title}</p>
                <p className="mt-4 text-base leading-relaxed text-brand-royal/80">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-shell pb-16 md:pb-20">
        <div className="rounded-[2rem] bg-gradient-to-r from-brand-blue to-brand-royal p-8 text-white shadow-brand">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-cream/80">The return</p>
              <h3 className="mt-3 text-3xl font-black uppercase">Ready for the next chapter</h3>
            </div>
            <Link href="/products" className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 text-base font-bold text-white transition hover:bg-brand-crimson">
              Explore the range
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
