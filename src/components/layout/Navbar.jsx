import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, User, Bell, Search } from "lucide-react";
import { NAV_LINKS, BRAND } from "../../constants";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [navigate]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? "bg-white/90 glass shadow-soft" : "bg-white"
      }`}
    >
      <div className="container-app flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label={`${BRAND.name} home`}>
          <img src="/logo.jpeg" alt="" className="h-11 w-11 rounded-xl object-cover" />
          <div className="hidden sm:block leading-tight">
            <p className="font-display font-extrabold text-navy text-lg tracking-tight">Medorex Clinic</p>
            <p className="text-[10px] font-medium text-primary-600 tracking-wide">{BRAND.tagline}</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "bg-primary-50 text-primary-700" : "text-navy-600 hover:text-primary-600 hover:bg-primary-50/60"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/medicines"
            className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-navy-500 hover:bg-primary-50 hover:text-primary-600"
            aria-label="Search medicines"
          >
            <Search size={19} />
          </Link>
          <Link
            to="/profile?tab=notifications"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-navy-500 hover:bg-primary-50 hover:text-primary-600"
            aria-label="Notifications"
          >
            <Bell size={19} />
          </Link>
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-navy-500 hover:bg-primary-50 hover:text-primary-600"
            aria-label={`Cart, ${itemCount} items`}
          >
            <ShoppingCart size={19} />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <Link
            to={isAuthenticated ? "/profile" : "/login"}
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-700 hover:bg-primary-100 hover:text-primary-700"
            aria-label="Profile"
          >
            {isAuthenticated && user?.avatar ? (
              <img src={user.avatar} alt="" className="h-full w-full rounded-full object-cover" />
            ) : (
              <User size={18} />
            )}
          </Link>

          <button
            onClick={() => setIsOpen((o) => !o)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-navy-600 hover:bg-primary-50"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-navy-50 bg-white"
            aria-label="Mobile navigation"
          >
            <div className="container-app flex flex-col py-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-sm font-medium ${isActive ? "bg-primary-50 text-primary-700" : "text-navy-600"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="my-2 border-t border-navy-50" />
              <Link to={isAuthenticated ? "/profile" : "/login"} className="rounded-lg px-3 py-3 text-sm font-medium text-navy-600">
                {isAuthenticated ? "My Profile" : "Login / Sign Up"}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
