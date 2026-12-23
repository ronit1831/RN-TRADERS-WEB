import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Sparkles } from "lucide-react";
import { Footer } from "../components/Footer";
import { projectId, publicAnonKey } from "/utils/supabase/info";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "Product quotation",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", phone: "", company: "", subject: "Product quotation", message: "" });
      } else {
        console.error("Form submission error:", result);
        setSubmitStatus("error");
        }
    } catch (error) {
      console.error("Network error submitting form:", error);
      setSubmitStatus("error");
      } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f]/70 to-[#0f0f0f]/45 z-10" />
        <img
          src="https://images.unsplash.com/photo-1768321901705-e7879c7b9542?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250cmFjdG9yJTIwYmx1ZXByaW50cyUyMHBsYW5uaW5nfGVufDF8fHx8MTc3MzEzMTMxMHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Contact Us"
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
              <span className="text-[#FFC107] text-sm">GET IN TOUCH</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight">
              Let's Work Together
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Reach out to discuss your construction supply needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white border border-gray-200 p-12 hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-3xl text-[#0f0f0f] mb-2">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form and we'll respond promptly
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <label htmlFor="contact-name" className="block text-sm text-gray-700 mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all"
                      />
                    </div>
                    <div className="relative">
                      <label htmlFor="contact-email" className="block text-sm text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        id="contact-email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <label htmlFor="contact-phone" className="block text-sm text-gray-700 mb-2">Phone *</label>
                      <input
                        type="tel"
                        required
                        id="contact-phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all"
                      />
                    </div>
                    <div className="relative">
                      <label htmlFor="contact-company" className="block text-sm text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        id="contact-company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="contact-subject" className="block text-sm text-gray-700 mb-2">Enquiry Type</label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white"
                    >
                      <option>Product quotation</option>
                      <option>Material sourcing</option>
                      <option>Safety equipment</option>
                      <option>Delivery enquiry</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="relative">
                    <label htmlFor="contact-message" className="block text-sm text-gray-700 mb-2">Message *</label>
                    <textarea
                      required
                      rows={6}
                      id="contact-message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-[#FFC107] text-[#0f0f0f] hover:bg-[#FFD54F] transition-colors flex items-center justify-center group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                  >
                    <span className="relative z-10 flex items-center">
                      <Send className="w-5 h-5 mr-2" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </motion.button>
                  {submitStatus === "success" && (
                    <p role="status" className="border border-green-300 bg-green-50 text-green-800 px-4 py-3">Thank you. Your enquiry has been sent and we will get back to you promptly.</p>
                  )}
                  {submitStatus === "error" && (
                    <p role="alert" className="border border-red-300 bg-red-50 text-red-800 px-4 py-3">Your enquiry could not be sent. Please call +91 90505 12555 or email <a className="underline" href="mailto:rntraders@ronitwadhwa.com">rntraders@ronitwadhwa.com</a>.</p>
                  )}
                  <p className="text-sm text-gray-500">We use these details only to respond to your enquiry.</p>
                </form>
              </div>
            </motion.div>

            {/* Business Inquiry Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl text-[#0f0f0f] mb-6">Business Inquiries</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Whether you're a contractor, developer, or construction company, we're
                  here to support your material and safety equipment needs with
                  transparent service and reliable delivery.
                </p>
              </div>

              <div className="bg-gray-50 p-8 border-l-4 border-[#FFC107]">
                <h4 className="text-lg text-[#0f0f0f] mb-4">What We Can Help With:</h4>
                <ul className="space-y-3">
                  {[
                    "Product quotations and pricing",
                    "Material sourcing and supply",
                    "Safety equipment recommendations",
                    "Delivery coordination",
                    "Long-term supply partnerships",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <div className="w-2 h-2 bg-[#FFC107] mt-2 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFC107]/10 border border-[#FFC107]/30 p-8">
                <div className="flex items-center mb-4">
                  <Sparkles className="w-6 h-6 text-[#FFC107] mr-2" />
                  <h4 className="text-lg text-[#0f0f0f]">Quick Response</h4>
                </div>
                <p className="text-gray-700">
                  We typically respond to all inquiries within a few hours during
                  business hours. Your time matters to us.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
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
              REACH US
            </div>
            <h2 className="text-5xl lg:text-6xl text-white tracking-tight">
              Contact Information
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-[#FFC107]/10 border-2 border-[#FFC107]/30 mb-6 group-hover:bg-[#FFC107] group-hover:border-[#FFC107] transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Phone className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
              </motion.div>
              <h3 className="text-xl text-white mb-3">Phone</h3>
              <a
                href="tel:+919050512555"
                className="text-[#FFC107] hover:text-[#FFD54F] transition-colors text-lg"
              >
                +91 90505 12555
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center group"
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-[#FFC107]/10 border-2 border-[#FFC107]/30 mb-6 group-hover:bg-[#FFC107] group-hover:border-[#FFC107] transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Mail className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
              </motion.div>
              <h3 className="text-xl text-white mb-3">Email</h3>
              <a
                href="mailto:rntraders@ronitwadhwa.com"
                className="text-[#FFC107] hover:text-[#FFD54F] transition-colors text-lg"
              >
                rntraders@ronitwadhwa.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center group"
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-[#FFC107]/10 border-2 border-[#FFC107]/30 mb-6 group-hover:bg-[#FFC107] group-hover:border-[#FFC107] transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <MapPin className="w-10 h-10 text-[#FFC107] group-hover:text-[#0f0f0f] transition-colors" />
              </motion.div>
              <h3 className="text-xl text-white mb-3">Location</h3>
              <p className="text-gray-400 text-lg">Gurugram, India</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visit Our Office */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white p-8 shadow-xl border-l-4 border-[#FFC107]">
              <div className="flex items-start">
                <MapPin className="w-8 h-8 text-[#FFC107] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl text-[#0f0f0f] mb-3">Visit Our Office</h3>
                  <p className="text-gray-600 mb-4">
                    RN Traders Office Location<br />
                    Gurugram, India
                  </p>
                  <a
                    href="https://maps.app.goo.gl/SJ9DZtaF2bKKVT118"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#FFC107] hover:text-[#FFD54F] transition-colors text-lg font-medium"
                  >
                    Get Directions
                    <svg
                      className="ml-2 w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}