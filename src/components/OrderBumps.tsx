import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types';

interface OrderBumpsProps {
  onAddToCart: (item: MenuItem, variant?: string) => void;
}

const appetizers: MenuItem[] = [
  {
    id: 'gyoza-legumes',
    name: 'Gyoza de Legumes (4 unidades)',
    description: 'Pastéis japoneses com recheio de legumes frescos',
    price: 10.73,
    originalPrice: 15.90,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  },
  {
    id: 'harumaki-camarao',
    name: 'Harumaki de Camarão (4 unidades)',
    description: 'Rolinho primavera japonês com camarão crocante',
    price: 15.46,
    originalPrice: 22.90,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  },
  {
    id: 'edamame',
    name: 'Edamame',
    description: 'Vagem de soja no vapor com sal marinho',
    price: 10.06,
    originalPrice: 14.90,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  }
];

export function OrderBumps({ onAddToCart }: OrderBumpsProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQuantityChange = (itemId: string, change: number) => {
    setQuantities(prev => {
      const currentQuantity = prev[itemId] || 0;
      const newQuantity = Math.max(0, currentQuantity + change);
      
      if (newQuantity === 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      
      return {
        ...prev,
        [itemId]: newQuantity
      };
    });

    const item = appetizers.find(b => b.id === itemId);
    if (item && change > 0) {
      onAddToCart(item);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-medium mb-4 text-gray-900">
        Que tal adicionar um aperitivo ao seu pedido?
      </h3>
      
      <div className="space-y-3">
        {appetizers.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-red-200 transition-all"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
              <p className="text-xs text-gray-500 mb-2 line-clamp-1">{item.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-600">
                  {item.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm font-medium w-5 text-center">
                    {quantities[item.id] || 0}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}