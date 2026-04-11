declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

let analyticsInitialized = false;

function hasAnalyticsConfig() {
  return Boolean(GA_MEASUREMENT_ID);
}

function getSessionStorageKey(eventName: string) {
  return `analytics:${eventName}`;
}

function pushGtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(args);
}

export function initializeAnalytics() {
  if (!hasAnalyticsConfig() || analyticsInitialized || typeof window === "undefined") {
    return;
  }

  if (!window.gtag) {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = (...args: unknown[]) => {
      pushGtag(...args);
    };
  }

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[data-ga-id="${GA_MEASUREMENT_ID}"]`,
  );

  if (!existingScript) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.dataset.gaId = GA_MEASUREMENT_ID;
    document.head.appendChild(script);
  }

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_title: document.title,
    page_path: window.location.pathname,
  });

  analyticsInitialized = true;
}

export function trackQuizCompleted() {
  if (!hasAnalyticsConfig() || !window.gtag) {
    return;
  }

  window.gtag("event", "quiz_completed", {
    event_category: "engagement",
    event_label: "mysticism_quiz",
  });
}

export function trackLandingPageVisit() {
  if (!hasAnalyticsConfig() || typeof window === "undefined" || !window.gtag) {
    return;
  }

  const key = getSessionStorageKey("visit");

  if (window.sessionStorage.getItem(key)) {
    return;
  }

  window.sessionStorage.setItem(key, "1");
  window.gtag("event", "landing_page_visit", {
    event_category: "engagement",
    event_label: "mysticism_home",
  });
}
