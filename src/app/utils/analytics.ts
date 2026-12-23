declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function send(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export async function trackPageView(pagePath: string, pageTitle: string) {
  send("page_view", { page_path: pagePath, page_title: pageTitle, page_location: window.location.href });
}

export async function trackEvent(eventName: string, eventData?: Record<string, any>) {
  send(eventName, { ...eventData, page_path: window.location.pathname });
}

export async function trackSearch(searchQuery: string, resultsCount?: number) {
  send("search", { search_term: searchQuery.toLowerCase().trim(), results_count: resultsCount });
}

export class TimeTracker {
  private startTime: number;
  private pagePath: string;
  constructor(pagePath: string, _pageTitle: string) {
    this.startTime = Date.now();
    this.pagePath = pagePath;
  }
  public destroy() {
    send("time_on_page", { page_path: this.pagePath, seconds: Math.round((Date.now() - this.startTime) / 1000) });
  }
}

export async function trackSessionStart() {
  send("session_start_custom", { page_path: window.location.pathname });
}
