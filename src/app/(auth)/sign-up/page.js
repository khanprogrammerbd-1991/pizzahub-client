"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, ImageIcon, Loader2, Lock, Mail, Pizza, Store, User } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: "",
    role: "customer",
    businessName: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleSelect = (selectedRole) => {
    // Security: Strictly restrict public role selection to customer or vendor
    const safeRole = selectedRole === "vendor" ? "vendor" : "customer";
    setFormData((prev) => ({
      ...prev,
      role: safeRole,
      businessName: safeRole === "customer" ? "" : prev.businessName,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanImage = formData.image.trim();
    const safeRole = formData.role === "vendor" ? "vendor" : "customer";
    const cleanBusinessName = formData.businessName.trim();

    if (!cleanName) {
      toast.error("Full name is required.");
      return;
    }

    if (safeRole === "vendor" && !cleanBusinessName) {
      toast.error("Restaurant / Business name is required for vendors.");
      return;
    }

    // Assignment Password Rule: min 6 chars, 1 uppercase, 1 lowercase
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(formData.password)) {
      toast.error(
        "Password must be at least 6 characters with 1 uppercase and 1 lowercase letter."
      );
      return;
    }

    if (cleanImage && !/^https?:\/\/.+/.test(cleanImage)) {
      toast.error("Profile image must be a valid http:// or https:// URL.");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await signUp.email({
        name: cleanName,
        email: cleanEmail,
        password: formData.password,
        image: cleanImage || undefined,
        role: safeRole,
        businessName: safeRole === "vendor" ? cleanBusinessName : "",
      });

      if (error) {
        toast.error(error.message || "Failed to create account.");
        setIsLoading(false);
        return;
      }

      toast.success("Account created successfully! Welcome to PizzaHub.");
      const targetRoute =
        safeRole === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";
      router.push(targetRoute);
      router.refresh();
    } catch (err) {
      toast.error("Network error. Please check your connection and try again.");
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    try {
      await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/dashboard`,
      });
    } catch (err) {
      toast.error("Google sign-up failed. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-base-100">
      <div className="card w-full max-w-lg bg-base-200 border border-base-300 shadow-xl">
        <div className="card-body p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-extrabold text-primary mb-1"
            >
              <Pizza className="w-7 h-7" />
              <span>PizzaHub</span>
            </Link>
            <h1 className="text-2xl font-bold text-base-content">Create Your Account</h1>
            <p className="text-sm text-base-content/70 mt-1">
              Join as a pizza lover or register your restaurant on PizzaHub
            </p>
          </div>

          {/* Account Role Selector (Customer vs Vendor Only) */}
          <div className="form-control mb-3">
            <span className="label-text font-semibold mb-2 block">I want to join as a:</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRoleSelect("customer")}
                className={`btn h-auto py-3 flex flex-col gap-1 border ${
                  formData.role === "customer"
                    ? "btn-primary text-primary-content"
                    : "bg-base-100 border-base-300 hover:border-primary"
                }`}
              >
                <User className="w-5 h-5" />
                <span className="font-bold">Customer</span>
                <span className="text-xs font-normal opacity-80">Order hot pizzas</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect("vendor")}
                className={`btn h-auto py-3 flex flex-col gap-1 border ${
                  formData.role === "vendor"
                    ? "btn-primary text-primary-content"
                    : "bg-base-100 border-base-300 hover:border-primary"
                }`}
              >
                <Store className="w-5 h-5" />
                <span className="font-bold">Vendor</span>
                <span className="text-xs font-normal opacity-80">Sell my menu</span>
              </button>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="form-control">
              <label htmlFor="name" className="label py-1">
                <span className="label-text font-medium">Full Name *</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Rahim Uddin"
                  value={formData.name}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 bg-base-100"
                />
              </div>
            </div>

            {/* Conditional Restaurant / Business Name (Vendors Only) */}
            {formData.role === "vendor" && (
              <div className="form-control">
                <label htmlFor="businessName" className="label py-1">
                  <span className="label-text font-medium">Restaurant / Business Name *</span>
                </label>
                <div className="relative">
                  <Store className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    placeholder="Bella Napoli Wood-Fired Pizza"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="input input-bordered w-full pl-10 bg-base-100"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="form-control">
              <label htmlFor="email" className="label py-1">
                <span className="label-text font-medium">Email Address *</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 bg-base-100"
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-control">
              <label htmlFor="password" className="label py-1">
                <span className="label-text font-medium">Password *</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
                  value={formData.password}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 pr-10 bg-base-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Profile Image URL (Optional) */}
            <div className="form-control">
              <label htmlFor="image" className="label py-1">
                <span className="label-text font-medium">
                  Profile Image URL <span className="text-xs opacity-60">(Optional)</span>
                </span>
              </label>
              <div className="relative">
                <ImageIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                <input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://i.ibb.co/your-avatar.jpg"
                  value={formData.image}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 bg-base-100"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || isGoogleLoading}
              className="btn btn-primary w-full font-bold text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                `Sign Up as ${formData.role === "vendor" ? "Vendor" : "Customer"}`
              )}
            </button>
          </form>

          <div className="divider text-xs text-base-content/60 my-4">OR CONTINUE WITH</div>

          {/* Google OAuth Button */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isLoading || isGoogleLoading}
            className="btn btn-outline w-full bg-base-100 hover:bg-base-300 hover:text-base-content border-base-300"
          >
            {isGoogleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            )}
            <span>Continue with Google</span>
          </button>

          {/* Footer Link */}
          <p className="text-center text-sm mt-5 text-base-content/80">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-primary font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}