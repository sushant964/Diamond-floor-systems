import { Link } from "react-router-dom";
import { Diamond, Phone, Mail, MapPin, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0c0c0c] text-[12px] text-steel-gray pt-16 pb-8 border-t border-steel-gray shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <Diamond className="w-8 h-8 text-electric-blue group-hover:text-white transition-colors" />
              <span className="font-display font-bold text-xl text-white uppercase tracking-tight">
                Diamond Floor
                <br /> Systems
              </span>
            </Link>
            <p className="text-gray-400 mb-6 font-medium italic">
              "Making One Floor Beautiful At A Time."
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/DFSFLOORS" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1877F2] text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6 tracking-wide">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/" className="hover:text-electric-blue transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-electric-blue transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-electric-blue transition-colors">Services</Link></li>
              <li><Link to="/work" className="hover:text-electric-blue transition-colors">Best Of Our Work</Link></li>
              <li><Link to="/contact" className="hover:text-electric-blue transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6 tracking-wide">Our Services</h3>
            <ul className="flex flex-col gap-3">
              <li className="text-gray-400">Epoxy Flooring</li>
              <li className="text-gray-400">Metallic Epoxy Floors</li>
              <li className="text-gray-400">Garage Floor Coatings</li>
              <li className="text-gray-400">Concrete Coatings</li>
              <li className="text-gray-400">Concrete Polishing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6 tracking-wide">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <a href="tel:+19084054939" className="hover:text-white transition-colors">+1 908-405-4939</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <a href="mailto:DiamondFloorSystems@gmail.com" className="hover:text-white transition-colors break-all">DiamondFloorSystems<br/>@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <span>Serving Great Meadows,<br />New Jersey & Surrounding Areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500 flex flex-col items-center gap-4">
          <p>© {new Date().getFullYear()} Diamond Floor Systems. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
