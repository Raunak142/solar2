"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const Blog = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const posts = [
    {
      title: "Solar Maintenance Made Easy: A Homeowner's Guide",
      category: "Tips",
      date: "Sep 23, 2025",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Energy Max Expands to Three New Cities",
      category: "News",
      date: "Aug 12, 2025",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "5 Ways to Maximize Your Solar Savings",
      category: "Tips",
      date: "Aug 5, 2025",
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Understanding Solar Panel Efficiency in 2025",
      category: "Education",
      date: "Jul 28, 2025",
      image:
        "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Government Incentives for Solar Installation",
      category: "Finance",
      date: "Jul 15, 2025",
      image:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "The Future of Renewable Energy Storage",
      category: "Technology",
      date: "Jul 2, 2025",
      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop",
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
                {/* Image */}
                <div className="relative overflow-hidden mb-6">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full aspect-4/3 object-cover transition-all duration-300 group-hover:opacity-80 group-hover:scale-105"
                  />
                </div>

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
                  <span className="absolute bottom-0 left-0 h-0.5 bg-blue-500 w-0 group-hover:w-full transition-all duration-500 ease-out"></span>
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
