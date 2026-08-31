import { PageHeader } from '@/components/PageHeader';

const stories = [
  {
    name: 'Aisha, Ilorin',
    text: '“The first biscuit I ever bought after school. The crunch still feels like home.”',
  },
  {
    name: 'Tunde, Lagos',
    text: '“My mum always kept a pack in the kitchen. Okin meant comfort and celebration.”',
  },
  {
    name: 'Nneka, Ibadan',
    text: '“Still the same golden taste I remember from childhood—only better, because it’s back.”',
  },
  {
    name: 'Bola, Abuja',
    text: '“Okin biscuits were part of every family moment. Seeing it return feels like a memory restored.”',
  },
  {
    name: 'Rasheed, Kaduna',
    text: '“The smell and taste instantly transported me back to my school days. That richness never faded.”',
  },
  {
    name: 'Joy, Port Harcourt',
    text: '“When I saw the revived packaging, I knew the taste would still be the same—warm, familiar, unforgettable.”',
  },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <section className="brand-shell py-16 md:py-20">
        <PageHeader
          eyebrow="Community"
          title="A wall of memories, restored"
          description="From school runs to family tea time, Okin biscuits remain a cherished part of Nigeria’s shared snack story. Here, we celebrate the memories that made the brand unforgettable."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story) => (
            <article key={story.name} className="rounded-[1.75rem] border border-brand-royal/10 bg-white p-6 shadow-sm">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-lg font-black text-white">★</div>
              <p className="text-lg font-medium leading-relaxed text-brand-royal/80">{story.text}</p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">{story.name}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
