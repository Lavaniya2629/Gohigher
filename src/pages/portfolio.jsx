import { motion } from "framer-motion";

export default function PortfolioHero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#050e1a] via-[#071a2c] to-[#020814] flex items-center px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 uppercase tracking-widest mb-3">
            Our Work
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Creative Portfolio That <br />
            <span className="text-cyan-400">Drives Real Results</span>
          </h1>

          <p className="text-gray-400 leading-relaxed max-w-xl mb-8">
            At Go Higher Digital, we design high-performing websites,
            social media creatives, branding assets, and marketing
            campaigns that help businesses grow faster and stand out
            in competitive markets.
          </p>

          <div className="flex gap-4">
            <a
              href="/contact"
              className="px-6 py-3 rounded-full bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
            >
              Start Your Project
            </a>

            <a
              href="/portfolio"
              className="px-6 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              View All Works
            </a>
          </div>
        </motion.div>

        {/* RIGHT PORTFOLIO IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative w-80 h-80">

            {/* Animated Glow Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 blur-2xl animate-pulse"></div>

            {/* Ring Border */}
            <div className="absolute inset-0 rounded-full border-4 border-cyan-400/40"></div>

            {/* Portfolio Image */}
            <img
              src="/portfolio/project1.png"
              alt="Portfolio Project"
              className="relative z-10 w-full h-full object-cover rounded-full"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
