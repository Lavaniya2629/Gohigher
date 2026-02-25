import { motion } from "framer-motion";

const services = [
  {
    title: "SEO Optimization",
    image: "/digital/seo2.png",
  },
  {
    title: "Social Media Marketing",
    image: "/digital/social1.png",
  },
  {
    title: "Paid Ads & Campaigns",
    image: "/digital/ads1.png",
  },
  {
    title: "Content Marketing",
    image: "/digital/content.png",
  },
];

function DigitalMarketingService() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* HEADING */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Digital Marketing Services
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          className="max-w-3xl mx-auto text-gray-600 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          We help brands grow online with powerful digital marketing strategies
          that increase visibility, engagement, and conversions.
        </motion.p>

        {/* SERVICE BOXES */}
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="rounded-3xl p-10 text-white shadow-xl"
              style={{
                background:
                  "linear-gradient(180deg, #0f172a, #1e1b4b)",
              }}
              whileHover={{
                y: -10,
                background:
                  "linear-gradient(180deg, #020617, #0f172a)",
              }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="mx-auto mb-6 h-32"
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

export default DigitalMarketingService;
