import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


import websiteImg from "../assets/services/website.png";
import appImg from "../assets/services/app.png";
import posterImg from "../assets/services/poster.png";
import logoImg from "../assets/services/logo.png";
import brandingImg from "../assets/services/branding.png";
import adsImg from "../assets/services/ads.png";
import socialImg from "../assets/services/social.png";
import seoImg from "../assets/services/seo.png";


const services = [
  { title: "Website Creation", img: websiteImg },
  { title: "App Development", img: appImg },
  { title: "Poster Creation", img: posterImg },
  { title: "Logo Creations", img: logoImg },
  { title: "Animation Posters", img: brandingImg },
  { title: "Digital Banner", img: brandingImg },
  { title: "Google Ads", img: adsImg },
  { title: "Facebook Ads", img: adsImg },
  { title: "YouTube Ads", img: adsImg },
  { title: "Instagram Page Handling", img: socialImg },
  { title: "Social Media Management", img: socialImg },
  { title: "Google Business Listing", img: seoImg },
  { title: "Product Brand Promotion", img: brandingImg },
];


function ServicesPage() {
  return (
    <section className="relative bg-gray-900 text-white py-20 px-6 overflow-hidden">

      {/* 🔵 Animated Background */}
      <motion.div
        className="absolute w-96 h-96 bg-blue-500/30 rounded-full blur-3xl top-10 left-10"
        animate={{ x: [0, 100, 0], y: [0, 60, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-purple-500/30 rounded-full blur-3xl bottom-10 right-10"
        animate={{ x: [0, -100, 0], y: [0, -60, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
      />

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 relative z-10">
        Our Services
      </h1>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 relative z-10">
        {services.map((service, index) => (
          <motion.div
            key={index}

            /* Scroll Animation */
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}

            /* Jumping Effect */
            animate={{ y: [0, -10, 0] }}

            /* Hover Effect */
            whileHover={{
              scale: 1.08,
              backgroundColor: "#2563eb",
            }}

            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              delay: index * 0.1,
            }}

            className="bg-gray-800 rounded-2xl p-6 text-center shadow-xl cursor-pointer"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-20 h-20 mx-auto mb-4 object-contain"
            />

            <h3 className="text-lg font-semibold">
              {service.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
<button
  onClick={() => navigate("/pricing")}
  className="bg-blue-600 px-6 py-3 rounded-full"
>
  View Pricing
</button>


export default ServicesPage;
