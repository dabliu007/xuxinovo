import React from 'react';
import { ShoppingBag, Clock, Star } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  return (
    <header className="relative bg-white">
      <div className="relative h-[280px] overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=2940&auto=format&fit=crop")',
            backgroundColor: '#1a1a1a'
          }}
        />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="relative">
            <div className="h-16 bg-white rounded-t-[40px]" />
          </div>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="absolute left-4 top-1 flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="font-medium">ABERTO</span>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 top-14">
            <div className="w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
                alt="Nagoro Sushi - Delivery"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <button
            onClick={onCartClick}
            className="absolute right-4 top-1 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all"
          >
            <div className="relative">
              <ShoppingBag className="w-6 h-6 text-black" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center shadow-lg">
                  {cartItemsCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black relative z-[999] mb-2">Nagoro Sushi - Delivery</h1>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-700 mb-2">
            <Clock className="w-4 h-4" />
            <span>25-40 minutos • <span className="text-red-600">Entrega Grátis</span></span>
          </div>

          <div className="flex items-center justify-center gap-1 text-sm text-gray-700">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span>4,9 (2.136 avaliações)</span>
          </div>
        </div>
      </div>

      <div className="bg-red-600 text-white py-4 mt-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-xl font-bold mb-1">Entrega Grátis HOJE!</h2>
            <p className="text-sm opacity-90">Último dia de Combo em OFERTA! 🥩</p>
          </div>
        </div>
      </div>
    </header>
  );
}