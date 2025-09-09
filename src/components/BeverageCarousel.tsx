import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import { beverages } from '../data/beverages';

interface BeverageCarouselProps {
  onAddToCart: (item: MenuItem) => void;
}

export function BeverageCarousel({ onAddToCart }: BeverageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const showPrevious = () => {
    setCurrentIndex(current => (current - 1 + beverages.length) % beverages.length);
  };

  const showNext = () => {
    setCurrentIndex(current => (current + 1) % beverages.length);
  };

  const currentBeverage = beverages[currentIndex];

  return (
    <div className="relative">
      <h3 className="text-sm font-medium mb-3 text-white">Adicione também:</h3>
      
      <div className="relative">
        <div className="max-w-xs mx-auto">
          <div
            key={currentBeverage.id}
            className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-700 transition-shadow hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full">
              <img
                src={currentBeverage.image}
                alt={currentBeverage.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h4 className="font-medium mb-1 text-white text-sm">{currentBeverage.name}</h4>
              <p className="text-xs text-neutral-400 mb-2 line-clamp-1">{currentBeverage.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-medium text-emerald-400 text-sm">
                  {currentBeverage.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
                <button
                  onClick={() => onAddToCart(currentBeverage)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-xs"
                >
                  <Plus className="w-3 h-3" />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={showPrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 bg-neutral-800 text-white rounded-full p-1.5 shadow-lg hover:bg-neutral-700"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={showNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 bg-neutral-800 text-white rounded-full p-1.5 shadow-lg hover:bg-neutral-700"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex justify-center gap-1 mt-3">
          {beverages.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                index === currentIndex ? 'bg-emerald-500' : 'bg-neutral-700'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}