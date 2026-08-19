import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Home, FileCheck, Clock } from "lucide-react";
import toast from "react-hot-toast";
import Breadcrumb from "../../components/common/Breadcrumb";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import healthPackages from "../../data/healthPackages.json";
import { formatCurrency } from "../../utils/format";

const perks = [
  { icon: Home, title: "Home Sample Collection", desc: "Certified technician visits at your chosen time slot." },
  { icon: FileCheck, title: "Digital Reports", desc: "Get accurate results in your account within 24-48 hours." },
  { icon: Clock, title: "Doctor Follow-up", desc: "Free teleconsultation to explain your results." },
];

export default function HealthPackages() {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleBook = (pkg) => {
    setSelectedPkg(pkg);
    setBookingOpen(true);
  };

  const confirmBooking = (e) => {
    e.preventDefault();
    setBookingOpen(false);
    toast.success(`${selectedPkg.name} booked successfully!`);
  };

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Health Packages" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-1">Health Packages</h1>
      <p className="text-sm text-navy-400 mb-8 max-w-2xl">
        Preventive diagnostic checkups designed by our physicians — with home sample collection and easy digital reports.
      </p>

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {perks.map((p) => (
          <div key={p.title} className="flex items-start gap-3 rounded-xl2 bg-brand-gradient-soft p-5">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-card">
              <p.icon size={18} className="text-primary-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-navy">{p.title}</h3>
              <p className="text-xs text-navy-400">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {healthPackages.map((pkg, i) => (
          <motion.div key={pkg.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Card className="flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={pkg.image} alt={pkg.name} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-danger px-2.5 py-1 text-xs font-bold text-white">
                  {pkg.discount}% OFF
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-navy">{pkg.name}</h3>
                <p className="mt-1 text-xs text-navy-400">{pkg.tests} tests included</p>
                <p className="mt-2 text-sm text-navy-500 line-clamp-2">{pkg.description}</p>

                <ul className="mt-3 space-y-1.5">
                  {pkg.includes.slice(0, 3).map((inc) => (
                    <li key={inc} className="flex items-center gap-2 text-xs text-navy-500">
                      <CheckCircle2 size={13} className="text-primary-500 flex-shrink-0" /> {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-navy">{formatCurrency(pkg.price)}</span>
                  <span className="text-xs text-navy-300 line-through">{formatCurrency(pkg.mrp)}</span>
                </div>

                <Button className="mt-4" fullWidth onClick={() => handleBook(pkg)}>
                  Book Package
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Modal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} title={`Book ${selectedPkg?.name || ""}`}>
        <form onSubmit={confirmBooking} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">Preferred Date</label>
            <input type="date" required className="w-full rounded-xl border border-navy-100 px-4 py-3 text-sm outline-none focus:border-primary-500" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">Preferred Time Slot</label>
            <select required className="w-full rounded-xl border border-navy-100 px-4 py-3 text-sm outline-none focus:border-primary-500">
              <option value="">Select a time slot</option>
              <option>7:00 AM - 9:00 AM</option>
              <option>9:00 AM - 11:00 AM</option>
              <option>4:00 PM - 6:00 PM</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">Collection Address</label>
            <textarea required rows={2} placeholder="Enter your address" className="w-full rounded-xl border border-navy-100 px-4 py-3 text-sm outline-none focus:border-primary-500" />
          </div>
          <Button type="submit" fullWidth>Confirm Booking</Button>
        </form>
      </Modal>
    </div>
  );
}
