import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Send, PhoneCall } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { BRAND } from "../../constants";
import Button from "../common/Button";

const quickLinks = [
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
  { label: "FAQs", path: "/faq" },
  { label: "Track Order", path: "/track-order" },
];

const departments = [
  { label: "Pain Relief", path: "/medicines" },
  { label: "Diabetes Care", path: "/medicines" },
  { label: "Heart Care", path: "/medicines" },
  { label: "Vitamins & Supplements", path: "/medicines" },
];

const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
  { label: "Return Policy", path: "/return-policy" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-100">
      <div className="bg-brand-gradient">
        <div className="container-app flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <h3 className="font-display text-xl font-bold text-white">Stay on top of your health</h3>
            <p className="text-sm text-primary-50">Subscribe for exclusive offers, health tips, and order updates.</p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2 rounded-full bg-white/15 p-1.5 backdrop-blur"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              aria-label="Email for newsletter"
              className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-primary-50 outline-none"
            />
            <Button type="submit" variant="secondary" size="sm" icon={Send} className="flex-shrink-0">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      <div className="container-app grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:grid-cols-5">
        <div className="col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <img src="/logo.jpeg" alt="" className="h-10 w-10 rounded-lg object-cover" />
            <div>
              <p className="font-display font-bold text-white">Medorex Clinic</p>
              <p className="text-[11px] text-primary-300">{BRAND.tagline}</p>
            </div>
          </div>
          <p className="text-sm text-navy-200 max-w-sm">
            Trusted medicines, expert doctor consultations, and diagnostic health packages — all in one place, delivered with care.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media link"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary-500 transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-navy-300">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className="hover:text-primary-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Departments</h4>
          <ul className="space-y-2.5 text-sm text-navy-300">
            {departments.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className="hover:text-primary-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-navy-300">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="flex-shrink-0 mt-0.5 text-primary-400" /> {BRAND.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-primary-400" /> {BRAND.supportPhone}
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-primary-400" /> {BRAND.supportEmail}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-danger/95">
        <div className="container-app flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white">
          <PhoneCall size={15} /> 24x7 Emergency Helpline: {BRAND.supportPhone}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-5 text-xs text-navy-300 sm:flex-row">
          <p>© {new Date().getFullYear()} Medorex Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            {legalLinks.map((l) => (
              <Link key={l.label} to={l.path} className="hover:text-primary-300">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
