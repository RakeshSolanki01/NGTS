import { useState } from "react";
import { Link } from "react-router-dom";

const LetsTalkButton = () => {
  const [pos, setPos] = useState({ x: "50%", y: "50%" });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPos({
      x: `${x}px`,
      y: `${y}px`,
    });
  };

  return (
    <Link
      to="/contact"
      onMouseMove={handleMove}
      className="
        relative flex items-center justify-center
        w-36 h-36 rounded-full
        bg-[#b8f45a] text-black font-medium
        overflow-hidden group
      "
    >
      {/* DARK BLOB */}
      <span
        className="
          absolute
          w-20 h-20                 /* 1/4 size */
          bg-black/70
          rounded-full
          blur-xl
          opacity-0
          scale-75
          transition-all duration-300 ease-out
          group-hover:opacity-100
          group-hover:scale-100
        "
        style={{
          left: pos.x,
          top: pos.y,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* TEXT */}
      <span className="relative z-10 text-center leading-tight">
        Let’s talk <br /> ↗
      </span>
    </Link>
  );
};

export default LetsTalkButton;
