import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Stethoscope } from "lucide-react";
import { BRAND } from "../constants";

const features = [
  { icon: Stethoscope, text: "Consult top specialists online or in-clinic" },
  { icon: Truck, text: "Fast, reliable medicine delivery" },
  { icon: ShieldCheck, text: "Your health data, always secure" },
];

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-wave-gradient p-12 text-white lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="" className="h-12 w-12 rounded-xl object-cover bg-white/90 p-0.5" />
          <div>
            <p className="font-display text-xl font-bold">Medorex Clinic</p>
            <p className="text-xs text-white/80">{BRAND.tagline}</p>
          </div>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md"
        >
          <h1 className="font-display text-3xl font-bold leading-tight mb-4">
            Your health, our commitment — every single day.
          </h1>
          <div className="space-y-4 mt-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <f.icon size={18} />
                </div>
                <p className="text-sm text-white/90">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <p className="text-xs text-white/60">© {new Date().getFullYear()} Medorex Clinic. All rights reserved.</p>

        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 animate-float" aria-hidden="true" />
        <div className="absolute top-1/3 -left-16 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
      </div>

      <div className="flex w-full items-center justify-center px-4 py-10 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <img src="/logo.jpeg" alt="" className="h-10 w-10 rounded-xl object-cover" />
            <p className="font-display text-lg font-bold text-navy">Medorex Clinic</p>
          </Link>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
