"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHeartsBackground from "./animations/FloatingHeartsBackground";

const TypewriterText = ({ text, delay }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let currentIndex = 0;
      const intervalId = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(intervalId);
        }
      }, 100); // Typing speed

      return () => clearInterval(intervalId);
    }, delay * 1000);

    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  return <span>{displayedText}</span>;
};

export default function LoginGate({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);

  // Trigger dialogue after characters walk in
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDialogue(true);
    }, 1500); // Wait for walk-in animation
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.toUpperCase().replace(/\s/g, "") === "ILOVEYOU") {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-400 via-red-400 to-pink-600 overflow-hidden">
      <FloatingHeartsBackground />
      
      <div className="w-full max-w-4xl relative z-10 flex flex-col items-center">
        
        {/* Boy and Girl Animation Container */}
        <div className="h-48 md:h-64 w-full flex justify-between items-end px-2 md:px-20 mb-4 md:mb-8 relative">
          
          {/* Boy Animation */}
          <motion.div
            initial={{ x: "-100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
            className="flex flex-col items-center relative"
          >
            {/* Boy's Speech Bubble */}
            <AnimatePresence>
              {showDialogue && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  className="absolute -top-16 -right-4 md:-top-24 md:-right-8 bg-blue-500 text-white px-3 py-2 md:px-6 md:py-3 rounded-2xl rounded-bl-none shadow-xl whitespace-nowrap text-sm md:text-xl font-bold z-20"
                >
                  <TypewriterText text="I Love You ❤️" delay={0.8} />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="text-7xl md:text-[10rem] leading-none filter drop-shadow-2xl">
              👦
            </div>
          </motion.div>

          {/* Heart in the middle */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={showDialogue ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 3.5, type: "spring" }}
            className="absolute left-1/2 -translate-x-1/2 bottom-16 md:bottom-20 text-5xl md:text-6xl animate-pulse"
          >
            💞
          </motion.div>

          {/* Girl Animation */}
          <motion.div
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
            className="flex flex-col items-center relative"
          >
            {/* Girl's Speech Bubble */}
            <AnimatePresence>
              {showDialogue && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 2.0, duration: 0.3 }}
                  className="absolute -top-16 -left-4 md:-top-24 md:-left-8 bg-pink-500 text-white px-3 py-2 md:px-6 md:py-3 rounded-2xl rounded-br-none shadow-xl whitespace-nowrap text-sm md:text-xl font-bold z-20"
                >
                  <TypewriterText text="I Love You Too 💖" delay={2.3} />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="text-7xl md:text-[10rem] leading-none filter drop-shadow-2xl">
              👧
            </div>
          </motion.div>

        </div>

        {/* Login Form */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="bg-white/20 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-2xl border border-white/30 w-[90%] md:w-full max-w-md text-center mx-auto"
        >
          <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-md font-serif">
            Love Access Only
          </h1>
          <p className="text-pink-100 mb-8 text-lg">
            Enter the magical word to enter our world
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Secret Password..."
                className="w-full px-6 py-3 bg-white/30 border border-white/40 rounded-full text-white placeholder-pink-100 focus:outline-none focus:ring-2 focus:ring-white/50 text-center text-xl transition-all"
                autoFocus
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-yellow-300 font-bold"
              >
                Wrong password! Hint: What do I tell you every day? 😉
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-3 bg-white text-pink-600 rounded-full font-bold text-xl shadow-lg hover:bg-pink-50 transition-colors"
            >
              Unlock My Heart 🔓
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
