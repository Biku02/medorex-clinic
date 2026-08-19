import Breadcrumb from "../../components/common/Breadcrumb";

const sections = [
  { title: "Acceptance of Terms", body: "By accessing or using Medorex Clinic, you agree to be bound by these Terms & Conditions and our Privacy Policy." },
  { title: "Use of Services", body: "Our platform is intended for ordering medicines, booking consultations, and accessing health packages. You agree to provide accurate information and use the platform only for lawful purposes." },
  { title: "Prescription Medicines", body: "Medicines marked as prescription-required will only be dispensed upon verification of a valid prescription by our licensed pharmacists." },
  { title: "Medical Disclaimer", body: "Consultations provided through Medorex Clinic do not replace emergency medical care. In case of a medical emergency, please contact local emergency services immediately." },
  { title: "Payments & Pricing", body: "All prices are listed in Indian Rupees and are subject to change without prior notice. Payment must be completed for order confirmation." },
  { title: "Limitation of Liability", body: "Medorex Clinic is not liable for indirect damages arising from misuse of medicines or missed appointments due to user error." },
  { title: "Account Termination", body: "We reserve the right to suspend accounts that violate these terms or engage in fraudulent activity." },
];

export default function Terms() {
  return (
    <div className="container-app py-8 max-w-3xl">
      <Breadcrumb items={[{ label: "Terms & Conditions" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-2">Terms & Conditions</h1>
      <p className="text-sm text-navy-400 mb-8">Last updated: July 1, 2026</p>

      <div className="space-y-8">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="mb-2 text-lg font-semibold text-navy">{s.title}</h2>
            <p className="text-sm leading-relaxed text-navy-500">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
