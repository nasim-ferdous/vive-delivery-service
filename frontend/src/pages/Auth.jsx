import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const initialState = {
  email: '',
  password: '',
  confirmPassword: ''
};

function Auth() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState(null);

  const isLogin = mode === 'login';

  const handleToggle = () => {
    setMode((current) => (current === 'login' ? 'register' : 'login'));
    setForm(initialState);
    setMessage(null);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.email || !form.password || (!isLogin && !form.confirmPassword)) {
      setMessage({ type: 'error', text: 'Please complete all fields.' });
      return;
    }

    if (!isLogin && form.password !== form.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setMessage({ type: 'success', text: isLogin ? 'Logged in successfully!' : 'Account created successfully!' });
  };

  const buttonLabel = useMemo(() => (isLogin ? 'Login' : 'Register'), [isLogin]);
  const switchLabel = useMemo(() => (isLogin ? 'Need an account?' : 'Already have an account?'), [isLogin]);
  const actionLabel = useMemo(() => (isLogin ? 'Register' : 'Login'), [isLogin]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-500">Secure access</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">{buttonLabel} to Vive Delivery</h1>
          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            Use your account to manage orders, track deliveries, and access premium shipping tools.
          </p>

          <div className="mt-10 flex flex-col gap-4 rounded-[2rem] bg-slate-100 p-6 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{buttonLabel}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Switch to {actionLabel} mode anytime.</p>
              </div>
              <button
                type="button"
                onClick={handleToggle}
                className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
              >
                {actionLabel}
              </button>
            </div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              {isLogin ? 'Enter your email and password to access your account.' : 'Create a new account to start managing deliveries today.'}
            </p>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-slate-950/30"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{buttonLabel}</h2>
            <button
              type="button"
              onClick={handleToggle}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {actionLabel}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                required
              />
            </label>

            {!isLogin && (
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Confirm password</span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="********"
                  className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  required
                />
              </label>
            )}

            {message && (
              <div className={`rounded-2xl px-4 py-3 text-sm ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
                {message.text}
              </div>
            )}

            <button type="submit" className="w-full rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
              {buttonLabel}
            </button>
          </form>
        </motion.section>
      </div>
    </div>
  );
}

export default Auth;
