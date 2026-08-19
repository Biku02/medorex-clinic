import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Download, Package, Truck } from "lucide-react";
import Button from "../../components/common/Button";
import { formatDate } from "../../utils/format";

export default function OrderSuccess() {
  const { id } = useParams();
  const expectedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();

  useEffect(() => {
    document.title = "Order Confirmed — Medorex Clinic";
  }, []);

  return (
    <div className="container-app flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-success/10"
        >
          <CheckCircle2 size={52} className="text-success" strokeWidth={1.5} />
        </motion.div>

        <h1 className="text-2xl font-bold text-navy">Order Placed Successfully!</h1>
        <p className="mt-2 text-sm text-navy-400">Thank you for choosing Medorex Clinic. We're preparing your order with care.</p>

        <div className="mt-8 rounded-xl2 border border-navy-50 bg-white p-6 text-left shadow-card">
          <div className="flex items-center justify-between border-b border-navy-50 pb-4">
            <span className="text-sm text-navy-400">Order ID</span>
            <span className="font-semibold text-navy">{id}</span>
          </div>
          <div className="flex items-center justify-between pt-4">
            <span className="flex items-center gap-2 text-sm text-navy-400">
              <Truck size={16} className="text-primary-500" /> Expected Delivery
            </span>
            <span className="font-semibold text-navy">{formatDate(expectedDelivery)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/medicines" className="flex-1">
            <Button variant="secondary" fullWidth>
              Continue Shopping
            </Button>
          </Link>
          <Link to={`/track-order/${id}`} className="flex-1">
            <Button icon={Package} fullWidth>
              Track Order
            </Button>
          </Link>
        </div>
        <button
          onClick={() => window.print()}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:underline"
        >
          <Download size={15} /> Download Invoice
        </button>
      </div>
    </div>
  );
}
