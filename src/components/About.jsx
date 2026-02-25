import { motion } from "framer-motion";

function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.img
          src="/company-illustration.png"
          alt="Our Company"
          className="w-full max-w-md mx-auto"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-semibold tracking-widest text-blue-600 mb-3">
            OUR COMPANY
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            GO HIGHER DIGITAL MARKETING
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Go Higher Digital Marketing is built with a passion to help businesses
            grow, stand out, and succeed in the digital world. We specialize in
            web development, digital marketing, branding, and AI-powered solutions
            that drive real results.
          </p>

          {/* QUOTE */}
          <div className="relative pl-10 border-l-4 border-blue-600">
            <p className="text-gray-700 italic mb-3">
              “We believe innovation and strategy together create powerful digital
              success stories. Our mission is to empower brands with technology
              that delivers measurable growth.”
            </p>

            <p className="font-bold text-gray-900">
              Madhesh Vidhya
            </p>
            <p className="text-sm text-gray-500">
              Founder & CEO, Go Higher Digital Marketing
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
