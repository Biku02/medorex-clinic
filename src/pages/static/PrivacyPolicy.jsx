import Breadcrumb from "../../components/common/Breadcrumb";

const sections = [
  { title: "Information We Collect", body: "We collect information you provide directly, such as your name, phone number, address, and health-related details you choose to share for consultations or orders. We also collect device and usage data to improve our services." },
  { title: "How We Use Your Information", body: "Your information is used to process orders, facilitate doctor consultations, personalize your experience, and communicate important updates about your health services. We never sell your personal data to third parties." },
  { title: "Data Security", body: "We use industry-standard encryption and access controls to protect your data. Prescription and medical information is handled with additional confidentiality safeguards in line with healthcare data regulations." },
  { title: "Sharing of Information", body: "We share information only with delivery partners, diagnostic labs, and doctors directly involved in fulfilling your request, and only to the extent necessary." },
  { title: "Your Rights", body: "You may request access to, correction of, or deletion of your personal data at any time by contacting our support team." },
  { title: "Cookies", body: "We use cookies to remember your preferences and improve site performance. You can control cookie settings through your browser." },
  { title: "Changes to This Policy", body: "We may update this policy periodically. Continued use of Medorex Clinic after changes constitutes acceptance of the revised policy." },
];

export default function PrivacyPolicy() {
  return (
    <div className="container-app py-8 max-w-3xl">
      <Breadcrumb items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-2">Privacy Policy</h1>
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
