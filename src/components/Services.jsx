import { motion } from "framer-motion";
import {
  Globe,
  PenTool,
  Megaphone,
  Smartphone,
  Search,
  Palette,
  Video,
  Mic
} from "lucide-react";

const services = [
  { name: "Web Development", icon: Globe },
  { name: "Copy Writing", icon: PenTool },
  { name: "Digital Marketing", icon: Megaphone },
  { name: "Social Media", icon: Megaphone },
  { name: "Mobile App Development", icon: Smartphone },
  { name: "Search Engine Optimization", icon: Search },
  { name: "Web Designing", icon: Palette },
  { name: "Content Creation", icon: PenTool },
  { name: "AI Video Ads", icon: Video },
  { name: "Podcast", icon: Mic },
];

function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-blue-700 mb-14"
        >
          Our Services
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="
                  group rounded-2xl p-6 text-center cursor-pointer transition-all duration-300
                  bg-blue-600 hover:bg-blue-800
                  shadow-lg
                "
              >
                {/* Icon */}
                <div
                  className="
                    w-14 h-14 mx-auto flex items-center justify-center rounded-full mb-4
                    bg-blue-600 text-white
                    group-hover:bg-white group-hover:text-blue-600
                    transition-all duration-300
                  "
                >
                  <Icon size={26} />
                </div>

                {/* Text */}
                <h3
                  className="
                    font-semibold text-lg
                    text-white
                  "
                >
                  {service.name}
                </h3>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;
