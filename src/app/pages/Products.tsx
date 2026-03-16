import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { Footer } from "../components/Footer";
import { Link } from "react-router";

export function Products() {
  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/90 to-[#0f0f0f]/70 z-10" />
        <img
          src="https://images.unsplash.com/photo-1586864387634-4a5b5b8a4e7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwY2F0YWxvZ3xlbnwwfHx8fDE3NDEyOTg2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Our Products"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0 z-10">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#FFC107] rounded-full"
              animate={{
                y: [0, -500],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: "100%",
              }}
            />
          ))}
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-[#FFC107]/10 border border-[#FFC107]/30 mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#FFC107] mr-2" />
              <span className="text-[#FFC107] text-sm">OUR PRODUCTS</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Quality Products for
              <br />
              <span className="text-[#FFC107]">Every Project Need</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our comprehensive range of premium products organized by category
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Explore By Category
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our complete product range organized by category
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/sanitary-plumbing">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0 }}
                className="bg-white p-10 border-l-8 border-[#FFC107] hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full"
              >
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#FFC107]/10 flex items-center justify-center mr-6 group-hover:bg-[#FFC107] transition-colors flex-shrink-0">
                    <svg className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#FFC107] transition-colors">
                      Sanitary, Plumbing & Fixtures
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      Premium bathroom and kitchen fittings, faucets, toilets, basins, shower systems, and PVC plumbing pipes from leading manufacturers.
                    </p>
                    <div className="text-[#FFC107] group-hover:text-[#0f0f0f] inline-flex items-center text-lg font-medium">
                      View 50+ Products
                      <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link to="/hardware-supplies">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-10 border-l-8 border-[#FFC107] hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full"
              >
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#FFC107]/10 flex items-center justify-center mr-6 group-hover:bg-[#FFC107] transition-colors flex-shrink-0">
                    <svg className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#FFC107] transition-colors">
                      Hardware Supplies
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      Comprehensive range of stainless steel fasteners (SS 304/316), door hardware sets, cabinet hinges, drawer slides, and building hardware.
                    </p>
                    <div className="text-[#FFC107] group-hover:text-[#0f0f0f] inline-flex items-center text-lg font-medium">
                      View 60+ Products
                      <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link to="/electrical-supplies">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-10 border-l-8 border-[#FFC107] hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full"
              >
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#FFC107]/10 flex items-center justify-center mr-6 group-hover:bg-[#FFC107] transition-colors flex-shrink-0">
                    <svg className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#FFC107] transition-colors">
                      Electrical Supplies
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      ISI certified electrical cables, modular switches, MCBs, distribution boards, LED lights, and conduits from premium manufacturers.
                    </p>
                    <div className="text-[#FFC107] group-hover:text-[#0f0f0f] inline-flex items-center text-lg font-medium">
                      View 60+ Products
                      <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link to="/safety-equipment">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white p-10 border-l-8 border-[#FFC107] hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full"
              >
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#FFC107]/10 flex items-center justify-center mr-6 group-hover:bg-[#FFC107] transition-colors flex-shrink-0">
                    <svg className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#FFC107] transition-colors">
                      Safety Equipment
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      Complete range of personal protective equipment (PPE) including safety helmets, safety shoes, protective gloves, goggles, and high-visibility vests.
                    </p>
                    <div className="text-[#FFC107] group-hover:text-[#0f0f0f] inline-flex items-center text-lg font-medium">
                      View All Products
                      <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="relative py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Why Choose Our Products?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Quality",
                description: "Only the finest products from trusted, industry-leading manufacturers with proven track records"
              },
              {
                title: "Certified & Compliant",
                description: "All products meet ISI standards and carry necessary certifications for safety and quality"
              },
              {
                title: "Expert Support",
                description: "Professional guidance on product selection, specifications, and installation requirements"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 border-l-4 border-[#FFC107] hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl text-[#0f0f0f] mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 bg-[#FFC107]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Need Help Finding the Right Products?
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              Our product specialists are here to help you choose the perfect solutions
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Contact Our Team
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}