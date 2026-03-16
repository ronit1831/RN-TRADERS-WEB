import { projectId, publicAnonKey } from '/utils/supabase/info';

// Generate unique session ID
function getSessionId(): string {
  let sessionId = sessionStorage.getItem('analyticsSessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    sessionStorage.setItem('analyticsSessionId', sessionId);
  }
  return sessionId;
}

// Generate unique user ID (persists across sessions)
function getUserId(): string {
  let userId = localStorage.getItem('analyticsUserId');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem('analyticsUserId', userId);
  }
  return userId;
}

// Track page view
export async function trackPageView(pagePath: string, pageTitle: string) {
  try {
    const sessionId = getSessionId();
    const userId = getUserId();
    
    await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/analytics/pageview`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          sessionId,
          userId,
          pagePath,
          pageTitle,
          timestamp: new Date().toISOString(),
          referrer: document.referrer,
          userAgent: navigator.userAgent,
          screenResolution: `${window.screen.width}x${window.screen.height}`,
        }),
      }
    );
  } catch (error) {
    console.error('Analytics error (pageview):', error);
  }
}

// Track user interaction/event
export async function trackEvent(
  eventName: string,
  eventData?: Record<string, any>
) {
  try {
    const sessionId = getSessionId();
    const userId = getUserId();
    
    await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/analytics/event`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          sessionId,
          userId,
          eventName,
          eventData,
          timestamp: new Date().toISOString(),
          pagePath: window.location.pathname,
        }),
      }
    );
  } catch (error) {
    console.error('Analytics error (event):', error);
  }
}

// Track search query
export async function trackSearch(searchQuery: string, resultsCount?: number) {
  try {
    const sessionId = getSessionId();
    const userId = getUserId();
    
    await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/analytics/search`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          sessionId,
          userId,
          searchQuery: searchQuery.toLowerCase().trim(),
          resultsCount,
          timestamp: new Date().toISOString(),
          pagePath: window.location.pathname,
        }),
      }
    );
  } catch (error) {
    console.error('Analytics error (search):', error);
  }
}

// Track time spent on page
export class TimeTracker {
  private startTime: number;
  private pagePath: string;
  private pageTitle: string;
  private isActive: boolean = true;
  private totalTime: number = 0;

  constructor(pagePath: string, pageTitle: string) {
    this.startTime = Date.now();
    this.pagePath = pagePath;
    this.pageTitle = pageTitle;

    // Track when user leaves/returns to tab
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    
    // Track before unload
    window.addEventListener('beforeunload', this.sendTimeData);
  }

  private handleVisibilityChange = () => {
    if (document.hidden) {
      // User left the tab
      this.totalTime += Date.now() - this.startTime;
      this.isActive = false;
    } else {
      // User returned to tab
      this.startTime = Date.now();
      this.isActive = true;
    }
  };

  private sendTimeData = async () => {
    const timeSpent = this.isActive 
      ? this.totalTime + (Date.now() - this.startTime)
      : this.totalTime;

    if (timeSpent > 0) {
      const sessionId = getSessionId();
      const userId = getUserId();

      // Use sendBeacon for reliable tracking on page unload
      const data = JSON.stringify({
        sessionId,
        userId,
        pagePath: this.pagePath,
        pageTitle: this.pageTitle,
        timeSpent: Math.round(timeSpent / 1000), // Convert to seconds
        timestamp: new Date().toISOString(),
      });

      const url = `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/analytics/timespent`;
      
      if (navigator.sendBeacon) {
        const blob = new Blob([data], { type: 'application/json' });
        navigator.sendBeacon(url, blob);
      } else {
        // Fallback for older browsers
        try {
          await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: data,
            keepalive: true,
          });
        } catch (error) {
          console.error('Analytics error (timespent):', error);
        }
      }
    }
  };

  public destroy() {
    this.sendTimeData();
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    window.removeEventListener('beforeunload', this.sendTimeData);
  }
}

// Track session start
export async function trackSessionStart() {
  try {
    const sessionId = getSessionId();
    const userId = getUserId();
    
    await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-9d24831e/analytics/session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          sessionId,
          userId,
          timestamp: new Date().toISOString(),
          referrer: document.referrer,
          userAgent: navigator.userAgent,
          screenResolution: `${window.screen.width}x${window.screen.height}`,
          language: navigator.language,
          platform: navigator.platform,
        }),
      }
    );
  } catch (error) {
    console.error('Analytics error (session):', error);
  }
}
