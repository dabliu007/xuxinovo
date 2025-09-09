import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useUtmPropagation() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('utm_params');
    if (!stored) return;

    const utm = JSON.parse(stored);
    const currentParams = new URLSearchParams(location.search);
    const hasUtm = currentParams.get('utm_source');

    if (!hasUtm) {
      Object.entries(utm).forEach(([key, value]) => {
        if (value) currentParams.set(key, value);
      });

      const newPath = `${location.pathname}?${currentParams.toString()}`;
      navigate(newPath, { replace: true });
    }
  }, [location, navigate]);
}
