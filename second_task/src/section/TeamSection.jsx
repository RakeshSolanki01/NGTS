import { useState } from "react";

const team = [
  {
    name: "Nina King",
    role: "Graphic designer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Chris Evans",
    role: "Product designer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Adams",
    role: "Data analyst",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "David Green",
    role: "UX researcher",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Lisa White",
    role: "Content writer",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    name: "Tom Brown",
    role: "QA engineer",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
];

const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

export default function TeamSection() {
  const [hovered, setHovered] = useState(null);
  const rows = chunkArray(team, 2);

  return (
    <section className="px-6 md:px-16 py-20 bg-white">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-14">
        <div>
          <span className="px-4 py-2 border rounded-full text-sm">
            ● Our team
          </span>
          <h2 className="text-4xl md:text-5xl font-medium mt-6">
            Meet our creative minds
          </h2>
        </div>

        {/* Button below heading on mobile */}
        <button className="self-start md:self-auto hidden md:flex items-center gap-2 px-6 py-3 border rounded-full">
          View team ↗
        </button>
      </div>

      {/* TEAM GRID */}
      <div className="border-t">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-1 md:grid-cols-2 border-b"
          >
            {row.map((member, colIndex) => {
              const id = `${rowIndex}-${colIndex}`;
              const isActive = hovered === id;

              return (
                <div
                  key={id}
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(null)}
                  className="relative flex items-center py-8 px-6"
                >
                  {/* MEMBER INFO */}
                  <div
                    className={`flex items-center gap-6 transition-all duration-300
    ${isActive ? "blur-sm opacity-50" : "blur-0 opacity-100"}
  `}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />

                    <div className="flex items-center gap-4">
                      <h4 className="text-xl font-medium">{member.name}</h4>
                      <span className="px-4 py-1 border rounded-full text-sm text-black/70">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  {/* HOVER BUTTON — DESKTOP ONLY */}
                  {/* VIEW BUTTON — DESKTOP ONLY */}
                  {isActive && (
                    <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 z-30">
                      <button className="px-6 py-2 rounded-full bg-black text-white text-sm shadow-lg transition hover:scale-105">
                        View details ↗
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
