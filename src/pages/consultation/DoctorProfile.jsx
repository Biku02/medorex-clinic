import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { GraduationCap, Briefcase, Languages, MapPin, CalendarDays } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Badge from "../../components/common/Badge";
import RatingStars from "../../components/common/RatingStars";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import { getDoctorById } from "../../services/doctorService";
import { formatCurrency, getInitials } from "../../utils/format";

const nextSevenDays = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(0);

  useEffect(() => {
    setLoading(true);
    getDoctorById(id).then((d) => {
      setDoctor(d);
      setLoading(false);
      window.scrollTo(0, 0);
      if (d) document.title = `${d.name} — Medorex Clinic`;
    });
  }, [id]);

  if (loading) return <Loader full label="Loading doctor profile..." />;
  if (!doctor) {
    return (
      <div className="container-app py-20 text-center">
        <h1 className="text-xl font-bold text-navy">Doctor not found</h1>
        <Link to="/consultation" className="mt-4 inline-block text-primary-600 hover:underline">
          ← Back to Consultation
        </Link>
      </div>
    );
  }

  const slots = ["09:00 AM", "10:30 AM", "12:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"];

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Consultation", path: "/consultation" }, { label: doctor.name }]} />

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <div>
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 text-center shadow-card">
            <div
              className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-brand-gradient text-3xl font-bold text-white border-4 border-primary-100"
              aria-hidden="true"
            >
              {getInitials(doctor.name)}
            </div>
            <h1 className="mt-4 text-xl font-bold text-navy">{doctor.name}</h1>
            <p className="text-primary-600 font-medium">{doctor.specialization}</p>
            <div className="mt-2 flex justify-center">
              <RatingStars rating={doctor.rating} reviewsCount={doctor.reviewsCount} />
            </div>
            {doctor.availableToday && <Badge variant="success" className="mt-3">Available Today</Badge>}

            <div className="mt-6 space-y-3 text-left text-sm text-navy-500">
              <div className="flex items-start gap-2.5">
                <GraduationCap size={17} className="mt-0.5 flex-shrink-0 text-primary-500" /> {doctor.education}
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase size={17} className="mt-0.5 flex-shrink-0 text-primary-500" /> {doctor.experience} years experience
              </div>
              <div className="flex items-start gap-2.5">
                <Languages size={17} className="mt-0.5 flex-shrink-0 text-primary-500" /> {doctor.languages.join(", ")}
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 flex-shrink-0 text-primary-500" /> {doctor.clinicAddress}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-navy-50 pt-5">
              <div className="text-left">
                <p className="text-xs text-navy-400">Consultation Fee</p>
                <p className="text-lg font-bold text-navy">{formatCurrency(doctor.fees)}</p>
              </div>
              <Link to={`/book-appointment/${doctor.id}`}>
                <Button>Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-navy">About Dr. {doctor.name.split(" ").slice(1).join(" ")}</h2>
            <p className="mt-2 text-sm text-navy-500">{doctor.about}</p>
          </div>

          <div className="mt-6 rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-navy">
              <CalendarDays size={19} className="text-primary-500" /> Availability Calendar
            </h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {nextSevenDays.map((day, idx) => (
                <button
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
                <Link key={slot} to={`/book-appointment/${doctor.id}`}>
                  <button className="w-full rounded-lg border border-navy-100 py-2.5 text-sm font-medium text-navy-600 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-700">
                    {slot}
                  </button>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-lg font-semibold text-navy">Patient Reviews</h2>
            <div className="space-y-4">
              {doctor.reviews.map((r) => (
                <div key={r.id} className="border-b border-navy-50 pb-4 last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-navy">{r.user}</p>
                    <RatingStars rating={r.rating} showValue={false} size={13} />
                  </div>
                  <p className="mt-1.5 text-sm text-navy-500">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
