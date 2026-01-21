"use client";

const Footer = () => {
  const galleryImages = [
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=600&auto=format&fit=crop",
  ];

  return (
    <footer className="bg-stone-100 relative  -mt-8 lg:-mt-8">
      {/* Image Gallery Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 w-full h-48 md:h-64 overflow-hidden">
        {galleryImages.map((img, index) => (
          <div key={index} className="relative w-full h-full overflow-hidden">
            <img
              src={img}
              alt={`Gallery image ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        ))}
      </div>

      {/* Main Footer Content */}
      <div className="px-8 lg:px-16 xl:px-24 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Brand Info */}
          <div className="max-w-md">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex flex-col gap-1 w-8">
                <span
              className="text-2xl font-bold w-full text-blue-600 rounded-ful"
            >
              ☰
            </span>
                
              </div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">
                Energy Max
              </span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-12">
              Stand out with Energy Max — a stunning, premium website template
              designed for solar and renewable energy consultants.
            </p>

         
          </div>

          {/* Right Column - Navigation & Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Navigation Links */}
            <div>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                  >
                    Solutions
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                  >
                    Resources
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                  >
                    404
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-gray-900 font-medium mb-1">
                  Green Energy
                </p>
                <p className="text-gray-600">Dehradun,Uttarakhand</p>
              </div>

              <div>
                <a
                  href="mailto:hello@energymax.com"
                  className="block text-gray-900 font-medium hover:text-blue-600 transition-colors mb-1"
                >
                 raunakgodiyal@gmail.com
                </a>
                <a
                  href="tel:+91 6397918789"
                  className="block text-gray-600 underline hover:text-blue-600 transition-colors"
                >
                  +91 6397918789
                </a>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 items-center">
                <a
                  href="#"
                  className="text-gray-900 hover:text-blue-600 transition-colors text-xl"
                >
                  <span className="font-bold text-lg">✕</span>
                </a>
                <a
                  href="#"
                  className="text-gray-900 hover:text-blue-600 transition-colors"
                >
                  {/* LinkedIn Icon SVG */}
                  <svg
                    className="w-5 h-5 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-900 hover:text-blue-600 transition-colors"
                >
                  {/* YouTube Icon SVG */}
                  <svg
                    className="w-6 h-6 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

     
      </div>
    </footer>
  );
};

export default Footer;
