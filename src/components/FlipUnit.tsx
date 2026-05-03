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
  let widthClass = "w-10 sm:w-14 md:w-16";
  let textSizeClass = "text-2xl sm:text-4xl md:text-5xl";
  
  if (digitLength === 3) {
    widthClass = "w-14 sm:w-20 md:w-24";
    textSizeClass = "text-xl sm:text-3xl md:text-4xl";
  } else if (digitLength >= 4) {
    widthClass = "w-16 sm:w-24 md:w-32";
    textSizeClass = "text-lg sm:text-2xl md:text-3xl";
  }

  // Animation duration for each half of the flip
  const duration = 0.4;

  return (
    <div className="flex flex-col items-center">
      <div className={cn("relative h-14 sm:h-20 md:h-24 bg-[#1a1a1a] rounded-lg shadow-xl perspective-1000 transition-all duration-300", widthClass)}>
        
        {/* Static Top (Shows Next Digit) */}
        <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-t-lg flex justify-center items-end pb-[1px]">
          <span className={cn("font-bold text-white leading-none translate-y-1/2 drop-shadow-md", textSizeClass)}>
            {formattedCurrent}
          </span>
        </div>

        {/* Static Bottom (Shows Previous Digit before flip completes) */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden bg-[#111] rounded-b-lg flex justify-center items-start pt-[1px]">
          <span className={cn("font-bold text-gray-300 leading-none -translate-y-1/2 drop-shadow-md", textSizeClass)}>
            {formattedPrevious}
          </span>
        </div>
        {/* The Flap that animates */}
        <AnimatePresence mode="popLayout">
          {formattedCurrent !== formattedPrevious && (
            <motion.div
              key={formattedCurrent} // Key forces a new element to mount and animate
              className="absolute top-0 left-0 w-full h-full pointer-events-none transform-style-3d z-20"
            >
              {/* Top half flipping down */}
              <motion.div
                className="absolute top-0 left-0 w-full h-1/2 overflow-hidden bg-[#222] rounded-t-lg flex justify-center items-end pb-[1px] origin-bottom backface-hidden shadow-[inset_0_-5px_10px_rgba(0,0,0,0.5)] border-b border-black/50"
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -90 }}
                transition={{ duration: duration / 2, ease: "easeIn" }}
              >
                <span className={cn("font-bold text-white leading-none translate-y-1/2 drop-shadow-md", textSizeClass)}>
                  {formattedPrevious}
                </span>
              </motion.div>

              {/* Bottom half flipping down (revealed after top half reaches 90deg) */}
              <motion.div
                className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden bg-[#1a1a1a] rounded-b-lg flex justify-center items-start pt-[1px] origin-top backface-hidden shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)] border-t border-white/10"
                initial={{ rotateX: 90 }}
                animate={{ rotateX: 0 }}
                transition={{ duration: duration / 2, ease: "easeOut", delay: duration / 2 }}
              >
                <span className={cn("font-bold text-gray-200 leading-none -translate-y-1/2 drop-shadow-md", textSizeClass)}>
                  {formattedCurrent}
                </span>
              </motion.div>
            </motion.div>
          )}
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
