import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
import { DELIVERY_FEE, TAX_RATE, FREE_DELIVERY_THRESHOLD } from "../constants";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem("medorex_cart");
    return stored ? JSON.parse(stored) : [];
  });
  const [couponCode, setCouponCode] = useState(null);

  useEffect(() => {
    localStorage.setItem("medorex_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback((medicine, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === medicine.id);
      if (existing) {
        return prev.map((i) => (i.id === medicine.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...medicine, qty }];
    });
    toast.success(`${medicine.name} added to cart`);
  }, []);

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast("Item removed from cart", { icon: "🗑️" });
  }, []);

  const updateQty = useCallback((id, qty) => {
    if (qty < 1) return;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const applyCoupon = useCallback((code) => {
    if (code?.toUpperCase() === "MEDOREX25") {
      setCouponCode(code.toUpperCase());
      toast.success("Coupon applied! 25% off");
      return true;
    }
    toast.error("Invalid coupon code");
    return false;
  }, []);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const discountAmount = useMemo(() => (couponCode ? Math.round(subtotal * 0.25) : 0), [couponCode, subtotal]);
  const deliveryFee = useMemo(() => (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE), [subtotal]);
  const tax = useMemo(() => Math.round((subtotal - discountAmount) * TAX_RATE), [subtotal, discountAmount]);
  const total = useMemo(() => subtotal - discountAmount + deliveryFee + tax, [subtotal, discountAmount, deliveryFee, tax]);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        applyCoupon,
        couponCode,
        subtotal,
        discountAmount,
        deliveryFee,
        tax,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
