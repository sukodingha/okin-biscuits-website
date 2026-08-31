'use client';

import { useEffect, useState } from 'react';

type ApplicationStatus = 'pending' | 'approved' | 'rejected';

type ApplicationRecord = {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: string;
  region: string;
  goals: string;
  status: ApplicationStatus;
  createdAt: string;
};

const ADMIN_TOKEN = process.env.NEXT_PUBLIC_ADMIN_TOKEN || 'demo-admin-token';

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadApplications = async () => {
    try {
      const response = await fetch('/api/admin', {
        headers: {
          Authorization: `Bearer ${ADMIN_TOKEN}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unauthorized or unavailable');
      }

      const data = await response.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load applications');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadApplications();
  }, []);

  const updateStatus = async (applicationId: string, status: ApplicationStatus) => {
    try {
      const response = await fetch('/api/admin/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ADMIN_TOKEN}`,
        },
        body: JSON.stringify({ applicationId, status }),
      });

      if (!response.ok) {
        throw new Error('Unable to update status');
      }

      await loadApplications();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Update failed');
    }
  };

  return (
    <main className="min-h-screen bg-brand-cream px-4 py-10">
      <div className="brand-shell">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Admin</p>
            <h1 className="mt-3 text-4xl font-black uppercase text-brand-royal">Distributor dashboard</h1>
          </div>
        </div>

        {error ? (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-8 text-brand-royal">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-8 text-brand-royal">
            No distributor applications are waiting for review.
          </div>
        ) : (
          <div className="space-y-5">
            {applications.map((application) => (
              <article key={application.id} className="rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-brand">
                <div className="flex flex-col gap-4 border-b border-brand-royal/10 pb-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">{application.businessType}</p>
                    <h2 className="mt-2 text-2xl font-black uppercase text-brand-royal">{application.businessName}</h2>
                  </div>

                  <div className="inline-flex rounded-full bg-brand-cream px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-brand-royal">
                    {application.status || 'pending'}
                  </div>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold text-brand-royal/70">Contact person</p>
                    <p className="mt-1 font-semibold text-brand-royal">{application.contactName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-royal/70">Email</p>
                    <p className="mt-1 font-semibold text-brand-royal">{application.email}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-royal/70">Phone</p>
                    <p className="mt-1 font-semibold text-brand-royal">{application.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-royal/70">Region</p>
                    <p className="mt-1 font-semibold text-brand-royal">{application.region || 'Not specified'}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-brand-cream p-4">
                  <p className="text-sm font-semibold text-brand-royal/70">Distribution goals</p>
                  <p className="mt-2 leading-relaxed text-brand-royal">{application.goals}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => updateStatus(application.id, 'approved')}
                    className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-brand-crimson"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(application.id, 'rejected')}
                    className="rounded-full border border-brand-royal/15 bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-brand-royal transition hover:border-brand-red hover:text-brand-red"
                  >
                    Reject
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
