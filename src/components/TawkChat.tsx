import { useEffect } from 'react';
import { TAWK_CONFIG } from '../data/siteContent';

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      toggle?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

const TAWK_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;

export function isTawkConfigured(): boolean {
  return (
    TAWK_ID_PATTERN.test(TAWK_CONFIG.propertyId) &&
    TAWK_ID_PATTERN.test(TAWK_CONFIG.widgetId)
  );
}

export function openTawkChat(): boolean {
  if (typeof window !== 'undefined' && window.Tawk_API?.maximize) {
    window.Tawk_API.maximize();
    return true;
  }
  return false;
}

export function TawkChat() {
  useEffect(() => {
    if (!isTawkConfigured()) {
      return;
    }

    const existing = document.getElementById('tawk-embed-script');
    if (existing) {
      return;
    }

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement('script');
    script.id = 'tawk-embed-script';
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWK_CONFIG.propertyId}/${TAWK_CONFIG.widgetId}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.body.appendChild(script);
  }, []);

  return null;
}
