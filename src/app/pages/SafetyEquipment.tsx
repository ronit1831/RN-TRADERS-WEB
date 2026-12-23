import { motion } from "motion/react";
import { Shield, HardHat, Eye, Hand, Footprints, Shirt, AlertTriangle } from "lucide-react";
import { Footer } from "../components/Footer";
import { Link } from "react-router";

export function SafetyEquipment() {
  const safetyCategories = [
    {
      icon: HardHat,
      title: "Head Protection",
      items: ["Safety Helmets", "Hard Hats", "Bump Caps"],
    },
    {
      icon: Eye,
      title: "Eye Protection",
      items: ["Safety Goggles", "Face Shields", "Welding Masks"],
    },
    {
      icon: Hand,
      title: "Hand Protection",
      items: ["Work Gloves", "Cut-Resistant Gloves", "Chemical Gloves"],
    },
    {
      icon: Footprints,
      title: "Foot Protection",
      items: ["Safety Boots", "Steel Toe Shoes", "Slip-Resistant Footwear"],
    },
    {
      icon: Shirt,
      title: "Body Protection",
      items: ["Safety Vests", "Coveralls", "Aprons"],
    },
    {
      icon: Shield,
      title: "Fall Protection",
      items: ["Safety Harnesses", "Lanyards", "Lifelines"],
    },
  ];

  const safetyStats = [
    { stat: "100%", label: "ISI Certified" },
    { stat: "10,000+", label: "Workers Protected" },
    { stat: "Zero", label: "Compromise on Quality" },
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1694521787162-5373b598945c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGhlbG1ldHxlbnwxfHx8fDE3NzMxMjQ0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Safety Equipment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              SAFETY FIRST
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Protecting Every Worker,
              <br />
              <span className="text-[#FFC107]">Every Day</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive PPE and safety solutions for construction sites
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety Stats */}
      <section className="relative py-20 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {safetyStats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl text-[#FFC107] mb-2">{item.stat}</div>
                <div className="text-gray-400">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Categories */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              COMPLETE PROTECTION
            </div>
            <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] tracking-tight">
              Safety Equipment Categories
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safetyCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-8 hover:bg-[#FFC107] group transition-all duration-300"
              >
                <category.icon className="w-16 h-16 text-[#FFC107] group-hover:text-[#0f0f0f] mb-6 transition-colors" />
                <h3 className="text-2xl text-[#0f0f0f] mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="text-gray-700 group-hover:text-[#0f0f0f]">
                      • {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Safety Matters */}
      <section className="py-32 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <AlertTriangle className="w-20 h-20 text-[#FFC107] mx-auto mb-8" />
            <h2 className="text-4xl lg:text-5xl text-white mb-8 tracking-tight">
              Why Safety Equipment Matters
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Construction sites present numerous hazards. Proper safety equipment isn't
              just a regulatory requirement—it's essential for protecting the lives and
              well-being of every worker.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              At RN Traders, we supply only ISI-certified, high-quality PPE that meets
              international safety standards. Your team's safety is our priority.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#FFC107]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Equip Your Team with the Best Safety Gear
            </h2>
            <Link
              to="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Request Safety Equipment Quote
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}