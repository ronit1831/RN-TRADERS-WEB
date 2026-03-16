import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const productCategories = [
    { name: "Sanitary, Plumbing & Fixtures", path: "/sanitary-plumbing" },
    { name: "Hardware Supplies", path: "/hardware-supplies" },
    { name: "Electrical Supplies", path: "/electrical-supplies" },
    { name: "Safety Equipment", path: "/safety-equipment" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0f0f0f]/95 backdrop-blur-lg shadow-lg"
            : "bg-[#0f0f0f]/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-[#FFC107] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-[#0f0f0f] font-bold text-xl">RN</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-white text-xl tracking-tight">RN Traders</div>
                <div className="text-[#FFC107] text-xs tracking-widest">
                  PREMIUM SUPPLIES
                </div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/about">About</NavLink>
              
              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("products")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-white hover:text-[#FFC107] transition-colors duration-300 flex items-center">
                  Products
                  <ChevronDown className="ml-1 w-4 h-4" />
                </button>
                
                <AnimatePresence>
                  {activeDropdown === "products" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-[#0f0f0f] border border-[#FFC107]/20 shadow-2xl"
                    >
                      <Link
                        to="/products"
                        className="block px-6 py-3 text-[#FFC107] font-medium hover:bg-[#FFC107]/10 transition-colors duration-300 border-b border-[#FFC107]/20"
                      >
                        View All Categories
                      </Link>
                      {productCategories.map((category, index) => (
                        <Link
                          key={index}
                          to={category.path}
                          className="block px-6 py-3 text-white hover:bg-[#FFC107]/10 hover:text-[#FFC107] transition-colors duration-300 border-b border-[#FFC107]/10 last:border-b-0"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink to="/industries">Industries</NavLink>
              <NavLink to="/process">Our Process</NavLink>
              <NavLink to="/knowledge-center">Knowledge Center</NavLink>
              <NavLink to="/contact">Contact</NavLink>

              <Link
                to="/contact"
                className="ml-4 px-6 py-3 bg-[#FFC107] text-[#0f0f0f] hover:bg-[#FFD54F] transition-all duration-300 transform hover:scale-105"
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-[#FFC107] transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0f0f0f] border-t border-[#FFC107]/20"
            >
              <div className="px-4 py-4 space-y-2">
                <MobileNavLink to="/">Home</MobileNavLink>
                <MobileNavLink to="/about">About</MobileNavLink>
                
                {/* Mobile Products Dropdown */}
                <div>
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === "products-mobile" ? null : "products-mobile")}
                    className="w-full flex items-center justify-between px-4 py-3 text-white hover:text-[#FFC107] hover:bg-[#FFC107]/5 transition-colors"
                  >
                    <span>Products</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === "products-mobile" ? "rotate-180" : ""}`} />
                  </button>
                  
                  <AnimatePresence>
                    {activeDropdown === "products-mobile" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-[#0f0f0f]/50 border-l-2 border-[#FFC107] ml-4"
                      >
                        <Link
                          to="/products"
                          className="block px-6 py-3 text-[#FFC107] font-medium hover:bg-[#FFC107]/5 transition-colors text-sm border-b border-[#FFC107]/20"
                        >
                          View All Categories
                        </Link>
                        {productCategories.map((category, index) => (
                          <Link
                            key={index}
                            to={category.path}
                            className="block px-6 py-3 text-white hover:text-[#FFC107] hover:bg-[#FFC107]/5 transition-colors text-sm"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <MobileNavLink to="/industries">Industries</MobileNavLink>
                <MobileNavLink to="/process">Our Process</MobileNavLink>
                <MobileNavLink to="/knowledge-center">Knowledge Center</MobileNavLink>
                <MobileNavLink to="/contact">Contact</MobileNavLink>
                <Link
                  to="/contact"
                  className="block w-full px-6 py-3 bg-[#FFC107] text-[#0f0f0f] text-center hover:bg-[#FFD54F] transition-colors mt-4"
                >
                  Get Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content from going under fixed nav */}
      <div className="h-20" />
    </>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`px-4 py-2 transition-colors duration-300 ${
        isActive ? "text-[#FFC107]" : "text-white hover:text-[#FFC107]"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`block px-4 py-3 transition-colors duration-300 ${
        isActive
          ? "text-[#FFC107] bg-[#FFC107]/10"
          : "text-white hover:text-[#FFC107] hover:bg-[#FFC107]/5"
      }`}
    >
      {children}
    </Link>
  );
}