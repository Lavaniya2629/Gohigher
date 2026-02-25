import { motion } from "framer-motion";
import contactImg from "../assets/contact.png";

const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <img
            src={contactImg}
            alt="Contact Illustration"
            className="w-full max-w-md"
          />
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-[#0B1C4D] mb-8">
            Get a Quote
          </h2>

          <form className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                className="input-style"
              />
              <input
                type="email"
                placeholder="Email Address *"
                className="input-style"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Street Address"
                className="input-style"
              />
              <input
                type="text"
                placeholder="Organization *"
                className="input-style"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Phone Number"
                className="input-style"
              />
              <select className="input-style">
                <option>Select a Service</option>
                <option>Website Development</option>
                <option>Digital Marketing</option>
                <option>SEO</option>
                <option>Social Media</option>
              </select>
            </div>

            <textarea
              rows="4"
              placeholder="Describe Your Requirement"
              className="input-style"
            ></textarea>

            <button
              type="submit"
              className="bg-blue-700 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-800 transition"
            >
              SEND MESSAGE
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = {
    name,
    email,
    phone,
    service,
    message,
  };

  const res = await fetch("http://localhost/backend/api/contact.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();
  alert(data.message);
};

