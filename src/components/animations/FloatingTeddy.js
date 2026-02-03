"use client";

import { motion } from "framer-motion";

export default function FloatingTeddy() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 1, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute text-6xl"
        >
          🧸
        </motion.div>
      ))}
       <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-[10rem] animate-bounce">🧸</div>
      </div>
    </div>
  );
}
