import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import PageTransition from "../components/common/PageTransition";

import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";

import Home from "../pages/Home";
import Medicines from "../pages/medicines/Medicines";
import MedicineDetails from "../pages/medicines/MedicineDetails";

import Cart from "../pages/orders/Cart";
import Checkout from "../pages/orders/Checkout";
import OrderSuccess from "../pages/orders/OrderSuccess";
import TrackOrder from "../pages/orders/TrackOrder";

import Consultation from "../pages/consultation/Consultation";
import DoctorProfile from "../pages/consultation/DoctorProfile";
import BookAppointment from "../pages/consultation/BookAppointment";
import AppointmentSuccess from "../pages/consultation/AppointmentSuccess";

import Profile from "../pages/profile/Profile";
import Prescription from "../pages/profile/Prescription";

import HealthPackages from "../pages/static/HealthPackages";
import About from "../pages/static/About";
import Contact from "../pages/static/Contact";
import FAQ from "../pages/static/FAQ";
import PrivacyPolicy from "../pages/static/PrivacyPolicy";
import Terms from "../pages/static/Terms";
import ReturnPolicy from "../pages/static/ReturnPolicy";
import NotFound from "../pages/static/NotFound";

const withTransition = (Component) => (
  <PageTransition>
    <Component />
  </PageTransition>
);

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={withTransition(Home)} />
          <Route path="/medicines" element={withTransition(Medicines)} />
          <Route path="/medicines/:id" element={withTransition(MedicineDetails)} />

          <Route path="/cart" element={withTransition(Cart)} />
          <Route path="/checkout" element={withTransition(Checkout)} />
          <Route path="/order-success/:id" element={withTransition(OrderSuccess)} />
          <Route path="/track-order" element={withTransition(TrackOrder)} />
          <Route path="/track-order/:id" element={withTransition(TrackOrder)} />

          <Route path="/consultation" element={withTransition(Consultation)} />
          <Route path="/doctors/:id" element={withTransition(DoctorProfile)} />
          <Route path="/book-appointment/:id" element={withTransition(BookAppointment)} />
          <Route path="/appointment-success/:id" element={withTransition(AppointmentSuccess)} />

          <Route path="/profile" element={withTransition(Profile)} />
          <Route path="/prescription" element={withTransition(Prescription)} />

          <Route path="/health-packages" element={withTransition(HealthPackages)} />
          <Route path="/about" element={withTransition(About)} />
          <Route path="/contact" element={withTransition(Contact)} />
          <Route path="/faq" element={withTransition(FAQ)} />
          <Route path="/privacy-policy" element={withTransition(PrivacyPolicy)} />
          <Route path="/terms" element={withTransition(Terms)} />
          <Route path="/return-policy" element={withTransition(ReturnPolicy)} />

          <Route path="*" element={withTransition(NotFound)} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={withTransition(Login)} />
          <Route path="/signup" element={withTransition(Signup)} />
          <Route path="/forgot-password" element={withTransition(ForgotPassword)} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}