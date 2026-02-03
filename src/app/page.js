"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { valentineWeek } from "@/lib/data";
import ValentineIconsBackground from "@/components/animations/ValentineIconsBackground";
import LoginGate from "@/components/LoginGate";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Always show login gate on refresh/load
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    // No session storage - login required every time
  };

  if (loading) return null;

  if (!isLoggedIn) {
    return <LoginGate onLogin={handleLogin} />;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <ValentineIconsBackground />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative z-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-serif flex items-center justify-center gap-3">
          Valentine's Week
          <motion.span
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-block ml-2 text-red-500"
          >
            💕
          </motion.span>
        </h1>
        <p className="text-white text-lg font-medium italic">
          "Dil se dil tak ka safar, har din ek naya izhaar... ❤️"
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl relative z-10">
        {valentineWeek.map((day, index) => (
          <Link href={`/day/${day.id}`} key={day.id} className="block group">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-pink-100 hover:shadow-2xl transition-shadow duration-300 h-full"
            >
              <div className={`h-24 ${day.theme} flex items-center justify-center overflow-hidden`}>
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: 0
                  }}
                  transition={{
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1 // Wait for entrance
                    },
                    rotate: {
                      duration: 0.8,
                      ease: "backOut"
                    }
                  }}
                  className="text-5xl drop-shadow-md"
                >
                  {day.icon}
                </motion.div>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {day.title}
                </h2>
                <p className="text-pink-500 font-medium text-sm mb-3">
                  {day.date}
                </p>
                <div className="min-h-[4rem]">
                  <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed group-hover:hidden">
                    {day.description}
                  </p>
                  <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed hidden group-hover:block text-pink-600 font-medium">
                    {day.hindiDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </main>
  );
}
