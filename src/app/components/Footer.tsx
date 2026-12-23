import { Link } from "react-router";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#FFC107] flex items-center justify-center">
                <span className="text-[#0f0f0f] font-bold text-xl">RN</span>
              </div>
              <div>
                <div className="text-xl">RN Traders</div>
                <div className="text-[#FFC107] text-xs tracking-widest">
                  PREMIUM SUPPLIES
                </div>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner in construction materials and safety equipment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-6 text-[#FFC107]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-gray-400 hover:text-white transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-gray-400 hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/knowledge-center" className="text-gray-400 hover:text-white transition-colors">
                  Knowledge Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg mb-6 text-[#FFC107]">Products</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/sanitary-plumbing" className="text-gray-400 hover:text-white transition-colors">
                  Sanitary, Plumbing & Fixtures
                </Link>
              </li>
              <li>
                <Link to="/hardware-supplies" className="text-gray-400 hover:text-white transition-colors">
                  Hardware Supplies
                </Link>
              </li>
              <li>
                <Link to="/electrical-supplies" className="text-gray-400 hover:text-white transition-colors">
                  Electrical Supplies
                </Link>
              </li>
              <li>
                <Link to="/safety-equipment" className="text-gray-400 hover:text-white transition-colors">
                  Safety Equipment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-6 text-[#FFC107]">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+919050512555" className="text-gray-400 hover:text-white transition-colors">
                    +91 90505 12555
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <a href="mailto:rntraders@ronitwadhwa.com" className="text-gray-400 hover:text-white transition-colors">
                    rntraders@ronitwadhwa.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div className="text-gray-400">
                  Gurugram, India
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} RN Traders. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}