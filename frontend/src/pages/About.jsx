function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-xl shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">About Vive Delivery</p>
        <h2 className="mt-5 text-4xl font-semibold text-white">Deliveries with speed, visibility, and care.</h2>
        <p className="mt-6 text-lg leading-8 text-slate-400">
          Vive Delivery Service combines modern logistics with a polished digital experience. Our platform is built to manage enterprise-scale routes while keeping every delivery transparent and trackable.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Mission</p>
            <p className="mt-3 text-slate-200">Connect businesses and customers through trusted final-mile logistics.</p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Vision</p>
            <p className="mt-3 text-slate-200">Make every package delivery fast, simple, and reliable.</p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Values</p>
            <p className="mt-3 text-slate-200">Speed, customer care, and intelligent route planning.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
