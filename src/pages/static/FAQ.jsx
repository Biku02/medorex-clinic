import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import faqs from "../../data/faqs.json";

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0]?.id);

  return (
    <div className="container-app py-8 max-w-3xl">
      <Breadcrumb items={[{ label: "FAQs" }]} />
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
          <HelpCircle size={26} className="text-primary-600" />
        </div>
        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Frequently Asked Questions</h1>
        <p className="mt-2 text-sm text-navy-400">Everything you need to know about Medorex Clinic.</p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="overflow-hidden rounded-xl2 border border-navy-50 bg-white shadow-card">
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-navy">{faq.question}</span>
                <ChevronDown size={18} className={`flex-shrink-0 text-primary-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="px-5 pb-5 text-sm text-navy-500"
                >
                  {faq.answer}
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
