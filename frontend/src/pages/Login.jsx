import { useState } from "react";
 
import { Link } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

export default function Login() {
	const {
		register,
		handleSubmit,
    inLoggin,
		 errors, isSubmitting 
	} = useAuth();

	 

	const [showPassword, setShowPassword] = useState(false);

	return (
		<div className="min-h-screen flex items-center justify-center bg-black">
			<div className="w-full max-w-md mx-4">
				<div className="bg-white text-black rounded-2xl shadow-xl overflow-hidden">
					<div className="p-8 sm:p-10">
						<h1 className="text-2xl sm:text-3xl font-semibold text-center">Sign in</h1>
						<p className="mt-2 text-sm text-center">Welcome back — please enter your details.</p>

						<form onSubmit={handleSubmit(inLoggin)} className="mt-6 space-y-6">
							<div>
								<label className="block text-sm font-medium">Email</label>
								<input
									type="email"
									{...register("email", {
										required: "Email is required",
										pattern: {
											value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
											message: "Enter a valid email",
										},
									})}
									className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
									placeholder="you@example.com"
								/>
								{errors.email && (
									<p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
								)}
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
								{errors.password && (
									<p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
									)}
							</div>

							<div className="flex items-center justify-between">
								<label className="flex items-center text-sm">
									<input type="checkbox" className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded" />
									<span className="ml-2">Remember me</span>
								</label>
								<a className="text-sm underline" href="#">Forgot?</a>
							</div>

							<div>
								<button
									type="submit"
									disabled={isSubmitting}
									className="w-full flex justify-center items-center rounded-lg bg-black text-white px-4 py-2 font-medium hover:opacity-90 disabled:opacity-60"
								>
									{isSubmitting ? "Signing in..." : "Sign in"}
								</button>
							</div>
						</form>

						<div className="mt-6 text-center text-sm">
							<span>Don’t have an account? </span>
							<Link to="/register" className="underline">Register</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
