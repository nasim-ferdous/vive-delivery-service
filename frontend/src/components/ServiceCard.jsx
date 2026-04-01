function ServiceCard({ title, description, icon }) {
  return (
    <article className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 text-slate-200 shadow-lg shadow-slate-950/20">
      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-800 text-2xl">{icon}</div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </article>
  );
}

export default ServiceCard;
