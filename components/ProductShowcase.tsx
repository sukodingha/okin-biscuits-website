const products = [
  {
    name: 'Coaster Classic',
    description: 'The signature golden biscuit that defined childhood favourites and family tea times.',
    accent: 'brand-red',
  },
  {
    name: 'Family Crunch',
    description: 'A larger shareable pack for gatherings, celebrations, and after-school refuels.',
    accent: 'brand-gold',
  },
  {
    name: 'Heritage Box',
    description: 'A limited revival pack celebrating Okin’s return with nostalgic flavour and premium gifting.',
    accent: 'brand-royal',
  },
];

export function ProductShowcase() {
  return (
    <section className="bg-brand-cream py-16 md:py-20">
      <div className="brand-shell">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Our products</p>
            <h2 className="mt-3 text-3xl font-black uppercase text-brand-royal sm:text-4xl">A classic for every craving</h2>
          </div>
          <button className="inline-flex items-center justify-center rounded-full border border-brand-royal/15 bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-brand-royal transition hover:border-brand-red hover:text-brand-red">
            View full range
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="group rounded-[2rem] border border-brand-royal/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-brand">
              <div
                className={`mb-5 flex h-44 items-center justify-center rounded-[1.5rem] bg-gradient-to-br ${
                  product.accent === 'brand-red'
                    ? 'from-brand-red via-brand-red/90 to-brand-amber'
                    : product.accent === 'brand-gold'
                      ? 'from-brand-gold via-brand-amber to-brand-red'
                      : 'from-brand-royal via-brand-blue to-brand-red'
                }`}
              >
                <div className="w-32 rounded-[1.2rem] border border-white/40 bg-brand-cream/90 px-4 py-5 text-center shadow-xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-red">OKIN</p>
                  <div className="mt-3 text-3xl font-black text-brand-royal">{product.name.split(' ')[0]}</div>
                </div>
              </div>

              <h3 className="text-2xl font-black uppercase text-brand-royal">{product.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-brand-royal/75">{product.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
