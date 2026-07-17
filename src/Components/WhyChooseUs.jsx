import { FaTruck, FaShieldAlt, FaUndo } from "react-icons/fa";

const WhyChooseUs = () => {
  const items = [
    {
      icon: <FaTruck size={35} />,
      title: "Free Shipping",
      text: "Free shipping over $100",
    },
    {
      icon: <FaShieldAlt size={35} />,
      title: "Secure Payment",
      text: "100% secure checkout",
    },
    {
      icon: <FaUndo size={35} />,
      title: "Easy Returns",
      text: "30 days return policy",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="border rounded-xl p-10 text-center"
          >
            <div className="flex justify-center mb-5">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold mb-3">
              {item.title}
            </h3>

            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;