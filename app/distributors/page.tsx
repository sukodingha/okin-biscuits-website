import { ArrowRight } from 'lucide-react';
import { DistributorForm } from '@/components/DistributorForm';
import { PageHeader } from '@/components/PageHeader';

const benefits = [
  'Flexible onboarding for supermarkets and wholesalers',
  'Bulk planning support across regional retail networks',
  'Growth partnerships with a nostalgic, in-demand brand',
];

export default function DistributorsPage() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <section className="brand-shell py-16 md:py-20">
        <PageHeader
          eyebrow="Distributors"
          title="Bring Okin back to retailers and shelves"
          description="We are inviting credible partners across Nigeria to help distribute the revived Okin range to supermarkets, convenience stores, and wholesale buyers."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-sm md:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Partnership benefits</p>
              <div className="mt-6 space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3 rounded-2xl border border-brand-royal/10 bg-brand-cream p-4">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-sm font-black text-white">✓</span>
                    <span className="font-semibold text-brand-royal">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DistributorForm />
        </div>
      </section>

      <section className="bg-brand-royal py-16 text-white">
        <div className="brand-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-blue">Need a quick answer?</p>
              <h3 className="mt-3 text-3xl font-black uppercase">Talk to the distribution team</h3>
            </div>
            <a href="mailto:partners@okinbiscuits.com" className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-base font-bold text-white transition hover:bg-brand-crimson">
              partners@okinbiscuits.com <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
