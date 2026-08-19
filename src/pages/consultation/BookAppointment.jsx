import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Video, Building2, User, Phone, FileText } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import { getDoctorById } from "../../services/doctorService";
import { bookAppointment } from "../../services/appointmentService";
import { formatCurrency } from "../../utils/format";

const nextSevenDays = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});
const slots = ["09:00 AM", "10:30 AM", "12:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"];

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(slots[0]);
  const [mode, setMode] = useState("Online");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    getDoctorById(id).then((d) => {
      setDoctor(d);
      setLoading(false);
      document.title = "Book Appointment — Medorex Clinic";
    });
  }, [id]);

  const onSubmit = async (data) => {
    const appointment = await bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      date: nextSevenDays[selectedDay].toISOString().slice(0, 10),
      time: selectedSlot,
      mode,
      patientName: data.patientName,
      reason: data.reason,
    });
    toast.success("Appointment booked successfully!");
    navigate(`/appointment-success/${appointment.id}`, { state: { appointment, doctor } });
  };

  if (loading) return <Loader full label="Preparing booking form..." />;
  if (!doctor) return null;

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Consultation", path: "/consultation" }, { label: "Book Appointment" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-8">Book Your Appointment</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-sm font-semibold text-navy">1. Select Consultation Mode</h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode("Online")}
                className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors ${
                  mode === "Online" ? "border-primary-500 bg-primary-50" : "border-navy-100"
                }`}
              >
                <Video size={22} className="text-primary-600" />
                <div>
                  <p className="text-sm font-semibold text-navy">Online</p>
                  <p className="text-xs text-navy-400">Video consultation</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setMode("Clinic Visit")}
                className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors ${
                  mode === "Clinic Visit" ? "border-primary-500 bg-primary-50" : "border-navy-100"
                }`}
              >
                <Building2 size={22} className="text-primary-600" />
                <div>
                  <p className="text-sm font-semibold text-navy">Clinic Visit</p>
                  <p className="text-xs text-navy-400">In-person visit</p>
                </div>
              </button>
            </div>
          </div>

          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-sm font-semibold text-navy">2. Select Date & Time</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {nextSevenDays.map((day, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedDay(idx)}
                  className={`flex min-w-[64px] flex-col items-center rounded-xl border py-2.5 transition-colors ${
                    selectedDay === idx ? "border-primary-500 bg-primary-50 text-primary-700" : "border-navy-100 text-navy-500 hover:border-primary-300"
                  }`}
                >
                  <span className="text-[11px]">{day.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                  <span className="text-base font-bold">{day.getDate()}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {slots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`w-full rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                    selectedSlot === slot ? "border-primary-500 bg-primary-500 text-white" : "border-navy-100 text-navy-600 hover:border-primary-400"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-sm font-semibold text-navy">3. Patient Details</h2>
            <Input
              label="Patient Full Name"
              icon={User}
              placeholder="Enter patient's name"
              error={errors.patientName?.message}
              {...register("patientName", { required: "Patient name is required" })}
            />
            <Input
              label="Contact Number"
              type="tel"
              icon={Phone}
              placeholder="98765 43210"
              error={errors.phone?.message}
              {...register("phone", {
                required: "Contact number is required",
                pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit phone number" },
              })}
            />
            <div>
              <label htmlFor="reason" className="mb-1.5 block text-sm font-medium text-navy-700">
                Reason for Visit
              </label>
              <div className="relative">
                <FileText size={18} className="absolute left-3.5 top-4 text-navy-300" />
                <textarea
                  id="reason"
                  rows={3}
                  placeholder="Briefly describe your symptoms or reason for consultation"
                  className={`w-full rounded-xl border ${errors.reason ? "border-danger" : "border-navy-100"} bg-white py-3 pl-11 pr-4 text-sm text-navy-800 placeholder:text-navy-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all`}
                  {...register("reason", { required: "Please share a reason for the visit" })}
                />
              </div>
              {errors.reason && <p className="mt-1.5 text-xs text-danger">{errors.reason.message}</p>}
            </div>
          </div>

          <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Confirming..." : "Confirm Booking"}
          </Button>
        </form>

        <aside>
          <div className="sticky top-24 rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-sm font-semibold text-navy">Booking Summary</h2>
            <div className="flex items-center gap-3">
              <img src={doctor.photo} alt="" className="h-14 w-14 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-navy">{doctor.name}</p>
                <p className="text-xs text-primary-600">{doctor.specialization}</p>
              </div>
            </div>
            <div className="mt-5 space-y-2.5 border-t border-navy-50 pt-4 text-sm">
              <div className="flex justify-between text-navy-400">
                <span>Mode</span>
                <span className="font-medium text-navy">{mode}</span>
              </div>
              <div className="flex justify-between text-navy-400">
                <span>Date</span>
                <span className="font-medium text-navy">
                  {nextSevenDays[selectedDay].toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </span>
              </div>
              <div className="flex justify-between text-navy-400">
                <span>Time</span>
                <span className="font-medium text-navy">{selectedSlot}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t border-navy-50 pt-4">
              <span className="font-semibold text-navy">Consultation Fee</span>
              <span className="font-bold text-navy">{formatCurrency(doctor.fees)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
