import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full">
          New
        </span>
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-500">{product.category}</p>

        <h3 className="text-xl font-semibold mt-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mt-2">
          <FaStar className="text-yellow-500" />
          <span>{product.rating}</span>
        </div>

        <div className="flex items-center justify-between mt-5">
          <h4 className="text-2xl font-bold">
            ৳{product.price}
          </h4>

          <Link
            to={`/product/${product.id}`}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black transition"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;