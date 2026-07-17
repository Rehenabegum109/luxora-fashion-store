import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import reviews from "../Data/reviews";


const CustomerReviews = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 mt-3">
            Trusted by fashion lovers across Bangladesh.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <img
                src={review.image}
                alt={review.name}
                className="w-20 h-20 rounded-full mx-auto object-cover"
              />

              <h3 className="text-xl font-semibold text-center mt-4">
                {review.name}
              </h3>

              <div className="flex justify-center gap-1 text-yellow-500 my-3">
                {[...Array(review.rating)].map((_, index) => (
                  <FaStar key={index} />
                ))}
              </div>

              <p className="text-gray-600 text-center">
                "{review.review}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;