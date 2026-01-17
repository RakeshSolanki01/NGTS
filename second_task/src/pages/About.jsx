import React, { useState } from "react";

const faqs = [
  {
    title: "What's our mission?",
    content:
      "Our mission is to create meaningful digital experiences that help brands grow, connect, and lead in their industry.",
  },
  {
    title: "Why you can trust this place?",
    content:
      "We combine strategy, design, and technology with a people-first mindset to deliver reliable, scalable solutions.",
  },
  {
    title: "Our culture & our studio",
    content:
      "We believe in creativity, collaboration, and continuous learning. Our studio is built for innovation and impact.",
  },
];

function About() {
  const [active, setActive] = useState(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 bg-linear-to-b from-white to-red-100">
      {/* TOP INTRO */}
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          About us
        </span>

        <h1 className="font-medium text-4xl sm:text-5xl md:text-7xl lg:text-[90px] leading-tight">
          Who we are
        </h1>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid lg:grid-cols-2 gap-16 items-center  ">
        {/* IMAGE */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620"
            alt="About us"
            className="rounded-3xl w-full h-full object-cover shadow-lg"
          />
        </div>

        {/* TEXT + ACCORDION */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Who we are
          </span>

          <h2 className="text-3xl md:text-5xl lg:text-[60px] font-medium leading-tight mb-10">
            The creative force behind your digital success
          </h2>

          <div className="border-t">
            {faqs.map((item, index) => {
              const isOpen = active === index;

              return (
                <div key={index} className="border-b">
                  <button
                    onClick={() => setActive(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex justify-between items-center py-6 text-left cursor-pointer"
                  >
                    <span className="text-lg font-medium">
                      {item.title}
                    </span>
                    <span
                      className={`text-2xl transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "max-h-60 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="pb-6 text-gray-600 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
