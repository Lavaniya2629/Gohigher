import { motion } from "framer-motion";

const works = [
  "/work/work1.png",
  "/work/work2.png",
  "/work/work3.png",
  "/work/work4.png",
  "/work/work5.png",
  
];

function OurWork() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4">
            Our Work
          </h2>
          <p className="text-gray-600 max-w-md">
            We design and deliver eye-catching client posts tailored to your
            brand. From concept to creation, every post is crafted to connect
            and convert.
          </p>
        </div>

        {/* RIGHT SCROLLING WORK */}
        <div className="relative h-[500px] overflow-hidden">
          <motion.div
            className="flex flex-col gap-6"
            animate={{ y: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear",
            }}
          >
            {/* DUPLICATE for infinite effect */}
            {[...works, ...works].map((img, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={img}
                  alt="Our Work"
                  className="w-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default OurWork;
