"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const Benefits = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const benefits = [
    {
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9,22 9,12 15,12 15,22" />
        </svg>
      ),
      title: "Financial Flexibility",
      description:
        "Multiple financing choices to fit your needs. Zero investment options and attractive loan terms.",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      title: "Long-Term Protection",
      description:
        "25-year warranty on system performance. Your investment is protected for the long haul.",
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=800&auto=format&fit=crop",
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12,6 12,12 16,14" />
        </svg>
      ),
      title: "Quick Installation",
      description:
        "Professional installation completed in just 1-3 days. Start saving on energy immediately.",
      image:
        "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section id="benefits" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side - Image */}
          <ScrollReveal direction="left" delay={0}>
            <div className="relative overflow-hidden rounded-2xl flex flex-col justify-end h-full">
              <img
                src={benefits[activeIndex].image}
                alt={benefits[activeIndex].title}
                className="w-full aspect-4/5 object-cover transition-all duration-500 ease-in-out hover:scale-105"
              />
            </div>
          </ScrollReveal>

          {/* Right Side - Content */}
          <ScrollReveal direction="up" delay={0.2}>
            <div>
              {/* Section Label */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-4 h-0.5 bg-blue-500"></span>
                <span className="text-sm text-gray-600">Your Benefits</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl font-medium text-gray-900 leading-tight mb-6">
                Leading Solar
                <br />
                Solutions with Zero
                <br />
                Upfront Costs
              </h2>

              {/* CTA Button */}
              <button className="bg-blue-500 hover:bg-gray-900 text-white px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out mb-10">
                Learn More
              </button>

              {/* Benefits List */}
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <article
                    key={index}
                    className={`flex items-start gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out border ${
                      activeIndex === index
                        ? "border-blue-500 bg-blue-50"
                        : "border-transparent hover:border-gray-200 hover:bg-gray-50"
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    {/* Icon */}
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        activeIndex === index
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {benefit.icon}
                    </div>

                    {/* Text */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
