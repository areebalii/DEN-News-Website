import { Link } from "react-router-dom";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { NewsContext } from "../context/NewsContext";
import { useContext, useState } from "react";

const NavBar = () => {
  const { searchQuery, setSearchQuery, category, setCategory } =
    useContext(NewsContext);
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    "general",
    "business",
    "sports",
    "technology",
    "health",
    "science",
    "entertainment",
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-blue-600 tracking-wide"
        >
          News<span className="text-gray-800">Hub</span>
        </Link>

        {/* Hamburger menu button - Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Menu (Desktop) */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`cursor-pointer capitalize ${
                cat === category && "text-blue-600"
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>

        {/* Search box (Desktop only) */}
        <div className="relative w-48 md:w-64 hidden md:block">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <FiSearch
            className="absolute left-3 top-2.5 text-gray-500"
            size={18}
          />
        </div>
      </div>

      {/* Mobile Dropdown Menu with Transition */}
      <div
        className={`md:hidden bg-white shadow-md border-t border-gray-200 transform transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-4 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-4 p-4 text-gray-700 font-medium">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`cursor-pointer capitalize ${
                cat === category && "text-blue-600"
              }`}
              onClick={() => {
                setCategory(cat);
                setIsOpen(false); // close after selecting
              }}
            >
              {cat}
            </li>
          ))}

          {/* Search Box (Mobile) */}
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <FiSearch
              className="absolute left-3 top-2.5 text-gray-500"
              size={18}
            />
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
