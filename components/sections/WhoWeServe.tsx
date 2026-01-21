"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

const WhoWeServe = () => {
  const services = [
    {
      number: "01",
      title: "Commercial & Industrial",
      description:
        "Custom solar solutions for large businesses with zero upfront costs. Perfect for warehouses, factories, and office buildings.",
    },
    {
      number: "02",
      title: "Residential",
      description:
        "Smart solar systems for homes and small businesses. Easy installation with immediate savings.",
    },
    {
      number: "03",
      title: "Agricultural & Farming",
      description:
        "Solar-powered solutions for farms and agricultural operations. Reduce operational costs while powering irrigation and equipment.",
    },
    {
      number: "04",
      title: "Government & Municipal",
      description:
        "Sustainable energy solutions for public buildings, street lighting, and community infrastructure with long-term cost savings.",
    },
    {
      number: "05",
      title: "Educational Institutions",
      description:
        "Clean energy systems for schools, colleges, and universities. Lower energy costs while teaching sustainability.",
    },
    {
      number: "06",
      title: "Healthcare Facilities",
      description:
        "Reliable solar power for hospitals and clinics. Ensure uninterrupted energy supply with backup storage solutions.",
    },
  ];

  return (
    <section id="who-we-serve" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Side - Heading and CTA (Sticky) */}
          <div className="lg:col-span-4">
            <ScrollReveal direction="up" delay={0}>
              <div className="lg:sticky lg:top-24">
                {/* Section Label */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-4 h-0.5 bg-blue-500"></span>
                  <span className="text-sm text-gray-600">Who We Help</span>
                </div>

                {/* Main Heading */}
                <h2 className="text-4xl md:text-5xl font-medium text-gray-900 leading-tight mb-6">
                  Save Money with
                  <br />
                  Clean Solar Energy
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-8 max-w-md">
                  Whether you&apos;re a business owner or homeowner, solar
                  energy can cut your electricity bills significantly.
                </p>

                {/* CTA Button */}
                <button className="bg-blue-500 hover:bg-gray-900 text-white px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out">
                  Get Free Quote
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side - Service Cards in 2-column grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <ScrollReveal
                  key={index}
                  direction="up"
                  delay={0.1 + index * 0.1}
                >
                  <article className="p-6 bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 h-full">
                    {/* Number and Title */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded">
                        {service.number}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServe;
