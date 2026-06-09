import { useState } from "react";
 import { Link } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

export default function Register() {
  const {
    register,
    handleSubmit,
    inRegister,
      errors, isSubmitting 
  } = useAuth();

  
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md mx-4">
        <div className="bg-white text-black rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 sm:p-10">
            <h1 className="text-2xl sm:text-3xl font-semibold text-center">Create account</h1>
            <p className="mt-2 text-sm text-center">Join us — create your account.</p>

            <form onSubmit={handleSubmit(inRegister)} className="mt-6 space-y-6">
              <div>
                <label className="block text-sm font-medium">Full name</label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
                  })}
                  className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium">Password</label>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "Minimum 6 characters" },
                    })}
                    className="block w-full rounded-lg border border-black/20 px-3 py-2 pr-12 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="••••••••"
                    aria-invalid={errors.password ? "true" : "false"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute inset-y-0 right-2 flex items-center text-sm text-black/70 px-2"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
              </div>

              

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center items-center rounded-lg bg-black text-white px-4 py-2 font-medium hover:opacity-90 disabled:opacity-60"
                >
                  {isSubmitting ? "Creating..." : "Create account"}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center text-sm">
              <span>Already have an account? </span>
              <Link to="/" className="underline">Sign in</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 