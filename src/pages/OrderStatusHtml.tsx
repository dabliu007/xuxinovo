import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function OrderStatusHtml() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the static HTML page
    window.location.href = '/order-status.html';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecionando...</p>
      </div>
    </div>
  );
}