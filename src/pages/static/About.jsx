import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import DoctorCard from "../../components/doctor/DoctorCard";
import doctors from "../../data/doctors.json";

const stats = [
  { icon: Users, value: "20K+", label: "Patients Served" },
  { icon: Award, value: "15+", label: "Verified Doctors" },
  { icon: Eye, value: "12", label: "Years of Care" },
];

export default function About() {
  return (
    <div>
      <section className="bg-wave-gradient py-16 text-white">
        <div className="container-app text-center">
          <Breadcrumb items={[{ label: "About Us" }]} />
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Our Story</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/85">
            Medorex Clinic began with a simple belief — that quality healthcare should be within everyone's reach.
            From a single neighbourhood pharmacy to a full digital healthcare platform, our mission has stayed the
            same: care, compassion, and commitment in every interaction.
          </p>
        </div>
      </section>

      <section className="container-app -mt-10 relative z-10">
        <div className="grid grid-cols-1 gap-4 rounded-xl2 bg-white p-6 shadow-lift sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary-50">
                <s.icon size={20} className="text-primary-600" />
              </div>
              <p className="font-display text-xl font-bold text-navy">{s.value}</p>
              <p className="text-xs text-navy-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-app grid gap-8 py-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-xl2 border border-navy-50 bg-white p-8 shadow-card">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
            <Target size={22} className="text-primary-600" />
          </div>
          <h2 className="text-xl font-bold text-navy mb-2">Our Mission</h2>
          <p className="text-sm text-navy-500">
            To make trusted medicines, expert medical advice, and preventive health screening accessible and
            affordable for every family, wherever they are.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-xl2 border border-navy-50 bg-white p-8 shadow-card">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
            <Eye size={22} className="text-primary-600" />
          </div>
          <h2 className="text-xl font-bold text-navy mb-2">Our Vision</h2>
          <p className="text-sm text-navy-500">
            To become India's most trusted digital healthcare companion — combining technology with genuine human
            care to improve health outcomes for millions.
          </p>
        </motion.div>
      </section>

      <section className="bg-white py-16">
        <div className="container-app">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Meet Our Doctors</h2>
            <p className="mt-2 text-sm text-navy-400">A few of the specialists caring for our patients every day.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 3).map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}