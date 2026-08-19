import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin, Plus, Wallet, Smartphone, CreditCard, Landmark, Check } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import Input from "../../components/common/Input";
import { useCart } from "../../context/CartContext";
import usersData from "../../data/users.json";
import { formatCurrency } from "../../utils/format";
import * as orderService from "../../services/orderService";

const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery", icon: Wallet },
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Credit Card", icon: CreditCard },
  { id: "debit", label: "Debit Card", icon: Landmark },
];

export default function Checkout() {
  const { items, subtotal, discountAmount, deliveryFee, tax, total, clearCart, couponCode } = useCart();
  const [addresses, setAddresses] = useState(usersData[0].addresses);
  const [selectedAddress, setSelectedAddress] = useState(addresses.find((a) => a.isDefault)?.id || addresses[0]?.id);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: "Home", line: "", city: "", state: "", pincode: "" });
  const navigate = useNavigate();

  const handleAddAddress = (e) => {
    e.preventDefault();
    const addr = { id: `addr-${Date.now()}`, ...newAddress, isDefault: false };
    setAddresses((prev) => [...prev, addr]);
    setSelectedAddress(addr.id);
    setAddModalOpen(false);
    setNewAddress({ label: "Home", line: "", city: "", state: "", pincode: "" });
    toast.success("Address added");
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }
    setPlacing(true);
    const address = addresses.find((a) => a.id === selectedAddress);
    const order = await orderService.placeOrder({
      items,
      total,
      paymentMethod,
      deliveryAddress: `${address.line}, ${address.city}, ${address.state} - ${address.pincode}`,
    });
    clearCart();
    setPlacing(false);
    navigate(`/order-success/${order.id}`);
  };

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Cart", path: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mb-6 text-2xl font-bold text-navy sm:text-3xl">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* ADDRESS */}
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-navy">
                <MapPin size={19} className="text-primary-600" /> Delivery Address
              </h2>
              <button onClick={() => setAddModalOpen(true)} className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline">
                <Plus size={15} /> Add Address
              </button>
            </div>
            <div className="space-y-3">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    selectedAddress === addr.id ? "border-primary-500 bg-primary-50/40" : "border-navy-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddress === addr.id}
                    onChange={() => setSelectedAddress(addr.id)}
                    className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-400"
                  />
                  <div>
                    <p className="text-sm font-semibold text-navy">{addr.label}</p>
                    <p className="text-sm text-navy-500">
                      {addr.line}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* PAYMENT */}
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-lg font-semibold text-navy">Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                    paymentMethod === method.id ? "border-primary-500 bg-primary-50/40" : "border-navy-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-400"
                  />
                  <method.icon size={19} className="text-primary-600" />
                  <span className="text-sm font-medium text-navy">{method.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="h-fit rounded-xl2 border border-navy-50 bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-semibold text-navy">Order Summary</h2>
          <div className="max-h-48 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 text-sm">
                <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-navy-600">{item.name}</p>
                  <p className="text-xs text-navy-300">Qty: {item.qty}</p>
                </div>
                <span className="font-medium text-navy">{formatCurrency(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          {couponCode && (
            <p className="mt-3 text-xs font-medium text-success flex items-center gap-1">
              <Check size={13} /> Coupon "{couponCode}" applied
            </p>
          )}
          <div className="mt-4 space-y-3 border-t border-navy-50 pt-4 text-sm">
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
              <span>Tax</span>
              <span className="font-medium text-navy">{formatCurrency(tax)}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-navy-50 pt-4">
            <span className="font-semibold text-navy">Grand Total</span>
            <span className="text-xl font-bold text-navy">{formatCurrency(total)}</span>
          </div>
          <Button fullWidth className="mt-6" onClick={handlePlaceOrder} disabled={placing}>
            {placing ? "Placing Order..." : "Place Order"}
          </Button>
        </div>
      </div>

      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Address">
        <form onSubmit={handleAddAddress} className="space-y-4">
          <Input
            label="Label"
            placeholder="Home / Office"
            value={newAddress.label}
            onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
            required
          />
          <Input
            label="Address Line"
            placeholder="House no, street, area"
            value={newAddress.line}
            onChange={(e) => setNewAddress({ ...newAddress, line: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} required />
            <Input label="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} required />
          </div>
          <Input
            label="Pincode"
            value={newAddress.pincode}
            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
            required
            pattern="\d{6}"
          />
          <Button type="submit" fullWidth>
            Save Address
          </Button>
        </form>
      </Modal>
    </div>
  );
}
