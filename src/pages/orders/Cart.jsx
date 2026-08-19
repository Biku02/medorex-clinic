import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/format";

export default function Cart() {
  const { items, removeFromCart, updateQty, applyCoupon, couponCode, subtotal, discountAmount, deliveryFee, tax, total } = useCart();
  const [coupon, setCoupon] = useState("");
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container-app py-8">
        <Breadcrumb items={[{ label: "Cart" }]} />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added any medicines yet. Browse our catalog to get started."
          actionLabel="Browse Medicines"
          onAction={() => navigate("/medicines")}
        />
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Cart" }]} />
      <h1 className="mb-6 text-2xl font-bold text-navy sm:text-3xl">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-xl2 border border-navy-50 bg-white p-4 shadow-card">
              <Link to={`/medicines/${item.id}`} className="flex-shrink-0">
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between min-w-0">
                <div>
                  <Link to={`/medicines/${item.id}`}>
                    <h3 className="font-semibold text-navy hover:text-primary-700 truncate">{item.name}</h3>
                  </Link>
                  <p className="text-xs text-navy-400">{item.packSize}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-navy-100">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="flex h-9 w-9 items-center justify-center text-navy-500 hover:text-primary-600"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm font-semibold text-navy">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="flex h-9 w-9 items-center justify-center text-navy-500 hover:text-primary-600"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold text-navy">{formatCurrency(item.price * item.qty)}</p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.name} from cart`}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center self-start rounded-full text-navy-300 hover:bg-red-50 hover:text-danger"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="h-fit rounded-xl2 border border-navy-50 bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-semibold text-navy">Order Summary</h2>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" />
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                aria-label="Coupon code"
                className="w-full rounded-full border border-navy-100 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary-400"
              />
            </div>
            <Button size="sm" variant="secondary" onClick={() => applyCoupon(coupon)}>
              Apply
            </Button>
          </div>
          {couponCode && <p className="mt-2 text-xs font-medium text-success">Coupon "{couponCode}" applied</p>}

          <div className="mt-5 space-y-3 border-t border-navy-50 pt-5 text-sm">
            <div className="flex justify-between text-navy-500">
              <span>Subtotal</span>
              <span className="font-medium text-navy">{formatCurrency(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-success">
                <span>Discount</span>
                <span className="font-medium">−{formatCurrency(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-navy-500">
              <span>Delivery Fee</span>
              <span className="font-medium text-navy">{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-navy-500">
              <span>Tax (5%)</span>
              <span className="font-medium text-navy">{formatCurrency(tax)}</span>
            </div>
          </div>

          <div className="mt-4 flex justify-between border-t border-navy-50 pt-4">
            <span className="font-semibold text-navy">Grand Total</span>
            <span className="text-xl font-bold text-navy">{formatCurrency(total)}</span>
          </div>

          <Button fullWidth icon={ArrowRight} iconPosition="right" className="mt-6" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </Button>
          <Link to="/medicines" className="mt-4 block text-center text-sm font-medium text-primary-600 hover:underline">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
