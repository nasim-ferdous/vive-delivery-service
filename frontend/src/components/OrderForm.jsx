import { useState } from 'react';

const packageOptions = ['Documents', 'Groceries', 'Electronics', 'Large parcel'];

function OrderForm() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', packageType: packageOptions[0] });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to create order');
      setResult({ success: true, message: `Order created with ID ${data.id}` });
      setForm({ name: '', phone: '', address: '', packageType: packageOptions[0] });
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/20">
      <h2 className="text-2xl font-semibold text-white">Place an order</h2>
      <p className="mt-2 text-slate-400">Fill in your details and get a tracking code in seconds.</p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-accent"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-accent"
          required
        />
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Delivery address"
          rows="3"
          className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-accent"
          required
        />
        <select
          name="packageType"
          value={form.packageType}
          onChange={handleChange}
          className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-accent"
        >
          {packageOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Create order'}
        </button>
      </form>

      {result && (
        <div className={`mt-6 rounded-2xl p-4 text-sm ${result.success ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
          {result.message}
        </div>
      )}
    </section>
  );
}

export default OrderForm;
