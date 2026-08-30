export function DistributorPortal() {
  return (
    <section className="py-16 md:py-20">
      <div className="brand-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">Distributor portal</p>
          <h2 className="mt-3 text-3xl font-black uppercase text-brand-royal sm:text-4xl">
            Grow with the return of the classic
          </h2>
          <p className="mt-5 max-w-xl text-lg text-brand-royal/75">
            We are welcoming supermarkets, wholesalers, and retail groups ready to bring the beloved Okin experience back to shelves and communities nationwide.
          </p>

          <div className="mt-8 space-y-4">
            {['Bulk supply opportunities', 'Flexible onboarding support', 'Regional growth partnerships'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-brand-royal/15 bg-white p-4 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-sm font-black text-white">
                  ✓
                </span>
                <span className="font-semibold text-brand-royal">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-brand-royal/10 bg-white p-6 shadow-brand md:p-8">
          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-brand-royal">
                Business name
                <input
                  className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none ring-0 transition focus:border-brand-red"
                  placeholder="Your company name"
                />
              </label>

              <label className="block text-sm font-semibold text-brand-royal">
                Contact person
                <input
                  className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none ring-0 transition focus:border-brand-red"
                  placeholder="Full name"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-brand-royal">
                Email
                <input
                  type="email"
                  className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none ring-0 transition focus:border-brand-red"
                  placeholder="name@business.com"
                />
              </label>

              <label className="block text-sm font-semibold text-brand-royal">
                Phone
                <input
                  className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none ring-0 transition focus:border-brand-red"
                  placeholder="+234 ..."
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-brand-royal">
              Business type
              <select className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red">
                <option>Supermarket</option>
                <option>Wholesaler</option>
                <option>Retail chain</option>
                <option>Distributor</option>
              </select>
            </label>

            <label className="block text-sm font-semibold text-brand-royal">
              Distribution goals
              <textarea
                rows={4}
                className="mt-2 w-full rounded-2xl border border-brand-royal/15 bg-brand-cream px-4 py-3 text-brand-royal outline-none transition focus:border-brand-red"
                placeholder="Tell us about your market reach and retail footprint."
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-red px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-red/25 transition hover:bg-brand-crimson"
            >
              Apply for Distribution Rights
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
