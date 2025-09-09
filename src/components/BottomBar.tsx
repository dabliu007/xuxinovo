import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface BottomBarProps {
  items: CartItem[];
  onCartClick: () => void;
}

export function BottomBar({ items, onCartClick }: BottomBarProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-100 shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <ShoppingBag className="w-6 h-6 text-neutral-800" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Total do pedido:</p>
              <p className="text-lg font-medium text-red-600">
                {totalPrice.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </p>
            </div>
          </div>
          
          <button
            onClick={onCartClick}
            className="btn-primary"
          >
            Ver Sacola
          </button>
        </div>
      </div>
    </div>
  );
}