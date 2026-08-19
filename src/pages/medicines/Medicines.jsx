import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, PackageSearch } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import SearchBar from "../../components/common/SearchBar";
import MedicineCard from "../../components/medicine/MedicineCard";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import medicinesData from "../../data/medicines.json";
import categoriesData from "../../data/categories.json";
import useDebounce from "../../hooks/useDebounce";

const PAGE_SIZE = 8;
const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function Medicines() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("relevance");
  const [prescriptionOnly, setPrescriptionOnly] = useState(false);
  const [otcOnly, setOtcOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    document.title = "Medicines — Medorex Clinic";
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, sort, prescriptionOnly, otcOnly, maxPrice]);

  const filtered = useMemo(() => {
    let list = [...medicinesData];
    if (debouncedSearch) {
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          m.brand.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }
    if (category !== "All") list = list.filter((m) => m.category === category);
    if (prescriptionOnly) list = list.filter((m) => m.prescriptionRequired);
    if (otcOnly) list = list.filter((m) => !m.prescriptionRequired);
    list = list.filter((m) => m.price <= maxPrice);

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [debouncedSearch, category, sort, prescriptionOnly, otcOnly, maxPrice]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const resetFilters = () => {
    setCategory("All");
    setPrescriptionOnly(false);
    setOtcOnly(false);
    setMaxPrice(2000);
    setSort("relevance");
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy">Category</h3>
        <div className="space-y-2">
          {["All", ...categoriesData.map((c) => c.name)].map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm text-navy-600 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={category === cat}
                onChange={() => setCategory(cat)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-400"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy">Prescription</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-navy-600 cursor-pointer">
            <input type="checkbox" checked={prescriptionOnly} onChange={(e) => setPrescriptionOnly(e.target.checked)} className="h-4 w-4 rounded text-primary-600 focus:ring-primary-400" />
            Prescription Required
          </label>
          <label className="flex items-center gap-2 text-sm text-navy-600 cursor-pointer">
            <input type="checkbox" checked={otcOnly} onChange={(e) => setOtcOnly(e.target.checked)} className="h-4 w-4 rounded text-primary-600 focus:ring-primary-400" />
            Over the Counter
          </label>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy">Max Price: ₹{maxPrice}</h3>
        <input
          type="range"
          min="0"
          max="2000"
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-primary-600"
          aria-label="Maximum price filter"
        />
      </div>

      <button onClick={resetFilters} className="text-sm font-semibold text-primary-600 hover:underline">
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Medicines" }]} />
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Medicines</h1>
          <p className="mt-1 text-sm text-navy-400">{filtered.length} products found</p>
        </div>
        <SearchBar value={search} onChange={setSearch} className="w-full sm:w-80" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl2 border border-navy-50 bg-white p-5 shadow-card">{FilterPanel}</div>
        </aside>

        <div>
          <div className="mb-5 flex items-center justify-between">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-navy-100 px-4 py-2 text-sm font-medium text-navy-600 lg:hidden"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="ml-auto flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-navy-400 hidden sm:block">
                Sort by
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-navy-100 bg-white px-4 py-2 text-sm text-navy-700 outline-none focus:border-primary-400"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <Loader label="Loading medicines..." />
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="No medicines found"
              description="Try adjusting your search or filters to find what you're looking for."
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
                {paginated.map((med) => (
                  <MedicineCard key={med.id} medicine={med} />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-navy-900/50" onClick={() => setFiltersOpen(false)} />
          <div className="relative ml-auto h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-5 shadow-glass">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-navy">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X size={22} className="text-navy-400" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
