import { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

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

  const filteredProducts = useMemo(() => {
    let data = [...products];

    // Category Filter
    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    // Search
    if (search) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort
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

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold">Our Collection</h1>
        <p className="text-gray-500 mt-4">
          Discover premium fashion for every occasion.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between mb-10">
        <input
          type="text"
          placeholder="Search products..."
          className="border px-4 py-3 rounded-lg w-full lg:w-80"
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

      {/* Result Count */}
      <p className="mb-6 text-gray-600">
        {filteredProducts.length} Products Found
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <h2 className="text-2xl font-semibold">
              No Products Found
            </h2>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;