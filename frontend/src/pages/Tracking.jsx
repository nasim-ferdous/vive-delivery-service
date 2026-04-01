import { useState } from 'react';

function Tracking() {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    setError(null);

    try {
      const response = await fetch(`http://localhost:4000/api/tracking/${orderId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to fetch status');
      setStatus(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-xl shadow-slate-950/20">
        <h2 className="text-4xl font-semibold text-white">Track your delivery</h2>
        <p className="mt-4 text-slate-400">Enter the order ID provided after checkout and see the latest status instantly.</p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 sm:flex-row">
          <input
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            placeholder="Order ID"
            className="min-w-0 flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-accent"
            required
          />
          <button
            type="submit"
            className="rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            disabled={loading}
          >
            {loading ? 'Checking...' : 'Check status'}
          </button>
        </form>

        {status && (
          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950 p-6 text-slate-200">
            <p className="text-sm text-slate-400">Order ID</p>
            <p className="mt-1 text-xl font-semibold text-white">{status.id}</p>
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-cyan-300">Current status</p>
            <p className="mt-2 text-2xl font-semibold text-white">{status.status}</p>
            <p className="mt-4 text-slate-400">Package: {status.packageType}</p>
          </div>
        )}

        {error && (
          <div className="mt-8 rounded-3xl bg-rose-500/10 p-6 text-rose-300">{error}</div>
        )}
      </div>
    </div>
  );
}

export default Tracking;
