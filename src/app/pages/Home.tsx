import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { trackEvent } from "../utils/analytics";
import {
  HardHat,
  Package,
  Wrench,
  Shield,
  MessageSquare,
  IndianRupee,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Building2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { Footer } from "../components/Footer";

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated Background */}
        <motion.div
          style={{
            y: useTransform(scrollYProgress, [0, 1], [0, 200]),
          }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 via-[#0f0f0f]/55 to-[#FFC107]/20 z-10" />
          <img
            src="https://images.unsplash.com/photo-1694521787162-5373b598945c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGhlbG1ldHxlbnwxfHx8fDE3NzMxMjQ0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Construction Excellence"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Floating particles animation */}
        <div className="absolute inset-0 z-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#FFC107] rounded-full"
              animate={{
                y: [0, -1000],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: "100%",
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-[#FFC107]/10 border border-[#FFC107]/30 mb-6 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Sparkles className="w-4 h-4 text-[#FFC107] mr-2" />
              <span className="text-[#FFC107] text-sm">New Generation Construction Supply</span>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl lg:text-8xl text-white mb-6 tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Building Trust in
              <br />
              <span className="text-[#FFC107]">Construction Supply</span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              RN Traders provides construction materials and safety equipment with a
              focus on transparency, efficiency, and reliable service
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                to="/products"
                onClick={() => trackEvent('cta_click', { button: 'Explore Products', location: 'hero' })}
                className="group px-8 sm:px-10 py-4 sm:py-5 bg-[#FFC107] text-[#0f0f0f] text-base sm:text-lg hover:bg-[#FFD54F] transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center justify-center relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Explore Products
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_click', { button: 'Request a Quote', location: 'hero' })}
                className="group px-8 sm:px-10 py-4 sm:py-5 bg-transparent border-2 border-white text-white text-base sm:text-lg hover:bg-white hover:text-[#0f0f0f] transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden"
              >
                <span className="relative z-10">Request a Quote</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center relative overflow-hidden">
            <motion.div
              className="w-1 h-3 bg-[#FFC107] rounded-full mt-2"
              animate={{ y: [0, 20, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* New Generation Section */}
      <NewGenerationSection />

      {/* Why Choose Section */}
      <WhyChooseSection />

      {/* Product Categories */}
      <ProductCategories />

      {/* Industries Section */}
      <IndustriesSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Transparency Commitment */}
      <TransparencySection />

      {/* Founder Message */}
      <FounderMessage />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  );
}

function NewGenerationSection() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-[#FFC107]/10 border border-[#FFC107]/30 mb-6">
              <Sparkles className="w-4 h-4 text-[#FFC107] mr-2" />
              <span className="text-[#FFC107] text-sm">FRESH THINKING</span>
            </div>
            
            <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] mb-8 tracking-tight">
              A New Generation
              <br />
              <span className="text-[#FFC107]">Construction Supply Partner</span>
            </h2>

            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              RN Traders was created with the belief that the construction supply
              industry needs a more transparent, responsive, and modern approach.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Instead of outdated processes and unclear communication, RN Traders
              focuses on building trust through modern business practices.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                "Clear Pricing",
                "Honest Communication",
                "Reliable Sourcing",
                "Efficient Delivery",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-2"
                >
                  <div className="w-2 h-2 bg-[#FFC107]" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFC107]/20 to-transparent transform group-hover:scale-105 transition-transform duration-500" />
              <img
                src="https://images.unsplash.com/photo-1629649933424-42da2426e3ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGNvbnN0cnVjdGlvbiUyMHN0ZWVsfGVufDF8fHx8MTc3MzEzMTMwOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Construction"
                className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 border-4 border-[#FFC107] transform translate-x-6 translate-y-6 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const features = [
    {
      icon: IndianRupee,
      title: "Transparent Business Practices",
      description: "Clear pricing with no hidden costs or surprises",
    },
    {
      icon: Target,
      title: "Reliable Product Sourcing",
      description: "Quality materials from trusted suppliers",
    },
    {
      icon: MessageSquare,
      title: "Fast Communication",
      description: "Quick responses and clear updates throughout",
    },
    {
      icon: Users,
      title: "Flexible Client Support",
      description: "Tailored solutions for your specific needs",
    },
    {
      icon: Zap,
      title: "Modern Operations",
      description: "Efficient systems built for today's demands",
    },
  ];

  return (
    <section className="py-32 bg-gray-50 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #FFC107 0, #FFC107 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
            WHY CHOOSE US
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] tracking-tight">
            Built Different, Built Better
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-transparent hover:border-[#FFC107] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFC107]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
              <feature.icon className="w-16 h-16 text-[#FFC107] mb-6 group-hover:scale-110 transition-transform relative z-10" />
              <h3 className="text-2xl text-[#0f0f0f] mb-4 relative z-10">{feature.title}</h3>
              <p className="text-gray-600 relative z-10">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCategories() {
  const categories = [
    {
      icon: Building2,
      title: "Sanitary, Plumbing & Fixtures",
      description: "Complete range of sanitary ware, plumbing pipes, and bathroom fixtures",
      link: "/products#sanitary",
    },
    {
      icon: Package,
      title: "Hardware Supplies",
      description: "Quality hardware fittings, fasteners, and accessories",
      link: "/products#hardware",
    },
    {
      icon: Wrench,
      title: "Electrical Supplies",
      description: "Electrical cables, switches, panels, and lighting solutions",
      link: "/products#electrical",
    },
    {
      icon: Shield,
      title: "Safety Equipment",
      description: "Comprehensive PPE and safety solutions",
      link: "/safety-equipment",
    },
  ];

  return (
    <section className="py-32 bg-[#0f0f0f] relative overflow-hidden">
      {/* Animated grid background */}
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
          backgroundImage: 'linear-gradient(#FFC107 1px, transparent 1px), linear-gradient(90deg, #FFC107 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
            OUR OFFERINGS
          </div>
          <h2 className="text-5xl lg:text-6xl text-white tracking-tight">
            Product Categories
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={category.link}
                className="group block bg-white/5 backdrop-blur-sm p-8 hover:bg-[#FFC107] transition-all duration-300 transform hover:scale-105 border border-[#FFC107]/20 hover:border-[#FFC107] relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#FFC107]/10 to-transparent"
                  whileHover={{ scale: 1.5, rotate: 45 }}
                  transition={{ duration: 0.5 }}
                />
                <category.icon className="w-16 h-16 text-[#FFC107] group-hover:text-[#0f0f0f] mb-6 group-hover:scale-110 transition-all relative z-10" />
                <h3 className="text-2xl text-white group-hover:text-[#0f0f0f] mb-4 relative z-10">{category.title}</h3>
                <p className="text-gray-400 group-hover:text-[#0f0f0f]/80 mb-4 relative z-10">{category.description}</p>
                <div className="flex items-center text-[#FFC107] group-hover:text-[#0f0f0f] group-hover:gap-2 transition-all relative z-10">
                  Explore
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  const industries = [
    { name: "Residential Construction", icon: "🏠" },
    { name: "Commercial Construction", icon: "🏢" },
    { name: "Infrastructure Projects", icon: "🌉" },
    { name: "Industrial Sites", icon: "🏭" },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
            WHO WE SERVE
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] tracking-tight mb-6">
            Industries We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Supporting diverse construction sectors with tailored solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-8 hover:bg-[#FFC107] group transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <div className="text-5xl mb-4">{industry.icon}</div>
              <h3 className="text-xl text-[#0f0f0f] relative z-10">{industry.name}</h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/industries"
            className="inline-flex items-center text-[#0f0f0f] group text-lg hover:text-[#FFC107] transition-colors"
          >
            Learn More About Our Industries
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { title: "Requirement Discussion", icon: "💬" },
    { title: "Product Sourcing", icon: "🔍" },
    { title: "Quality Verification", icon: "✅" },
    { title: "Logistics Coordination", icon: "📦" },
    { title: "Delivery", icon: "🚚" },
  ];

  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
            HOW WE WORK
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] tracking-tight">
            Our Process
          </h2>
        </motion.div>

        <div className="relative">
          {/* Animated timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200" />
          <motion.div
            className="hidden lg:block absolute top-1/2 left-0 h-1 bg-[#FFC107]"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 bg-white border-4 border-[#FFC107] text-4xl mb-4 relative z-10"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {step.icon}
                </motion.div>
                <h3 className="text-lg text-[#0f0f0f]">{step.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/process"
            className="inline-flex items-center text-[#0f0f0f] group text-lg hover:text-[#FFC107] transition-colors"
          >
            Learn About Our Process in Detail
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function TransparencySection() {
  const commitments = [
    {
      icon: MessageSquare,
      title: "Honest Communication",
      description: "No false promises, just clear and truthful updates",
    },
    {
      icon: IndianRupee,
      title: "Clear Quotations",
      description: "Transparent pricing with detailed breakdowns",
    },
    {
      icon: CheckCircle,
      title: "Reliable Sourcing",
      description: "Verified suppliers and quality materials",
    },
    {
      icon: TrendingUp,
      title: "Dependable Timelines",
      description: "Realistic schedules we actually meet",
    },
  ];

  return (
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
            OUR COMMITMENT
          </div>
          <h2 className="text-5xl lg:text-6xl text-white tracking-tight mb-6">
            Transparent Business
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Building trust through honesty and clarity in everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {commitments.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-[#FFC107]/10 border-2 border-[#FFC107]/30 mb-6 group-hover:bg-[#FFC107] group-hover:border-[#FFC107] transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <item.icon className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
              </motion.div>
              <h3 className="text-xl text-white mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FounderMessage() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
            FROM THE FOUNDER
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] tracking-tight">
            Message from the Founder
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute top-0 left-0 text-[#FFC107] text-9xl opacity-10 leading-none">
            "
          </div>
          <div className="bg-gray-50 p-12 border-l-4 border-[#FFC107] relative">
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              RN Traders was started with a simple goal — to build a construction supply
              business that values transparency, efficiency, and long-term partnerships.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              As a new company, we have the advantage of building our systems from the
              ground up using modern processes and a strong focus on customer trust. We're
              not here to claim decades of experience, but to prove our commitment through
              reliable service and honest business practices.
            </p>
            <div className="mt-8 flex items-center">
              <div className="w-16 h-16 bg-[#FFC107] flex items-center justify-center text-[#0f0f0f] text-2xl mr-4">
                RW
              </div>
              <div>
                <div className="text-lg text-[#0f0f0f]">Ronit Wadhwa</div>
                <div className="text-sm text-gray-600">Founder, RN Traders</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 bg-[#FFC107] relative overflow-hidden">
      {/* Animated background pattern */}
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
          <h2 className="text-5xl lg:text-6xl text-[#0f0f0f] mb-6 tracking-tight">
            Ready to Build With Trust?
          </h2>
          <p className="text-xl text-[#0f0f0f]/80 mb-12">
            Experience transparent construction supply with RN Traders
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="group px-10 py-5 bg-[#0f0f0f] text-white text-lg hover:bg-[#0f0f0f]/90 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center relative overflow-hidden"
            >
              <span className="relative z-10">Get Started Today</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
            <a
              href="tel:+919050512555"
              className="px-10 py-5 bg-transparent border-2 border-[#0f0f0f] text-[#0f0f0f] text-lg hover:bg-[#0f0f0f] hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Call +91 90505 12555
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}