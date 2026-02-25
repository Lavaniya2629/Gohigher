import { FaWhatsapp } from "react-icons/fa";

function WhatsApp() {
  return (
    <a
      href="918778224649"   // replace with your number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce"
    >
      <FaWhatsapp className="text-white text-3xl" />
    </a>
  );
}

export default WhatsApp;
