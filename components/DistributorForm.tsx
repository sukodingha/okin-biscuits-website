'use client';

import { FormEvent, useState } from 'react';

const initialState = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  businessType: 'Supermarket',
  region: '',
  goals: '',
};

export function DistributorForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof typeof initialState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/distributors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || 'Unable to submit application.');
      }

      setSubmitted(true);
      setForm(initialState);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Submission failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-brand md:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-brand-royal">
            Business name
            <input
              value={form.businessName}
              onChange={(event) => handleChange('businessName', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
              placeholder="Your company name"
              required
            />
          </label>

          <label className="block text-sm font-semibold text-brand-royal">
            Contact person
            <input
              value={form.contactName}
              onChange={(event) => handleChange('contactName', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
              placeholder="Full name"
              required
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-brand-royal">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => handleChange('email', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
              placeholder="name@business.com"
              required
            />
          </label>

          <label className="block text-sm font-semibold text-brand-royal">
            Phone
            <input
              value={form.phone}
              onChange={(event) => handleChange('phone', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
              placeholder="+234 ..."
              required
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-brand-royal">
            Business type
            <select
              value={form.businessType}
              onChange={(event) => handleChange('businessType', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
            >
              <option>Supermarket</option>
              <option>Wholesaler</option>
              <option>Retail chain</option>
              <option>Distributor</option>
            </select>
          </label>

          <label className="block text-sm font-semibold text-brand-royal">
            Target region
            <input
              value={form.region}
              onChange={(event) => handleChange('region', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
              placeholder="North • South • West • Nationwide"
            />
          </label>
        </div>

        <label className="block text-sm font-semibold text-brand-royal">
          Distribution goals
          <textarea
            rows={4}
            value={form.goals}
            onChange={(event) => handleChange('goals', event.target.value)}
            className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
            placeholder="Tell us about your market reach and retail footprint."
            required
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-red px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-red/25 transition hover:bg-brand-crimson disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Submitting...' : 'Apply for Distribution Rights'}
        </button>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        {submitted ? (
          <div className="rounded-2xl border border-brand-red/20 bg-brand-red/5 px-4 py-3 text-sm font-medium text-brand-royal">
            Thanks! Your application has been recorded and the Okin distribution team will get back to you soon.
          </div>
        ) : null}
      </form>
    </div>
  );
}
