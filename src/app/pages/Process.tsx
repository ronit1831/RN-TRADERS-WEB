import { motion } from "motion/react";
import { MessageCircle, Search, CheckCircle, Truck, Package } from "lucide-react";
import { Footer } from "../components/Footer";

export function Process() {
  const steps = [
    {
      icon: MessageCircle,
      number: "01",
      title: "Client Consultation",
      description:
        "We begin by understanding your project requirements, timelines, and material specifications. Our team works closely with you to identify the best solutions.",
      details: [
        "Initial project assessment",
        "Material requirement analysis",
        "Budget discussion",
        "Timeline planning",
      ],
    },
    {
      icon: Search,
      number: "02",
      title: "Product Sourcing",
      description:
        "Based on your needs, we source the highest quality materials from trusted manufacturers and suppliers, ensuring premium standards.",
      details: [
        "Vendor selection",
        "Quality verification",
        "Best price negotiation",
        "Material specifications confirmation",
      ],
    },
    {
      icon: CheckCircle,
      number: "03",
      title: "Quality Inspection",
      description:
        "Every product undergoes rigorous quality checks to ensure it meets industry standards and your expectations before dispatch.",
      details: [
        "Material testing",
        "Certification verification",
        "Specification matching",
        "Defect screening",
      ],
    },
    {
      icon: Package,
      number: "04",
      title: "Logistics Management",
      description:
        "We coordinate efficient transportation and handle all logistics to ensure your materials arrive safely and on schedule.",
      details: [
        "Route optimization",
        "Vehicle coordination",
        "Loading supervision",
        "Transit tracking",
      ],
    },
    {
      icon: Truck,
      number: "05",
      title: "Timely Delivery",
      description:
        "Materials are delivered to your site on time, properly packaged, and ready for use. We ensure zero delays and maximum convenience.",
      details: [
        "On-time arrival",
        "Safe unloading",
        "Material verification",
        "Documentation handover",
      ],
    },
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1768321901705-e7879c7b9542?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250cmFjdG9yJTIwYmx1ZXByaW50cyUyMHBsYW5uaW5nfGVufDF8fHx8MTc3MzEzMTMxMHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Our Process"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              OUR PROCESS
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Streamlined Excellence
              <br />
              <span className="text-[#FFC107]">From Order to Delivery</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-6">
                    <div className="text-6xl font-bold text-[#FFC107]/20 mr-6">
                      {step.number}
                    </div>
                    <div className="w-16 h-16 bg-[#FFC107] flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-[#0f0f0f]" />
                    </div>
                  </div>

                  <h2 className="text-4xl text-[#0f0f0f] mb-6">{step.title}</h2>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="space-y-3">
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-start">
                        <div className="w-2 h-2 bg-[#FFC107] mt-2 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "" : "lg:col-start-2"}>
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#FFC107]/10 transform translate-x-4 translate-y-4" />
                    <div className="relative bg-gray-100 p-12 flex items-center justify-center h-80">
                      <step.icon className="w-32 h-32 text-[#FFC107]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
              Experience Our Seamless Process
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              From consultation to delivery, we ensure excellence at every step
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}