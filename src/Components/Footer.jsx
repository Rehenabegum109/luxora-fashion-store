import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            LUX<span className="text-yellow-500">ORA</span>
          </h2>

          <p className="mt-4 text-sm leading-7">
            Discover premium fashion designed for modern lifestyles.
            Timeless collections, elegant style, and quality you can trust.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaXTwitter />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Shop
          </h3>

          <ul className="space-y-3">
            <li>
              <Link to="/products" className="hover:text-yellow-500">
                New Arrivals
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-yellow-500">
                Best Sellers
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-yellow-500">
                Men's Fashion
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-yellow-500">
                Women's Fashion
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Support
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-yellow-500">
                Contact Us
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-yellow-500">
                FAQ
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-yellow-500">
                Shipping Policy
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-yellow-500">
                Return Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Newsletter
          </h3>

          <p className="text-sm mb-4">
            Subscribe to get exclusive offers and updates.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-l-lg outline-none text-black bg-white"
            />

            <button className="bg-yellow-500 text-black px-5 rounded-r-lg font-semibold hover:bg-yellow-400 transition">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} LUXORA. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-500">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-yellow-500">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;