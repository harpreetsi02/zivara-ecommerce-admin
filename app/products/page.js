"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminProductAPI } from "@/utils/api";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setFiltered(
      products.filter(
        (p) =>
          p.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          p.category
            .toLowerCase()
            .includes(search.toLowerCase())
      )
    );
  }, [search, products]);

  const fetchProducts = async () => {
    try {
      const data = await adminProductAPI.getAll();
      setProducts(data);
      setFiltered(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (
      !confirm(
        "Are you sure you want to delete this product?"
      )
    )
      return;

    setDeleting(id);

    try {
      await adminProductAPI.delete(id);

      setProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white p-12 pl-20 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute -top-30 -right-30 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-30 -left-30 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

          <div>
            <p className="text-pink-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
              Product Management
            </p>

            <h1 className="text-4xl font-black">
              Store Products
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              {products.length} products available in your inventory
            </p>
          </div>

          {/* Add Product */}
          <Link href="/products/add">
            <button className="group relative overflow-hidden flex items-center justify-center gap-3 bg-linear-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl shadow-pink-500/20 hover:scale-[1.02] transition-all">

              {/* Shine */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>

              <span className="relative flex items-center gap-2">
                <i className="ri-add-line text-lg"></i>
                Add Product
              </span>
            </button>
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">

            <i className="ri-search-line text-gray-500 text-lg"></i>

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search products by name or category..."
              className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
              >
                <i className="ri-close-line text-gray-400"></i>
              </button>
            )}
          </div>
        </div>

        {/* Products Table */}
        <div className="relative rounded-4xl border border-white/10 bg-white/4 backdrop-blur-xl overflow-hidden">

          {/* Header */}
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold">
                Inventory
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Manage your ecommerce products
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/3 border border-white/5">
              <i className="ri-store-2-line text-pink-400"></i>

              <span className="text-sm text-gray-300">
                Live Inventory
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-white/3 border-b border-white/5">
                <tr>
                  {[
                    "Product",
                    "Category",
                    "Price",
                    "Stock",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">

                {/* Loading */}
                {loading ? (
                  [...Array(6)].map((_, i) => (
                    <tr key={i}>
                      {[...Array(5)].map((_, j) => (
                        <td
                          key={j}
                          className="px-6 py-5"
                        >
                          <div className="h-4 bg-white/10 rounded animate-pulse"></div>
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (

                  /* Empty */
                  <tr>
                    <td
                      colSpan={5}
                      className="py-24 text-center"
                    >

                      <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-5">
                        <i className="ri-shopping-bag-3-line text-4xl text-gray-500"></i>
                      </div>

                      <h3 className="text-2xl font-bold">
                        No Products Found
                      </h3>

                      <p className="text-gray-500 text-sm mt-3">
                        Try another keyword or add new products.
                      </p>
                    </td>
                  </tr>
                ) : (

                  /* Products */
                  filtered.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-white/3 transition-all"
                    >

                      {/* Product */}
                      <td className="px-6 py-5">

                        <div className="flex items-center gap-4">

                          <div className="relative">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 rounded-2xl object-cover border border-white/10"
                            />

                            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5"></div>
                          </div>

                          <div>
                            <h3 className="font-semibold text-white line-clamp-1">
                              {product.name}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                              Product ID #{product.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-5">

                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/10 bg-white/3 text-gray-300 capitalize">

                          <i className="ri-price-tag-3-line text-pink-400"></i>

                          {product.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-5">

                        <div>
                          <p className="text-xl font-black text-white">
                            ₹{product.price}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Current Price
                          </p>
                        </div>
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-5">

                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border
                          ${
                            product.stock === 0
                              ? "bg-red-500/10 border-red-500/20 text-red-400"
                              : product.stock <= 5
                              ? "bg-orange-500/10 border-orange-500/20 text-orange-400"
                              : "bg-green-500/10 border-green-500/20 text-green-400"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-current"></span>

                          {product.stock === 0
                            ? "Out of Stock"
                            : `${product.stock} left`}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          {/* Edit */}
                          <Link
                            href={`/products/edit/${product.id}`}
                          >
                            <button className="group w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center">

                              <i className="ri-edit-line text-lg group-hover:scale-110 transition-transform"></i>
                            </button>
                          </Link>

                          {/* Delete */}
                          <button
                            onClick={() =>
                              handleDelete(product.id)
                            }
                            disabled={
                              deleting === product.id
                            }
                            className="group w-11 h-11 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center"
                          >
                            {deleting === product.id ? (
                              <i className="ri-loader-4-line animate-spin text-lg"></i>
                            ) : (
                              <i className="ri-delete-bin-line text-lg group-hover:scale-110 transition-transform"></i>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}