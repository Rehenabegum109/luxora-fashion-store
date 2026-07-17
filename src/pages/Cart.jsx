// import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

// import { useCart } from "../context/CartContext";

// const Cart = () => {
//   const {
//     cart,
//     increaseQuantity,
//     decreaseQuantity,
//     removeFromCart,
//     totalPrice,
//   } = useCart();

//   if (cart.length === 0) {
//     return (
//       <section className="max-w-6xl mx-auto px-6 py-20 text-center">
//         <h2 className="text-4xl font-bold">Your Cart is Empty 🛒</h2>
//         <p className="text-gray-500 mt-4">
//           Add your favorite fashion products to get started.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <section className="max-w-6xl mx-auto px-6 py-20">
//       <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

//       <div className="space-y-6">
//         {cart.map((item) => (
//           <div
//             key={item.id}
//             className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white shadow rounded-2xl p-5"
//           >
//             {/* Product */}
//             <div className="flex items-center gap-5 w-full md:w-auto">
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="w-28 h-28 rounded-xl object-cover"
//               />

//               <div>
//                 <h2 className="text-xl font-semibold">{item.name}</h2>
//                 <p className="text-gray-500">{item.category}</p>
//                 <h3 className="font-bold mt-2">৳ {item.price}</h3>
//               </div>
//             </div>

//             {/* Quantity */}
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={() => decreaseQuantity(item.id)}
//                 className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100"
//               >
//                 <FaMinus />
//               </button>

//               <span className="text-xl font-semibold">
//                 {item.quantity}
//               </span>

//               <button
//                 onClick={() => increaseQuantity(item.id)}
//                 className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100"
//               >
//                 <FaPlus />
//               </button>
//             </div>

//             {/* Subtotal */}
//             <div>
//               <h2 className="text-2xl font-bold">
//                 ৳ {item.price * item.quantity}
//               </h2>
//             </div>

//             {/* Remove */}
//             <button
//               onClick={() => removeFromCart(item.id)}
//               className="text-red-500 hover:text-red-700 text-xl"
//             >
//               <FaTrash />
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Total */}
//       <div className="mt-12 bg-black text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
//         <div>
//           <h2 className="text-3xl font-bold">
//             Total: ৳ {totalPrice}
//           </h2>
//         </div>

//         <button className="mt-5 md:mt-0 bg-white text-black px-8 py-3 rounded-full hover:bg-yellow-400 transition">
//           Proceed to Checkout
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Cart;



import { Link } from "react-router-dom";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { useCart } from "../Context/CartContext";


const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20 text-center min-h-screen">
        <h1 className="text-4xl font-bold mb-4">Your Cart is Empty 🛒</h1>

        <p className="text-gray-500 mb-8">
          Looks like you haven't added any products yet.
        </p>

        <Link
          to="/products"
          className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 min-h-screen">
      <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col lg:flex-row items-center justify-between gap-6 border rounded-2xl p-5 shadow-sm"
          >
            {/* Product */}
            <div className="flex items-center gap-5 w-full lg:w-2/5">
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 rounded-xl object-cover"
              />

              <div>
                <h2 className="text-xl font-semibold">{item.name}</h2>

                <p className="text-gray-500">{item.category}</p>

                <p className="font-bold mt-2">৳ {item.price}</p>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="w-10 h-10 rounded-full border flex items-center justify-center"
              >
                <FaMinus />
              </button>

              <span className="font-bold text-lg">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="w-10 h-10 rounded-full border flex items-center justify-center"
              >
                <FaPlus />
              </button>
            </div>

            {/* Subtotal */}
            <div>
              <h2 className="text-xl font-bold">
                ৳ {item.price * item.quantity}
              </h2>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700 text-xl"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-12 bg-black text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
        <div>
          <p className="text-lg">Total Amount</p>

          <h2 className="text-3xl font-bold">
            ৳ {totalPrice}
          </h2>
        </div>

        <button className="mt-5 md:mt-0 bg-white text-black px-8 py-3 rounded-full hover:bg-yellow-400 transition">
          Checkout
        </button>
      </div>
    </section>
  );
};

export default Cart;