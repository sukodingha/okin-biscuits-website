const memories = [
  {
    quote:
      '“The first biscuit I ever bought after school. The crunch still feels like home.”',
    author: 'Aisha, Ilorin',
  },
  {
    quote:
      '“My mum always kept a pack in the kitchen. Okin meant comfort and celebration.”',
    author: 'Tunde, Lagos',
  },
  {
    quote:
      '“Still the same golden taste I remember from childhood—only better, because it’s back.”',
    author: 'Nneka, Ibadan',
  },
];

export function CommunityWall() {
  return (
    <section className="border-t border-brand-royal/10 bg-white py-16 md:py-20">
      <div className="brand-shell">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Community</p>
            <h2 className="mt-3 text-3xl font-black uppercase text-brand-royal sm:text-4xl">Memory wall</h2>
          </div>
          <button className="rounded-full border border-brand-royal/20 bg-brand-cream px-5 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-brand-royal transition hover:border-brand-red hover:text-brand-red">
            Share your story
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {memories.map((memory) => (
            <article key={memory.author} className="rounded-[1.75rem] border border-brand-royal/10 bg-brand-cream p-6 shadow-sm">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-lg font-black text-white">
                ★
              </div>
              <p className="text-lg font-medium leading-relaxed text-brand-royal/80">{memory.quote}</p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-red">{memory.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
