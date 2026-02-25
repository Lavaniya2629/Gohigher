import { motion } from "framer-motion";
import heroImg from "../assets/hero.png";

const phone = "918778224649";
const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(
  "Hi, I’m interested in building my digital presence. Please guide me."
)}`;

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
            Let’s Build Your <br />
            <span className="text-blue-600">
              Digital Presents 
            </span>{" "}
            Together!
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl">
            We help businesses grow online with modern websites, powerful
            branding, social media marketing, and performance-driven digital
            strategies that bring real results.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row gap-5">
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition shadow-lg"
            >
              Get Started
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white px-8 py-4 rounded-full font-semibold transition shadow-lg"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <motion.img
            src={heroImg}
            alt="Digital Marketing Illustration"
            className="max-w-md w-full"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>

      </div>
    </section>
  );
}
