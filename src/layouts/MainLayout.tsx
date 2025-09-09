import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MenuItem } from '../components/MenuItem';
import { Reviews } from '../components/Reviews';
import { ScarcityTimer } from '../components/ScarcityTimer';
import { Footer } from '../components/Footer';
import { menuItems, categories } from '../data/menu';
import { MenuItem as MenuItemType } from '../types';
import { useCart } from '../context/CartContext';
import { Home, ShoppingBag } from 'lucide-react';

export function MainLayout() {
  const navigate = useNavigate();
  const { items } = useCart();

  const handleAddToCart = (item: MenuItemType) => {
    navigate(`/product/${item.id}`);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemsCount={totalItems}
        onCartClick={() => navigate('/cart')}
      />

      <main className="container mx-auto px-4 py-4 pb-24">
        {/* Kits Section */}
        <section className="mb-8">
          <h2 className="section-title">Kits Especiais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Categories Sections */}
        {categories.map((category) => (
          <section key={category.id} className="mb-8">
            <h2 className="section-title">{category.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>
        ))}

        {/* Reviews Section */}
        <section className="mb-8">
          <h2 className="section-title">Avaliações dos Clientes</h2>
          <Reviews />
        </section>

        {/* Scarcity Timer Section */}
        <section className="mb-8">
          <ScarcityTimer />
        </section>
      </main>

      <Footer />

      {/* Fixed Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => navigate('/')}
              className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-red-600"
            >
              <Home className="w-6 h-6" />
              <span className="text-xs mt-1">Início</span>
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-red-600 relative"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 right-1/4 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
              <span className="text-xs mt-1">Carrinho</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}