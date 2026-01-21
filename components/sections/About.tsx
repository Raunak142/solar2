"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

const About = () => {
  const partners = [
    { name: "SolarTech", icon: "☀️", style: "font-bold tracking-tight" },
    { name: "GreenWave", icon: "🌿", style: "font-semibold italic" },
    { name: "EcoEnergy", icon: "⚡", style: "font-bold tracking-wide" },
    { name: "SunPower", icon: "🔆", style: "font-semibold" },
    { name: "CleanGrid", icon: "🔋", style: "font-bold tracking-tight" },
    { name: "BrightFuture", icon: "✨", style: "font-medium italic" },
    { name: "PowerHouse", icon: "🏠", style: "font-bold" },
    { name: "NexGen Solar", icon: "🌞", style: "font-semibold tracking-wide" },
  ];

  return (
    <>
      {/* About Section with Video Background */}
      <section id="about" className="relative min-h-[80vh] overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/WhatsApp Video 2026-01-21 at 4.43.37 PM.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 min-h-[80vh] flex flex-col justify-between px-8 lg:px-16 xl:px-24 py-12">
          {/* Top Content - Heading */}
          <ScrollReveal direction="down" delay={0.1}>
            <div>
              {/* Section Label */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-4 h-0.5 bg-white"></span>
                <span className="text-sm text-white">About Us</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight italic max-w-2xl">
                Making Clean Energy
                <br />
                Available to Everyone
              </h2>
            </div>
          </ScrollReveal>

          {/* Bottom Content - Glass Box */}
          <div className="flex justify-end mt-12 lg:mt-0">
            <ScrollReveal direction="up" delay={0.3}>
              <div className="relative overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 p-8 md:p-10 max-w-lg rounded-2xl shadow-2xl skew-y-0 hover:bg-white/15 transition-colors duration-500">
                {/* Decorative sheen */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/30 blur-3xl rounded-full pointer-events-none"></div>

                <p className="relative text-white/90 text-base leading-relaxed mb-6 font-light">
                  At Energy Max, we&apos;re on a mission to transform how people
                  think about electricity. We believe clean, affordable solar
                  energy should be accessible to every home and business, not
                  just those who can afford huge upfront costs.
                </p>
                <p className="relative text-white/90 text-base leading-relaxed font-light">
                  That&apos;s why we&apos;ve developed flexible financing
                  options that let you start saving from day one. Our goal is
                  simple: help you reduce your energy bills while making a
                  positive impact on the planet.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-12 bg-white overflow-hidden">
        <div className="flex items-center px-8 lg:px-16 xl:px-24">
          {/* Left Text */}
          <div className="flex items-center gap-6 shrink-0">
            <p className="text-gray-900 text-sm font-medium whitespace-nowrap">
              100+ Businesses Choose
              <br />
              Our Solar Solutions
            </p>
            <div className="w-px h-12 bg-gray-300"></div>
          </div>

          {/* Marquee Container */}
          <div className="relative flex-1 overflow-hidden">
            {/* Left Fade/Blur */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10"></div>

            {/* Right Fade/Blur */}
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10"></div>

            {/* Scrolling Logos */}
            <div className="flex animate-marquee">
              {/* First set of logos */}
              {partners.map((partner, index) => (
                <div
                  key={`first-${index}`}
                  className="flex items-center justify-center gap-2 px-10 min-w-[180px]"
                >
                  <span className="text-2xl">{partner.icon}</span>
                  <span
                    className={`text-xl text-gray-700 whitespace-nowrap ${partner.style}`}
                  >
                    {partner.name}
                  </span>
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {partners.map((partner, index) => (
                <div
                  key={`second-${index}`}
                  className="flex items-center justify-center gap-2 px-10 min-w-[180px]"
                >
                  <span className="text-2xl">{partner.icon}</span>
                  <span
                    className={`text-xl text-gray-700 whitespace-nowrap ${partner.style}`}
                  >
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
