"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop')",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content Container */}
      <div className="relative z-10 min-h-screen flex items-end pb-16 lg:pb-20">
        <div className="w-full px-8 lg:px-16 xl:px-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            {/* Left side - Main Heading */}
            <motion.div
              className="max-w-xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight">
                Power Your Business
                <br />
                with Solar Energy
              </h1>
            </motion.div>

            {/* Right side - Description and CTA */}
            <motion.div
              className="max-w-sm"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Join hundreds of businesses switching to solar. We provide
                complete solar systems that reduce costs and help the
                environment.
              </p>
              <button className="border border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded text-sm font-medium transition-colors">
                Explore Solutions
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
