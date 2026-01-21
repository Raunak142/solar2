"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

const CTA = () => {
  return (
    <section
      id="cta"
      className="relative py-24 lg:py-32 bg-blue-600 overflow-hidden"
    >
      {/* Top Left Decoration - 5 Offset L-shapes */}
      <div className="absolute -top-12 -left-12 lg:-top-16 lg:-left-16">
        {/* Layer 1 (Outer) - Top/Left */}
        <div className="absolute top-0 left-0 w-80 h-80 border-l-2 border-t-2 border-dashed border-white/20"></div>
        {/* Layer 2 - Bottom/Right */}
        <div className="absolute top-8 left-8 w-80 h-80 border-r-2 border-b-2 border-dashed border-white/20"></div>
        {/* Layer 3 - Top/Left */}
        <div className="absolute top-16 left-16 w-80 h-80 border-l-2 border-t-2 border-dashed border-white/20"></div>
        {/* Layer 4 - Bottom/Right */}
        <div className="absolute top-24 left-24 w-80 h-80 border-r-2 border-b-2 border-dashed border-white/20"></div>
        {/* Layer 5 (Inner) - Top/Left */}
        <div className="absolute top-32 left-32 w-80 h-80 border-l-2 border-t-2 border-dashed border-white/20"></div>
      </div>

      {/* Bottom Right Decoration - 5 Offset L-shapes (Mirrored) */}
      <div className="absolute -bottom-12 -right-12 lg:-bottom-16 lg:-right-16">
        {/* Layer 1 (Outer) - Bottom/Right */}
        <div className="absolute bottom-0 right-0 w-80 h-80 border-r-2 border-b-2 border-dashed border-white/20"></div>
        {/* Layer 2 - Top/Left */}
        <div className="absolute bottom-8 right-8 w-80 h-80 border-l-2 border-t-2 border-dashed border-white/20"></div>
        {/* Layer 3 - Bottom/Right */}
        <div className="absolute bottom-16 right-16 w-80 h-80 border-r-2 border-b-2 border-dashed border-white/20"></div>
        {/* Layer 4 - Top/Left */}
        <div className="absolute bottom-24 right-24 w-80 h-80 border-l-2 border-t-2 border-dashed border-white/20"></div>
        {/* Layer 5 (Inner) - Bottom/Right */}
        <div className="absolute bottom-32 right-32 w-80 h-80 border-r-2 border-b-2 border-dashed border-white/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 lg:px-16 xl:px-24">
        <ScrollReveal direction="up" delay={0}>
          <div className="max-w-3xl mx-auto text-center">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-6 italic">
              See How Much Solar
              <br />
              Can Save You
            </h2>

            {/* Description */}
            <p className="text-white/80 text-sm md:text-base mb-8 max-w-lg mx-auto">
              Get a personalized estimate in minutes. Our solar calculator uses
              your actual usage to show real savings potential.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-blue-600 hover:bg-gray-900 hover:text-white px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out">
                Calculate Your Energy
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-blue-600 px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out">
                Explore Solutions
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTA;
