import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types';
import { menuItems, categories } from '../data/menu';

interface AdditionalItemsModalProps {
  onClose: () => void;
  onSelect: (items: Array<{ item: MenuItem; quantity: number }>) => void;
}

export function AdditionalItemsModal({ onClose, onSelect }: AdditionalItemsModalProps) {
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});

  // Get all items except Poke
  const availableItems = [
    ...menuItems,
    ...categories
      .filter(category => category.id !== 'poke')
      .flatMap(category => category.items)
  ];

  const handleQuantityChange = (itemId: string, change: number) => {
    setSelectedItems(prev => {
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
  };

  const handleContinue = () => {
    const selectedItemsList = Object.entries(selectedItems)
      .map(([itemId, quantity]) => ({
        item: availableItems.find(item => item.id === itemId)!,
        quantity
      }))
      .filter(({ item }) => item);

    onSelect(selectedItemsList);
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl">
        <div className="p-4 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Que tal adicionar mais peças em seu pedido?</h2>
              <p className="text-sm text-emerald-600 mt-1">Aproveite para completar seu pedido!</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 max-h-[60vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {availableItems.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 rounded-lg p-3 border border-gray-100 hover:border-emerald-200 transition-all"
              >
                <div className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                    <p className="text-xs text-gray-500 mb-2 line-clamp-1">{item.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-emerald-600">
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
                          {selectedItems[item.id] || 0}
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
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleContinue}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            Escolher Sobremesa Grátis
          </button>
        </div>
      </div>
    </div>
  );
}