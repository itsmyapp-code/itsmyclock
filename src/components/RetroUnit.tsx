"use client";

import React from "react";
import { Share_Tech_Mono } from "next/font/google";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const digitalFont = Share_Tech_Mono({ weight: "400", subsets: ["latin"] });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface RetroUnitProps {
  digit: number | string;
  label: string;
}

export default function RetroUnit({ digit, label }: RetroUnitProps) {
  const formattedDigit = String(digit).padStart(2, "0");
  const digitLength = formattedDigit.length;

  let widthClass = "w-10 sm:w-14 md:w-16";
  let textSizeClass = "text-2xl sm:text-4xl md:text-5xl";
  
  if (digitLength === 3) {
    widthClass = "w-14 sm:w-20 md:w-24";
    textSizeClass = "text-xl sm:text-3xl md:text-4xl";
  } else if (digitLength >= 4) {
    widthClass = "w-16 sm:w-24 md:w-32";
    textSizeClass = "text-lg sm:text-2xl md:text-3xl";
  }

  return (
    <div className="flex flex-col items-center">
      <div 
        className={cn(
          "relative flex items-center justify-center h-12 sm:h-16 md:h-20 transition-all duration-300",
          widthClass
        )}
      >
        {/* Ghost background '88' for authentic LCD/LED feel */}
        <div 
          className={cn(
            "absolute inset-0 flex items-center justify-center text-[#2a0505] select-none",
            digitalFont.className,
            textSizeClass
          )}
          style={{ letterSpacing: "-0.05em" }}
        >
          {"8".repeat(digitLength)}
        </div>
        
        {/* Actual Glowing Digits */}
        <div 
          className={cn(
            "relative z-10 flex items-center justify-center text-[#ff2a2a] drop-shadow-[0_0_8px_rgba(255,42,42,0.8)]",
            digitalFont.className,
            textSizeClass
          )}
          style={{ letterSpacing: "-0.05em" }}
        >
          {formattedDigit}
        </div>
      </div>
      <div className="text-[#ff2a2a] text-[8px] sm:text-[10px] md:text-xs font-bold tracking-[0.2em] mt-1 sm:mt-2 opacity-60">
        {label}
      </div>
    </div>
  );
}
