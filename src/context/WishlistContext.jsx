import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem("medorex_wishlist");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("medorex_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = useCallback((medicine) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === medicine.id);
      if (exists) {
        toast("Removed from wishlist", { icon: "💔" });
        return prev.filter((i) => i.id !== medicine.id);
      }
      toast.success("Added to wishlist");
      return [...prev, medicine];
    });
  }, []);

  const isWishlisted = useCallback((id) => wishlist.some((i) => i.id === id), [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
