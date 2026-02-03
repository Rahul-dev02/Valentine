"use client";
import { motion } from "framer-motion";

export default function PromiseHands() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      {/* Left Hand */}
      <motion.div
        initial={{ x: "-100vw" }}
        animate={{ x: "-2rem" }}
        transition={{ duration: 1.5, type: "spring" }}
        className="text-[10rem] absolute"
      >
        🫲
      </motion.div>

      {/* Right Hand */}
      <motion.div
        initial={{ x: "100vw" }}
        animate={{ x: "2rem" }}
        transition={{ duration: 1.5, type: "spring" }}
        className="text-[10rem] absolute"
      >
        🫱
      </motion.div>

      {/* Promise Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute mt-64 text-4xl font-bold text-blue-600 bg-white/80 px-6 py-3 rounded-full shadow-lg"
      >
        I Promise Forever! 🤞
      </motion.div>
    </div>
  );
}
