import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { WhatsAppButton } from "./WhatsAppButton";
import { ScrollToTop } from "./ScrollToTop";
import { GlowingCursor } from "./GlowingCursor";
import { SplashScreen } from "./SplashScreen";
import { AnalyticsTracker } from "./AnalyticsTracker";
import { useState, useEffect } from "react";

export function Root() {
  const [showSplash, setShowSplash] = useState(true);
  const [hasShownSplash, setHasShownSplash] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkIfMobile = () => {
      // Check if it's a touch-only device (no mouse)
      const isTouchOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
      // Check screen size - consider tablets as mobile too
      const isSmallScreen = window.innerWidth < 1024;
      
      return isTouchOnly || (isSmallScreen && navigator.maxTouchPoints > 0);
    };

    setIsMobile(checkIfMobile());

    // Check if splash has been shown in this session
    const splashShown = sessionStorage.getItem("splashShown");
    if (splashShown) {
      setShowSplash(false);
      setHasShownSplash(true);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setHasShownSplash(true);
    sessionStorage.setItem("splashShown", "true");
  };

  return (
    <>
      {showSplash && !hasShownSplash && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      <div className={`min-h-screen relative ${!isMobile ? 'cursor-none' : ''}`}>
        <ScrollToTop />
        <GlowingCursor />
        <Navigation />
        <Outlet />
        <WhatsAppButton />
        <AnalyticsTracker />
      </div>
    </>
  );
}