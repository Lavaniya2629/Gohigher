import { motion } from "framer-motion";

const services = [
  { title: "E-Commerce", image: "/services/ecommerce.png" },
  { title: "Professional", image: "/services/professional.png" },
  { title: "Corporate", image: "/services/corporate.png" },
  { title: "SEO-Optimized", image: "/services/seo.png" },
];

function WebDesignService() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* TOP FLOATING IMAGE */}
        <motion.img
          src="/services/main.png"
          alt="Web Design Service"
          className="mx-auto mb-6 h-28"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* HEADING */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Web Design Service
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          className="max-w-3xl mx-auto text-gray-600 mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          We’ve got you covered for all your web development and web design
          services. We deliver visually stunning, user-friendly, and
          high-performing websites that drive real results.
        </motion.p>

        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="
                bg-blue-600 text-white
                rounded-2xl p-10
                shadow-lg
                transition-all duration-300
                hover:bg-blue-800
              "
            >
              <img
                src={service.image}
                alt={service.title}
                className="mx-auto mb-6 h-28"
              />
              <h3 className="text-xl font-semibold">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WebDesignService;
