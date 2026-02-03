"use client";
import { motion } from "framer-motion";

export default function FlyingKiss() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Big central kiss */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1.2, rotate: 0 }}
        transition={{ 
          duration: 0.8, 
          repeat: Infinity, 
          repeatType: "reverse",
          repeatDelay: 1
        }}
        className="absolute inset-0 flex items-center justify-center text-[10rem] opacity-50"
      >
        💋
      </motion.div>

      {/* Flying kisses */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: "50vw", 
            y: "50vh", 
            scale: 0,
            opacity: 1 
          }}
          animate={{ 
            x: (Math.random() - 0.5) * 200 + "vw",
            y: (Math.random() - 0.5) * 200 + "vh",
            scale: Math.random() * 2 + 1,
            opacity: 0,
            rotate: Math.random() * 360
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeOut"
          }}
          className="absolute text-5xl"
        >
          😘
        </motion.div>
      ))}
    </div>
  );
}
