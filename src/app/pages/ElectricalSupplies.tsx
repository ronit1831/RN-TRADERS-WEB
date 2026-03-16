import { motion } from "motion/react";
import { Zap, Lightbulb, Cable, CircuitBoard } from "lucide-react";
import { Footer } from "../components/Footer";

export function ElectricalSupplies() {
  const categories = [
    {
      icon: Cable,
      name: "Electrical Cables & Wires",
      products: [
        "FR PVC Wire 1.5 sq mm",
        "HRFR Cable 2.5 sq mm",
        "Flame Retardant Wire 4 sq mm",
        "House Wire 6 sq mm",
        "Multi-Strand Wire 1 sq mm",
        "Armoured Cable 3 Core",
        "Submersible Cable - Flat",
        "Coaxial Cable - RG6",
        "LAN Cable Cat6",
        "Telephone Cable - 2 Pair"
      ]
    },
    {
      icon: CircuitBoard,
      name: "Modular Switches & Sockets",
      products: [
        "6A Switch - White",
        "16A Socket",
        "Modular Switch",
        "2-Way Switch",
        "USB Charging Socket",
        "6A Bell Push",
        "Standard 3-Pin Socket",
        "Modular 20A Switch",
        "6A 2-Way Switch",
        "Fan Regulator"
      ]
    },
    {
      icon: Zap,
      name: "Distribution Boards & MCBs",
      products: [
        "4-Way Distribution Board",
        "8-Way TPN DB",
        "12-Way MCB Box",
        "MCB 32A Single Pole",
        "MCB 16A - C Curve",
        "RCCB 40A",
        "RCBO 25A 30mA",
        "Changeover Switch 63A",
        "16-Way Distribution Board",
        "MCCB 100A 3-Pole"
      ]
    },
    {
      icon: Lightbulb,
      name: "LED Lights & Fixtures",
      products: [
        "LED Bulb 9W - Cool White",
        "LED Panel Light 18W",
        "LED Batten 20W",
        "LED Downlight 12W",
        "LED Street Light 30W",
        "LED Tube Light 18W",
        "LED Strip Light 5m",
        "LED Flood Light 50W",
        "Ceiling Light 24W",
        "LED Bulkhead 15W"
      ]
    },
    {
      icon: Cable,
      name: "Conduits & Accessories",
      products: [
        "PVC Conduit 25mm",
        "PVC Pipe 20mm",
        "Rigid Conduit 32mm",
        "Junction Box 4x4",
        "GI Conduit 20mm",
        "Surface Box - 1 Module",
        "Conduit Bend 90°",
        "Saddles - 20mm",
        "Modular Metal Box",
        "Cable Tray - Ladder Type"
      ]
    },
    {
      icon: Zap,
      name: "Electrical Accessories",
      products: [
        "Insulation Tape - PVC",
        "Wire Connectors",
        "Cable Ties - Nylon",
        "Terminal Blocks",
        "Extension Board 4-Socket",
        "Plug Top 6A",
        "Electrical Screwdriver Set",
        "Cable Glands - Brass",
        "Wire Stripper",
        "Digital Multimeter"
      ]
    }
  ];

  const features = [
    "ISI certified products",
    "Flame retardant materials",
    "Energy efficient solutions",
    "Trusted brands only"
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/90 to-[#0f0f0f]/70 z-10" />
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwd2lyaW5nfGVufDB8fHx8MTc0MTI5ODYwMHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Electrical Supplies"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Zap className="w-20 h-20 text-[#FFC107] mx-auto mb-6" />
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              POWER YOUR PROJECTS
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Electrical
              <br />
              <span className="text-[#FFC107]">Supplies</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Complete electrical solutions from cables to lighting fixtures
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-[#FFC107] px-6 py-2 text-[#0f0f0f] text-sm"
                >
                  {feature}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Comprehensive Electrical Range
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ISI certified electrical products from India's most trusted brands
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 p-8 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-[#FFC107]/10 flex items-center justify-center mr-4 group-hover:bg-[#FFC107] transition-colors">
                    <category.icon className="w-8 h-8 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
                  </div>
                  <h3 className="text-2xl text-[#0f0f0f] group-hover:text-[#FFC107] transition-colors">
                    {category.name}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {category.products.map((product, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-2 h-2 bg-[#FFC107] mt-2 mr-3 flex-shrink-0 group-hover:scale-125 transition-transform" />
                      <span className="text-gray-700 group-hover:text-[#0f0f0f] transition-colors">
                        {product}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="relative py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Why Choose Our Electrical Solutions?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Quality",
                description: "All products sourced from trusted, industry-leading manufacturers"
              },
              {
                title: "ISI Certified",
                description: "100% certified products meeting Indian safety standards"
              },
              {
                title: "Wide Selection",
                description: "Comprehensive range from basic wiring to advanced lighting solutions"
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
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="relative py-32 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Zap className="w-16 h-16 text-[#FFC107] mx-auto mb-6" />
            <h2 className="text-4xl lg:text-5xl text-white mb-6 tracking-tight">
              Safety First
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              All our electrical products meet ISI standards and carry proper certifications. 
              We recommend professional installation for all electrical work to ensure safety and compliance.
            </p>
            <div className="inline-block bg-[#FFC107] px-8 py-3 text-[#0f0f0f]">
              ✓ 100% ISI Certified Products
            </div>
          </motion.div>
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
              Need Electrical Supplies?
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              Get a customized quote for your electrical requirements
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Get Quote Now
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}