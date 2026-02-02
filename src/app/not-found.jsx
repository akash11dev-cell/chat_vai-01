'use client'

import React from "react";
import { motion } from "framer-motion";
import { FaRobot, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-3xl p-12 shadow-2xl text-center max-w-lg w-full"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mb-6"
        >
          <FaRobot className="text-6xl text-blue-500" />
        </motion.div>

        {/* 404 */}
        <h1 className="text-7xl font-extrabold text-white mb-4 tracking-widest">
          404
        </h1>

        <h2 className="text-2xl font-semibold mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-400 mb-8">
          Looks like this page took a coffee break 🤖☕  
          The AI couldn`t find what you`re looking for.
        </p>

        {/* Button */}
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium px-6 py-3 rounded-xl shadow-lg"
          >
            <FaArrowLeft />
            Back to Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
