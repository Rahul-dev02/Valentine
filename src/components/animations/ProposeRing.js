"use client";
import { motion } from "framer-motion";

export default function ProposeRing() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        initial={{ scale: 0, opacity: 0, rotate: -45 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-[15rem]">💍</div>
      </motion.div>
      
      {/* Floating questions */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: -50 }}
          transition={{
            duration: 2,
            delay: 1 + i * 0.5,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="absolute text-4xl font-bold text-pink-600"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 2) * 20}%`
          }}
        >
          Will you be mine?
        </motion.div>
      ))}
    </div>
  );
}
