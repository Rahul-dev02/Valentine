"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { valentineWeek } from "@/lib/data";
import PasswordGate from "@/components/PasswordGate";
import Link from "next/link";
import RoseRain from "@/components/animations/RoseRain";
import HeartBlast from "@/components/animations/HeartBlast";
import ChocolateRain from "@/components/animations/ChocolateRain";
import FloatingTeddy from "@/components/animations/FloatingTeddy";
import ProposeRing from "@/components/animations/ProposeRing";
import PromiseHands from "@/components/animations/PromiseHands";
import HugEmojis from "@/components/animations/HugEmojis";
import FlyingKiss from "@/components/animations/FlyingKiss";

export default function DayPage({ params }) {
  const unwrappedParams = use(params);
  const slug = unwrappedParams.day;
  const router = useRouter();
  const [unlocked, setUnlocked] = useState(false);
  const [dayData, setDayData] = useState(null);

  const [isDateLocked, setIsDateLocked] = useState(true);

  useEffect(() => {
    const data = valentineWeek.find((d) => d.id === slug);
    if (!data) {
      router.push("/");
    } else {
      setDayData(data);
      
      // Check if current date is before unlock date
      const today = new Date();
      // Reset time to midnight for accurate date comparison
      today.setHours(0, 0, 0, 0);
      
      const unlockDate = new Date(data.unlockDate);
      unlockDate.setHours(0, 0, 0, 0);

      // If today is before unlock date, keep it locked
      if (today < unlockDate) {
        setIsDateLocked(true);
      } else {
        setIsDateLocked(false);
      }
    }
  }, [slug, router]);

  const handleUnlock = () => {
    setUnlocked(true);
  };

  if (!dayData) return null;

  // Choose animation based on day
  const renderAnimation = () => {
    switch (slug) {
      case "rose-day":
        return <RoseRain />;
      case "propose-day":
        return <ProposeRing />;
      case "chocolate-day":
        return <ChocolateRain />;
      case "teddy-day":
        return <FloatingTeddy />;
      case "promise-day":
        return <PromiseHands />;
      case "hug-day":
        return <HugEmojis />;
      case "kiss-day":
        return <FlyingKiss />;
      case "valentines-day":
        return <HeartBlast />;
      default:
        return <HeartBlast />;
    }
  };

  // Show "Coming Soon" if date hasn't arrived yet
  if (isDateLocked) {
    return (
      <main className={`min-h-screen ${dayData.theme} flex flex-col items-center justify-center p-4 text-white text-center relative overflow-hidden`}>
        {/* Render Animation in Background */}
        <div className="absolute inset-0 opacity-50 pointer-events-none">
            {renderAnimation()}
        </div>

        <div className="z-10 bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl max-w-md relative">
          <div className="text-6xl mb-6 animate-pulse">{dayData.icon}</div>
          <h1 className="text-4xl font-bold mb-4 text-pink-200 drop-shadow-md">Not Yet!</h1>
          <p className="text-xl mb-6 font-medium">
            This page will unlock on <br/>
            <span className="font-bold text-yellow-300 text-2xl">{dayData.date}</span>
          </p>
          <p className="text-lg opacity-90 italic mb-8 whitespace-pre-line leading-relaxed font-serif text-pink-100">
            "{dayData.lockedMessage || "Sabar ka fal meetha hota hai! 🌹"}"
          </p>
          <Link 
            href="/"
            className="inline-block px-8 py-3 bg-white/90 text-gray-900 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105 shadow-lg"
          >
            Back to Calendar
          </Link>
        </div>
      </main>
    );
  }

  if (!unlocked) {
    return (
      <PasswordGate
        correctPassword={dayData.password}
        onUnlock={handleUnlock}
        dayTitle={dayData.title}
      />
    );
  }

  return (
    <main className={`min-h-screen ${dayData.theme} flex flex-col items-center justify-center p-4 relative overflow-hidden text-white`}>
      {renderAnimation()}

      <div className="z-10 text-center max-w-4xl bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl overflow-y-auto max-h-[90vh]">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif drop-shadow-lg">
          {dayData.title}
        </h1>
        <div className="text-8xl mb-8 animate-bounce">
          {dayData.icon}
        </div>
        <p className="text-2xl md:text-3xl font-medium mb-8 leading-relaxed">
          {dayData.description}
        </p>
        
        {/* AI Generated Captions */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {dayData.captions?.map((caption, index) => (
              <div 
                key={index} 
                className="bg-black/20 p-4 rounded-xl backdrop-blur-sm border border-white/10 text-lg shadow-sm hover:bg-black/30 transition-colors whitespace-pre-line leading-relaxed"
              >
                <p>{caption}</p>
              </div>
            ))}
          </div>
        </div>

        <Link 
          href="/"
          className="inline-block px-8 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
        >
          Back to Calendar
        </Link>
      </div>
    </main>
  );
}
