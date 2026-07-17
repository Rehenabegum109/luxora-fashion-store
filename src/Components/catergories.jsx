const categories = [
  "Panjabi",
  "Shirt",
  "T-Shirt",
  "Hoodie",
  "Polo",
  "Jeans",
];

const Categories = () => {
  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Shop By Category
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((item) => (

            <div
              key={item}
              className="border rounded-xl py-8 text-center hover:bg-black hover:text-white transition cursor-pointer"
            >
              <h3 className="font-semibold">{item}</h3>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Categories;