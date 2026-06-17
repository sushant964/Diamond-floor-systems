import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Diamond, Phone } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Best Of Our Work", path: "/work" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-steel-gray",
        isScrolled || mobileMenuOpen
          ? "bg-gradient-to-b from-[#1a1a1a] to-[#121212] text-white shadow-lg py-5"
          : "bg-gradient-to-b from-[#1a1a1a] to-[#121212] text-white py-5" 
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <Diamond className="w-8 h-8 text-electric-blue group-hover:text-white transition-colors" />
          <span className="font-sans font-bold text-xl md:text-2xl tracking-[2px] uppercase">
            Diamond Floor<br className="hidden md:block" /> Systems
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[13px] font-medium uppercase tracking-[1px] transition-colors hover:text-electric-blue",
                  location.pathname === link.path ? "text-electric-blue font-semibold" : "text-diamond-silver"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            to="/contact"
            className="bg-electric-blue text-white px-7 py-[14px] rounded-sm text-[13px] font-bold uppercase tracking-[1px] transition-all transform hover:-translate-y-1 shadow-[0_4px_15px_rgba(0,136,255,0.3)] flex items-center gap-2"
          >
            Get A Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-electric-blue transition-colors relative z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deep-charcoal overflow-hidden absolute top-full left-0 right-0 shadow-xl border-t border-gray-800"
          >
            <div className="px-4 pt-4 pb-8 flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-lg font-medium transition-colors",
                    location.pathname === link.path
                      ? "bg-gray-800 text-electric-blue"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 px-4">
                <Link
                  to="/contact"
                  className="bg-electric-blue text-center block text-white px-6 py-3 rounded-xl font-medium w-full flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call: (908) 405-4939
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
