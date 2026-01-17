import { style } from "framer-motion/client";
import { useState } from "react";
import { Link ,useLocation } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
    const location = useLocation();
  const isHome = location.pathname === "/home";
  const [pressed, setPressed] = useState(false);

  const routes = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Pages", path: "/pages" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="bg-white text-black">
      <nav className="max-w-9xl mt-3 py-4 flex justify-between items-center">
       <Link to="/home">
      <h1
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onMouseLeave={() => setPressed(false)}
        className={`italic font-medium text-3xl ml-6 transition-all duration-150
          ${pressed ? "scale-95" : "scale-100"}
          ${isHome&&pressed ? "underline underline-offset-4" : ""}`}
      >
        Artcraft
      </h1>
    </Link>

        <ol className="hidden md:flex gap-2 bg-white rounded-lg p-2">
          {routes.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className="px-3 py-1 rounded-md hover:bg-[#9eeb47] cursor-pointer transition"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ol>

       <Link
  to="/"
  className="hidden md:flex gap-1 rounded-full border px-6 py-2 font-bold
    text-[#333] hover:bg-green-500  transition-all duration-300 ease-out hover:text-white mr-6
"
>
  Contact us <span>↗</span>
</Link>


        <button className="md:hidden text-3xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </nav>

      {open && (
        <ol className="md:hidden bg-white px-6 py-4 space-y-3 shadow-md">
          {routes.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="hover:text-[#9eeb47] block"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default Navbar;
