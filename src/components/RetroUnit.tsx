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

  let widthClass = "w-14 sm:w-16 md:w-20";
  let textSizeClass = "text-4xl sm:text-5xl md:text-[4rem]";
  
  if (digitLength === 3) {
    widthClass = "w-20 sm:w-24 md:w-28";
    textSizeClass = "text-3xl sm:text-4xl md:text-[3.5rem]";
  } else if (digitLength >= 4) {
    widthClass = "w-24 sm:w-32 md:w-36";
    textSizeClass = "text-2xl sm:text-3xl md:text-[3rem]";
  }

  return (
    <div className="flex flex-col items-center">
      <div 
        className={cn(
          "relative flex items-center justify-center h-16 sm:h-20 md:h-24 transition-all duration-300",
          widthClass
        )}
      >
        {/* Unlit Digits (Background ghosting effect) */}
        <div 
          className={cn("absolute text-[#2a0000] tracking-widest", digitalFont.className, textSizeClass)}
          aria-hidden="true"
        >
          {"8".repeat(digitLength)}
        </div>

        {/* Lit Digits */}
        <div 
          className={cn("relative text-[#ff2a2a] tracking-widest z-10", digitalFont.className, textSizeClass)}
          style={{
            textShadow: "0 0 10px rgba(255, 42, 42, 0.6), 0 0 20px rgba(255, 42, 42, 0.4), 0 0 30px rgba(255, 42, 42, 0.2)"
          }}
        >
          {formattedDigit}
        </div>
      </div>
      <div className="mt-4 text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] text-[#ff2a2a]/60 uppercase">
        {label}
      </div>
    </div>
  );
}
