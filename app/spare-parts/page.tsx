"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { Search, Filter, Car, ShoppingBag, RefreshCw, X, PlusCircle, Check } from "lucide-react";
import { useCartStore } from "@/lib/useCartStore";
import CartDrawer from "../components/CartDrawer";
import CheckoutModal from "../components/CheckoutModal";

interface SparePart {
  id: number;
  name: string;
  brand: string;
  model: string;
  category: string;
  price: number | string;
  stock: number;
  image_url: string;
}

export default function SparePartsPage() {
  const [parts, setParts] = useState<SparePart[]>([]);
  const [allPartsForFilters, setAllPartsForFilters] = useState<SparePart[]>([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedModel, setSelectedModel] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Cart & Modals States
  const { cart, addToCart } = useCartStore();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [addedItemId, setAddedItemId] = useState<number | null>(null);

  // Total item count in cart for badge
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Fetch complete dataset once to construct dynamic filter options
  useEffect(() => {
    const fetchAllForFilters = async () => {
      try {
        const res = await fetch("/api/spare-parts");
        if (res.ok) {
          const data = await res.json();
          setAllPartsForFilters(data);
        }
      } catch (err) {
        console.error("Failed to fetch initial filter data:", err);
      }
    };
    fetchAllForFilters();
  }, []);

  const fetchFilteredParts = useCallback(async () => {
    const params = new URLSearchParams();
    if (selectedBrand !== "All") params.append("brand", selectedBrand);
    if (selectedModel !== "All") params.append("model", selectedModel);
    if (searchTerm.trim()) params.append("search", searchTerm.trim());

    const res = await fetch(`/api/spare-parts?${params.toString()}`);
    if (!res.ok) return null;
    return (await res.json()) as SparePart[];
  }, [selectedBrand, selectedModel, searchTerm]);

  const fetchParts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchFilteredParts();
      if (data) setParts(data);
    } catch (err) {
      console.error("Failed to fetch filtered spare parts:", err);
    } finally {
      setLoading(false);
    }
  }, [fetchFilteredParts]);

  // Trigger search on filter changes
  useEffect(() => {
    let active = true;

    const loadParts = async () => {
      try {
        const data = await fetchFilteredParts();
        if (active && data) setParts(data);
      } catch (err) {
        console.error("Failed to fetch filtered spare parts:", err);
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadParts();

    return () => {
      active = false;
    };
  }, [fetchFilteredParts]);

  // Extract unique brands without duplicate casing
  const brandsList = useMemo(() => {
    const brandMap = new Map<string, string>();
    allPartsForFilters.forEach((p) => {
      if (p.brand && p.brand.trim() !== "") {
        const normalized = p.brand.trim();
        const lowerKey = normalized.toLowerCase();
        if (!brandMap.has(lowerKey)) {
          brandMap.set(lowerKey, normalized);
        }
      }
    });
    return ["All", ...Array.from(brandMap.values())];
  }, [allPartsForFilters]);

  // Extract unique models dynamically based on selected brand
  const modelsList = useMemo(() => {
    if (selectedBrand === "All") return [];
    const modelMap = new Map<string, string>();
    allPartsForFilters
      .filter(
        (p) =>
          p.brand &&
          p.brand.trim().toLowerCase() === selectedBrand.trim().toLowerCase()
      )
      .forEach((p) => {
        if (p.model && p.model.trim() !== "") {
          const normalized = p.model.trim();
          const lowerKey = normalized.toLowerCase();
          if (!modelMap.has(lowerKey)) {
            modelMap.set(lowerKey, normalized);
          }
        }
      });
    return Array.from(modelMap.values());
  }, [allPartsForFilters, selectedBrand]);

  // Reset all filters to default state
  const handleResetFilters = () => {
    setLoading(true);
    setSelectedBrand("All");
    setSelectedModel("All");
    setSearchTerm("");
  };

  // Add Item to Cart Handler
  const handleAddToCart = (part: SparePart) => {
    addToCart({
      id: String(part.id),
      name: part.name,
      price: Number(part.price),
      image: part.image_url || "/images/placeholder.webp",
    });

    setAddedItemId(part.id);
    setTimeout(() => setAddedItemId(null), 1500);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white font-sans antialiased">
      {/* Top Header */}
      <header className="h-20 bg-[#161b22] border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="p-2 bg-red-600 rounded-lg text-white shadow-lg shadow-red-600/20">
            <Car className="w-5 h-5" />
          </div>
          <span className="font-black text-lg tracking-tight">
            THEEKSHANA<span className="text-red-500">{"//"}</span> PARTS
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-xs font-bold text-slate-400 hover:text-white transition hidden sm:block"
          >
            ← Back to Home
          </Link>

          {/* Cart Icon with Live Count Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition cursor-pointer"
            title="Open Cart"
          >
            <ShoppingBag className="w-5 h-5 text-red-500" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-md">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
        {/* LEFT SIDEBAR: FILTERS */}
        <aside className="w-full md:w-64 bg-[#161b22] border border-slate-800 p-6 rounded-2xl h-fit space-y-6 shrink-0">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-red-500" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                Filter Parts
              </h2>
            </div>
            {(selectedBrand !== "All" || selectedModel !== "All" || searchTerm) && (
              <button
                onClick={handleResetFilters}
                className="text-[10px] text-slate-400 hover:text-red-400 flex items-center gap-1 transition"
                title="Reset Filters"
              >
                <X className="w-3 h-3" /> Clear
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-xs text-slate-400 font-semibold">
              Search Component
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Brake pads..."
                value={searchTerm}
                onChange={(e) => {
                  setLoading(true);
                  setSearchTerm(e.target.value);
                }}
                onKeyDown={(e) => e.key === "Enter" && fetchParts()}
                className="w-full bg-[#0d1117] border border-slate-800 rounded-xl pl-3 pr-8 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500 transition"
              />
              <button
                onClick={fetchParts}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white transition"
                title="Search"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Brand Filter */}
          <div className="space-y-2">
            <label className="text-xs text-slate-400 font-semibold">
              Bike Brand
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => {
                setLoading(true);
                setSelectedBrand(e.target.value);
                setSelectedModel("All");
              }}
              className="w-full bg-[#0d1117] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500 transition cursor-pointer"
            >
              {brandsList.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Model Filter */}
          <div className="space-y-2">
            <label className="text-xs text-slate-400 font-semibold">
              Bike Model
            </label>
            <select
              value={selectedModel}
              onChange={(e) => {
                setLoading(true);
                setSelectedModel(e.target.value);
              }}
              disabled={selectedBrand === "All"}
              className="w-full bg-[#0d1117] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <option value="All">All Models</option>
              {selectedBrand !== "All" &&
                modelsList.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
            </select>
          </div>
        </aside>

        {/* RIGHT SIDE: PARTS CATALOG GRID */}
        <main className="flex-1 space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-tight">Spare Parts Catalog</h1>
            <span className="text-xs text-slate-500 font-mono">
              {parts.length} {parts.length === 1 ? "item" : "items"} found
            </span>
          </div>

          {loading ? (
            <div className="bg-[#161b22] border border-slate-800 rounded-2xl py-16 flex flex-col items-center justify-center text-slate-400 gap-3">
              <RefreshCw className="animate-spin w-6 h-6 text-red-500" />
              <p className="text-sm font-medium">Fetching catalog inventory...</p>
            </div>
          ) : parts.length === 0 ? (
            <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <p className="text-slate-400 text-sm">
                No spare parts found matching your filter criteria.
              </p>
              <button
                onClick={handleResetFilters}
                className="text-xs text-red-400 hover:text-red-300 font-semibold underline transition"
              >
                Reset Filter Options
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {parts.map((part) => (
                <div
                  key={part.id}
                  className="bg-[#161b22] border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between transition group shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="h-40 bg-[#0d1117] rounded-xl overflow-hidden flex items-center justify-center border border-slate-800/80 group-hover:border-slate-700 transition">
                      {part.image_url ? (
                        <img
                          src={part.image_url}
                          alt={part.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <ShoppingBag className="w-8 h-8 text-slate-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="px-2 py-0.5 bg-red-600/10 text-red-400 border border-red-600/20 text-[10px] font-bold rounded">
                          {part.brand} {part.model}
                        </span>
                        <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-semibold rounded">
                          {part.category}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-100 line-clamp-1">
                        {part.name}
                      </h3>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-semibold">
                          Price
                        </p>
                        <p className="text-sm font-black text-emerald-400">
                          LKR{" "}
                          {Number(part.price).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-1 rounded border ${
                          part.stock > 0
                            ? "bg-slate-800 text-slate-300 border-slate-700"
                            : "bg-red-950/50 text-red-400 border-red-900"
                        }`}
                      >
                        {part.stock > 0 ? `Stock: ${part.stock}` : "Out of Stock"}
                      </span>
                    </div>

                    {/* ADD TO CART BUTTON */}
                    <button
                      onClick={() => handleAddToCart(part)}
                      disabled={part.stock <= 0}
                      className={`w-full py-2.5 rounded-xl font-bold uppercase text-[11px] tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                        addedItemId === part.id
                          ? "bg-emerald-600 text-white"
                          : part.stock > 0
                          ? "bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg"
                          : "bg-slate-800 text-slate-500 cursor-not-allowed"
                      }`}
                    >
                      {addedItemId === part.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Added to Cart!
                        </>
                      ) : (
                        <>
                          <PlusCircle className="w-3.5 h-3.5" /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ---------------- MODALS & DRAWERS ---------------- */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}