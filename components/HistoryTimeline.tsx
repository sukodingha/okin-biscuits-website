import Image from 'next/image';

const timelineEvents = [
  {
    year: '1980',
    title: 'Founded in Ijagbo',
    text: 'Chief Emmanuel Olatunji Adesoye established Okin Biscuits in Ijagbo, Kwara State, creating a local favorite built on quality and care.',
    image: '/images/Adesoye.jpg',
    imageAlt: 'Chief Emmanuel Olatunji Adesoye, founder of Okin Biscuits',
  },
  {
    year: '1980s–2000s',
    title: 'The heritage years',
    text: 'For decades, Okin became part of everyday family life—featured at school runs, market trips, and shared moments across Nigerian households.',
  },
  {
    year: '2008–2025',
    title: 'The pause',
    text: 'After a long 17-year absence from the market, the brand left behind a deep sense of nostalgia and an unmistakable craving for its return.',
  },
  {
    year: '2026',
    title: 'The revival',
    text: 'The beloved biscuit is back—with the same warm identity, renewed energy, and a modern push to reconnect with loyal families and new retailers.',
  },
];

export function HistoryTimeline() {
  return (
    <section className="bg-brand-royal py-16 text-white md:py-20">
      <div className="brand-shell">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-blue">Heritage</p>
          <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">A taste that never left the heart</h2>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-white/20 md:left-1/2" />

          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <div
                key={event.year}
                className={`relative grid gap-6 md:grid-cols-2 md:items-center ${index % 2 === 0 ? '' : 'md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1'}`}
              >
                <div className="md:pr-10 md:text-right">
                  <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                    {event.year}
                  </div>
                </div>

                <div className="relative ml-14 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-brand-royal/20 md:ml-0 md:pl-8">
                  <div className="absolute -left-[2.4rem] top-7 h-4 w-4 rounded-full border-4 border-brand-red bg-brand-red md:hidden" />
                  <div className="hidden md:absolute md:-left-6 md:top-8 md:block md:h-4 md:w-4 md:rounded-full md:border-4 md:border-brand-red md:bg-brand-red" />
                  {event.image ? (
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <Image
                        src={event.image}
                        alt={event.imageAlt}
                        width={128}
                        height={128}
                        className="h-28 w-28 shrink-0 border border-white/20 object-cover"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-white">{event.title}</h3>
                        <p className="mt-3 text-base text-white/80">{event.text}</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-white">{event.title}</h3>
                      <p className="mt-3 text-base text-white/80">{event.text}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
