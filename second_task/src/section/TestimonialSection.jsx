import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Jack Wilson",
    role: "Assistant management",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Jessica Ren",
    role: "Marketing specialist",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Henry Adams",
    role: "Graphic designer",
    text: "It is a long established fact that a reader will be distracted.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Sophia Lee",
    role: "UI Designer",
    text: "Good design is obvious. Great design is transparent.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const CARD_WIDTH = 420; // px (stable center math)

  return (
    <section className="py-20 bg-white overflow-hidden">
      {/* TITLE */}
      <div className="text-center mb-12">
        <span className="px-4 py-2 border rounded-full text-sm">
          ● Testimonial
        </span>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden overflow-hidden w-full">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {testimonials.map((item, i) => (
            <div key={i} className="min-w-full flex justify-center px-5">
              {/* CARD */}
              <div className="w-full max-w-sm p-8 rounded-3xl border bg-white shadow-lg text-left">
                {/* AUTHOR */}
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-black/60">{item.role}</p>
                  </div>
                </div>

                {/* QUOTE */}
                <span className="text-5xl font-bold leading-none">“</span>
                <p className="mt-4 text-black/80">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DESKTOP ================= */}
      <div className="hidden md:block relative w-screen overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(calc(50vw - ${CARD_WIDTH / 2}px - ${
              active * CARD_WIDTH
            }px))`,
          }}
        >
          {testimonials.map((item, i) => {
            const isCenter = i === active;

            return (
              <div
                key={i}
                className={`shrink-0 px-4 transition-all duration-500
                  ${
                    isCenter
                      ? "scale-105 opacity-100 z-10"
                      : "scale-95 opacity-40 blur-sm"
                  }`}
                style={{ width: CARD_WIDTH }}
              >
                <div className="p-10 rounded-2xl border bg-white shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={item.avatar} className="w-14 h-14 rounded-full" />
                    <div>
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-sm text-black/60">{item.role}</p>
                    </div>
                  </div>
                  <span className="text-5xl font-bold">“</span>
                  <p className="mt-4">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AVATAR NAV */}
      <div className="flex justify-center gap-4 mt-12">
        {testimonials.map((item, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`w-14 h-14 rounded-full overflow-hidden border transition-all
              ${
                active === i
                  ? "scale-110 border-black opacity-100"
                  : "opacity-40"
              }`}
          >
            <img src={item.avatar} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}
