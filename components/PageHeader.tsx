type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-red">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-black uppercase leading-tight text-brand-royal sm:text-5xl">{title}</h1>
      {description ? <p className="mt-4 text-lg text-brand-royal/75">{description}</p> : null}
    </div>
  );
}
