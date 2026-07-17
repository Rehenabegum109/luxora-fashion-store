import products from "../Data/Products";
import ProductCard from "./ProductCard";


const FeaturedProducts = () => {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-yellow-600 uppercase tracking-[5px] font-semibold">
            Featured Collection
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Our Best Products
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Explore our handpicked premium collection designed
            with elegance, comfort, and timeless fashion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;