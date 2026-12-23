import { motion } from "motion/react";
import { useState } from "react";
import { BookOpen, FileText, Lightbulb, TrendingUp } from "lucide-react";
import { Footer } from "../components/Footer";

export function KnowledgeCenter() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openArticle, setOpenArticle] = useState<string | null>(null);
  const articles = [
    {
      category: "Material Guide",
      title: "Choosing the Right Sanitary Fittings for Your Project",
      excerpt:
        "Learn about different types of sanitary fittings, materials, and applications to make informed decisions for bathroom and kitchen installations.",
      icon: FileText,
    },
    {
      category: "Safety Best Practices",
      title: "Essential PPE for Construction Sites",
      excerpt:
        "Discover the critical personal protective equipment every construction worker needs and how to ensure compliance with safety regulations.",
      icon: Lightbulb,
    },
    {
      category: "Industry Insights",
      title: "Modern Bathroom Fixture Trends 2026",
      excerpt:
        "Stay ahead with the latest trends in sustainable sanitary ware and innovative plumbing solutions shaping the industry.",
      icon: TrendingUp,
    },
    {
      category: "Material Guide",
      title: "Electrical Wiring Basics for Buildings",
      excerpt:
        "Everything you need to know about electrical cables, wire gauges, and proper installation in residential and commercial projects.",
      icon: FileText,
    },
    {
      category: "Safety Best Practices",
      title: "Electrical Safety Guidelines",
      excerpt:
        "Comprehensive guide to electrical safety equipment, proper handling, and safety protocols for electrical installations.",
      icon: Lightbulb,
    },
    {
      category: "Industry Insights",
      title: "Smart Plumbing Solutions for Modern Homes",
      excerpt:
        "Explore water-saving fixtures and smart plumbing technologies that reduce water consumption and environmental impact.",
      icon: TrendingUp,
    },
  ];

  const categories = [
    { name: "All", count: 6 },
    { name: "Material Guide", count: 2 },
    { name: "Safety Best Practices", count: 2 },
    { name: "Industry Insights", count: 2 },
  ];
  const visibleArticles = activeCategory === "All" ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1768321901705-e7879c7b9542?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250cmFjdG9yJTIwYmx1ZXByaW50cyUyMHBsYW5uaW5nfGVufDF8fHx8MTc3MzEzMTMxMHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Knowledge Center"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <BookOpen className="w-20 h-20 text-[#FFC107] mx-auto mb-6" />
            <div className="text-[#FFC107] text-sm tracking-[0.3em] mb-4">
              KNOWLEDGE CENTER
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Learn & Explore
              <br />
              <span className="text-[#FFC107]">Construction Insights</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Expert guides, safety tips, and industry insights to empower your construction projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar - Categories */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8"
              >
                <h3 className="text-xl text-[#0f0f0f] mb-6">Categories</h3>
                <ul className="space-y-4">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(category.name)}
                        className={`w-full flex items-center justify-between transition-colors ${activeCategory === category.name ? "text-amber-700 font-medium" : "text-gray-700 hover:text-amber-700"}`}
                      >
                        <span>{category.name}</span>
                        <span className="text-sm text-gray-500">({category.count})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Articles Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {visibleArticles.map((article, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-gray-200 p-8 hover:shadow-2xl transition-all duration-300 group"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-[#FFC107]/10 flex items-center justify-center mr-4 group-hover:bg-[#FFC107] transition-colors">
                        <article.icon className="w-6 h-6 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
                      </div>
                      <span className="text-sm text-[#FFC107]">{article.category}</span>
                    </div>

                    <h3 className="text-xl text-[#0f0f0f] mb-3 group-hover:text-[#FFC107] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{article.excerpt}</p>

                    {openArticle === article.title && (
                      <p className="mt-4 text-gray-600 leading-relaxed">
                        {article.excerpt} For product-specific guidance, sizing, or a quotation for your site, contact RN Traders and we will help you choose the right material for the job.
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenArticle(openArticle === article.title ? null : article.title)}
                      className="mt-6 text-amber-700 hover:text-amber-800 transition-colors inline-flex items-center"
                    >
                      {openArticle === article.title ? "Show Less" : "Read More"}
                      <svg
                        className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#FFC107]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl text-[#0f0f0f] mb-6 tracking-tight">
              Need Expert Advice?
            </h2>
            <p className="text-xl text-[#0f0f0f]/80 mb-12">
              Our team is ready to help you with material selection and project planning
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-[#0f0f0f] text-white hover:bg-[#0f0f0f]/90 transition-colors"
            >
              Contact Our Experts
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}