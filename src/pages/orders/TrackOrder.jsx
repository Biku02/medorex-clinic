import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Search, CheckCircle2, Circle, Phone, Star, MapPinned } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import ordersData from "../../data/orders.json";
import { formatCurrency } from "../../utils/format";

export default function TrackOrder() {
  const { id } = useParams();
  const [searchId, setSearchId] = useState(id || "");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    document.title = "Track Order — Medorex Clinic";
    if (id) handleSearch(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSearch = (value) => {
    const query = (value ?? searchId).trim().toUpperCase();
    setSearched(true);
    const found = ordersData.find((o) => o.id.toUpperCase() === query) || (query ? null : ordersData[0]);
    setOrder(found);
  };

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Track Order" }]} />
      <h1 className="mb-2 text-2xl font-bold text-navy sm:text-3xl">Track Your Order</h1>
      <p className="mb-6 text-sm text-navy-400">Enter your Order ID to see real-time delivery status.</p>

      <div className="mb-8 flex max-w-lg gap-2">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" />
          <input
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="e.g. ORD-78341"
            aria-label="Order ID"
            className="w-full rounded-full border border-navy-100 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary-400"
          />
        </div>
        <Button onClick={() => handleSearch()}>Track</Button>
      </div>

      {searched && !order ? (
        <EmptyState
          icon={Search}
          title="Order not found"
          description="We couldn't find an order matching that ID. Please check and try again. (Try ORD-78341 or ORD-78402)"
        />
      ) : order ? (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm text-navy-400">Order ID</p>
                  <p className="text-lg font-bold text-navy">{order.id}</p>
                </div>
                <span className="rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700">{order.status}</span>
              </div>

              <ol className="space-y-6">
                {order.timeline.map((step, idx) => (
                  <li key={step.label} className="relative flex gap-4 pl-1">
                    {idx !== order.timeline.length - 1 && (
                      <span
                        className={`absolute left-[11px] top-6 h-full w-0.5 ${step.done ? "bg-primary-400" : "bg-navy-100"}`}
                        aria-hidden="true"
                      />
                    )}
                    {step.done ? (
                      <CheckCircle2 size={24} className="flex-shrink-0 text-primary-500 bg-white" />
                    ) : (
                      <Circle size={24} className="flex-shrink-0 text-navy-200 bg-white" />
                    )}
                    <div>
                      <p className={`text-sm font-semibold ${step.done ? "text-navy" : "text-navy-300"}`}>{step.label}</p>
                      <p className="text-xs text-navy-400">{step.date}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl2 border border-navy-50 bg-white shadow-card">
              <div className="flex h-56 items-center justify-center bg-navy-50 text-navy-300">
                <div className="text-center">
                  <MapPinned size={32} className="mx-auto mb-2" />
                  <p className="text-sm">Live map view placeholder</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
              <h3 className="mb-3 text-sm font-semibold text-navy">Delivery Agent</h3>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 font-bold text-primary-700">
                  {order.deliveryAgent.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{order.deliveryAgent.name}</p>
                  <div className="flex items-center gap-1 text-xs text-navy-400">
                    <Star size={12} className="fill-amber-400 text-amber-400" /> {order.deliveryAgent.rating}
                  </div>
                </div>
                <a href={`tel:${order.deliveryAgent.phone}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-white">
                  <Phone size={15} />
                </a>
              </div>
            </div>

            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
              <h3 className="mb-3 text-sm font-semibold text-navy">Order Items</h3>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.medicineId} className="flex items-center gap-3 text-sm">
                    <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-navy-600">{item.name}</p>
                      <p className="text-xs text-navy-300">Qty: {item.qty}</p>
                    </div>
                    <span className="font-medium text-navy">{formatCurrency(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between border-t border-navy-50 pt-4 text-sm font-semibold text-navy">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
              <p className="mt-4 text-xs text-navy-400">Delivering to: {order.deliveryAddress}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
