function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-xl shadow-slate-950/20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Get in touch</p>
            <h2 className="mt-5 text-4xl font-semibold text-white">We’re ready to help your next shipment.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Reach out for business partnerships, custom delivery plans, or support with an existing order.
            </p>
          </div>

          <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950 p-8">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer support</p>
              <p className="mt-2 text-lg text-white">support@vivedelivery.com</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Call us</p>
              <p className="mt-2 text-lg text-white">+1 (555) 123-4567</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Office</p>
              <p className="mt-2 text-lg text-white">123 Vive Street, Delivery City</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
