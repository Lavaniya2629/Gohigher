import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Amutha Kannika",
    time: "9 months ago",
    text: "Excellent Web designs, user-friendly and professional.",
    initial: "A",
  },
  {
    name: "Clifton Des",
    time: "9 months ago",
    text: "I recently got my e-commerce website developed and I am highly satisfied with the result.",
    image: "/user1.jpg",
  },
  {
    name: "Munwar S",
    time: "10 months ago",
    text: "Delivered an outstanding website design within just three days!",
    initial: "M",
  },
];

function Testimonials() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-3xl font-bold text-blue-800 mb-14">
          WHAT OUR CLIENT SAY
        </h2>

        <div className="grid md:grid-cols-4 gap-8 items-center">

          {/* LEFT GOOGLE SUMMARY */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold">EXCELLENT</h3>

            <div className="flex justify-center md:justify-start mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={24}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>

            <p className="mt-2 text-gray-600">
              Based on <b>17 reviews</b>
            </p>

            <img
              src="/google-logo.png"
              alt="Google"
              className="mt-3 w-28"
            />
          </div>

          {/* REVIEW CARDS */}
          <div className="md:col-span-3 grid md:grid-cols-3 gap-6">
            {reviews.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6 shadow hover:shadow-lg transition"
              >

                {/* Header */}
                <div className="flex items-center gap-3">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
                      {item.initial}
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.time}</p>
                  </div>

                  <img
                    src="/google-g.png"
                    alt="Google"
                    className="ml-auto w-5"
                  />
                </div>

                {/* Stars */}
                <div className="flex mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-600 text-sm mt-3 line-clamp-3">
                  {item.text}
                </p>

                <span className="text-sm text-gray-500 cursor-pointer">
                  Read more
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
