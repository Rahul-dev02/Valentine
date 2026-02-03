"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingHeartsBackground() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Create random hearts
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute text-red-500/20 text-6xl"
          style={{ scale: heart.scale }}
        >
          ❤️
        </motion.div>
      ))}
      
      {/* Central Pulse Effect */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-[500px] h-[500px] bg-gradient-to-r from-red-500 to-pink-500 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}
