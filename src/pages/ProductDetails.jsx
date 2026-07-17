// import { useParams } from "react-router-dom";
// import { FaStar } from "react-icons/fa";
// import { toast } from "react-toastify";
// import products from "../data/products";
// import { useCart } from "../Context/CartContext";

// const ProductDetails = () => {
//   const { id } = useParams();

//   const { cart, addToCart } = useCart();

//   const product = products.find((item) => item.id === Number(id));

//   if (!product) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         <h2 className="text-3xl font-bold">Product Not Found</h2>
//       </div>
//     );
//   }

//   const isInCart = cart.some((item) => item.id === product.id);

//   const handleAddToCart = () => {
//     if (isInCart) {
//       toast.warning("This product is already in your cart!");
//       return;
//     }

//     addToCart(product);
//     toast.success(`${product.name} added to cart 🛒`);
//   };

//   return (
//     <section className="max-w-7xl mx-auto px-6 py-20">
//       <div className="grid lg:grid-cols-2 gap-16">
//         {/* Product Image */}
//         <div>
//           <img
//             src={product.image}
//             alt={product.name}
//             className="w-full rounded-3xl shadow-xl object-cover"
//           />
//         </div>

//         {/* Product Content */}
//         <div>
//           <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-medium">
//             {product.category}
//           </span>

//           <h1 className="text-5xl font-bold mt-5">
//             {product.name}
//           </h1>

//           <div className="flex items-center gap-2 mt-5">
//             <FaStar className="text-yellow-500" />
//             <span className="font-semibold">{product.rating}</span>
//           </div>

//           <h2 className="text-4xl font-bold mt-6">
//             ৳ {product.price}
//           </h2>

//           <p className="text-gray-600 leading-8 mt-8">
//             {product.description}
//           </p>

//           {/* Colors */}
//           <div className="mt-8">
//             <h3 className="font-semibold mb-3">
//               Available Colors
//             </h3>

//             <div className="flex flex-wrap gap-3">
//               {product.colors.map((color) => (
//                 <span
//                   key={color}
//                   className="border px-4 py-2 rounded-full hover:bg-black hover:text-white transition"
//                 >
//                   {color}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Sizes */}
//           <div className="mt-8">
//             <h3 className="font-semibold mb-3">
//               Available Sizes
//             </h3>

//             <div className="flex flex-wrap gap-3">
//               {product.sizes.map((size) => (
//                 <span
//                   key={size}
//                   className="border px-4 py-2 rounded-lg hover:bg-black hover:text-white transition"
//                 >
//                   {size}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Stock */}
//           <div className="mt-8">
//             {product.inStock ? (
//               <span className="text-green-600 font-semibold text-lg">
//                 ✓ In Stock
//               </span>
//             ) : (
//               <span className="text-red-600 font-semibold text-lg">
//                 Out of Stock
//               </span>
//             )}
//           </div>

//           {/* Button */}
//           <div className="mt-10">
//             <button
//               onClick={handleAddToCart}
//               disabled={isInCart || !product.inStock}
//               className={`px-10 py-4 rounded-full text-lg font-semibold transition ${
//                 isInCart
//                   ? "bg-gray-400 text-white cursor-not-allowed"
//                   : !product.inStock
//                   ? "bg-red-400 text-white cursor-not-allowed"
//                   : "bg-black text-white hover:bg-yellow-500 hover:text-black"
//               }`}
//             >
//               {isInCart
//                 ? "Already in Cart"
//                 : product.inStock
//                 ? "Add To Cart"
//                 : "Out of Stock"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductDetails;



import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar, FaHeart, FaTruck, FaShieldAlt, FaUndoAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import products from "../data/products";
import { useCart } from "../Context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const { cart, addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0]
  );

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes[0]
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="h-screen flex justify-center items-center">
        <h2 className="text-4xl font-bold">
          Product Not Found
        </h2>
      </div>
    );
  }

  const isInCart = cart.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      toast.warning("Already added to cart 🛒");
      return;
    }

    addToCart({
      ...product,
      quantity,
      selectedColor,
      selectedSize,
    });

    toast.success("Added Successfully 🎉");
  };

  return (
    <section className="bg-[#faf8f5] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20">

          {/* LEFT */}

          <div>

            <div className="relative overflow-hidden rounded-3xl">

              <span className="absolute top-5 left-5 bg-black text-white px-4 py-2 rounded-full z-10">
                NEW
              </span>

              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-3xl hover:scale-110 duration-500"
              />

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="uppercase tracking-[5px] text-gray-500">
              {product.category}
            </span>

            <h1 className="text-5xl font-bold mt-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-5">

              <FaStar className="text-yellow-500" />

              <span className="font-semibold">
                {product.rating}
              </span>

              <span className="text-gray-400">
                (126 Reviews)
              </span>

            </div>

            <h2 className="text-5xl font-bold mt-8">
              ৳ {product.price}
            </h2>

            <p className="leading-8 text-gray-600 mt-8">
              {product.description}
            </p>
                        {/* Color */}
            <div className="mt-10">
              <h3 className="font-semibold text-lg mb-4">
                Select Color
              </h3>

              <div className="flex gap-3 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-5 py-2 rounded-full border transition ${
                      selectedColor === color
                        ? "bg-black text-white border-black"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-4">
                Select Size
              </h3>

              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border transition ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-4">
                Quantity
              </h3>

              <div className="flex items-center gap-5">

                <button
                  onClick={() =>
                    quantity > 1 && setQuantity(quantity - 1)
                  }
                  className="w-10 h-10 rounded-full border"
                >
                  -
                </button>

                <span className="text-2xl font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border"
                >
                  +
                </button>

              </div>
            </div>

            {/* Stock */}
            <div className="mt-8">
              {product.inStock ? (
                <span className="text-green-600 font-semibold">
                  ✓ In Stock
                </span>
              ) : (
                <span className="text-red-500 font-semibold">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10 flex-wrap">

              <button
                disabled={isInCart}
                onClick={handleAddToCart}
                className={`px-10 py-4 rounded-full font-semibold transition ${
                  isInCart
                    ? "bg-gray-400 cursor-not-allowed text-white"
                    : "bg-black text-white hover:bg-yellow-500 hover:text-black"
                }`}
              >
                {isInCart ? "Already in Cart" : "Add To Cart"}
              </button>

              <button className="border px-5 py-4 rounded-full hover:bg-black hover:text-white transition">
                <FaHeart />
              </button>

            </div>
                        {/* Service Features */}
            <div className="grid md:grid-cols-3 gap-5 mt-14">

              <div className="border rounded-2xl p-5 text-center">
                <FaTruck className="mx-auto text-2xl mb-3" />
                <h3 className="font-semibold">
                  Free Delivery
                </h3>
              </div>

              <div className="border rounded-2xl p-5 text-center">
                <FaShieldAlt className="mx-auto text-2xl mb-3" />
                <h3 className="font-semibold">
                  Secure Payment
                </h3>
              </div>

              <div className="border rounded-2xl p-5 text-center">
                <FaUndoAlt className="mx-auto text-2xl mb-3" />
                <h3 className="font-semibold">
                  Easy Return
                </h3>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;