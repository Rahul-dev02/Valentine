"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ValentineIconsBackground() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Create random hearts for floating effect
    const newHearts = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position
      scale: Math.random() * 0.5 + 0.5, // Random size
      duration: Math.random() * 10 + 10, // Slower float speed (10-20s)
      delay: Math.random() * 10, // Random start delay
      opacity: Math.random() * 0.5 + 0.3,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cloud-like Shifting Gradient Background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-red-400"
        animate={{
          background: [
            "linear-gradient(to bottom right, #db2777, #9333ea, #e11d48)", // Deep Pink -> Purple -> Red
            "linear-gradient(to bottom right, #9333ea, #e11d48, #db2777)", // Purple -> Red -> Deep Pink
            "linear-gradient(to bottom right, #e11d48, #db2777, #9333ea)", // Red -> Deep Pink -> Purple
            "linear-gradient(to bottom right, #db2777, #9333ea, #e11d48)", // Back to start
          ]
        }}
        transition={{
          duration: 15, // Slow, smooth color transition
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Overlay Gradient for depth */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

      {/* Floating Hearts - Bottom to Top Animation */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-red-500/40 text-6xl select-none filter drop-shadow-sm"
          style={{
            left: `${heart.left}%`,
            scale: heart.scale,
          }}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-10vh", // Move to top off-screen
            opacity: [0, heart.opacity, 0], // Fade in then out
            rotate: [0, 45, -45, 0], // Gentle sway
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
