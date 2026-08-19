import { useState, useEffect, useMemo } from "react";
import { UserSearch, Stethoscope, Baby, Sun, HeartPulse, Bone, Ear, Smile, Brain, HeartHandshake, ActivitySquare } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import SearchBar from "../../components/common/SearchBar";
import DoctorCard from "../../components/doctor/DoctorCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import useDebounce from "../../hooks/useDebounce";
import { getDoctors } from "../../services/doctorService";

const specializationIcons = {
  "General Physician": Stethoscope,
  Pediatrician: Baby,
  Dermatologist: Sun,
  Gynecologist: HeartHandshake,
  Orthopedic: Bone,
  ENT: Ear,
  Dentist: Smile,
  Psychiatrist: Brain,
  Cardiologist: HeartPulse,
  Neurologist: ActivitySquare,
};

export default function Consultation() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeSpec, setActiveSpec] = useState("All");
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    document.title = "Book a Consultation — Medorex Clinic";
    getDoctors().then((data) => {
      setDoctors(data);
      setLoading(false);
    });
  }, []);

  const specializations = useMemo(() => [...new Set(doctors.map((d) => d.specialization))], [doctors]);

  const filtered = useMemo(() => {
    let result = [...doctors];
    if (debouncedQuery) {
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          d.specialization.toLowerCase().includes(debouncedQuery.toLowerCase())
      );
    }
    if (activeSpec !== "All") result = result.filter((d) => d.specialization === activeSpec);
    return result;
  }, [doctors, debouncedQuery, activeSpec]);

  return (
    <div>
      <section className="bg-wave-gradient py-14 text-white">
        <div className="container-app text-center">
          <Breadcrumb items={[{ label: "Consultation" }]} />
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Book a Doctor Consultation</h1>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Connect with 500+ verified specialists online or visit a Medorex Clinic near you.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar value={query} onChange={setQuery} placeholder="Search doctors or specializations..." />
          </div>
        </div>
      </section>

      <div className="container-app py-12">
        <h2 className="mb-5 text-lg font-semibold text-navy">Consult by Specialization</h2>
        <div className="mb-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          <button
            onClick={() => setActiveSpec("All")}
            className={`flex flex-col items-center gap-2 rounded-xl2 border p-4 text-center transition-all ${
              activeSpec === "All" ? "border-primary-400 bg-primary-50" : "border-navy-50 bg-white hover:border-primary-200"
            }`}
          >
            <UserSearch size={20} className="text-primary-600" />
            <span className="text-[11px] font-medium text-navy leading-tight">All Doctors</span>
          </button>
          {specializations.map((spec) => {
            const Icon = specializationIcons[spec] || Stethoscope;
            return (
              <button
                key={spec}
                onClick={() => setActiveSpec(spec)}
                className={`flex flex-col items-center gap-2 rounded-xl2 border p-4 text-center transition-all ${
                  activeSpec === spec ? "border-primary-400 bg-primary-50" : "border-navy-50 bg-white hover:border-primary-200"
                }`}
              >
                <Icon size={20} className="text-primary-600" />
                <span className="text-[11px] font-medium text-navy leading-tight">{spec}</span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState icon={UserSearch} title="No doctors found" description="Try a different search term or specialization." />
        ) : (
          <>
            <p className="mb-4 text-sm text-navy-400">{filtered.length} doctors available</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
