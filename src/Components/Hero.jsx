import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-neutral-950 text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center px-6">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >
          <p className="uppercase tracking-[8px] text-yellow-500 mb-3">
            New Collection
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Luxury Fashion
            <br />
            For Modern Life
          </h1>

          <p className="text-gray-300 mt-6 text-lg max-w-lg">
            Discover premium clothing crafted with elegance,
            comfort and timeless style.
          </p>

          <div className="mt-8 flex gap-4">

            <Link
              to="/products"
              className="bg-yellow-500 hover:bg-yellow-400 transition px-8 py-4 rounded-full font-semibold text-black"
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
            >
              Explore
            </Link>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900"
            alt="Fashion"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;