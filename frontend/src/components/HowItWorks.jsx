const steps = [
  { title: 'Place order', description: 'Submit your delivery details through the easy order form.' },
  { title: 'Pickup', description: 'Our driver collects your package quickly from the origin.' },
  { title: 'Express delivery', description: 'We deliver it safely with real-time tracking updates.' }
];

function HowItWorks() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">How it works</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Smooth delivery in 3 steps</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 text-slate-200">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800 text-lg font-semibold text-cyan-300">{index + 1}</div>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
