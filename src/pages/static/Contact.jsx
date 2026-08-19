import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { BRAND } from "../../constants";

const contactDetails = [
  { icon: MapPin, label: "Address", value: BRAND.address },
  { icon: Phone, label: "Phone", value: BRAND.supportPhone },
  { icon: Mail, label: "Email", value: BRAND.supportEmail },
  { icon: Clock, label: "Working Hours", value: BRAND.workingHours },
];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Thanks for reaching out! We'll respond within 24 hours.");
    reset();
  };

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Contact Us" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-1">Contact Us</h1>
      <p className="text-sm text-navy-400 mb-8 max-w-xl">
        Have a question about an order, appointment, or our services? We're here to help.
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-6 aspect-video w-full overflow-hidden rounded-xl2 border border-navy-50 bg-navy-50">
            <div className="flex h-full w-full items-center justify-center text-navy-300">
              <MapPin size={32} className="mr-2" /> Google Map Placeholder
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactDetails.map((c) => (
              <div key={c.label} className="flex items-start gap-3 rounded-xl2 border border-navy-50 bg-white p-4 shadow-card">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-50">
                  <c.icon size={17} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-navy-400">{c.label}</p>
                  <p className="text-sm font-medium text-navy">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-xl2 border border-navy-50 bg-white p-6 shadow-card sm:p-8" noValidate>
          <h2 className="text-lg font-semibold text-navy">Send us a message</h2>
          <Input label="Full Name" placeholder="Your name" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
          <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
          <Input label="Phone Number" type="tel" placeholder="98765 43210" error={errors.phone?.message} {...register("phone", { required: "Phone number is required" })} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">Message</label>
            <textarea
              rows={4}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-navy-100 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              {...register("message", { required: true })}
            />
          </div>
          <Button type="submit" fullWidth icon={Send} disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </div>
  );
}
