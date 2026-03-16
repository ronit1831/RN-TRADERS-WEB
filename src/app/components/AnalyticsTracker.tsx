import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { trackPageView, trackSessionStart, TimeTracker } from '../utils/analytics';

export function AnalyticsTracker() {
  const location = useLocation();
  const timeTrackerRef = useRef<TimeTracker | null>(null);
  const hasTrackedSession = useRef(false);

  useEffect(() => {
    // Track session start once on mount
    if (!hasTrackedSession.current) {
      trackSessionStart();
      hasTrackedSession.current = true;
    }
  }, []);

  useEffect(() => {
    // Get page title
    const pageTitle = document.title;
    const pagePath = location.pathname;

    // Track page view
    trackPageView(pagePath, pageTitle);

    // Clean up previous time tracker
    if (timeTrackerRef.current) {
      timeTrackerRef.current.destroy();
    }

    // Start new time tracker for this page
    timeTrackerRef.current = new TimeTracker(pagePath, pageTitle);

    // Cleanup on unmount
    return () => {
      if (timeTrackerRef.current) {
        timeTrackerRef.current.destroy();
        timeTrackerRef.current = null;
      }
    };
  }, [location.pathname]);

  return null; // This component doesn't render anything
}
