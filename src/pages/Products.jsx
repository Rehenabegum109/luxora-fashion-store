
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import products from "../Data/Products";
import ProductCard from "../Components/ProductCard";


const categories = [
  "All",
  "Panjabi",
  "Saree",
  "Kurti",
  "Shirt",
  "T-Shirt",
  "Hoodie",
  "Accessories",
];

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Products | LUXORA";

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    if (search) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    switch (sort) {
      case "low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return data;
  }, [search, category, sort]);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12 animate-pulse">
          <div className="w-72 h-10 bg-gray-300 rounded mx-auto mb-4"></div>
          <div className="w-96 h-5 bg-gray-200 rounded mx-auto"></div>
        </div>

        <div className="flex justify-between gap-4 mb-10 flex-wrap">

          <div className="w-80 h-12 bg-gray-300 rounded-lg animate-pulse"></div>

          <div className="flex gap-3">
            {[1,2,3,4].map((item)=>(
              <div
                key={item}
                className="w-20 h-10 rounded-full bg-gray-300 animate-pulse"
              />
            ))}
          </div>

          <div className="w-44 h-12 bg-gray-300 rounded-lg animate-pulse"></div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[1,2,3,4,5,6,7,8].map((item)=>(
            <div
              key={item}
              className="bg-white rounded-2xl shadow overflow-hidden"
            >
              <div className="h-72 bg-gray-300 animate-pulse"></div>

              <div className="p-5">

                <div className="h-5 bg-gray-300 rounded mb-4"></div>

                <div className="h-4 w-2/3 bg-gray-200 rounded mb-4"></div>

                <div className="h-6 w-1/3 bg-gray-300 rounded"></div>

              </div>
            </div>
          ))}

        </div>

      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
        className="text-center mb-10"
      >
        <h1 className="text-5xl font-bold">
          Our Collection
        </h1>

        <p className="text-gray-500 mt-4">
          Discover premium fashion for every occasion.
        </p>
      </motion.div>

         {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between mb-10">

        <input
          type="text"
          placeholder="Search products..."
          className="border px-4 py-3 rounded-lg w-full lg:w-80 focus:outline-none focus:ring-2 focus:ring-black"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full border transition ${
                category === item
                  ? "bg-black text-white"
                  : "hover:bg-black hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <select
          className="border rounded-lg px-4 py-3"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Product Count */}
      <p className="mb-8 text-gray-600 font-medium">
        {filteredProducts.length} Products Found
      </p>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: .5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold">
            No Products Found 😔
          </h2>

          <p className="text-gray-500 mt-3">
            Try another keyword or category.
          </p>
        </div>
      )}
    </section>
  );
};

export default Products;