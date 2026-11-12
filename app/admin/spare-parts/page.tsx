"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  RefreshCw,
  X,
  Package,
  ArrowLeft,
  Upload,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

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

export default function AdminSparePartsPage() {
  const [parts, setParts] = useState<SparePart[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<SparePart | null>(null);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    model: "",
    category: "Engine",
    customCategory: "",
    price: "",
    stock: "",
    image_url: "",
  });

  const loadParts = useCallback(async () => {
    const { data, error } = await supabase
      .from("spare_parts")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error fetching parts:", error.message);
      return null;
    }

    return data;
  }, []);

  const fetchParts = async () => {
    setLoading(true);
    const data = await loadParts();
    if (data) setParts(data);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;

    const load = async () => {
      const data = await loadParts();
      if (active) {
        if (data) setParts(data);
        setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, [loadParts]);

  // Handle Image Upload to Supabase Storage Bucket ('spare-parts')
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      setUploading(true);

      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `items/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("spare-parts")
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from("spare-parts")
        .getPublicUrl(filePath);

      setFormData((prev) => ({ ...prev, image_url: data.publicUrl }));
    } catch (error: unknown) {
      alert(
        "Error uploading image: " +
          (error instanceof Error ? error.message : "Unknown error")
      );
    }
    finally {
      setUploading(false);
    }
  };

  // Dynamic Unique Brands & Categories for Dropdown Filters & Modal
  const uniqueBrands = useMemo(() => {
    const brands = parts.map((p) => p.brand).filter(Boolean);
    return Array.from(new Set(brands));
  }, [parts]);

  const uniqueCategories = useMemo(() => {
    const categories = parts.map((p) => p.category).filter(Boolean);
    return Array.from(new Set(categories));
  }, [parts]);

  // Combined Category List for Modal Select Options
  const modalCategories = useMemo(() => {
    const defaultCategories = [
      "Brakes",
      "Engine",
      "Electrical",
      "Body Parts",
      "Suspension",
      "General",
    ];
    return Array.from(new Set([...defaultCategories, ...uniqueCategories]));
  }, [uniqueCategories]);

  // Open Modal
  const handleOpenModal = (part: SparePart | null = null) => {
    if (part) {
      setEditingPart(part);
      const isExistingCategory = modalCategories.includes(part.category);
      setFormData({
        name: part.name || "",
        brand: part.brand || "",
        model: part.model || "",
        category: isExistingCategory ? part.category : "Other",
        customCategory: isExistingCategory ? "" : part.category || "",
        price: part.price ? part.price.toString() : "",
        stock: part.stock ? part.stock.toString() : "",
        image_url: part.image_url || "",
      });
    } else {
      setEditingPart(null);
      setFormData({
        name: "",
        brand: "",
        model: "",
        category: modalCategories[0] || "Engine",
        customCategory: "",
        price: "",
        stock: "",
        image_url: "",
      });
    }
    setIsModalOpen(true);
  };

  // Save (Create or Update)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const finalCategory =
      formData.category === "Other" && formData.customCategory.trim() !== ""
        ? formData.customCategory.trim()
        : formData.category;

    const payload = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      category: finalCategory,
      price: parseFloat(formData.price) || 0,
      stock: parseInt(formData.stock, 10) || 0,
      image_url: formData.image_url,
    };

    if (editingPart) {
      const { error } = await supabase
        .from("spare_parts")
        .update(payload)
        .eq("id", editingPart.id);

      if (!error) {
        setIsModalOpen(false);
        fetchParts();
      } else {
        alert("Error updating item: " + error.message);
      }
    } else {
      const { error } = await supabase.from("spare_parts").insert([payload]);

      if (!error) {
        setIsModalOpen(false);
        fetchParts();
      } else {
        alert("Error adding item: " + error.message);
      }
    }
  };

  // Delete Item
  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this spare part?")) {
      const { error } = await supabase.from("spare_parts").delete().eq("id", id);
      if (!error) {
        fetchParts();
      } else {
        alert("Error deleting item: " + error.message);
      }
    }
  };

  // Filter Logic
  const filteredParts = parts.filter((part) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      part.name?.toLowerCase().includes(query) ||
      part.model?.toLowerCase().includes(query) ||
      part.brand?.toLowerCase().includes(query);

    const matchesBrand = selectedBrand === "" || part.brand === selectedBrand;
    const matchesCategory = selectedCategory === "" || part.category === selectedCategory;

    return matchesSearch && matchesBrand && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* HEADER & BACK LINK */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-red-500 uppercase tracking-wider mb-3 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Main Admin Dashboard
            </Link>
            <h1 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
              <Package className="text-red-600 w-8 h-8" /> Spare Parts Management
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Add new spare parts, bike models, update stock levels and prices.
            </p>
          </div>
          <button
            onClick={() => handleOpenModal(null)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-lg uppercase tracking-wider text-xs flex items-center gap-2 shadow-lg transition cursor-pointer w-fit"
          >
            <Plus className="w-4 h-4" /> Add New Spare Part
          </button>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="relative md:col-span-2">
            <Search className="w-5 h-5 absolute left-3 top-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search Part Name, Bike Model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-red-600"
            />
          </div>

          <div>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-red-600"
            >
              <option value="">All Brands</option>
              {uniqueBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-red-600"
            >
              <option value="">All Categories</option>
              {uniqueCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* SPARE PARTS TABLE */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-slate-400 flex items-center justify-center gap-2">
              <RefreshCw className="animate-spin w-5 h-5 text-red-600" /> Loading Spare Parts...
            </div>
          ) : filteredParts.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              No spare parts found matching your criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-slate-300 text-sm">
                <thead className="bg-slate-950 text-slate-400 uppercase text-xs font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-4">Part Details</th>
                    <th className="p-4">Brand & Model</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price (LKR)</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredParts.map((part) => (
                    <tr key={part.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-bold text-white flex items-center gap-3">
                        {part.image_url ? (
                          <img
                            src={part.image_url}
                            alt={part.name}
                            className="w-10 h-10 object-cover rounded-md border border-slate-700 bg-slate-800"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-slate-800 rounded-md flex items-center justify-center text-xs text-slate-500">
                            N/A
                          </div>
                        )}
                        {part.name}
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-red-500">{part.brand}</span> - {part.model}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-800 px-2.5 py-1 rounded text-xs font-medium">
                          {part.category}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-emerald-400">
                        Rs. {Number(part.price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            part.stock > 5
                              ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                              : "bg-red-950 text-red-400 border border-red-800"
                          }`}
                        >
                          {part.stock} in stock
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenModal(part)}
                            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(part.id)}
                            className="p-2 bg-red-950/60 hover:bg-red-900 text-red-400 rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 relative space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-black uppercase text-white">
                {editingPart ? "Edit Spare Part" : "Add New Spare Part"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                  Part Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Front Brake Pads"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bajaj"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                    Bike Model
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pulsar 150"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                  >
                    {modalCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="Other">Other (Add New)</option>
                  </select>

                  {formData.category === "Other" && (
                    <input
                      type="text"
                      required
                      placeholder="Enter new category"
                      value={formData.customCategory}
                      onChange={(e) =>
                        setFormData({ ...formData, customCategory: e.target.value })
                      }
                      className="w-full mt-2 bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  )}
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                    Price (LKR)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="1250.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="10"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              {/* DEVICE FILE UPLOAD FIELD */}
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                  Upload Image from Device
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 bg-slate-950 border border-dashed border-slate-700 hover:border-red-600 rounded-lg p-3 transition text-slate-400 hover:text-white text-xs font-semibold">
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                        <span>Uploading Image...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-red-600" />
                        <span>Choose File from Device</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>

                  {/* Image Preview Box */}
                  {formData.image_url ? (
                    <div className="w-12 h-12 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden relative shrink-0">
                      <img
                        src={formData.image_url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-5 h-5 text-slate-600" />
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-1/2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-lg uppercase tracking-wider text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg uppercase tracking-wider text-xs transition disabled:opacity-50"
                >
                  {editingPart ? "Update Part" : "Save Part"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}