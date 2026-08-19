import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search, CalendarCheck, Truck, ShieldCheck, Clock, Percent, ChevronRight,
  Pill, Sparkles, Droplet, HeartPulse, Sun, Baby, Leaf, Stethoscope,
} from "lucide-react";
import Button from "../components/common/Button";
import MedicineCard from "../components/medicine/MedicineCard";
import DoctorCard from "../components/doctor/DoctorCard";

import medicines from "../data/medicines.json";
import doctors from "../data/doctors.json";
import categories from "../data/categories.json";
import offers from "../data/offers.json";

import faqs from "../data/faqs.json";
import heroImage from "../assets/images/hero-doctor-consultation.png";
import { formatCurrency } from "../utils/format";

const iconMap = { Pill, Sparkles, Droplet, HeartPulse, Sun, Baby, Leaf, Stethoscope };

const services = [
  { icon: Truck, title: "Medicine Delivery", desc: "Fast delivery of authentic medicines to your doorstep." },
  { icon: Stethoscope, title: "Doctor Consultation", desc: "Connect with specialists online or visit our clinics." },
  { icon: HeartPulse, title: "Health Packages", desc: "Comprehensive diagnostic checkups at affordable prices." },
  { icon: ShieldCheck, title: "Verified Pharmacy", desc: "Licensed pharmacists verify every prescription order." },
];

// Defined here (not in offers.json) so Tailwind's class scanner can detect
// these utility classes at build time — dynamic classes built purely from
// JSON data are invisible to Tailwind's JIT compiler and get purged.
const offerGradients = [
  "from-primary-500 to-primary-700",
  "from-navy-500 to-navy-700",
  "from-accent to-primary-600",
];

const whyChoose = [
  { title: "100% Genuine Medicines", desc: "Sourced directly from licensed manufacturers and distributors." },
  { title: "Expert Doctors", desc: "500+ verified specialists across every major department." },
  { title: "On-Time Delivery", desc: "Same-day and next-day delivery in most serviceable areas." },
  { title: "24x7 Support", desc: "Round-the-clock assistance for orders and emergencies." },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Medorex Clinic — Care • Compassion • Commitment";
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/medicines?search=${encodeURIComponent(query)}` : "/medicines");
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-wave-gradient">
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-white/10 animate-float" aria-hidden="true" />
        <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
        <div className="container-app relative grid gap-10 py-16 lg:grid-cols-2 lg:py-24 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center text-white"
          >
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold backdrop-blur">
              <Sparkles size={14} /> Care • Compassion • Commitment
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Your family's health, <br /> in trusted hands.
            </h1>
            <p className="mt-4 max-w-md text-white/85">
              Order genuine medicines, consult expert doctors, and book diagnostic health packages — all from one caring platform.
            </p>

            <form onSubmit={handleSearch} className="mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 shadow-glass">
              <Search size={18} className="ml-3 flex-shrink-0 text-navy-300" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search medicines, e.g. Paracetamol"
                aria-label="Search medicines"
                className="w-full bg-transparent px-1 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 outline-none"
              />
              <Button type="submit" size="sm" className="flex-shrink-0">
                Search
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/medicines">
                <Button variant="secondary" icon={Search}>Search Medicines</Button>
              </Link>
              <Link to="/consultation">
                <Button variant="outline" icon={CalendarCheck} className="!border-white !text-white hover:!bg-white/15">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md rounded-xl2 bg-white/10 p-6 backdrop-blur">
              <img
                src={heroImage}
                alt="Doctor consulting with a patient at Medorex Clinic"
                className="w-full rounded-xl object-cover aspect-[4/3]"
              />
              <div className="absolute left-9 top-9 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 shadow-glass">
                <ShieldCheck size={16} className="text-success" />
                <span className="text-xs font-bold text-navy">15+ years of serving</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OFFERS BANNER */}
      <section className="container-app -mt-8 relative z-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-xl2 bg-gradient-to-br ${offerGradients[i % offerGradients.length]} p-5 text-white shadow-lift`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-bold">{offer.title}</p>
                  <p className="text-sm text-white/85">{offer.subtitle}</p>
                </div>
                <Percent size={28} className="text-white/60" />
              </div>
              <p className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-wide">
                CODE: {offer.code}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-app py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Shop by Category</h2>
            <p className="mt-1 text-sm text-navy-400">Everything your family needs, organized for you.</p>
          </div>
          <Link to="/medicines" className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:underline sm:flex">
            View All <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Pill;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to="/medicines"
                  className="flex flex-col items-center gap-3 rounded-xl2 border border-navy-50 bg-white p-5 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-lift hover:border-primary-200"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
                    <Icon size={22} className="text-primary-600" />
                  </div>
                  <p className="text-xs font-semibold text-navy leading-tight">{cat.name}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURED MEDICINES */}
      <section className="bg-white py-16">
        <div className="container-app">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">Featured Medicines</h2>
              <p className="mt-1 text-sm text-navy-400">Popular picks trusted by thousands of families.</p>
            </div>
            <Link to="/medicines" className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:underline sm:flex">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {medicines.slice(0, 4).map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DOCTORS */}
      <section className="container-app py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Popular Doctors</h2>
            <p className="mt-1 text-sm text-navy-400">Book a consultation with our top-rated specialists.</p>
          </div>
          <Link to="/consultation" className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:underline sm:flex">
            View All <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.slice(0, 3).map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      </section>

      {/* HEALTH PACKAGES CTA */}
      <section className="bg-navy py-16 text-white relative overflow-hidden">
        <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-primary-500/20" aria-hidden="true" />
        <div className="container-app relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Full Body Health Checkups</h2>
            <p className="mt-3 max-w-lg text-navy-100">
              Stay ahead of health issues with comprehensive diagnostic packages, home sample collection, and easy-to-read digital reports.
            </p>
            <Link to="/health-packages" className="mt-6 inline-block">
              <Button variant="secondary">Explore Health Packages</Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Full Body Checkup", "Diabetes Package", "Heart Package", "Women's Health"].map((pkg) => (
              <div key={pkg} className="rounded-xl2 bg-white/10 p-4 backdrop-blur">
                <HeartPulse size={20} className="mb-2 text-accent" />
                <p className="text-sm font-semibold">{pkg}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-app py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Our Services</h2>
          <p className="mt-2 text-sm text-navy-400">Complete healthcare, delivered end to end.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl2 border border-navy-50 bg-white p-6 text-center shadow-card"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient-soft">
                <s.icon size={24} className="text-primary-600" />
              </div>
              <h3 className="font-semibold text-navy">{s.title}</h3>
              <p className="mt-1.5 text-sm text-navy-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE MEDOREX */}
      <section className="bg-brand-gradient-soft py-16">
        <div className="container-app max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Why Choose Medorex Clinic</h2>
          <div className="mt-8 space-y-5 text-left">
            {whyChoose.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-500 text-white text-sm font-bold">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="text-sm text-navy-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="container-app max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 5).map((faq) => (
              <div key={faq.id} className="rounded-xl2 border border-navy-50 bg-surface">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  aria-expanded={openFaq === faq.id}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-navy">{faq.question}</span>
                  <ChevronRight size={18} className={`flex-shrink-0 text-primary-500 transition-transform ${openFaq === faq.id ? "rotate-90" : ""}`} />
                </button>
                {openFaq === faq.id && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-4 text-sm text-navy-400">
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/faq" className="text-sm font-semibold text-primary-600 hover:underline">
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}