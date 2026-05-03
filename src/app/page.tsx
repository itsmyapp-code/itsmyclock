"use client";

import { useState, useEffect } from "react";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, format } from "date-fns";
import { Settings, X, BellOff } from "lucide-react";
import Link from "next/link";
import FlipUnit from "@/components/FlipUnit";
import RetroUnit from "@/components/RetroUnit";
import { alarm } from "@/utils/alarm";

export default function Home() {
  const [targetDateStr, setTargetDateStr] = useState("");
  const [clockStyle, setClockStyle] = useState<"flip" | "retro">("flip");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isFinished, setIsFinished] = useState(false);
  const [isAlarmMuted, setIsAlarmMuted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedDate = localStorage.getItem("target-date");
    const savedStyle = localStorage.getItem("clock-style") as "flip" | "retro";
    
    if (savedDate) {
      setTargetDateStr(savedDate);
    } else {
      const nextYear = new Date().getFullYear() + 1;
      setTargetDateStr(`${nextYear}-01-01T00:00`);
    }
    
    if (savedStyle === "flip" || savedStyle === "retro") {
      setClockStyle(savedStyle);
    }
    
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("clock-style", clockStyle);
  }, [clockStyle, mounted]);

  // Handle the alarm sound effect
  useEffect(() => {
    if (isFinished && !isAlarmMuted) {
      alarm.start();
    } else {
      alarm.stop();
    }
    return () => alarm.stop();
  }, [isFinished, isAlarmMuted]);

  useEffect(() => {
    if (!targetDateStr) return;
    
    localStorage.setItem("target-date", targetDateStr);
    const targetDate = new Date(targetDateStr);
    
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsFinished(true);
      } else {
        setIsFinished(false);
        setIsAlarmMuted(false); // Reset mute if a new future date is picked
        const days = differenceInDays(targetDate, now);
        const hours = differenceInHours(targetDate, now) % 24;
        const minutes = differenceInMinutes(targetDate, now) % 60;
        const seconds = differenceInSeconds(targetDate, now) % 60;

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDateStr]);

  if (!mounted) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f4f1eb] p-2 sm:p-4 md:p-8">
         <div className="opacity-0">Loading...</div>
      </main>
    );
  }

  const targetDateObj = new Date(targetDateStr);
  const ClockComponent = clockStyle === "flip" ? FlipUnit : RetroUnit;

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f4f1eb] p-2 sm:p-4 md:p-8 relative overflow-hidden">
      
      {/* Settings Modal overlay */}
      {isSettingsOpen && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-xl w-full max-w-sm p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-white mb-6">Settings</h2>
            
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Target Date & Time</label>
                <input 
                  type="datetime-local" 
                  value={targetDateStr}
                  onChange={(e) => setTargetDateStr(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-white/20 outline-none transition-all [color-scheme:dark]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Clock Style</label>
                <div className="flex bg-[#1a1a1a] border border-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setClockStyle("flip")}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${clockStyle === "flip" ? "bg-[#333] text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    Flip Clock
                  </button>
                  <button
                    onClick={() => setClockStyle("retro")}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${clockStyle === "retro" ? "bg-[#333] text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    Retro Digital
                  </button>
                </div>
              </div>

              {/* Legal & Footer Links */}
              <div className="mt-4 pt-6 border-t border-gray-800 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                <Link href="/terms" className="text-gray-500 hover:text-gray-300 transition-colors">Terms</Link>
                <Link href="/privacy" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy</Link>
                <Link href="/cookies" className="text-gray-500 hover:text-gray-300 transition-colors">Cookies</Link>
                <Link href="/accessibility" className="text-gray-500 hover:text-gray-300 transition-colors">Accessibility</Link>
                <a href="mailto:hello@itsmyapp.co.uk" className="text-gray-500 hover:text-gray-300 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* The Physical Clock Body */}
      <div className="relative w-full max-w-2xl group flex flex-col mt-6">
        
        {/* Outer Casing */}
        <div className="relative w-full wood-casing rounded-xl sm:rounded-2xl p-2 sm:p-4 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
          
          {/* Hardware Header / Branding */}
          <div className="flex items-center justify-between gap-1 mb-2 sm:mb-4">
            <div className="text-[#e8b688] uppercase tracking-[0.2em] text-[8px] sm:text-xs font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              ITS MY CLOCK
            </div>
            
            <div className="flex items-center gap-1.5 sm:gap-3">
              {!isFinished && (
                <div className="text-[#a09080] uppercase tracking-widest text-[7px] sm:text-[10px] bg-black/60 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded border-b border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] whitespace-nowrap">
                  TO: {format(targetDateObj, "dd/MM/yyyy, HH:mm")}
                </div>
              )}
              
              {/* Inset Hardware Settings Button */}
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center justify-center p-1 sm:p-2 bg-[#1a0c05] hover:bg-[#2b1408] border border-t-black border-l-black border-r-white/10 border-b-white/10 rounded shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] text-[#a09080] hover:text-white transition-all active:shadow-[inset_0_4px_8px_rgba(0,0,0,1)] active:scale-95 group"
                aria-label="Clock Settings"
                title="Configure Time & Style"
              >
                <Settings size={12} className="sm:w-4 sm:h-4 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>
          </div>

          {/* Inner Display Screen Area */}
          <div className="relative bg-[#050000] p-2 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border-[3px] sm:border-8 border-[#0a0a0a] shadow-[inset_0_0_15px_rgba(0,0,0,1)] overflow-hidden">
            {/* Screen Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent pointer-events-none z-30" />
            
            {isFinished ? (
              <div className="flex flex-col items-center justify-center h-full py-4 sm:py-8 gap-4 sm:gap-8">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#ff2a2a] tracking-widest drop-shadow-[0_0_15px_rgba(255,42,42,0.8)] text-center animate-pulse" style={{ fontFamily: 'monospace' }}>
                  TIME&apos;S UP
                </h1>
                
                {!isAlarmMuted && (
                  <button 
                    onClick={() => setIsAlarmMuted(true)}
                    className="relative z-40 flex items-center gap-1.5 sm:gap-2 bg-[#ff2a2a]/20 hover:bg-[#ff2a2a]/40 text-[#ff2a2a] border border-[#ff2a2a]/50 px-3 py-1.5 sm:px-6 sm:py-2 rounded-full text-xs sm:text-base font-bold tracking-widest transition-colors shadow-[0_0_15px_rgba(255,42,42,0.3)]"
                  >
                    <BellOff size={14} className="sm:w-[18px] sm:h-[18px]" />
                    STOP
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2 md:gap-3 relative z-10">
                <ClockComponent digit={timeLeft.days} label="Days" />
                
                {/* Colon Separator */}
                {clockStyle === "retro" && (
                  <div className="flex flex-col gap-2 sm:gap-4 pb-4 sm:pb-6 animate-pulse opacity-80">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                  </div>
                )}
                
                <ClockComponent digit={timeLeft.hours} label="Hours" />
                
                {clockStyle === "retro" && (
                  <div className="flex flex-col gap-2 sm:gap-4 pb-4 sm:pb-6 animate-pulse opacity-80">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                  </div>
                )}

                <ClockComponent digit={timeLeft.minutes} label="Minutes" />
                
                {clockStyle === "retro" && (
                  <div className="flex flex-col gap-2 sm:gap-4 pb-4 sm:pb-6 animate-pulse opacity-80">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_rgba(255,42,42,0.8)]"></div>
                  </div>
                )}

                <ClockComponent digit={timeLeft.seconds} label="Seconds" />
              </div>
            )}
          </div>
        </div>
      </div>
      
    </main>
  );
}
