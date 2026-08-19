import { CheckCircle2, XCircle } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";

const eligible = [
  "Wrong item delivered",
  "Damaged or tampered packaging on arrival",
  "Expired product delivered",
  "Item missing from your order",
];

const notEligible = [
  "Change of mind after delivery",
  "Prescription medicines once dispensed and opened",
  "Products without original packaging or invoice",
  "Requests made after 7 days of delivery",
];

export default function ReturnPolicy() {
  return (
    <div className="container-app py-8 max-w-3xl">
      <Breadcrumb items={[{ label: "Return Policy" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-2">Return Policy</h1>
      <p className="text-sm text-navy-400 mb-8">
        We want you to feel confident ordering from Medorex Clinic. Here's how returns work.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-navy">
            <CheckCircle2 size={18} className="text-success" /> Eligible for Return
          </h2>
          <ul className="space-y-2.5 text-sm text-navy-500">
            {eligible.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-success" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-navy">
            <XCircle size={18} className="text-danger" /> Not Eligible for Return
          </h2>
          <ul className="space-y-2.5 text-sm text-navy-500">
            {notEligible.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-danger" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-xl2 bg-brand-gradient-soft p-6">
        <h2 className="mb-2 font-semibold text-navy">How to request a return</h2>
        <p className="text-sm text-navy-500">
          Go to your Order details page within 7 days of delivery and select "Request Return". Our support team will
          reach out within 24 hours to arrange pickup and process your refund or replacement.
        </p>
      </div>
    </div>
  );
}
