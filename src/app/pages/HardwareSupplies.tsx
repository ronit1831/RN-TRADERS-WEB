import { motion } from "motion/react";
import { Wrench, Lock, DoorOpen, Package } from "lucide-react";
import { Footer } from "../components/Footer";

export function HardwareSupplies() {
  const categories = [
    {
      icon: Wrench,
      name: "Stainless Steel Fasteners",
      products: [
        "SS 304 Hex Bolts - M6 to M24",
        "SS 316 Machine Screws",
        "Stainless Steel Washers - Flat & Spring",
        "SS Hex Nuts - M6 to M20",
        "Self-Tapping Screws - Phillips Head",
        "SS Wood Screws - Countersunk",
        "Allen Cap Screws - Socket Head",
        "SS U-Bolts - Various Sizes",
        "Anchor Fasteners - M8 to M16",
        "SS Threaded Rods"
      ]
    },
    {
      icon: DoorOpen,
      name: "Door Hardware Sets",
      products: [
        "Mortise Door Locks - Stainless Steel",
        "Cylindrical Door Locks",
        "Digital Door Locks - Smart Entry",
        "Door Handles - Lever Type SS",
        "Door Handles - Pull Type Brass",
        "Mortise Handles - Rose Pattern",
        "Door Closers - Hydraulic",
        "Door Stoppers - Magnetic & Floor",
        "Tower Bolts - SS 304",
        "Door Chains - Security"
      ]
    },
    {
      icon: Lock,
      name: "Cabinet Hinges",
      products: [
        "Concealed Cabinet Hinges - Soft Close",
        "Piano Hinges - Continuous",
        "Overlay Hinges - 110° Opening",
        "Glass Door Hinges",
        "Butterfly Hinges - Brass",
        "Pivot Hinges - Heavy Duty",
        "Spring Hinges - Self Closing",
        "Offset Hinges - Cabinet Door",
        "European Hinges - Clip-On",
        "H-Hinges - Decorative"
      ]
    },
    {
      icon: Package,
      name: "Drawer Slides",
      products: [
        "Ball Bearing Drawer Slides - 18 inch",
        "Soft Close Drawer Slides - 20 inch",
        "Full Extension Slides - 22 inch",
        "Undermount Drawer Slides",
        "Heavy Duty Slides - 24 inch",
        "Push-to-Open Drawer Slides",
        "Side Mount Drawer Slides",
        "Center Mount Slides",
        "Telescopic Drawer Channels",
        "Tandem Box Drawer System"
      ]
    },
    {
      icon: Wrench,
      name: "Building Hardware",
      products: [
        "Aluminum Door Channels",
        "Glass Door Fittings - Patch",
        "Sliding Door Rollers",
        "Window Handles - UPVC",
        "Curtain Brackets - Stainless",
        "Handrail Brackets - Wall Mount",
        "Corner Braces - L-Brackets",
        "Shelf Supports - Adjustable",
        "Furniture Legs - Chrome",
        "Cable Clips - Wire Management"
      ]
    },
    {
      icon: Lock,
      name: "Security Hardware",
      products: [
        "Padlocks - Brass & Steel",
        "Combination Locks",
        "Hasp & Staple Sets",
        "Security Chains - Heavy Duty",
        "Gate Latches - Auto Lock",
        "Sliding Bolt Locks",
        "Window Locks - UPVC",
        "Key Cabinets - Wall Mount",
        "Cam Locks - Cabinet",
        "Locking Pins - Safety"
      ]
    }
  ];

  const features = [
    "Premium grade materials",
    "Corrosion resistant finish",
    "Industrial strength",
    "Long-lasting durability"
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/90 to-[#0f0f0f]/70 z-10" />
        <img
          src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkd2FyZSUyMHRvb2xzfGVufDB8fHx8MTc0MTI5ODYwMHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hardware Supplies"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Wrench className="w-20 h-20 text-[#FFC107] mx-auto mb-6" />
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              PROFESSIONAL GRADE
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Hardware
              <br />
              <span className="text-[#FFC107]">Supplies</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Comprehensive range of fasteners, fittings, and building hardware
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
              Complete Hardware Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From fasteners to door hardware, we've got everything you need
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
              Why Choose Our Hardware?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Tested",
                description: "All hardware undergoes rigorous quality testing for strength and durability"
              },
              {
                title: "Wide Selection",
                description: "Extensive inventory from standard to specialized hardware items"
              },
              {
                title: "Competitive Pricing",
                description: "Best market rates with bulk order discounts and fast delivery"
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
              Looking for Specific Hardware?
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              We can source specialized hardware items for your unique requirements
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Request a Quote
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}