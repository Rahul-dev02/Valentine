"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function HeartBlast() {
  useEffect(() => {
    const end = Date.now() + 15 * 1000;

    const colors = ["#ff0000", "#ff69b4"];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        shapes: ['heart']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        shapes: ['heart']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <div className="text-[10rem] animate-pulse">❤️</div>
    </div>
  );
}
