import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import OrderForm from '../components/OrderForm.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import HowItWorks from '../components/HowItWorks.jsx';

const slides = [
  {
    title: 'Next-generation delivery operations',
    description: 'Move packages from pickup to doorstep with a modern route planner, instant confirmation, and premium tracking for every shipment.',
    badge: 'Same-day dispatch',
    stats: '98%+ on-time delivery rate',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Real-time tracking for every order',
    description: 'Customers and teams see live updates from collection to delivery with clear notifications and accurate ETA data.',
    badge: 'Live updates',
    stats: 'Track orders instantly',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Safe handling for fragile shipments',
    description: 'From groceries to electronics, your packages are protected by trained drivers and quality assurance at every stage.',
    badge: 'Secure packaging',
    stats: 'Handled with care',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80'
  }
];

const testimonials = [
  {
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    quote: 'Vive Delivery made our last-mile logistics effortless. The order tracking and speed are exceptional.',
    name: 'Jasmine Patel',
    title: 'Founder, FreshCart'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    quote: 'A sleek platform and reliable drivers. Our team now depends on Vive for urgent same-day deliveries.',
    name: 'Marcus Lee',
    title: 'Operations Lead, MetroRetail'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    quote: 'Great communication, fast pickup, and a polished app experience. Perfect for business deliveries.',
    name: 'Aisha Khan',
    title: 'Logistics Manager, UrbanGoods'
  }
];

const faqs = [
  {
    question: 'How fast can you deliver?',
    answer: 'Most local orders can be picked up within one hour and delivered the same day with our express service.'
  },
  {
    question: 'Can I track my shipment in real time?',
    answer: 'Yes. Every order receives a tracking ID that shows live status, estimated arrival, and delivery confirmation.'
  },
  {
    question: 'Do you support fragile or temperature-sensitive packages?',
    answer: 'Absolutely. We offer secure handling options for fragile items and can coordinate special requirements for sensitive shipments.'
  }
];

const services = [
  { title: 'Same-day dispatch', description: 'Fast collection and delivery inside the same day.', icon: '⚡' },
  { title: 'Live tracking', description: 'Check order status with a unique tracking ID.', icon: '📍' },
  { title: 'Secure handling', description: 'Packages are protected from pickup to dropoff.', icon: '🔒' }
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const slide = useMemo(() => slides[activeSlide], [activeSlide]);
  const testimonial = useMemo(() => testimonials[activeTestimonial], [activeTestimonial]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 8000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200/80 dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-slate-950/30 dark:ring-slate-800/50">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-950/40 to-slate-950/80" />
        <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700 dark:bg-cyan-500/10 dark:text-cyan-200">
              New launch • optimized for business
            </span>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              A delivery experience built for speed, trust, and clarity.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Vive Delivery combines powerful logistics, intuitive order management, and a polished interface so every shipment feels premium.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/tracking" className="rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
                Track order
              </Link>
              <Link to="/contact" className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500">
                Contact support
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-100 p-5 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Pickup</p>
                <p className="mt-3 text-lg font-semibold">Fast same-day readiness</p>
              </div>
              <div className="rounded-3xl bg-slate-100 p-5 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Delivery</p>
                <p className="mt-3 text-lg font-semibold">Clear, live ETA updates</p>
              </div>
              <div className="rounded-3xl bg-slate-100 p-5 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Support</p>
                <p className="mt-3 text-lg font-semibold">Dedicated customer care</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Featured highlight</p>
                <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{slide.badge}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <span>{activeSlide + 1}</span>/ <span>{slides.length}</span>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="aspect-[5/6] overflow-hidden rounded-[2rem] bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                  alt="Delivery in progress"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="aspect-square overflow-hidden rounded-[2rem] bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80"
                    alt="Warehouse logistics"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-[2rem] bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80"
                    alt="Package pickup"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-10">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-500">What we offer</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Delivery services designed for modern teams.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <HowItWorks />
        <OrderForm />
      </section>

      <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-slate-950/30">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-500">Client stories</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Trusted by growing businesses.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
              Vive Delivery is built for companies that need high-touch parcel service without sacrificing intelligent operations.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45 }}
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <img src={testimonial.avatar} alt={testimonial.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.title}</p>
                  </div>
                </div>
                <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">“{testimonial.quote}”</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={`h-2.5 rounded-full transition ${index === activeTestimonial ? 'w-14 bg-sky-500' : 'w-8 bg-slate-300/70 dark:bg-slate-600'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 rounded-[2rem] border border-slate-200 bg-slate-50 p-10 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-500">Frequently asked questions</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Everything you need to know.</h2>
        </div>
        <div className="mt-8 space-y-4">
          {faqs.map((item) => (
            <details key={item.question} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <summary className="cursor-pointer text-lg font-semibold text-slate-950 dark:text-white">{item.question}</summary>
              <p className="mt-4 text-slate-600 dark:text-slate-400">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
