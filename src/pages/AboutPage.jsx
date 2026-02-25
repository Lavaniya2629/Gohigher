import { motion } from "framer-motion";

function About() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
            About Us
          </h2>
          <p className="max-w-3xl mx-auto text-gray-600">
            We are a digital agency focused on building strong online
            identities through design, technology, and strategy.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/about/about-main.png"
              alt="About our agency"
              className="rounded-3xl shadow-xl"
            />
          </motion.div>

          {/* CARDS */}
          <div className="grid gap-8">

            {/* CARD */}
            {[
              {
                title: "Who We Are",
                desc: "We are a passionate digital team delivering innovative web solutions that help businesses grow, engage, and succeed."
              },
              {
                title: "Our Mission",
                desc: "Our mission is to empower brands with powerful digital experiences that drive visibility, trust, and growth."
              },
              {
                title: "What We Do",
                list: [
                  "UI / UX Design",
                  "Website Development",
                  "Digital Marketing",
                  "SEO Optimization",
                  "Technical Support"
                ]
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="
                  bg-blue-900 text-white
                  rounded-2xl p-8 shadow-lg
                  transition-all duration-300
                  hover:bg-blue-950
                "
              >
                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                {item.desc && (
                  <p className="text-blue-100">
                    {item.desc}
                  </p>
                )}

                {item.list && (
                  <ul className="space-y-2 text-blue-100">
                    {item.list.map((point, i) => (
                      <li key={i}>• {point}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
