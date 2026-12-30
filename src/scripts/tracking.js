import { SITE_CONFIG } from '../config/site.js';

const CONSENT_KEY = 'rn_pixel_consent';
const UTM_KEY = 'rn_utm_params';
const firedEvents = new Set();
let pixelsLoaded = false;

export function captureUtmParams() {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const found = {};
  let hasAny = false;

  utmKeys.forEach((key) => {
    const val = params.get(key);
    if (val && val.trim()) {
      found[key] = val.trim().slice(0, 60);
      hasAny = true;
    }
  });

  if (hasAny) {
    try {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(found));
    } catch {
      // Abaikan jika storage dibatasi di IAB
    }
  }
}

export function getUtmRefCode() {
  try {
    const raw = sessionStorage.getItem(UTM_KEY);
    if (!raw) return '';
    const utm = JSON.parse(raw);
    const parts = [utm.utm_source, utm.utm_content || utm.utm_campaign]
      .filter(Boolean)
      .map((s) => s.toLowerCase().replace(/[^a-z0-9_-]/g, ''));
    return parts.length ? parts.join('-') : '';
  } catch {
    return '';
  }
}

export function getConsentStatus() {
  try {
    return localStorage.getItem(CONSENT_KEY) || 'unset';
  } catch {
    return 'unset';
  }
}

function loadPixelsOnce() {
  if (pixelsLoaded) return;
  if (getConsentStatus() !== 'accepted') return;

  const { metaPixelId, tiktokPixelId } = SITE_CONFIG.pixels;

  if (metaPixelId && !window.fbq) {
    const fbScript = document.createElement('script');
    fbScript.async = true;
    fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    window.fbq = function (...args) {
      window.fbq.queue.push(args);
    };
    window.fbq.queue = [];
    window.fbq.loaded = true;
    window.fbq.version = '2.0';
    document.head.appendChild(fbScript);
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (tiktokPixelId && !window.ttq) {
    const ttScript = document.createElement('script');
    ttScript.async = true;
    ttScript.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(tiktokPixelId)}&lib=ttq`;
    window.ttq = window.ttq || [];
    document.head.appendChild(ttScript);
  }

  pixelsLoaded = true;
}

export function trackEvent(eventName, payload = {}, { once = false } = {}) {
  if (once && firedEvents.has(eventName)) return;
  firedEvents.add(eventName);

  // Pixel hanya boleh berjalan jika pengunjung sudah menekan "Terima"
  if (getConsentStatus() !== 'accepted') return;

  const { metaPixelId, tiktokPixelId } = SITE_CONFIG.pixels;
  if (metaPixelId && typeof window.fbq === 'function') {
    window.fbq('track', eventName, payload);
  }
  if (tiktokPixelId && window.ttq && typeof window.ttq.track === 'function') {
    window.ttq.track(eventName, payload);
  }
}

export function initConsentAndTracking() {
  captureUtmParams();

  const banner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('btn-cookie-accept');
  const rejectBtn = document.getElementById('btn-cookie-reject');
  const reopenBtn = document.getElementById('btn-cookie-settings');

  const status = getConsentStatus();
  if (status === 'accepted') {
    loadPixelsOnce();
    banner?.classList.add('hidden');
  } else if (status === 'rejected') {
    banner?.classList.add('hidden');
  } else {
    banner?.classList.remove('hidden');
  }

  acceptBtn?.addEventListener('click', () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'accepted');
    } catch {
      // Abaikan jika storage penuh
    }
    banner?.classList.add('hidden');
    loadPixelsOnce();
  });

  rejectBtn?.addEventListener('click', () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'rejected');
    } catch {
      // Abaikan jika storage penuh
    }
    banner?.classList.add('hidden');
  });

  reopenBtn?.addEventListener('click', () => {
    banner?.classList.remove('hidden');
    banner?.focus?.();
  });

  // Lacak ViewContent sekali saat section harga masuk viewport
  const pricingSection = document.getElementById('paket');
  if (pricingSection && 'IntersectionObserver' in window) {
    const pricingObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trackEvent(
              'ViewContent',
              { content_name: 'Pricing Section', content_category: 'Web Service' },
              { once: true }
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    pricingObserver.observe(pricingSection);
  }
}
