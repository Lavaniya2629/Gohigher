import { motion } from "framer-motion";

const cards = [
  {
    title: "Restaurant Food Ordering System",
    image: "/web/restaurant.png",
  },
  {
    title: "Taxi Booking",
    image: "/web/taxi.png",
  },
  {
    title: "Customizable Web CRM",
    image: "/web/crm.png",
  },
];

function WebDesignDevelopment() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
          Website design and Development
        </h2>

        <p className="max-w-4xl mx-auto text-gray-600 mb-14">
          Beyond website development, we build powerful systems that help
          businesses grow digitally with performance and scalability.
        </p>

        {/* SLIDER */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-8"
            drag="x"
            dragConstraints={{ left: -600, right: 0 }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
          >
            {[...cards, ...cards].map((card, index) => (
              <div
                key={index}
                className="min-w-[300px] md:min-w-[360px] rounded-3xl p-10 text-white flex-shrink-0"
                style={{
                  background: "linear-gradient(180deg,#020617,#020b4d)",
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="mx-auto mb-6 h-20"
                />
                <h3 className="text-xl font-semibold">
                  {card.title}
                </h3>
              </div>
            ))}
          </motion.div>
        </div>

        {/* SWIPE TEXT */}
        <p className="mt-6 text-sm text-gray-400">
          Swipe left or right on mobile 👉
        </p>

      </div>
    </section>
  );
}

export default WebDesignDevelopment;
