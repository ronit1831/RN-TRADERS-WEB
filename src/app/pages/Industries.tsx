import { motion } from "motion/react";
import { Building, Building2, Factory, Home } from "lucide-react";
import { Footer } from "../components/Footer";

export function Industries() {
  const industries = [
    {
      icon: Home,
      title: "Residential Construction",
      description:
        "Supporting home builders and residential developers with quality sanitary fittings, electrical supplies, and hardware for modern homes.",
      services: [
        "Sanitary fittings and fixtures",
        "Plumbing supplies and pipes",
        "Electrical wiring and switches",
        "Hardware and door fittings",
      ],
    },
    {
      icon: Building2,
      title: "Commercial Construction",
      description:
        "Powering commercial projects including offices, retail spaces, and multi-story buildings with comprehensive material solutions.",
      services: [
        "Commercial bathroom fixtures",
        "Electrical distribution systems",
        "Commercial safety equipment",
        "Bulk hardware supply",
      ],
    },
    {
      icon: Building,
      title: "Infrastructure Projects",
      description:
        "Enabling large-scale infrastructure development with reliable supply chains and quality electrical, plumbing, and safety equipment.",
      services: [
        "Industrial plumbing systems",
        "Heavy-duty electrical supplies",
        "Safety equipment and PPE",
        "Project consultation",
      ],
    },
    {
      icon: Factory,
      title: "Industrial Facilities",
      description:
        "Serving industrial construction needs with specialized electrical systems, plumbing solutions, and safety equipment for factories and warehouses.",
      services: [
        "Industrial electrical systems",
        "Specialized plumbing solutions",
        "Industrial safety gear",
        "Technical support",
      ],
    },
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1715156153744-d5fd2f1f66eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGFyY2hpdGVjdHVyZSUyMG1vZGVybiUyMGdsYXNzfGVufDF8fHx8MTc3MzEzMTMxMXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Industries"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              INDUSTRIES WE SERVE
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Powering Construction
              <br />
              <span className="text-[#FFC107]">Across All Sectors</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-12 border-l-8 border-[#FFC107] hover:shadow-2xl transition-shadow duration-300"
              >
                <industry.icon className="w-16 h-16 text-[#FFC107] mb-6" />
                <h2 className="text-3xl text-[#0f0f0f] mb-4">{industry.title}</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {industry.description}
                </p>
                <div className="space-y-3">
                  <div className="text-sm text-[#FFC107] tracking-wider mb-2">
                    OUR SERVICES
                  </div>
                  {industry.services.map((service, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-2 h-2 bg-[#FFC107] mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-white mb-6 tracking-tight">
              No Matter Your Industry,
              <br />
              <span className="text-[#FFC107]">We Have You Covered</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              Partner with RN Traders for reliable material supply and expert support
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#FFC107] text-[#0f0f0f] hover:bg-[#FFD54F] transition-colors"
            >
              Discuss Your Project
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}