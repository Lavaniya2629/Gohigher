import { motion } from "framer-motion";
import whyImg from "../assets/why-choose.png";

const features = [
  {
    icon: "🏠",
    title: "Local Karaikal Team",
    desc: "We understand local businesses and customers in Karaikal."
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    desc: "Budget-friendly plans designed for small & growing businesses."
  },
  {
    icon: "📞",
    title: "Direct WhatsApp Support",
    desc: "Instant support – no waiting, no tickets."
  },
  {
    icon: "🎯",
    title: "Business-Focused Results",
    desc: "We focus on leads, sales, and real growth."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-[#0B1C4D] mb-6">
            Why Choose Us?
          </h2>

          <div className="space-y-6">
            {features.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <h4 className="text-lg font-semibold text-[#0B1C4D]">
                    {item.title}
                  </h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE – LEFT ↔ RIGHT MOVE */}
        <motion.div
          animate={{ x: [0, 25, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <img
            src={whyImg}
            alt="Why Choose Us"
            className="w-full max-w-md"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
