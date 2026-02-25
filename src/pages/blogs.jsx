import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const blogs = [
  {
    title: "Why Digital Marketing is Important for Local Businesses",
    desc: "Learn how digital marketing helps Karaikal businesses grow faster.",
    img: "/blogs/blog1.png",
  },
  {
    title: "How a Website Builds Trust for Your Brand",
    desc: "Your website is your digital shop. Make it professional.",
    img: "/blogs/blog2.png",
  },
  {
    title: "Top Social Media Tips to Increase Sales",
    desc: "Simple strategies to turn followers into customers.",
    img: "/blogs/blog3.png",
  },
];

function Blogs() {
  return (
    <section className="bg-gray-900 text-white min-h-screen py-20 px-6">

      {/* Page Heading */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Our Blogs
      </motion.h1>

      {/* Blog Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        {blogs.map((blog, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 rounded-3xl overflow-hidden shadow-xl cursor-pointer"

            /* Scroll Animation */
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            /* Hover Effect */
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 40px rgba(59,130,246,0.6)",
            }}

            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Image */}
            <div className="overflow-hidden">
              <motion.img
                src={blog.img}
                alt={blog.title}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-bold mb-3">
                {blog.title}
              </h2>

              <p className="text-gray-300 mb-5">
                {blog.desc}
              </p>

              <Link
                to="/contact"
                className="text-blue-400 font-semibold hover:underline"
              >
                Read More →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
