import { motion } from "framer-motion";

function HowWeStarted() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-semibold tracking-widest text-blue-600 mb-3">
            HOW WE STARTED
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Every Great Brand Starts With a Vision
          </h2>

          <p className="text-gray-600 leading-relaxed mb-5">
            Go Higher Digital Marketing began with a simple idea — to help local
            businesses grow beyond limitations and reach the right audience using
            smart digital strategies.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            What started as a small passion project soon transformed into a
            full-scale digital agency, delivering impactful solutions in web
            development, branding, and digital marketing.
          </p>

          <div className="flex items-center gap-4">
            <span className="w-10 h-[2px] bg-blue-600"></span>
            <p className="font-semibold text-gray-800">
              Built with passion. Driven by results.
            </p>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
       <motion.img
  src="/howwestart.png"
  alt="How we started"
  className="w-full max-w-md mx-auto"
  animate={{ y: [0, -12, 0] }}
  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
/>


      </div>
    </section>
  );
}

export default HowWeStarted;
