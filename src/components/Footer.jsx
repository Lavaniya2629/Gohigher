function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="text-xl font-bold text-white">GoHigher</h3>
          <p className="mt-4 text-sm">
            Helping businesses grow digitally.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Home</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="mt-4 text-sm">info@gohigher.com</p>
          <p className="text-sm">+91 8778224649</p>
        </div>

      </div>

      <p className="text-center text-sm text-gray-500 mt-8">
        © 2025 GoHigher. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
