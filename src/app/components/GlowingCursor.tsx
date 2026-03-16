import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function GlowingCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile/touch device - only for actual mobile devices
    const checkIfMobile = () => {
      // Check if it's a touch-only device (no mouse)
      const isTouchOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
      // Check screen size - consider tablets as mobile too
      const isSmallScreen = window.innerWidth < 1024;
      
      return isTouchOnly || (isSmallScreen && navigator.maxTouchPoints > 0);
    };

    setIsMobile(checkIfMobile());

    // Don't add mouse listeners on mobile
    if (checkIfMobile()) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Don't render cursor on mobile devices
  if (isMobile) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#FFC107] rounded-full z-[9999] mix-blend-difference"
        style={{ pointerEvents: "none" }}
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Glowing ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#FFC107]/50 rounded-full z-[9998]"
        style={{ 
          pointerEvents: "none",
          boxShadow: "0 0 20px rgba(255, 193, 7, 0.3)",
        }}
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
        }}
      />
    </>
  );
}