import { motion } from "motion/react";
import { Droplet, Wrench, ShowerHead, Bath } from "lucide-react";
import { Footer } from "../components/Footer";

export function SanitaryPlumbing() {
  const categories = [
    {
      icon: Droplet,
      name: "Bathroom Faucets & Fixtures",
      products: [
        "Single Lever Basin Mixer",
        "Wall Mounted Basin Tap",
        "Health Faucet",
        "Deck Mounted Basin Mixer",
        "Pillar Cock",
        "Long Body Bib Tap",
        "Two-in-One Angular Stop Cock",
        "Concealed Stop Cock"
      ]
    },
    {
      icon: ShowerHead,
      name: "Kitchen Sink Mixers",
      products: [
        "Single Lever Sink Mixer",
        "Swivel Spout Kitchen Tap",
        "Wall Mounted Sink Tap",
        "Pull-Out Kitchen Faucet",
        "Deck Mounted Sink Mixer",
        "Kitchen Sink Cock",
        "Sink Mixer with Swivel Spout",
        "Wall Mixer for Sink"
      ]
    },
    {
      icon: Bath,
      name: "Toilets & Basins",
      products: [
        "One-Piece EWC (S-Trap)",
        "Wall-Hung Toilet",
        "Table Top Wash Basin",
        "Wall-Mounted Basin",
        "Pedestal Wash Basin",
        "Counter Top Basin",
        "Wall Hung Basin",
        "Floor Mounted EWC (P-Trap)",
        "Under Counter Basin",
        "Art Basin"
      ]
    },
    {
      icon: ShowerHead,
      name: "Shower Heads & Sets",
      products: [
        "Overhead Shower 8-inch",
        "Rain Shower 10-inch",
        "Shower Panel",
        "Hand Shower with Holder",
        "Shower Arm",
        "Shower Head 6-inch",
        "Rain Shower with Arm",
        "Cascade Overhead Shower"
      ]
    },
    {
      icon: Wrench,
      name: "PVC Plumbing Pipes",
      products: [
        "SWR Pipes 110mm",
        "CPVC Pipes 1/2 inch",
        "PVC Pressure Pipes 3/4 inch",
        "PVC Column Pipes 1 inch",
        "uPVC Pipes 2 inch",
        "CPVC SDR 11 Pipes",
        "SWR Fittings - Elbow 90°",
        "PVC Tee Fittings"
      ]
    },
    {
      icon: Droplet,
      name: "Sanitary Accessories",
      products: [
        "Soap Dispenser",
        "Towel Ring",
        "Robe Hook",
        "Toilet Paper Holder",
        "Towel Rail 24-inch",
        "Soap Dish",
        "Tumbler Holder",
        "Corner Shelf"
      ]
    }
  ];

  const features = [
    "Premium branded products",
    "Water-efficient fixtures",
    "Corrosion-resistant materials",
    "Modern & classic designs"
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1620626011761-996317b8d101?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMGZhdWNldHxlbnwwfHx8fDE3NDEyOTg2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Sanitary & Plumbing"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Droplet className="w-20 h-20 text-[#FFC107] mx-auto mb-6" />
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              PREMIUM QUALITY
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Sanitary, Plumbing
              <br />
              <span className="text-[#FFC107]">& Fixtures</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Premium bathroom and kitchen fittings from leading brands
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
              Our Product Range
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive selection of sanitary and plumbing products for every need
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

      {/* Why Choose Us */}
      <section className="relative py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Why Choose Our Plumbing Solutions?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Brands",
                description: "We source products from trusted, industry-leading manufacturers worldwide"
              },
              {
                title: "Quality Assured",
                description: "100% genuine products with manufacturer warranties and quality certifications"
              },
              {
                title: "Expert Guidance",
                description: "Professional consultation for product selection and installation requirements"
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

      {/* CTA */}
      <section className="relative py-32 bg-[#FFC107]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Need Help Choosing the Right Products?
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              Our experts are here to guide you through product selection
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