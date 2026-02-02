"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Password strength logic
const getStrength = (password) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const strengthText = ["Very Weak", "Weak", "Good", "Strong", "Very Strong"];
const strengthColors = [
  "bg-red-500",
  "bg-orange-500",
  "bg-yellow-500",
  "bg-blue-500",
  "bg-green-500",
];

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onChange" });

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  const password = watch("password", "");
  const strength = getStrength(password);

  const onSubmit = async (data) => {
    console.log("Register:", data);

    // Simulated API call
    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => router.push("/verify-email"), 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center px-6">
      <AnimatePresence>
        {!success ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-3xl p-10 shadow-2xl max-w-md w-full text-white"
          >
            <h2 className="text-3xl font-bold text-center mb-6">
              Create Your <span className="text-blue-500">ChatVAI</span> Account
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Name */}
              <div>
                <label className="text-sm text-gray-400 block mb-1">
                  Full Name
                </label>
                <div
                  className={`flex items-center bg-gray-800 border rounded-xl px-4 transition-colors
                  ${errors.name ? "border-red-500" : "border-gray-700"}`}
                >
                  <FaUser className="text-gray-400" />
                  <input
                    className="bg-transparent w-full p-3 focus:outline-none"
                    placeholder="John Doe"
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                  />
                </div>

                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs mt-1"
                    >
                      {errors.name.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-400 block mb-1">
                  Email Address
                </label>
                <div
                  className={`flex items-center bg-gray-800 border rounded-xl px-4 transition-colors
                  ${errors.email ? "border-red-500" : "border-gray-700"}`}
                >
                  <FaEnvelope className="text-gray-400" />
                  <input
                    type="email"
                    className="bg-transparent w-full p-3 focus:outline-none"
                    placeholder="you@example.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />
                </div>

                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs mt-1"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-400 block mb-1">
                  Password
                </label>
                <div
                  className={`flex items-center bg-gray-800 border rounded-xl px-4 transition-colors
                  ${errors.password ? "border-red-500" : "border-gray-700"}`}
                >
                  <FaLock className="text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="bg-transparent w-full p-3 focus:outline-none"
                    placeholder="••••••••"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Minimum 6 characters required",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-white"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {/* Strength Bar */}
                <div className="mt-2">
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${strengthColors[strength]}`}
                      style={{ width: `${(strength / 4) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs mt-1 text-gray-400">
                    Strength:{" "}
                    <span className="font-semibold">
                      {strengthText[strength]}
                    </span>
                  </p>
                </div>

                <AnimatePresence>
                  {errors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs mt-1"
                    >
                      {errors.password.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-sm text-gray-400 block mb-1">
                  Confirm Password
                </label>
                <div
                  className={`flex items-center bg-gray-800 border rounded-xl px-4 transition-colors
                  ${errors.confirm ? "border-red-500" : "border-gray-700"}`}
                >
                  <FaLock className="text-gray-400" />
                  <input
                    type={showConfirm ? "text" : "password"}
                    className="bg-transparent w-full p-3 focus:outline-none"
                    placeholder="••••••••"
                    {...register("confirm", {
                      required: "Please confirm your password",
                      validate: (v) =>
                        v === password || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="text-gray-400 hover:text-white"
                  >
                    {showConfirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <AnimatePresence>
                  {errors.confirm && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs mt-1"
                    >
                      {errors.confirm.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit */}
              <motion.button
                disabled={isSubmitting || Object.keys(errors).length > 0}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-blue-600 py-3 rounded-xl font-semibold shadow-lg
                hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </motion.button>
            </form>

            <p className="text-gray-400 text-sm text-center mt-4">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-500 hover:underline">
                Login
              </Link>
            </p>
          </motion.div>
        ) : (
          // SUCCESS SCREEN
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-900/70 border border-gray-700 rounded-3xl p-12 text-center text-white"
          >
            <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Account Created!</h2>
            <p className="text-gray-400">
              Redirecting you to email verification...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
