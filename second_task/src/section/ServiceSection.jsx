const services = [
  {
    id: 1,
    title: "Branding & design",
    icon: "⭐",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=600&q=80",
    points: [
      "Social media marketing",
      "PPC & Google Ads",
      "Email marketing",
      "Content marketing",
    ],
  },
  {
    id: 2,
    title: "Web development",
    icon: "💻",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    points: [
      "Frontend development",
      "Backend APIs",
      "SEO optimization",
      "Performance tuning",
    ],
  },
  {
    id: 3,
    title: "Digital marketing",
    icon: "📈",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=600&q=80",
    points: [
      "Content marketing",
      "Social media marketing",
      "SEO",
      "Email marketing",
    ],
  },
];

import { useState, useRef } from "react";

const ServicesSection = () => {
  const [hovered, setHovered] = useState(2);
  const [pos, setPos] = useState({ x: 0 });
  const rowRef = useRef(null);

  const handleMouseMove = (e) => {
    const row = e.currentTarget;
    const rect = row.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    

    const imageWidth = 220;
    const imageHeight = 140;
    const offset = 40;
    const overflow = 10;

    // Horizontal clamp (inside row)
    const x = Math.min(rect.width - imageWidth, Math.max(0, mouseX + offset));

    // Vertical clamp (allow ±10px overflow)
 
    setPos({ x });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* HEADER */}
      <div className="flex justify-between items-center  mb-12">
        <span className="px-4 py-2 border rounded-full text-sm">
          ● Our services
        </span>
        <p className="max-w-xl text-left    text-black/70 leading-relaxed">
          We provide innovative, high-quality digital solutions that help <br />
          businesses stand out, engage, and grow.
        </p>
      </div>
      <div className="border-t">
        {services.map((service, index) => {
          const isActive = hovered === service.id;

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(2)}
              onMouseMove={handleMouseMove}
              className={`relative border-b py-12 transition-colors duration-300
          ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
              {/* IMAGE FOLLOW – DESKTOP ONLY */}
              {isActive && (
               <div className="hidden md:block absolute left-100 top-1/2 -translate-y-1/2 -translate-x-[110%]    border rounded-xl shadow-xl z-50 transition-all duration-100"
                  style={{
                    left: `${pos.x}px`,
                 
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-65 h-45 object-cover rounded-xl shadow-xl"
                  />
                </div>
              )}

              {/* ROW CONTENT */}
              <div
                className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-300
  ${isActive ? "md:blur-0 md:opacity-100" : "md:blur-sm md:opacity-40"}`}
              >
                {/* LEFT */}
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{service.icon}</span>
                  <h3
                    className={`text-3xl font-semibold relative inline-block cursor-pointer
    after:content-[''] after:absolute after:left-0 after:-bottom-1
    after:h-0.5 after:bg-black after:transition-all after:duration-300
    ${isActive ? "after:w-full" : "after:w-0"}`}
                  >
                    {service.title}
                  </h3>
                </div>

                {/* CENTER EMPTY */}
                <div />

                {/* POINTS – DESKTOP ONLY */}
                <ul className="hidden md:grid grid-cols-2 gap-x-6 gap-y-2">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-black/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
