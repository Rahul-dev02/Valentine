"use client";
import { motion } from "framer-motion";

export default function HugEmojis() {
  const emojis = ["🤗", "🫂", "🐻"];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            scale: 0, 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight 
          }}
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: Math.random() * 2,
            repeat: Infinity,
            repeatDelay: Math.random()
          }}
          className="absolute text-6xl"
        >
          {emojis[i % emojis.length]}
        </motion.div>
      ))}
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-[12rem]">🫂</div>
      </motion.div>
    </div>
  );
}
