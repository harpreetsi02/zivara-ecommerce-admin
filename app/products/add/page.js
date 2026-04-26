"use client";

import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminProductAPI } from "@/utils/api";
import { useRouter } from "next/navigation";
import 'remixicon/fonts/remixicon.css'
import { categoryData } from "@/utils/categories";

const categories = [
  "dresses", "topwear", "bottom", 
  "jewellery", "bags", "jacket", "sneakers", 
  "kurti", "saree", "sunglasses", "watches",
];

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageInput, setImageInput] = useState("");
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    images: [],
    stock: "",
    subcategory: "",
  });

  // Category select hone pe subcategories update hongi
  const currentCategoryData = categoryData.find((c) => c.slug === form.category);

  const handleChange = (key, val) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const addImage = () => {
    if (!imageInput.trim()) return;
    setForm((prev) => ({ ...prev, images: [...prev.images, imageInput.trim()] }));
    setImageInput("");
  };

  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.category || !form.image || !form.stock) {
      setError("Please fill all required fields");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await adminProductAPI.create({
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
      });
      router.push("/products");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.back()} className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
          <i className="ri-arrow-left-line text-gray-600"></i>
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-800">Add Product</h1>
          <p className="text-sm text-gray-400">Fill in the details below</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">

        {/* Left — Main Info */}
        <div className="col-span-2 space-y-4">

          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Basic Information</h2>
            <div className="space-y-4">

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Product Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g. Floral Wrap Midi Dress"
                  className="w-full text-gray-800 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Price (₹) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    placeholder="e.g. 999"
                    className="w-full border text-gray-800 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Stock *</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => handleChange("stock", e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full border text-gray-800 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => handleChange("category", e.target.value)}
                  className="w-full border text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 bg-white"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {currentCategoryData && currentCategoryData.subcategories.length > 0 && (
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Subcategory</label>
                  <select
                    value={form.subcategory}
                    onChange={(e) => handleChange("subcategory", e.target.value)}
                    className="w-full border text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 bg-white"
                  >
                    <option value="">Select subcategory</option>
                    {currentCategoryData.subcategories.map((sub) => (
                      <option key={sub.slug} value={sub.slug}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Write product description..."
                  rows={4}
                  className="w-full border text-gray-800 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 resize-none"
                />
              </div>

            </div>
          </div>

          {/* Additional Images */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Additional Images</h2>
            <div className="flex gap-2 mb-3">
              <input
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="Paste image URL..."
                className="flex-1 text-gray-800 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
                onKeyDown={(e) => e.key === "Enter" && addImage()}
              />
              <button
                onClick={addImage}
                className="bg-pink-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-pink-600 transition-all"
              >
                Add
              </button>
            </div>
            {form.images.length > 0 && (
              <div className="flex gap-3 flex-wrap mt-3">
                {form.images.map((img, i) => (
                  <div key={i} className="relative">
                    <img
                      src={img}
                      alt={`img-${i}`}
                      className="w-16 h-16 object-cover rounded-xl border border-gray-100"
                    />
                    <button
                      onClick={() => removeImage(i)}
                      className="absolute  -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                    >
                      <i className="ri-close-line text-xs"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right — Image + Submit */}
        <div className="space-y-4">

          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Main Image *</h2>
            <div>
              <input
                value={form.image}
                onChange={(e) => handleChange("image", e.target.value)}
                placeholder="Paste main image URL..."
                className="w-full text-gray-800 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
              />
              {form.image && (
                <div className="mt-3 rounded-xl overflow-hidden border border-gray-100">
                  <img
                    src={form.image}
                    alt="preview"
                    className="w-full h-48 object-cover"
                    onError={(e) => e.target.style.display = "none"}
                  />
                </div>
              )}
              {!form.image && (
                <div className="mt-3 w-full h-48 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex flex-col items-center justify-center">
                  <i className="ri-image-line text-3xl text-gray-300"></i>
                  <p className="text-xs text-gray-300 mt-2">Image preview</p>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
              <p className="text-xs text-red-500">{error}</p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-sm font-semibold text-white transition-all ${
              loading ? "bg-gray-300" : "bg-pink-500 hover:bg-pink-600"
            }`}
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>

          <button
            onClick={() => router.back()}
            className="w-full py-3 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>

        </div>
      </div>
    </AdminLayout>
  );
}