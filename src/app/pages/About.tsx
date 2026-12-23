import { motion } from "motion/react";
import { Target, Eye, Lightbulb, Users, TrendingUp, Heart, Sparkles } from "lucide-react";
import { Footer } from "../components/Footer";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Transparency",
      description: "Honest communication and clear pricing in every interaction",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Building long-term relationships through reliable service",
    },
    {
      icon: TrendingUp,
      title: "Modern Efficiency",
      description: "Streamlined processes built for today's construction needs",
    },
    {
      icon: Lightbulb,
      title: "Fresh Thinking",
      description: "New generation approach to construction supply",
    },
  ];

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1715156153744-d5fd2f1f66eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGFyY2hpdGVjdHVyZSUyMG1vZGVybiUyMGdsYXNzfGVufDF8fHx8MTc3MzEzMTMxMXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="About RN Traders"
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
              <span className="text-[#FFC107] text-sm">ABOUT US</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              A New Standard in
              <br />
              <span className="text-[#FFC107]">Construction Supply</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              OUR STORY
            </div>
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] tracking-tight mb-8">
              Built on Fresh Thinking & Modern Values
            </h2>
            
            <div className="space-y-6 text-left">
              <p className="text-xl text-gray-600 leading-relaxed">
                RN Traders is a newly established construction materials and safety
                equipment supply company, built with a clear vision: to bring transparency,
                efficiency, and modern business practices to the construction supply industry.
              </p>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Unlike traditional suppliers, we don't rely on decades of history or
                outdated processes. Instead, we leverage fresh thinking, modern systems,
                and honest communication to serve contractors, builders, and developers
                who value reliability and clarity.
              </p>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                As a new company, we have the unique advantage of building everything
                from scratch — our processes, our supplier relationships, and our customer
                service standards — all designed with today's construction needs in mind.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #FFC107 0, #FFC107 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 border-l-8 border-[#FFC107] hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-[#FFC107]/5 rounded-full -mr-16 -mt-16"
                whileHover={{ scale: 3 }}
                transition={{ duration: 0.5 }}
              />
              <Target className="w-16 h-16 text-[#FFC107] mb-6 relative z-10" />
              <h2 className="text-3xl text-[#0f0f0f] mb-6 relative z-10">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed relative z-10">
                To provide construction projects with quality materials and safety equipment
                through transparent pricing, efficient service, and honest communication.
                We're building a supply business where trust comes first.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 border-l-8 border-[#FFC107] hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-[#FFC107]/5 rounded-full -mr-16 -mt-16"
                whileHover={{ scale: 3 }}
                transition={{ duration: 0.5 }}
              />
              <Eye className="w-16 h-16 text-[#FFC107] mb-6 relative z-10" />
              <h2 className="text-3xl text-[#0f0f0f] mb-6 relative z-10">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed relative z-10">
                To become the preferred construction supply partner for clients who value
                transparency and reliability. We envision a future where honest business
                practices are the norm, and where new companies can earn trust through
                consistent, quality service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-[#0f0f0f] relative overflow-hidden">
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              CORE VALUES
            </div>
            <h2 className="text-5xl lg:text-6xl text-white tracking-tight">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 bg-[#FFC107]/10 border-2 border-[#FFC107]/30 mb-6 group-hover:bg-[#FFC107] group-hover:border-[#FFC107] transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <value.icon className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
                </motion.div>
                <h3 className="text-xl text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              OUR ADVANTAGE
            </div>
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] tracking-tight mb-8">
              Why Being New is Our Strength
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-12 border-l-4 border-[#FFC107]"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl text-[#0f0f0f] mb-3 flex items-center">
                  <div className="w-2 h-2 bg-[#FFC107] mr-3" />
                  No Legacy Baggage
                </h3>
                <p className="text-lg text-gray-600 pl-5">
                  We're not stuck with outdated systems or old-school thinking. Every
                  process we've built is modern, efficient, and customer-focused.
                </p>
              </div>

              <div>
                <h3 className="text-2xl text-[#0f0f0f] mb-3 flex items-center">
                  <div className="w-2 h-2 bg-[#FFC107] mr-3" />
                  Technology-First Approach
                </h3>
                <p className="text-lg text-gray-600 pl-5">
                  From inquiry to delivery, we use modern tools to keep you informed
                  and make the process seamless.
                </p>
              </div>

              <div>
                <h3 className="text-2xl text-[#0f0f0f] mb-3 flex items-center">
                  <div className="w-2 h-2 bg-[#FFC107] mr-3" />
                  Hungry to Prove Ourselves
                </h3>
                <p className="text-lg text-gray-600 pl-5">
                  As a new company, we go the extra mile to earn your trust. Your
                  satisfaction is how we build our reputation.
                </p>
              </div>

              <div>
                <h3 className="text-2xl text-[#0f0f0f] mb-3 flex items-center">
                  <div className="w-2 h-2 bg-[#FFC107] mr-3" />
                  Flexible & Adaptive
                </h3>
                <p className="text-lg text-gray-600 pl-5">
                  Without rigid bureaucracy, we can quickly adapt to your needs and
                  provide tailored solutions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#FFC107] relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #0f0f0f 0, #0f0f0f 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Experience the Difference
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              Partner with a supply company that puts transparency and trust first
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors transform hover:scale-105 duration-300"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}