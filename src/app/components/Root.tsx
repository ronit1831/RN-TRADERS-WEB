import { Outlet, useLocation } from "react-router";
import { Navigation } from "./Navigation";
import { WhatsAppButton } from "./WhatsAppButton";
import { ScrollToTop } from "./ScrollToTop";
import { GlowingCursor } from "./GlowingCursor";
import { AnalyticsTracker } from "./AnalyticsTracker";
import { useEffect } from "react";

const pageTitles: Record<string, string> = {
  "/": "RN Traders - Sanitary, Plumbing & Electrical Supplies",
  "/about": "About Us | RN Traders",
  "/products": "Products | RN Traders",
  "/sanitary-plumbing": "Sanitary & Plumbing Supplies | RN Traders",
  "/hardware-supplies": "Hardware Supplies | RN Traders",
  "/electrical-supplies": "Electrical Supplies | RN Traders",
  "/safety-equipment": "Safety Equipment | RN Traders",
  "/industries": "Industries We Serve | RN Traders",
  "/process": "Our Process | RN Traders",
  "/knowledge-center": "Knowledge Center | RN Traders",
  "/contact": "Contact Us | RN Traders",
};

export function Root() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageTitles[pathname] ?? "Page Not Found | RN Traders";
  }, [pathname]);

  return (
    <div className="min-h-screen relative overflow-x-clip">
      <ScrollToTop />
      <GlowingCursor />
      <Navigation />
      <Outlet />
      <WhatsAppButton />
      <AnalyticsTracker />
    </div>
  );
}
