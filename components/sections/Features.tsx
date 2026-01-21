"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

const Features = () => {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17" />
        </svg>
      ),
      title: "High Efficiency",
      description:
        "Deploying solar solutions to cut emissions, reduce grid dependence, and power freight.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 8h16M4 12h16M4 16h16" />
          <path d="M8 4l-4 4 4 4M16 12l4 4-4 4" />
        </svg>
      ),
      title: "Solar Storage",
      description:
        "Advising on-site and off-site energy integration to help operations transition to Zero Emissions.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M12 12v4M8 20h8" />
          <circle cx="8" cy="16" r="1" />
          <circle cx="16" cy="16" r="1" />
        </svg>
      ),
      title: "Smart Analytics",
      description:
        "Harnessing sensor data and analytics to optimize flow and predict disruptions across networks.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M6 10h.01M10 10h.01M14 10h.01" />
          <path d="M6 14h12" />
        </svg>
      ),
      title: "Always-On",
      description:
        "Ensuring uptime with smart monitoring, remote diagnostics, and connectivity strategies.",
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 bg-stone-100">
      <div className="px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-gray-900 leading-tight">
              Partner with us to solve your most complex operational challenges.
            </h2>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={index} direction="up" delay={0.1 + index * 0.1}>
              <article className="text-left bg-white border border-gray-200 rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 h-full">
                {/* Icon Box */}
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
