import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useUtmTracking() {
  const location = useLocation();

  useEffect(() => {
    // Track page view with Facebook Pixel
    if (window.fbq) {
      window.fbq('track', 'PageView');
    }

    // Get UTM parameters from URL
    const params = new URLSearchParams(location.search);
    const utmParams = {
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
      utm_term: params.get('utm_term'),
      utm_content: params.get('utm_content')
    };

    // Armazena no localStorage apenas se ainda não estiver salvo
    if (!localStorage.getItem('utm_params')) {
      localStorage.setItem('utm_params', JSON.stringify(utmParams));
    }
  }, [location]);
}

export function getStoredUtmParams() {
  const storedParams = localStorage.getItem('utm_params');
  return storedParams ? JSON.parse(storedParams) : null;
}

// Track specific events with both Facebook Pixel and UTMify
export function trackEvent(eventName: string, params?: Record<string, any>) {
  // Track with Facebook Pixel
  if (window.fbq) {
    window.fbq('track', eventName, params);
  }

  // Track with Google Pixel if available
  if (window.googlePixelId && (window as any).gtag) {
    (window as any).gtag('event', eventName, params);
  }

  // Add UTM parameters to event tracking
  const utmParams = getStoredUtmParams();
  if (utmParams) {
    params = { ...params, ...utmParams };
  }

  // You can add additional tracking here if needed
  console.log(`Tracked event: ${eventName}`, params);
}
