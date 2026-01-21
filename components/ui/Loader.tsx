"use client";

import { useState, useEffect } from "react";

const Loader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setIsLoading(false), 500);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-100 flex items-center justify-center bg-white transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Clean loading line */}
      <div className="w-48 h-0.5 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full w-full bg-blue-500 rounded-full origin-left animate-loading-line"></div>
      </div>

      {/* Custom animation */}
      <style jsx>{`
        @keyframes loading-line {
          0% {
            transform: scaleX(0);
          }
          50% {
            transform: scaleX(1);
            transform-origin: left;
          }
          50.1% {
            transform-origin: right;
          }
          100% {
            transform: scaleX(0);
            transform-origin: right;
          }
        }
        .animate-loading-line {
          animation: loading-line 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;
