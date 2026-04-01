import { useState } from 'react';

const packageOptions = ['Documents', 'Groceries', 'Electronics', 'Apparel', 'Other'];
const weightOptions = ['< 1kg', '1-3kg', '3-7kg', '7-15kg', '15kg+'];

function CreateParcel() {
  const [form, setForm] = useState({
    senderName: '',
    senderPhone: '',
    senderEmail: '',
    pickupAddress: '',
    recipientName: '',
    recipientPhone: '',
    deliveryAddress: '',
    packageType: packageOptions[0],
    weight: weightOptions[0],
    value: '',
    pickupDate: '',
    instructions: ''
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to create parcel');
      setStatus({ type: 'success', message: `Parcel created successfully with ID ${data.id}` });
      setForm({
        senderName: '',
        senderPhone: '',
        senderEmail: '',
        pickupAddress: '',
        recipientName: '',
        recipientPhone: '',
        deliveryAddress: '',
        packageType: packageOptions[0],
        weight: weightOptions[0],
        value: '',
        pickupDate: '',
        instructions: ''
      });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 text-center">
        <span className="inline-flex rounded-full bg-cyan-100 px-4 py-1 text-sm font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-200">Shipment request</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">Create a new parcel delivery</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Provide all pickup and delivery details to create a parcel order. We will send confirmation with tracking details once the parcel is registered.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-slate-950/30">
        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Sender details</h2>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">Who is sending this parcel?</p>
          </div>
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Sender name</span>
              <input name="senderName" value={form.senderName} onChange={handleChange} required className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Phone number</span>
              <input name="senderPhone" type="tel" value={form.senderPhone} onChange={handleChange} required className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Email address</span>
              <input name="senderEmail" type="email" value={form.senderEmail} onChange={handleChange} className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Delivery details</h2>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">Where should the parcel be picked up and delivered?</p>
          </div>
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Pickup address</span>
              <textarea name="pickupAddress" value={form.pickupAddress} onChange={handleChange} required rows="3" className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Delivery address</span>
              <textarea name="deliveryAddress" value={form.deliveryAddress} onChange={handleChange} required rows="3" className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Recipient details</h2>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">Who will receive the parcel?</p>
          </div>
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Recipient name</span>
              <input name="recipientName" value={form.recipientName} onChange={handleChange} required className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700 dark:text-slate-200">Recipient phone</span>
              <input name="recipientPhone" type="tel" value={form.recipientPhone} onChange={handleChange} required className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <label className="block">
            <span className="text-sm text-slate-700 dark:text-slate-200">Package type</span>
            <select name="packageType" value={form.packageType} onChange={handleChange} className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              {packageOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-slate-700 dark:text-slate-200">Weight</span>
            <select name="weight" value={form.weight} onChange={handleChange} className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              {weightOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-slate-700 dark:text-slate-200">Parcel value</span>
            <input name="value" type="text" value={form.value} onChange={handleChange} placeholder="e.g. $120" className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </label>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <label className="block">
            <span className="text-sm text-slate-700 dark:text-slate-200">Pickup date</span>
            <input name="pickupDate" type="date" value={form.pickupDate} onChange={handleChange} className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </label>
          <label className="block">
            <span className="text-sm text-slate-700 dark:text-slate-200">Special instructions</span>
            <textarea name="instructions" value={form.instructions} onChange={handleChange} rows="4" className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </label>
        </section>

        {status && (
          <div className={`rounded-2xl px-4 py-3 text-sm ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
            {status.message}
          </div>
        )}

        <button type="submit" disabled={loading} className="w-full rounded-2xl bg-sky-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Creating parcel...' : 'Create parcel'}
        </button>
      </form>
    </div>
  );
}

export default CreateParcel;
