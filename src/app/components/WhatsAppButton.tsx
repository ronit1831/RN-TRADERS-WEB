import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { trackEvent } from "../utils/analytics";

export function WhatsAppButton() {
  const phoneNumber = "919050512555"; // WhatsApp format without +
  const message = encodeURIComponent("Hello! I'd like to inquire about RN Traders products.");

  const handleClick = () => {
    trackEvent('whatsapp_click', {
      source: 'floating_button',
      phoneNumber: phoneNumber,
    });
  };

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Chat with RN Traders on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-[#20BA5A] transition-colors group"
    >
      <MessageCircle size={28} className="sm:w-8 sm:h-8 group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FFC107] rounded-full animate-pulse" />
    </motion.a>
  );
}