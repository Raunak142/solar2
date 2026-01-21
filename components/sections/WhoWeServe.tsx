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
  ];

  return (
    <section id="who-we-serve" className="py-20 lg:py-28 bg-white">
      <div className="px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Side - Heading and CTA */}
          <ScrollReveal direction="up" delay={0}>
            <div>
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
                Whether you&apos;re a business owner or homeowner, solar energy
                can cut your electricity bills significantly.
              </p>

              {/* CTA Button */}
              <button className="bg-blue-500 hover:bg-gray-900 text-white px-6 py-3 rounded text-sm font-medium transition-all duration-300 ease-in-out">
                Get Free Quote
              </button>
            </div>
          </ScrollReveal>

          {/* Right Side - Service Cards */}
          <div className="space-y-8">
            {services.map((service, index) => (
              <ScrollReveal
                key={index}
                direction="up"
                delay={0.2 + index * 0.15}
              >
                <article className="pb-8 border-b border-gray-200 last:border-b-0">
                  {/* Number and Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded">
                      {service.number}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">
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
    </section>
  );
};

export default WhoWeServe;
