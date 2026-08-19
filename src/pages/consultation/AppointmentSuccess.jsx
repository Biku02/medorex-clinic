import { useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Download, Home, Calendar, Clock, User } from "lucide-react";
import Button from "../../components/common/Button";
import { formatDate } from "../../utils/format";

export default function AppointmentSuccess() {
  const { id } = useParams();
  const { state } = useLocation();
  const appointment = state?.appointment;
  const doctor = state?.doctor;

  useEffect(() => {
    document.title = "Appointment Confirmed — Medorex Clinic";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container-app flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-lg text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-success/10"
        >
          <CheckCircle2 size={56} className="text-success" />
        </motion.div>

        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Appointment Confirmed!</h1>
        <p className="mt-2 text-navy-400">Your appointment has been successfully booked. A confirmation has been sent to your phone.</p>

        <div className="mt-8 rounded-xl2 border border-navy-50 bg-white p-6 text-left shadow-card">
          <div className="flex items-center justify-between border-b border-dashed border-navy-100 pb-4">
            <span className="text-sm text-navy-400">Appointment Number</span>
            <span className="font-bold text-navy">{id}</span>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            {doctor && (
              <div className="flex items-center gap-2.5">
                <User size={16} className="text-primary-500" />
                <span className="text-navy-500">Doctor</span>
                <span className="ml-auto font-semibold text-navy">{doctor.name}</span>
              </div>
            )}
            {appointment && (
              <>
                <div className="flex items-center gap-2.5">
                  <Calendar size={16} className="text-primary-500" />
                  <span className="text-navy-500">Date</span>
                  <span className="ml-auto font-semibold text-navy">{formatDate(appointment.date)}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-primary-500" />
                  <span className="text-navy-500">Time</span>
                  <span className="ml-auto font-semibold text-navy">{appointment.time}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" icon={Download} fullWidth onClick={() => window.print()}>
            Download Receipt
          </Button>
          <Link to="/" className="w-full">
            <Button icon={Home} fullWidth>
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
