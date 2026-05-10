// "use client";

// import { useState } from "react";
// import { useAdminAuth } from "@/context/AdminAuthContext";
// import { useRouter } from "next/navigation";

// export default function AdminLoginPage() {
//   const { login } = useAdminAuth();
//   const router = useRouter();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async () => {
//     setError("");
//     setLoading(true);
//     try {
//       await login(form.email, form.password);
//       router.push("/dashboard");
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
//       <div className="w-full max-w-sm">

//         {/* Logo */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-white tracking-widest">ZIVARA</h1>
//           <p className="text-gray-500 text-sm mt-1">Admin Panel</p>
//         </div>

//         {/* Card */}
//         <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">

//           <h2 className="text-white text-base font-semibold mb-5">Sign in to continue</h2>

//           <div className="space-y-4">
//             <div>
//               <p className="text-xs text-gray-400 mb-1.5">Email</p>
//               <input
//                 type="email"
//                 value={form.email}
//                 onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
//                 placeholder="admin@zivara.com"
//                 className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-pink-500 transition-all"
//               />
//             </div>
//             <div>
//               <p className="text-xs text-gray-400 mb-1.5">Password</p>
//               <input
//                 type="password"
//                 value={form.password}
//                 onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
//                 placeholder="Enter password"
//                 className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-pink-500 transition-all"
//                 onKeyDown={(e) => e.key === "Enter" && handleLogin()}
//               />
//             </div>
//           </div>

//           {error && (
//             <div className="mt-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
//               <p className="text-xs text-red-400">{error}</p>
//             </div>
//           )}

//           <button
//             onClick={handleLogin}
//             disabled={loading}
//             className={`mt-5 w-full py-3 rounded-xl text-sm font-semibold transition-all ${
//               loading ? "bg-gray-700 text-gray-400" : "bg-pink-500 text-white hover:bg-pink-600"
//             }`}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>

//         </div>

//         <p className="text-center text-xs text-gray-600 mt-4">
//           Zivara Admin • Restricted Access
//         </p>

//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070b14] flex items-center justify-center px-4">

      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-120px] left-[-120px] w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:45px_45px]"></div>
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md z-10">

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-violet-600 shadow-2xl shadow-pink-500/30 mb-5">
            <i className="ri-flashlight-fill text-white text-4xl"></i>
          </div>

          <h1 className="text-5xl font-black tracking-[0.25em] text-white">
            ZIVARA
          </h1>

          <p className="text-gray-400 text-sm mt-3 tracking-wide">
            Premium Commerce Administration
          </p>
        </div>

        {/* Main Login Card */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] backdrop-blur-2xl shadow-2xl shadow-black/40">

          {/* Glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 left-0 w-40 h-40 bg-violet-500/10 rounded-full blur-3xl"></div>

          <div className="relative p-8">

            {/* Header */}
            <div className="mb-8">
              <p className="text-pink-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
                Secure Login
              </p>

              <h2 className="text-3xl font-black text-white">
                Welcome Back 👋
              </h2>

              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                Sign in to manage products, orders, users, and store analytics.
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-5">

              {/* Email */}
              <div>
                <label className="text-xs font-semibold tracking-wide text-gray-400 mb-2 block uppercase">
                  Email Address
                </label>

                <div className="group flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 focus-within:border-pink-500/40 focus-within:bg-white/[0.06] transition-all">
                  <i className="ri-mail-line text-gray-500 group-focus-within:text-pink-400 transition-all"></i>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        email: e.target.value,
                      }))
                    }
                    placeholder="admin@zivara.com"
                    className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold tracking-wide text-gray-400 mb-2 block uppercase">
                  Password
                </label>

                <div className="group flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 focus-within:border-pink-500/40 focus-within:bg-white/[0.06] transition-all">
                  <i className="ri-lock-password-line text-gray-500 group-focus-within:text-pink-400 transition-all"></i>

                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Enter your password"
                    className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleLogin()
                    }
                  />
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-4 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <i className="ri-error-warning-line text-red-400 text-lg"></i>

                  <p className="text-sm text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={loading}
              className={`group relative overflow-hidden mt-7 w-full py-4 rounded-2xl font-semibold text-sm tracking-wide transition-all duration-300
              ${
                loading
                  ? "bg-white/10 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/30"
              }`}
            >

              {/* Shine Effect */}
              {!loading && (
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              )}

              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <i className="ri-loader-4-line animate-spin text-lg"></i>
                    Signing In...
                  </>
                ) : (
                  <>
                    <i className="ri-login-circle-line text-lg"></i>
                    Access Dashboard
                  </>
                )}
              </span>
            </button>

            {/* Extra */}
            <div className="mt-8 flex items-center justify-between text-xs text-gray-500">
              <span>Protected Admin Access</span>

              <span className="flex items-center gap-1">
                <i className="ri-shield-check-line text-green-400"></i>
                Secure Session
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-6 tracking-wide">
          © 2026 Zivara Commerce • Premium Admin System
        </p>
      </div>
    </div>
  );
}