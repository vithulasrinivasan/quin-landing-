import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-4">
      <h1 className="text-xl font-bold tracking-wide">QUIN</h1>

      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        {["About Quin", "Solutions", "Why Choose Quin", "FAQ", "Blog"].map(
          (item) => (
            <li
              key={item}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {item}
            </li>
          )
        )}
      </ul>

      <div className="flex items-center gap-4">
        <button className="text-sm text-gray-300 hidden md:block">EN ▾</button>
        <button className="bg-gradient-to-r from-[#c88bff] to-[#8e5cff] text-sm px-4 py-2 rounded-lg hover:opacity-90 transition">
          Join Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
