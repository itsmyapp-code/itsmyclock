"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FlipUnitProps {
  digit: number | string;
  label: string;
}

export default function FlipUnit({ digit, label }: FlipUnitProps) {
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [previousDigit, setPreviousDigit] = useState(digit);

  useEffect(() => {
    if (digit !== currentDigit) {
      setPreviousDigit(currentDigit);
      setCurrentDigit(digit);
    }
  }, [digit, currentDigit]);

  const formattedCurrent = String(currentDigit).padStart(2, "0");
  const formattedPrevious = String(previousDigit).padStart(2, "0");
  
  const digitLength = Math.max(formattedCurrent.length, formattedPrevious.length);

  // Dynamic sizing based on digit length to prevent overflow
  let widthClass = "w-14 sm:w-16 md:w-20";
  let textSizeClass = "text-3xl sm:text-4xl md:text-5xl";
  
  if (digitLength === 3) {
    widthClass = "w-20 sm:w-24 md:w-28";
    textSizeClass = "text-2xl sm:text-3xl md:text-4xl";
  } else if (digitLength >= 4) {
    widthClass = "w-24 sm:w-32 md:w-36";
    textSizeClass = "text-xl sm:text-2xl md:text-3xl";
  }

  // Animation duration for each half of the flip
  const duration = 0.4;

  return (
    <div className="flex flex-col items-center">
      <div className={cn("relative h-20 sm:h-24 md:h-28 bg-[#1a1a1a] rounded-lg shadow-xl perspective-1000 transition-all duration-300", widthClass)}>
        
        {/* Static Top (Shows Next Digit) */}
        <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-t-xl flex justify-center items-end pb-[1px]">
          <span className={cn("text-white font-bold leading-none translate-y-1/2", textSizeClass)}>
            {formattedCurrent}
          </span>
        </div>

        {/* Static Bottom (Shows Previous Digit) */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-b-xl flex justify-center items-start pt-[1px]">
          <span className={cn("text-white font-bold leading-none -translate-y-1/2", textSizeClass)}>
            {formattedPrevious}
          </span>
        </div>

        {/* Top Flap (Flips down to hide top half and reveal Static Top) */}
        <AnimatePresence initial={false}>
          <motion.div
            key={formattedCurrent + "top"}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: duration, ease: "easeIn" }}
            style={{ transformOrigin: "bottom" }}
            className="absolute top-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-t-xl flex justify-center items-end pb-[1px] backface-hidden transform-style-3d z-20 border-b border-black/50"
          >
            <span className={cn("text-white font-bold leading-none translate-y-1/2", textSizeClass)}>
              {formattedPrevious}
            </span>
            {/* Shadow Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: duration }}
              className="absolute inset-0 bg-black"
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Flap (Flips down from hidden to cover Static Bottom) */}
        <AnimatePresence initial={false}>
          <motion.div
            key={formattedCurrent + "bottom"}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: duration, ease: "easeOut", delay: duration }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-b-xl flex justify-center items-start pt-[1px] backface-hidden transform-style-3d z-20 border-t border-white/5"
          >
            <span className={cn("text-white font-bold leading-none -translate-y-1/2", textSizeClass)}>
              {formattedCurrent}
            </span>
            {/* Shadow Overlay */}
            <motion.div
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 0 }}
              transition={{ duration: duration, delay: duration }}
              className="absolute inset-0 bg-black"
            />
          </motion.div>
        </AnimatePresence>

        {/* Horizontal Hinge Line */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-black -translate-y-1/2 z-30 shadow-[0_1px_2px_rgba(255,255,255,0.1)]"></div>
      </div>
      <div className="mt-4 text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] text-[#a09080] opacity-80 uppercase">
        {label}
      </div>
    </div>
  );
}
