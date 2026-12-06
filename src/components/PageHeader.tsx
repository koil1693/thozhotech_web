interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#D6E6F7] bg-gradient-to-br from-[#EDF5FE] via-white to-[#F4F8FD] py-16 sm:py-20">
      <div className="bg-arch-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[#0062C3]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#0A3C6D]/8 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFA] bg-white/95 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A3C6D] shadow-2xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0062C3]" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4C4C4A] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
