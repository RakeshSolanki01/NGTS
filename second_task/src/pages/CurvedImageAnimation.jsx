import { useEffect, useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
  "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
];

const positions = [
  { x: 240, y: 0, scale: 1, z: 30 },
  { x: 120, y: 40, scale: 0.75, z: 20 },
  { x: 0, y: 80, scale: 0.55, z: 10 },
  { x: -120, y: 40, scale: 0.75, z: 20 },
  { x: -240, y: 0, scale: 1, z: 30 },
];

export default function CurvedImageCarousel() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 1) % images.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className=" relative h-125 w-full overflow-hidden flex items-center justify-center
                    bg-linear-to-br from-indigo-50 via-sky-100 to-purple-50">

      {/* 🔵 Floating Blur Blob - Left */}
      <div className="absolute -left-20 top-20 h-82 w-82 rounded-full bg-indigo-300/30 blur-3xl" />

      {/* 🟣 Floating Blur Blob - Right */}
      <div className="absolute -right-20 bottom-20 h-82 w-82 rounded-full bg-purple-300/30 blur-3xl" />

      {/* ✨ Curved Glow Behind Images */}
      <div className="absolute bottom-24 h-40 w-150 rounded-full bg-linear-to-r 
                      from-transparent via-indigo-300/40 to-transparent blur-2xl" />

      {/* 🖼️ Images */}
      {images.map((src, i) => {
        const pos = positions[(i + offset) % positions.length];
        return (
          <img
            key={i}
            src={src}
            alt={`slide-${i}`}
            className="absolute rounded-2xl shadow-2xl transition-all duration-1000 ease-in-out "
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
              zIndex: pos.z,
              width: "320px",
              height: "200px",
              objectFit: "cover",
            }}
          />
        );
      })}
    </div>
  );
}
