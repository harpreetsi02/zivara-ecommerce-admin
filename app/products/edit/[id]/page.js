// "use client";

// import { useState, useEffect } from "react";
// import AdminLayout from "@/components/AdminLayout";
// import { adminProductAPI } from "@/utils/api";
// import { useRouter, useParams } from "next/navigation";
// import { categoryData } from "@/utils/categories";

// const categories = [
//   "dresses", "topwear", "bottom", 
//   "jewellery", "bags", "jacket", "sneakers", 
//   "suits", "shirts", "accessories",
// ];

// export default function EditProductPage() {
//   const router = useRouter();
//   const { id } = useParams();
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);
//   const [error, setError] = useState("");
//   const [imageInput, setImageInput] = useState("");
//   const [form, setForm] = useState({
//     name: "", 
//     price: "", 
//     category: "",
//     description: "", 
//     image: "", 
//     images: [], 
//     stock: "",
//     subcategory: "",
//   });

//   // Category select hone pe subcategories update hongi
//   const currentCategoryData = categoryData.find((c) => c.slug === form.category);

//   useEffect(() => { fetchProduct(); }, [id]);

//   const fetchProduct = async () => {
//     try {
//       const data = await adminProductAPI.getById(id);
//       setForm({
//         name: data.name || "",
//         price: data.price || "",
//         category: data.category || "",
//         description: data.description || "",
//         image: data.image || "",
//         images: data.images || [],
//         stock: data.stock || "",
//       });
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setFetching(false);
//     }
//   };

//   const handleChange = (key, val) =>
//     setForm((prev) => ({ ...prev, [key]: val }));

//   const addImage = () => {
//     if (!imageInput.trim()) return;
//     setForm((prev) => ({ ...prev, images: [...prev.images, imageInput.trim()] }));
//     setImageInput("");
//   };

//   const removeImage = (index) => {
//     setForm((prev) => ({
//       ...prev,
//       images: prev.images.filter((_, i) => i !== index),
//     }));
//   };

//   const handleSubmit = async () => {
//     if (!form.name || !form.price || !form.category || !form.image || !form.stock) {
//       setError("Please fill all required fields");
//       return;
//     }
//     setLoading(true);
//     setError("");
//     try {
//       await adminProductAPI.update(id, {
//         ...form,
//         price: parseFloat(form.price),
//         stock: parseInt(form.stock),
//       });
//       router.push("/products");
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (fetching) return (
//     <AdminLayout>
//       <div className="flex items-center justify-center h-64">
//         <p className="text-gray-400 text-sm">Loading product...</p>
//       </div>
//     </AdminLayout>
//   );

//   return (
//     <AdminLayout>
//       <div className="flex items-center gap-3 mb-6">
//         <button onClick={() => router.back()} className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
//           <i className="ri-arrow-left-line text-gray-600"></i>
//         </button>
//         <div>
//           <h1 className="text-xl font-bold text-gray-800">Edit Product</h1>
//           <p className="text-sm text-gray-400">ID: {id}</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-5">
//         <div className="col-span-2 space-y-4">
//           <div className="bg-white rounded-2xl border border-gray-100 p-5">
//             <h2 className="text-sm font-semibold text-gray-700 mb-4">Basic Information</h2>
//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs text-gray-600 mb-1.5 block">Product Name *</label>
//                 <input
//                   value={form.name}
//                   onChange={(e) => handleChange("name", e.target.value)}
//                   className="w-full border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-xs text-gray-600 mb-1.5 block">Price (₹) *</label>
//                   <input
//                     type="number"
//                     value={form.price}
//                     onChange={(e) => handleChange("price", e.target.value)}
//                     className="w-full border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
//                   />
//                 </div>
//                 <div>
//                   <label className="text-xs text-gray-600 mb-1.5 block">Stock *</label>
//                   <input
//                     type="number"
//                     value={form.stock}
//                     onChange={(e) => handleChange("stock", e.target.value)}
//                     className="w-full border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="text-xs text-gray-600 mb-1.5 block">Category *</label>
//                 <select
//                   value={form.category}
//                   onChange={(e) => handleChange("category", e.target.value)}
//                   className="w-full border text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 bg-white"
//                 >
//                   <option value="">Select category</option>
//                   {categories.map((cat) => (
//                     <option key={cat} value={cat}>
//                       {cat.charAt(0).toUpperCase() + cat.slice(1)}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {currentCategoryData && currentCategoryData.subcategories.length > 0 && (
//                 <div>
//                   <label className="text-xs text-gray-600 mb-1.5 block">Subcategory</label>
//                   <select
//                     value={form.subcategory}
//                     onChange={(e) => handleChange("subcategory", e.target.value)}
//                     className="w-full border text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 bg-white"
//                   >
//                     <option value="">Select subcategory</option>
//                     {currentCategoryData.subcategories.map((sub) => (
//                       <option key={sub.slug} value={sub.slug}>
//                         {sub.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               )}

//               <div>
//                 <label className="text-xs text-gray-600 mb-1.5 block">Description</label>
//                 <textarea
//                   value={form.description}
//                   onChange={(e) => handleChange("description", e.target.value)}
//                   rows={4}
//                   className="w-full border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300 resize-none"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl border border-gray-100 p-5">
//             <h2 className="text-sm font-semibold text-gray-700 mb-4">Additional Images</h2>
//             <div className="flex gap-2 mb-3">
//               <input
//                 value={imageInput}
//                 onChange={(e) => setImageInput(e.target.value)}
//                 placeholder="Paste image URL..."
//                 className="flex-1 border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
//                 onKeyDown={(e) => e.key === "Enter" && addImage()}
//               />
//               <button onClick={addImage} className="bg-pink-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-pink-600 transition-all">
//                 Add
//               </button>
//             </div>
//             {form.images.length > 0 && (
//               <div className="flex gap-3 flex-wrap mt-3">
//                 {form.images.map((img, i) => (
//                   <div key={i} className="relative">
//                     <img src={img} alt={`img-${i}`} className="w-16 h-16 object-cover rounded-xl border border-gray-100" />
//                     <button
//                       onClick={() => removeImage(i)}
//                       className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
//                     >
//                       <i className="ri-close-line text-xs"></i>
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="bg-white rounded-2xl border border-gray-100 p-5">
//             <h2 className="text-sm font-semibold text-gray-700 mb-4">Main Image *</h2>
//             <input
//               value={form.image}
//               onChange={(e) => handleChange("image", e.target.value)}
//               placeholder="Paste main image URL..."
//               className="w-full border text-gray-400 placeholder:text-gray-400 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-300"
//             />
//             {form.image && (
//               <div className="mt-3 rounded-xl overflow-hidden border border-gray-100">
//                 <img src={form.image} alt="preview" className="w-full h-48 object-cover" />
//               </div>
//             )}
//           </div>

//           {error && (
//             <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
//               <p className="text-xs text-red-500">{error}</p>
//             </div>
//           )}

//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className={`w-full py-3 rounded-xl text-sm font-semibold text-white transition-all ${
//               loading ? "bg-gray-300" : "bg-pink-500 hover:bg-pink-600"
//             }`}
//           >
//             {loading ? "Saving..." : "Save Changes"}
//           </button>
//           <button
//             onClick={() => router.back()}
//             className="w-full py-3 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-all"
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminProductAPI } from "@/utils/api";
import { useRouter, useParams } from "next/navigation";
import { categoryData } from "@/utils/categories";

const categories = [
  "dresses",
  "topwear",
  "bottom",
  "jewellery",
  "bags",
  "jacket",
  "sneakers",
  "suits",
  "shirts",
  "accessories",
];

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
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

  const currentCategoryData = categoryData.find(
    (c) => c.slug === form.category
  );

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await adminProductAPI.getById(id);

      setForm({
        name: data.name || "",
        price: data.price || "",
        category: data.category || "",
        description: data.description || "",
        image: data.image || "",
        images: data.images || [],
        stock: data.stock || "",
        subcategory: data.subcategory || "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (key, val) =>
    setForm((prev) => ({
      ...prev,
      [key]: val,
    }));

  const addImage = () => {
    if (!imageInput.trim()) return;

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, imageInput.trim()],
    }));

    setImageInput("");
  };

  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    if (
      !form.name ||
      !form.price ||
      !form.category ||
      !form.image ||
      !form.stock
    ) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await adminProductAPI.update(id, {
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

  /* Loading */
  if (fetching)
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#0b1120] rounded-[32px] flex items-center justify-center relative overflow-hidden">

          <div className="absolute top-[-100px] right-[-100px] w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

          <div className="text-center">
            <div className="w-20 h-20 rounded-3xl border-4 border-pink-500/20 border-t-pink-500 animate-spin mx-auto mb-6"></div>

            <h2 className="text-2xl font-black text-white">
              Loading Product
            </h2>

            <p className="text-gray-500 mt-3 text-sm">
              Fetching product details...
            </p>
          </div>
        </div>
      </AdminLayout>
    );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white rounded-[32px] p-6 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute top-[-120px] right-[-120px] w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-120px] left-[-120px] w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative flex items-center gap-4 mb-8">

          <button
            onClick={() => router.back()}
            className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center hover:bg-white/[0.08] transition-all"
          >
            <i className="ri-arrow-left-line text-lg text-white"></i>
          </button>

          <div>
            <p className="text-pink-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
              Product Editor
            </p>

            <h1 className="text-4xl font-black">
              Edit Product
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Product ID #{id}
            </p>
          </div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 relative">

          {/* Left */}
          <div className="xl:col-span-2 space-y-6">

            {/* Basic Info */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8">

              <div className="flex items-center gap-3 mb-8">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shadow-xl shadow-pink-500/20">
                  <i className="ri-edit-2-line text-white text-2xl"></i>
                </div>

                <div>
                  <h2 className="text-2xl font-black">
                    Product Details
                  </h2>

                  <p className="text-gray-400 text-sm mt-1">
                    Update product information
                  </p>
                </div>
              </div>

              <div className="space-y-6">

                {/* Product Name */}
                <div>
                  <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                    Product Name *
                  </label>

                  <input
                    value={form.name}
                    onChange={(e) =>
                      handleChange("name", e.target.value)
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white placeholder:text-gray-500 outline-none focus:border-pink-500/30 transition-all"
                  />
                </div>

                {/* Price + Stock */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                      Price *
                    </label>

                    <div className="flex items-center rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 focus-within:border-pink-500/30 transition-all">

                      <span className="text-pink-400 mr-2">
                        ₹
                      </span>

                      <input
                        type="number"
                        value={form.price}
                        onChange={(e) =>
                          handleChange(
                            "price",
                            e.target.value
                          )
                        }
                        className="w-full bg-transparent outline-none text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                      Stock *
                    </label>

                    <input
                      type="number"
                      value={form.stock}
                      onChange={(e) =>
                        handleChange(
                          "stock",
                          e.target.value
                        )
                      }
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white outline-none focus:border-pink-500/30 transition-all"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                      Category *
                    </label>

                    <select
                      value={form.category}
                      onChange={(e) =>
                        handleChange(
                          "category",
                          e.target.value
                        )
                      }
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-gray-300 outline-none focus:border-pink-500/30 transition-all"
                    >
                      <option value="">
                        Select category
                      </option>

                      {categories.map((cat) => (
                        <option
                          key={cat}
                          value={cat}
                          className="bg-[#111827]"
                        >
                          {cat.charAt(0).toUpperCase() +
                            cat.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subcategory */}
                  {currentCategoryData &&
                    currentCategoryData
                      .subcategories.length > 0 && (
                      <div>
                        <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                          Subcategory
                        </label>

                        <select
                          value={form.subcategory}
                          onChange={(e) =>
                            handleChange(
                              "subcategory",
                              e.target.value
                            )
                          }
                          className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-gray-300 outline-none focus:border-pink-500/30 transition-all"
                        >
                          <option value="">
                            Select subcategory
                          </option>

                          {currentCategoryData.subcategories.map(
                            (sub) => (
                              <option
                                key={sub.slug}
                                value={sub.slug}
                                className="bg-[#111827]"
                              >
                                {sub.name}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    )}
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                    Description
                  </label>

                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      handleChange(
                        "description",
                        e.target.value
                      )
                    }
                    rows={6}
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white outline-none focus:border-pink-500/30 transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8">

              <h2 className="text-2xl font-black mb-6">
                Product Gallery
              </h2>

              <div className="flex flex-col md:flex-row gap-3 mb-5">

                <input
                  value={imageInput}
                  onChange={(e) =>
                    setImageInput(e.target.value)
                  }
                  placeholder="Paste image URL..."
                  className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white placeholder:text-gray-500 outline-none focus:border-pink-500/30 transition-all"
                  onKeyDown={(e) =>
                    e.key === "Enter" && addImage()
                  }
                />

                <button
                  onClick={addImage}
                  className="px-6 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold hover:scale-[1.02] transition-all"
                >
                  Add Image
                </button>
              </div>

              {form.images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                  {form.images.map((img, i) => (
                    <div
                      key={i}
                      className="relative group"
                    >
                      <img
                        src={img}
                        alt={`img-${i}`}
                        className="w-full h-28 rounded-2xl object-cover border border-white/10"
                      />

                      <button
                        onClick={() => removeImage(i)}
                        className="absolute top-2 right-2 w-8 h-8 rounded-xl bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center"
                      >
                        <i className="ri-close-line"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">

            {/* Main Image */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8">

              <h2 className="text-2xl font-black mb-6">
                Main Preview
              </h2>

              <input
                value={form.image}
                onChange={(e) =>
                  handleChange("image", e.target.value)
                }
                placeholder="Paste main image URL..."
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white placeholder:text-gray-500 outline-none focus:border-pink-500/30 transition-all"
              />

              <div className="mt-5">
                {form.image ? (
                  <div className="relative overflow-hidden rounded-3xl border border-white/10">

                    <img
                      src={form.image}
                      alt="preview"
                      className="w-full h-[320px] object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                ) : (
                  <div className="w-full h-[320px] rounded-3xl border border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center justify-center">

                    <div className="w-20 h-20 rounded-3xl bg-white/[0.03] flex items-center justify-center mb-4">
                      <i className="ri-image-line text-4xl text-gray-500"></i>
                    </div>

                    <p className="text-gray-500 text-sm">
                      Product preview appears here
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">
                <div className="flex items-start gap-3">
                  <i className="ri-error-warning-line text-red-400 text-lg"></i>

                  <p className="text-sm text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-4">

              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`group relative overflow-hidden w-full py-4 rounded-2xl font-semibold transition-all duration-300
                ${
                  loading
                    ? "bg-white/10 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/30"
                }`}
              >

                {!loading && (
                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                )}

                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <i className="ri-loader-4-line animate-spin"></i>
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <i className="ri-save-line"></i>
                      Save Changes
                    </>
                  )}
                </span>
              </button>

              <button
                onClick={() => router.back()}
                className="w-full py-4 rounded-2xl border border-white/10 bg-white/[0.03] text-gray-300 hover:bg-white/[0.05] transition-all font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}