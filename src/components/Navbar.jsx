import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <img
            src="/gohigherlogo.jpg"
            alt="Company Logo"
            className="h-20 w-20 rounded-full object-cover border-4 border-blue-600"
          />
          <span className="font-semibold text-lg text-gray-900 tracking-wide">
            Go Higher Digital Marketing Agency & Academy
          </span>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-800">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>

          {/* Services Dropdown */}
        <Link to="/services" className="hover:text-blue-600">
  Services
</Link>


          

          <Link to="/pricing" className="hover:text-blue-600">Pricing</Link>
          <Link to="/blogs" className="hover:text-blue-600">Blogs</Link>
          <Link to="/portfolio" className="hover:text-blue-600">Portfolio</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
