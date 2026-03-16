import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Track page views
app.post("/pageview", async (c) => {
  try {
    const data = await c.req.json();
    const { sessionId, userId, pagePath, pageTitle, timestamp, referrer, userAgent, screenResolution } = data;

    const key = `analytics:pageview:${timestamp}:${sessionId}`;
    await kv.set(key, {
      sessionId,
      userId,
      pagePath,
      pageTitle,
      timestamp,
      referrer,
      userAgent,
      screenResolution,
      type: 'pageview',
    });

    // Also track page popularity
    const pageKey = `analytics:page:${pagePath}:count`;
    const currentCount = await kv.get(pageKey);
    await kv.set(pageKey, {
      pagePath,
      count: (currentCount?.count || 0) + 1,
      lastVisit: timestamp,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Error tracking page view:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Track events (clicks, interactions, etc.)
app.post("/event", async (c) => {
  try {
    const data = await c.req.json();
    const { sessionId, userId, eventName, eventData, timestamp, pagePath } = data;

    const key = `analytics:event:${timestamp}:${sessionId}`;
    await kv.set(key, {
      sessionId,
      userId,
      eventName,
      eventData,
      timestamp,
      pagePath,
      type: 'event',
    });

    // Track event popularity
    const eventKey = `analytics:eventname:${eventName}:count`;
    const currentCount = await kv.get(eventKey);
    await kv.set(eventKey, {
      eventName,
      count: (currentCount?.count || 0) + 1,
      lastOccurrence: timestamp,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Error tracking event:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Track search queries
app.post("/search", async (c) => {
  try {
    const data = await c.req.json();
    const { sessionId, userId, searchQuery, resultsCount, timestamp, pagePath } = data;

    const key = `analytics:search:${timestamp}:${sessionId}`;
    await kv.set(key, {
      sessionId,
      userId,
      searchQuery,
      resultsCount,
      timestamp,
      pagePath,
      type: 'search',
    });

    // Track search term popularity
    const searchKey = `analytics:searchterm:${searchQuery}:count`;
    const currentCount = await kv.get(searchKey);
    await kv.set(searchKey, {
      searchQuery,
      count: (currentCount?.count || 0) + 1,
      lastSearched: timestamp,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Error tracking search:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Track time spent on pages
app.post("/timespent", async (c) => {
  try {
    const data = await c.req.json();
    const { sessionId, userId, pagePath, pageTitle, timeSpent, timestamp } = data;

    const key = `analytics:timespent:${timestamp}:${sessionId}`;
    await kv.set(key, {
      sessionId,
      userId,
      pagePath,
      pageTitle,
      timeSpent, // in seconds
      timestamp,
      type: 'timespent',
    });

    // Track average time on page
    const pageTimeKey = `analytics:page:${pagePath}:time`;
    const currentData = await kv.get(pageTimeKey);
    const totalVisits = (currentData?.visits || 0) + 1;
    const totalTime = (currentData?.totalTime || 0) + timeSpent;
    
    await kv.set(pageTimeKey, {
      pagePath,
      visits: totalVisits,
      totalTime,
      averageTime: Math.round(totalTime / totalVisits),
      lastUpdate: timestamp,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Error tracking time spent:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Track session start
app.post("/session", async (c) => {
  try {
    const data = await c.req.json();
    const { sessionId, userId, timestamp, referrer, userAgent, screenResolution, language, platform } = data;

    const key = `analytics:session:${sessionId}`;
    await kv.set(key, {
      sessionId,
      userId,
      startTime: timestamp,
      referrer,
      userAgent,
      screenResolution,
      language,
      platform,
      type: 'session',
    });

    // Track daily active users
    const date = new Date(timestamp).toISOString().split('T')[0];
    const dauKey = `analytics:dau:${date}`;
    const dauData = await kv.get(dauKey);
    const users = new Set(dauData?.users || []);
    users.add(userId);
    
    await kv.set(dauKey, {
      date,
      users: Array.from(users),
      count: users.size,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Error tracking session:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get analytics summary (for admin dashboard)
app.get("/summary", async (c) => {
  try {
    // Get top pages by views
    const pageKeys = await kv.getByPrefix("analytics:page:");
    const pages = pageKeys
      .filter(item => item.key.includes(':count'))
      .map(item => item.value)
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 10);

    // Get top search terms
    const searchKeys = await kv.getByPrefix("analytics:searchterm:");
    const searches = searchKeys
      .map(item => item.value)
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 10);

    // Get top events
    const eventKeys = await kv.getByPrefix("analytics:eventname:");
    const events = eventKeys
      .map(item => item.value)
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 10);

    // Get page time stats
    const timeKeys = await kv.getByPrefix("analytics:page:");
    const pageTimes = timeKeys
      .filter(item => item.key.includes(':time'))
      .map(item => item.value)
      .sort((a, b) => (b.averageTime || 0) - (a.averageTime || 0))
      .slice(0, 10);

    // Get today's active users
    const today = new Date().toISOString().split('T')[0];
    const dauKey = `analytics:dau:${today}`;
    const dauData = await kv.get(dauKey);

    return c.json({
      success: true,
      data: {
        topPages: pages,
        topSearches: searches,
        topEvents: events,
        pageTimeStats: pageTimes,
        dailyActiveUsers: dauData?.count || 0,
        timestamp: new Date().toISOString(),
      }
    });
  } catch (error) {
    console.error("Error getting analytics summary:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

export default app;
