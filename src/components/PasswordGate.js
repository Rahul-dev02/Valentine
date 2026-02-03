"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function PasswordGate({ correctPassword, onUnlock, dayTitle }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-pink-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center"
      >
        <div className="text-5xl mb-6">🔒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {dayTitle} is Locked!
        </h2>
        <p className="text-gray-500 mb-6">
          Enter the secret date (DDMMYYYY) to unlock this memory.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="e.g. 07022026"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all text-center text-lg tracking-widest text-black"
            maxLength={8}
          />
          
          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Unlock
          </button>
        </form>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-500 mt-4 text-sm font-medium"
          >
            Wrong password! Hint: Try the date of this day.
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
