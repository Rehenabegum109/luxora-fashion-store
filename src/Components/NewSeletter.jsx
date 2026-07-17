const Newsletter = () => {
  return (
    <section className="bg-black text-white py-24">

      <div className="max-w-3xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold">
          Join Our Newsletter
        </h2>

        <p className="mt-5 text-gray-300">
          Get exclusive offers and new arrivals.
        </p>

        <div className="flex mt-8">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 p-4 rounded-l-lg text-black bg-white outline-none"
          />

          <button className="bg-yellow-500 px-8 rounded-r-lg text-black font-semibold hover:bg-yellow-400 transition">
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
};

export default Newsletter;