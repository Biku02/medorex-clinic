import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, FileWarning } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import RatingStars from "../common/RatingStars";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { formatCurrency } from "../../utils/format";

export default function MedicineCard({ medicine }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(medicine.id);

  return (
    <Card className="group relative overflow-hidden flex flex-col h-full">
      <button
        onClick={() => toggleWishlist(medicine)}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wishlisted}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-soft transition-colors hover:bg-white"
      >
        <Heart size={17} className={wishlisted ? "fill-danger text-danger" : "text-navy-300"} />
      </button>

      <Link to={`/medicines/${medicine.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-primary-50/50 rounded-t-xl2">
          <motion.img
            src={medicine.image}
            alt={medicine.name}
            loading="lazy"
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.4 }}
          />
          {medicine.prescriptionRequired && (
            <Badge variant="warning" className="absolute left-3 top-3">
              <FileWarning size={12} /> Rx Required
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-primary-600">{medicine.brand}</p>
        <Link to={`/medicines/${medicine.id}`}>
          <h3 className="mt-0.5 text-sm font-semibold text-navy line-clamp-2 min-h-[2.5rem] hover:text-primary-700">
            {medicine.name}
          </h3>
        </Link>
        <div className="mt-1.5">
          <RatingStars rating={medicine.rating} reviewsCount={medicine.reviewsCount} />
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-navy">{formatCurrency(medicine.price)}</span>
          <span className="text-xs text-navy-300 line-through">{formatCurrency(medicine.mrp)}</span>
          <span className="text-xs font-semibold text-success">{medicine.discount}% off</span>
        </div>

        <p className={`mt-1 text-xs font-medium ${medicine.stock > 0 ? "text-success" : "text-danger"}`}>
          {medicine.stock > 0 ? `In Stock (${medicine.stock})` : "Out of Stock"}
        </p>

        <button
          onClick={() => addToCart(medicine)}
          disabled={medicine.stock === 0}
          className="mt-3 flex items-center justify-center gap-2 rounded-full border-2 border-primary-500 py-2.5 text-sm font-semibold text-primary-600 transition-all hover:bg-primary-500 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </Card>
  );
}
