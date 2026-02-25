import { motion } from "framer-motion";
const phone = "918778224649";

const getWhatsAppLink = (plan) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(
    `Hi, I’m interested in the ${plan}. Please share details.`
  )}`;


const plans = [
  {
    title: "Basic Plan",
    price: "₹4,999",
    img: "/services/pricing1.png",
    features: [
      "1 Page Website",
      "Mobile Responsive",
      "Basic SEO",
      "WhatsApp Integration",
    ],
  },
  {
    title: "Standard Plan",
    price: "₹9,999",
    img: "/services/pricing2.png",
    features: [
      "5 Pages Website",
      "Advanced UI Design",
      "SEO Optimization",
      "Contact Form",
    ],
  },
  {
    title: "Premium Plan",
    price: "₹14,999",
    img: "/services/pricing3.png",
    features: [
      "Unlimited Pages",
      "Custom Design",
      "SEO + Google Setup",
      "Priority Support",
    ],
  },
];

function Pricing() {
  return (
    <section className="bg-gray-900 text-white min-h-screen py-20 px-6">

      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Our Pricing Plans
      </motion.h1>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 rounded-3xl p-8 text-center shadow-xl"

            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}

            whileHover={{
              scale: 1.08,
              boxShadow: "0px 0px 40px rgba(59,130,246,0.6)",
            }}
          >
            {/* Image Animation */}
            <motion.img
              src={plan.img}
              alt={plan.title}
              className="w-24 h-24 mx-auto mb-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            <h2 className="text-2xl font-bold mb-2">{plan.title}</h2>
            <p className="text-3xl font-extrabold text-blue-400 mb-6">
              {plan.price}
            </p>

            <ul className="text-gray-300 space-y-2 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

        <a
  href={getWhatsAppLink("Premium Business Boost Plan")}
  target="_blank"
  rel="noopener noreferrer"
  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full rounded-full font-semibold"
>
  Enquire Now
</a>




          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
