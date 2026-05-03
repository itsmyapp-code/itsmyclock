"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
    // Initialize marketing scripts here
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setIsVisible(false);
    // Ensure statistical/marketing scripts are blocked
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#111] border-t border-gray-800 p-4 sm:p-6 z-50 shadow-2xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-gray-400 md:pr-12">
          <h3 className="text-white font-medium mb-1 text-base">We Value Your Privacy</h3>
          <p>
            We use strictly necessary cookies to make our site work. We would also like to set optional 
            analytical and marketing cookies to help us improve it. You can choose to accept or reject 
            these non-essential cookies. For more details, see our <Link href="/cookies" className="text-white underline hover:text-gray-300">Cookie Policy</Link>.
          </p>
        </div>
        <div className="flex w-full md:w-auto flex-col sm:flex-row gap-3 shrink-0">
          {/* EQUAL PROMINENCE: Identical size, font weight, and color scheme for both buttons */}
          <button
            onClick={handleReject}
            className="flex-1 md:flex-none px-6 py-3 bg-[#222] hover:bg-[#333] text-white font-medium rounded-lg border border-gray-700 transition-colors text-center"
          >
            Reject All
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 md:flex-none px-6 py-3 bg-[#222] hover:bg-[#333] text-white font-medium rounded-lg border border-gray-700 transition-colors text-center"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
