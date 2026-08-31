'use client';

import { FormEvent, useEffect, useState } from 'react';

import { PageHeader } from '@/components/PageHeader';

type CommunityMemory = {
  id: string;
  name: string;
  city: string;
  memory: string;
  createdAt: string;
};

const initialState = {
  name: '',
  city: '',
  memory: '',
};

export default function CommunityPage() {
  const [stories, setStories] = useState<CommunityMemory[]>([]);
  const [form, setForm] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    void loadMemories();
  }, []);

  const loadMemories = async () => {
    try {
      const response = await fetch('/api/community');
      const data = await response.json();
      setStories(Array.isArray(data) ? data : []);
    } catch {
      setStories([]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/community', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || 'Unable to share memory.');
      }

      setForm(initialState);
      setSuccess('Your memory has been added to the community wall.');
      await loadMemories();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-brand-cream">
      <section className="brand-shell py-16 md:py-20">
        <PageHeader
          eyebrow="Community"
          title="A wall of memories, restored"
          description="From school runs to family tea time, Okin biscuits remain a cherished part of Nigeria’s shared snack story. Here, we celebrate the memories that made the brand unforgettable."
        />

        <div className="mb-10 rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-brand md:p-8">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Share your story</p>
            <h3 className="mt-2 text-2xl font-black uppercase text-brand-royal">Tell us your Okin memory</h3>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-brand-royal">
              Your name
              <input
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
                placeholder="Name"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-brand-royal">
              City
              <input
                value={form.city}
                onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
                placeholder="Your city"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-brand-royal md:col-span-2">
              Your memory
              <textarea
                rows={4}
                value={form.memory}
                onChange={(event) => setForm((prev) => ({ ...prev, memory: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
                placeholder="Tell us what Okin meant to you as a child."
                required
              />
            </label>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center rounded-full bg-brand-red px-6 py-3.5 text-base font-bold text-white transition hover:bg-brand-crimson disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? 'Sharing memory...' : 'Share memory'}
              </button>
            </div>
          </form>

          {error ? (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}

          {success ? (
            <div className="mt-4 rounded-2xl border border-brand-red/20 bg-brand-red/5 px-4 py-3 text-sm font-medium text-brand-royal">
              {success}
            </div>
          ) : null}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story) => (
            <article key={story.id} className="rounded-[1.75rem] border border-brand-royal/10 bg-white p-6 shadow-sm">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-lg font-black text-white">★</div>
              <p className="text-lg font-medium leading-relaxed text-brand-royal/80">“{story.memory}”</p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                {story.name}, {story.city}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
