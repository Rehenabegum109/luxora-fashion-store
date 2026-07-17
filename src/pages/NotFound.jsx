import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-6">
      <h1 className="text-8xl font-bold text-black">404</h1>

      <h2 className="text-3xl font-semibold mt-5">
        Oops! Page Not Found
      </h2>

      <p className="text-gray-500 mt-3 text-center">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-black text-white px-8 py-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
      >
        Back Home
      </Link>
    </section>
  );
};

export default NotFound;