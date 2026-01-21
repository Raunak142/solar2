"use client";

import { useState, useEffect, useCallback } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reviews = [
    {
      logo: "Gretta",
      company: "Gretta",
      type: "Manufacturing Plant",
      review:
        "Reduced our energy costs by 60% in the first year. The installation was seamless and the team was incredibly professional.",
      image:
        "/review1.png",
      position: "object-center",
    },
    {
      logo: "Career",
      company: "Career",
      type: "Shopping Center",
      review:
        "Achieved energy independence with 2 MW of solar panels. Now generating more clean energy than they use.",
      image:
        "/review2.png",
      position: "object-top",
    },
    {
      logo: "Chema",
      company: "Chema",
      type: "Office Complex",
      review:
        "Our sustainability goals are now a reality. Solar power has transformed how we think about energy consumption.",
      image:
        "/review3.png",
      position: "object-bottom",
    },
    {
      logo: "ALL RENO",
      company: "ALL RENO",
      type: "Warehouse Facility",
      review:
        "The ROI exceeded our expectations. We're now saving thousands monthly while reducing our carbon footprint.",
      image:
        "/review4.png",
      position: "object-bottom",
    },
  ];

  // Auto-rotation logic
  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="mb-12">
            {/* Section Label */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-4 h-0.5 bg-blue-500"></span>
              <span className="text-sm text-gray-600">Customer Wins</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl font-medium text-gray-900 leading-tight mb-4">
              Solar Success Stories
            </h2>

            {/* Description */}
            <p className="text-gray-600 max-w-md">
              Companies in every industry are discovering the benefits of clean,
              affordable solar energy.
            </p>
          </div>
        </ScrollReveal>

        {/* Image and Review Card */}
        <div className="relative mb-12">
          {/* Background Image */}
          <div className="relative w-full h-[450px] lg:h-[550px] overflow-hidden rounded-2xl">
            {reviews.map((review, index) => (
              <img
                key={index}
                src={review.image}
                alt={review.company}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${review.position} ${
                  activeIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Review Card Overlay */}
          <div className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8 bg-white/95 backdrop-blur-sm p-5 lg:p-6 max-w-xs lg:max-w-sm rounded-xl shadow-xl">
            {/* Blue Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 rounded-t-xl"></div>

            {/* Logo */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {reviews[activeIndex].logo.charAt(0)}
                </span>
              </div>
              <span className="font-semibold text-gray-900 text-sm">
                {reviews[activeIndex].company}
              </span>
            </div>

            {/* Type */}
            <p className="text-xs text-gray-500 mb-2">
              {reviews[activeIndex].type}
            </p>

            {/* Review Text */}
            <p className="text-gray-800 text-sm leading-relaxed">
              {reviews[activeIndex].review}
            </p>
          </div>
        </div>

        {/* Logo Tabs */}
        <div className="flex items-center justify-center gap-8 lg:gap-16">
          {reviews.map((review, index) => (
            <button
              key={index}
              onMouseEnter={() => {
                setIsPaused(true);
                setActiveIndex(index);
              }}
              onMouseLeave={() => setIsPaused(false)}
              className={`relative pb-4 text-lg font-medium transition-all duration-300 ${
                activeIndex === index ? "text-gray-900" : "text-gray-400"
              }`}
            >
              {/* Logo/Icon for some */}
              <span className="flex items-center gap-2">
                {index === 1 && (
                  <span className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center">
                    <span className="text-white text-xs">C</span>
                  </span>
                )}
                {index === 3 && <span className="text-lg">↗</span>}
                {review.logo}
              </span>

              {/* Active Indicator Line */}
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 transition-transform duration-300 origin-left ${
                  activeIndex === index ? "scale-x-100" : "scale-x-0"
                }`}
              ></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
