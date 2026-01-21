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
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      title: "Financial Savings",
      description:
        "Cut your electricity bills by up to 70%. Start saving from day one with zero upfront investment options.",
      image: "/Gemini_Generated_Image_r4dgz3r4dgz3r4dg.png",
      position: "object-center",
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
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M7 12h10M12 7v10" />
        </svg>
      ),
      title: "Positive Environmental Impact",
      description:
        "Reduce your carbon footprint significantly. Each solar panel prevents tons of CO2 emissions annually.",
      image: "/Benifits 2.png",
      position: "object-top",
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
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: "Energy Independence",
      description:
        "Break free from rising utility costs. Generate your own clean power and gain control over your energy future.",
      image: "/benifits 3.png",
      position: "object-center",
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
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9,22 9,12 15,12 15,22" />
        </svg>
      ),
      title: "Increased Property Value",
      description:
        "Homes with solar panels sell faster and at higher prices. Solar is an investment that pays for itself.",
      image: "/Benifits4.png",
      position: "object-top",
    },
  ];

  return (
    <section id="benefits" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side - Image */}
          <ScrollReveal direction="left" delay={0}>
            <div className="relative overflow-hidden rounded-2xl h-full aspect-4/5">
              {benefits.map((benefit, index) => (
                <img
                  key={index}
                  src={benefit.image}
                  alt={benefit.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${benefit.position} ${
                    activeIndex === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  }`}
                />
              ))}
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
