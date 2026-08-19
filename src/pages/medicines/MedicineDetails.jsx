import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Zap, Upload, ShieldCheck, Truck, RotateCcw, FileWarning } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Badge from "../../components/common/Badge";
import RatingStars from "../../components/common/RatingStars";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import MedicineCard from "../../components/medicine/MedicineCard";
import medicinesData from "../../data/medicines.json";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { formatCurrency, formatDate } from "../../utils/format";

const TABS = ["Description", "Uses", "Side Effects", "Dosage"];

export default function MedicineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [medicine, setMedicine] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("Description");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const found = medicinesData.find((m) => m.id === id);
      setMedicine(found);
      setActiveImage(0);
      setQty(1);
      setLoading(false);
      window.scrollTo(0, 0);
      if (found) document.title = `${found.name} — Medorex Clinic`;
    }, 300);
    return () => clearTimeout(t);
  }, [id]);

  if (loading) return <Loader full label="Loading medicine details..." />;
  if (!medicine) {
    return (
      <div className="container-app py-20 text-center">
        <h1 className="text-xl font-bold text-navy">Medicine not found</h1>
        <Link to="/medicines" className="mt-4 inline-block text-primary-600 hover:underline">
          ← Back to Medicines
        </Link>
      </div>
    );
  }

  const related = medicinesData.filter((m) => m.category === medicine.category && m.id !== medicine.id).slice(0, 4);
  const wishlisted = isWishlisted(medicine.id);

  const handleBuyNow = () => {
    addToCart(medicine, qty);
    navigate("/cart");
  };

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Medicines", path: "/medicines" }, { label: medicine.name }]} />

      <div className="grid gap-10 lg:grid-cols-2">
        {/* GALLERY */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl2 border border-navy-50 bg-white">
            <img src={medicine.images[activeImage]} alt={medicine.name} className="h-full w-full object-cover" />
          </div>
          {medicine.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {medicine.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-16 w-16 overflow-hidden rounded-lg border-2 ${activeImage === idx ? "border-primary-500" : "border-navy-50"}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl2 border border-navy-50 bg-white p-4">
              <ShieldCheck size={20} className="mx-auto mb-1.5 text-primary-500" />
              <p className="text-xs font-medium text-navy-500">100% Genuine</p>
            </div>
            <div className="rounded-xl2 border border-navy-50 bg-white p-4">
              <Truck size={20} className="mx-auto mb-1.5 text-primary-500" />
              <p className="text-xs font-medium text-navy-500">Fast Delivery</p>
            </div>
            <div className="rounded-xl2 border border-navy-50 bg-white p-4">
              <RotateCcw size={20} className="mx-auto mb-1.5 text-primary-500" />
              <p className="text-xs font-medium text-navy-500">Easy Returns</p>
            </div>
          </div>
        </div>

        {/* INFO */}
        <div>
          <p className="text-sm font-medium text-primary-600">{medicine.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-navy sm:text-3xl">{medicine.name}</h1>
          <p className="mt-1 text-sm text-navy-400">{medicine.packSize}</p>

          <div className="mt-3 flex items-center gap-3">
            <RatingStars rating={medicine.rating} reviewsCount={medicine.reviewsCount} />
            {medicine.prescriptionRequired && (
              <Badge variant="warning">
                <FileWarning size={12} /> Prescription Required
              </Badge>
            )}
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-navy">{formatCurrency(medicine.price)}</span>
            <span className="text-lg text-navy-300 line-through">{formatCurrency(medicine.mrp)}</span>
            <span className="text-sm font-semibold text-success">{medicine.discount}% off</span>
          </div>
          <p className={`mt-2 text-sm font-medium ${medicine.stock > 0 ? "text-success" : "text-danger"}`}>
            {medicine.stock > 0 ? `In Stock — ${medicine.stock} units available` : "Out of Stock"}
          </p>

          {medicine.prescriptionRequired && (
            <div className="mt-5 flex items-center gap-3 rounded-xl2 border border-amber-200 bg-amber-50 p-4">
              <Upload size={20} className="flex-shrink-0 text-amber-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-navy">Upload your prescription</p>
                <p className="text-xs text-navy-400">Required to place this order</p>
              </div>
              <Link to="/prescription">
                <Button size="sm" variant="outline">
                  Upload
                </Button>
              </Link>
            </div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-navy-100">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center text-navy-500 hover:text-primary-600"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold text-navy" aria-live="polite">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="flex h-11 w-11 items-center justify-center text-navy-500 hover:text-primary-600"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              onClick={() => toggleWishlist(medicine)}
              aria-pressed={wishlisted}
              aria-label="Toggle wishlist"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-100 hover:border-danger"
            >
              <Heart size={19} className={wishlisted ? "fill-danger text-danger" : "text-navy-400"} />
            </button>
          </div>

          <div className="mt-5 flex gap-3">
            <Button variant="outline" icon={ShoppingCart} fullWidth onClick={() => addToCart(medicine, qty)} disabled={medicine.stock === 0}>
              Add to Cart
            </Button>
            <Button icon={Zap} fullWidth onClick={handleBuyNow} disabled={medicine.stock === 0}>
              Buy Now
            </Button>
          </div>

          <div className="mt-8 rounded-xl2 border border-navy-50 bg-white p-2">
            <div className="flex gap-1 border-b border-navy-50 px-2 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab ? "border-primary-500 text-primary-700" : "border-transparent text-navy-400 hover:text-navy-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-4 text-sm text-navy-600">
              {activeTab === "Description" && <p>{medicine.description}</p>}
              {activeTab === "Uses" && (
                <ul className="list-disc space-y-1.5 pl-5">
                  {medicine.uses.map((u) => <li key={u}>{u}</li>)}
                </ul>
              )}
              {activeTab === "Side Effects" && (
                <ul className="list-disc space-y-1.5 pl-5">
                  {medicine.sideEffects.length ? medicine.sideEffects.map((s) => <li key={s}>{s}</li>) : <li>No common side effects reported.</li>}
                </ul>
              )}
              {activeTab === "Dosage" && <p>{medicine.dosage}</p>}
            </div>
          </div>

          <p className="mt-4 text-xs text-navy-400">Manufactured by {medicine.manufacturer}</p>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="mt-14">
        <h2 className="mb-5 text-xl font-bold text-navy">Customer Reviews</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {medicine.reviews.map((r) => (
            <div key={r.id} className="rounded-xl2 border border-navy-50 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-navy text-sm">{r.user}</p>
                <span className="text-xs text-navy-300">{formatDate(r.date)}</span>
              </div>
              <RatingStars rating={r.rating} showValue={false} />
              <p className="mt-2 text-sm text-navy-500">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-5 text-xl font-bold text-navy">Related Medicines</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {related.map((m) => (
              <MedicineCard key={m.id} medicine={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
