import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiShoppingBag, FiMenu, FiX, FiSearch } from "react-icons/fi";
import { GiClothes } from "react-icons/gi";
import { useCart } from "../Context/CartContext";
import { FaShoppingBag } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
const { cart } = useCart();
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-500 font-semibold"
      : "hover:text-yellow-500 transition";

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">


<Link to="/" className="flex items-center gap-2">
  <GiClothes className="text-4xl text-yellow-500" />

  <div>
    <h1 className="text-2xl font-bold tracking-wider">
      LUXORA
    </h1>

    <p className="text-[10px] uppercase tracking-[3px] text-gray-500">
      Fashion Store
    </p>
  </div>
</Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" className={navLinkClass}>
              Cart
            </NavLink>
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <button className="hidden md:block hover:text-yellow-500 transition">
            <FiSearch size={22} />
          </button>

       <Link to="/cart" className="relative">
  <FaShoppingBag className="text-2xl" />

  {cart.length > 0 && (
    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
      {cart.length}
    </span>
  )}
</Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t bg-white">
          <ul className="flex flex-col p-6 gap-5 text-lg">
            <NavLink
              to="/"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Products
            </NavLink>

            <NavLink
              to="/cart"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Cart
            </NavLink>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;