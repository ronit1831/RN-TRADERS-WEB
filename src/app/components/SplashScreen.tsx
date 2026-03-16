import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Step 0: Show RN
    const timer1 = setTimeout(() => setStep(1), 1200);
    // Step 1: Show TRADERS
    const timer2 = setTimeout(() => setStep(2), 2600);
    // Step 2: Hold complete logo
    const timer3 = setTimeout(() => setStep(3), 4200);
    // Step 3: Fade out and complete
    const timer4 = setTimeout(() => onComplete(), 5400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-[#0f0f0f] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: step === 3 ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFC107]/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main logo container */}
      <div className="relative z-10 flex flex-col items-center px-4">
        {/* RN */}
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: step >= 0 ? 1 : 0, y: step >= 0 ? 0 : 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.h1
            className="text-6xl sm:text-8xl md:text-9xl font-bold text-[#FFC107] tracking-wider"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            RN
          </motion.h1>
        </motion.div>

        {/* TRADERS */}
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-[0.3em] sm:tracking-[0.5em] mt-2"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            TRADERS
          </motion.h2>
        </motion.div>

        {/* Underline animation */}
        <motion.div
          className="h-[2px] bg-gradient-to-r from-transparent via-[#FFC107] to-transparent mt-6"
          initial={{ width: 0, opacity: 0 }}
          animate={{ 
            width: step >= 1 ? "200px" : 0,
            opacity: step >= 1 ? 1 : 0 
          }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
          style={{ width: step >= 1 ? "min(300px, 80vw)" : 0 }}
        />

        {/* Tagline */}
        <motion.p
          className="text-white/60 text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          PREMIUM SUPPLIES
        </motion.p>
      </div>

      {/* Glowing circle effect */}
      <motion.div
        className="absolute w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, #FFC107 0%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: step >= 1 ? 1.5 : 0,
          opacity: step >= 1 ? 0.2 : 0 
        }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Loading indicator */}
      <motion.div
        className="absolute bottom-12 sm:bottom-20 left-1/2 -translate-x-1/2 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 1 ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-[#FFC107] rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}