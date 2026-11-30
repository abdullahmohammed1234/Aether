/**
 * Privacy-conscious local telemetry and Core Web Vitals observer (RUM).
 *
 * Strictly zero cookies, zero user identifiers, zero form capture, and zero
 * external network calls unless VITE_RUM_ENDPOINT is explicitly configured.
 */

export type VitalName = 'LCP' | 'INP' | 'CLS' | 'NAVIGATION';

export interface TelemetryMetricRecord {
  kind: 'vital';
  name: VitalName;
  value: number;
  route: string;
  navigationType: string;
  timestamp: string;
}

export interface TelemetryErrorRecord {
  kind: 'error' | 'unhandledrejection';
  message: string;
  route: string;
  timestamp: string;
}

export interface AetherTelemetrySnapshot {
  endpointConfigured: boolean;
  metrics: TelemetryMetricRecord[];
  errors: TelemetryErrorRecord[];
  routeTransitions: { route: string; timestamp: string }[];
}

declare global {
  interface Window {
    __aetherTelemetry?: () => AetherTelemetrySnapshot;
  }
}

const MAX_BUFFER = 50;
const metricsBuffer: TelemetryMetricRecord[] = [];
const errorsBuffer: TelemetryErrorRecord[] = [];
const transitionsBuffer: { route: string; timestamp: string }[] = [];

let initialized = false;
let currentRoute = '/';
let navType = 'navigate';
let latestLcp = 0;
let clsTotal = 0;
let maxInp = 0;
let flushedFinal = false;

function getRumEndpoint(): string | null {
  try {
    const raw = (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_RUM_ENDPOINT;
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!trimmed.startsWith('https://')) return null;
    return trimmed;
  } catch {
    return null;
  }
}

function pushCapped<T>(arr: T[], entry: T) {
  arr.push(entry);
  if (arr.length > MAX_BUFFER) {
    arr.shift();
  }
}

function sanitizeMessage(msg: unknown): string {
  return String(msg || 'Unknown runtime error')
    .replace(/https?:\/\/\S+/g, '[url]')
    .slice(0, 200);
}

function sendBeaconIfConfigured() {
  const endpoint = getRumEndpoint();
  if (!endpoint || typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return;
  }
  if (flushedFinal && errorsBuffer.length === 0) return;
  flushedFinal = true;

  const payload = JSON.stringify({
    app: 'AETHER',
    vitals: {
      lcpMs: latestLcp > 0 ? Math.round(latestLcp) : null,
      cls: Number(clsTotal.toFixed(4)),
      inpMs: maxInp > 0 ? Math.round(maxInp) : null,
    },
    navigationType: navType,
    route: currentRoute,
    errorCount: errorsBuffer.length,
  });

  try {
    const blob = new Blob([payload], { type: 'application/json' });
    navigator.sendBeacon(endpoint, blob);
  } catch {
    // Telemetry must never surface transport errors to visitors.
  }
}

export function recordRouteView(route: string) {
  currentRoute = route || '/';
  pushCapped(transitionsBuffer, {
    route: currentRoute,
    timestamp: new Date().toISOString(),
  });
}

export function getTelemetrySnapshot(): AetherTelemetrySnapshot {
  return {
    endpointConfigured: Boolean(getRumEndpoint()),
    metrics: [...metricsBuffer],
    errors: [...errorsBuffer],
    routeTransitions: [...transitionsBuffer],
  };
}

export function initTelemetry(initialRoute = '/') {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  currentRoute = initialRoute || '/';

  window.__aetherTelemetry = getTelemetrySnapshot;

  // Navigation timing summary
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav) {
      navType = nav.type || 'navigate';
      pushCapped(metricsBuffer, {
        kind: 'vital',
        name: 'NAVIGATION',
        value: Math.round(nav.domInteractive || nav.responseEnd || 0),
        route: currentRoute,
        navigationType: navType,
        timestamp: new Date().toISOString(),
      });
    }
  } catch {
    // Performance navigation API optional
  }

  // Largest Contentful Paint
  if (typeof PerformanceObserver !== 'undefined') {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          latestLcp = Math.max(latestLcp, entry.startTime);
        }
        if (latestLcp > 0) {
          pushCapped(metricsBuffer, {
            kind: 'vital',
            name: 'LCP',
            value: Math.round(latestLcp),
            route: currentRoute,
            navigationType: navType,
            timestamp: new Date().toISOString(),
          });
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // Unsupported entry type
    }

    // Cumulative Layout Shift
    try {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            clsTotal += entry.value;
          }
        }
        pushCapped(metricsBuffer, {
          kind: 'vital',
          name: 'CLS',
          value: Number(clsTotal.toFixed(4)),
          route: currentRoute,
          navigationType: navType,
          timestamp: new Date().toISOString(),
        });
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch {
      // Unsupported entry type
    }

    // Interaction to Next Paint (slowest interaction approximation via event timing)
    try {
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { interactionId?: number; duration: number }>) {
          if (entry.interactionId && entry.duration > maxInp) {
            maxInp = entry.duration;
            pushCapped(metricsBuffer, {
              kind: 'vital',
              name: 'INP',
              value: Math.round(maxInp),
              route: currentRoute,
              navigationType: navType,
              timestamp: new Date().toISOString(),
            });
          }
        }
      });
      inpObserver.observe({ type: 'event', buffered: true });
    } catch {
      // Unsupported entry type
    }
  }

  window.addEventListener('error', (event) => {
    pushCapped(errorsBuffer, {
      kind: 'error',
      message: sanitizeMessage(event.message || event.error?.message),
      route: currentRoute,
      timestamp: new Date().toISOString(),
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    pushCapped(errorsBuffer, {
      kind: 'unhandledrejection',
      message: sanitizeMessage((event.reason as Error | undefined)?.message ?? event.reason),
      route: currentRoute,
      timestamp: new Date().toISOString(),
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      sendBeaconIfConfigured();
    }
  });
  window.addEventListener('pagehide', sendBeaconIfConfigured);
}
