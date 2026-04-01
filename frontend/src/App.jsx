import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Tracking from './pages/Tracking.jsx';
import CreateParcel from './pages/CreateParcel.jsx';
import Contact from './pages/Contact.jsx';
import Auth from './pages/Auth.jsx';
import Footer from './components/Footer.jsx';

const activeLink = 'text-slate-950 dark:text-white border-b-2 border-sky-500';

function App() {
  const [theme, setTheme] = useState('dark');
  const themeLabel = useMemo(() => (theme === 'dark' ? 'Light mode' : 'Dark mode'), [theme]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('vive-theme');
    if (savedTheme) {
      setTheme(savedTheme);
      return;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('vive-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 text-slate-950 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-xl font-bold text-white shadow-lg shadow-sky-500/30">
              V
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Vive Delivery</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Fast, modern delivery for your business.</p>
            </div>
          </div>

          <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex">
            <NavLink to="/" className={({ isActive }) => isActive ? activeLink : 'hover:text-slate-900 dark:hover:text-white'}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? activeLink : 'hover:text-slate-900 dark:hover:text-white'}>About</NavLink>
            <NavLink to="/tracking" className={({ isActive }) => isActive ? activeLink : 'hover:text-slate-900 dark:hover:text-white'}>Track</NavLink>
            <NavLink to="/create" className={({ isActive }) => isActive ? activeLink : 'hover:text-slate-900 dark:hover:text-white'}>Create Parcel</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? activeLink : 'hover:text-slate-900 dark:hover:text-white'}>Contact</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <NavLink to="/auth" className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">
              Login
            </NavLink>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-2xl border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-900 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {themeLabel}
            </button>
          </div>
        </div>
      </header>

      <main>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/create" element={<CreateParcel />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
