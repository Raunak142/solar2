"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

// VideoCard component for hover-to-play functionality
const VideoCard = ({ video, title }: { video: string; title: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl mb-6"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="w-full aspect-4/3 object-cover transition-all duration-300 hover:scale-105"
      >
        <source src={video} type="video/mp4" />
      </video>
      {/* Play icon overlay - shows when paused */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`}
      >
        <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
          <svg
            className="w-6 h-6 text-gray-900 ml-1"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const posts = [
    {
      title: "Solar Maintenance Made Easy: A Homeowner's Guide",
      category: "Tips",
      date: "Jan 18, 2026",
      video: "/blog1.mp4",
      type: "video",
    },
    {
      title: "Energy Max Expands to Three New Cities",
      category: "News",
      date: "Jan 12, 2026",
      video: "/blog2.mp4",
      type: "video",
    },
    {
      title: "5 Ways to Maximize Your Solar Savings",
      category: "Tips",
      date: "Jan 5, 2026",
      video: "/blog3.mp4",
      type: "video",
    },
    {
      title: "Understanding Solar Panel Efficiency in 2025",
      category: "Education",
      date: "Dec 28, 2025",
      video: "/blog1.mp4",
      type: "video",
    },
    {
      title: "Government Incentives for Solar Installation",
      category: "Finance",
      date: "Dec 15, 2025",
      video: "/blog2.mp4",
      type: "video",
    },
    {
      title: "The Future of Renewable Energy Storage",
      category: "Technology",
      date: "Dec 2, 2025",
      video: "/blog3.mp4",
      type: "video",
    },
  ];

  const visiblePosts = isExpanded ? posts : posts.slice(0, 3);

  return (
    <section id="blog" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
            {/* Left - Heading */}
            <div>
              {/* Section Label */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-4 h-0.5 bg-blue-500"></span>
                <span className="text-sm text-gray-600">Resources</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl font-medium text-gray-900 leading-tight">
                Solar Tips, News &
                <br />
                Expert Insights
              </h2>
            </div>

            {/* Right - Description and Button */}
            <div className="mt-6 lg:mt-0 lg:max-w-sm lg:text-right">
              <p className="text-gray-600 mb-6">
                Get the inside scoop on solar energy trends, company news, and
                practical tips from our team.
              </p>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="bg-blue-500 hover:bg-gray-900 text-white px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out"
              >
                {isExpanded ? "View Less" : "View All"}
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Blog Posts Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {visiblePosts.map((post, index) => (
              <motion.article
                key={post.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group cursor-pointer flex flex-col h-full"
              >
                {/* Video Card */}
                <VideoCard video={post.video} title={post.title} />

                {/* Title - flex-grow to push meta to bottom */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-tight flex-grow">
                  {post.title}
                </h3>

                {/* Meta with animated border - always at bottom */}
                <div className="relative pb-4 mt-auto">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{post.category}</span>
                    <span className="w-px h-4 bg-gray-300"></span>
                    <span>{post.date}</span>
                  </div>

                  {/* Animated bottom border */}
                  <span className="absolute bottom-0 left-0 h-0.5 bg-gray-200 w-full"></span>
                  <span className="absolute bottom-0 left-0 h-1 bg-blue-500 w-0 group-hover:w-full transition-all duration-700 ease-out"></span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
