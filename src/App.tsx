import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartPage } from './pages/CartPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { OrderStatusPage } from './pages/OrderStatusPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentMethodSelector } from './components/PaymentMethodSelector';
import { PixPaymentPage } from './pages/PixPaymentPage';
import { OrderStatusHtml } from './pages/OrderStatusHtml';
import { CartProvider } from './context/CartContext';
import { MainLayout } from './layouts/MainLayout';
import { useUtmTracking } from './utils/utm';
import { useUtmPropagation } from './utils/useUtmPropagation';

// Google Pixel tracking function
const initializeGooglePixel = () => {
  if (typeof window !== 'undefined' && !window.googlePixelId) {
    window.googlePixelId = "68bf2a30ef2316847b546b2e";
    const script = document.createElement("script");
    script.setAttribute("async", "");
    script.setAttribute("defer", "");
    script.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel-google.js");
    document.head.appendChild(script);
  }
};

function AppContent() {
  // Only render content and call hooks on the client side
  if (typeof window === 'undefined') {
    return null;
  }

  // Initialize Google Pixel on app load
  React.useEffect(() => {
    initializeGooglePixel();
  }, []);

  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/order/status/:id" element={<OrderStatusPage />} />
        <Route path="/order/status-html/:id" element={<OrderStatusHtml />} />
        <Route path="/payment/select" element={<PaymentMethodSelector />} />
        <Route path="/payment/pix" element={<PixPaymentPage />} />
      </Routes>
    </CartProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;