import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types';
import { beverages } from '../data/beverages';
import { AdditionalItemsModal } from './AdditionalItemsModal';

interface BeverageModalProps {
  onClose: () => void;
  onSelect: (beverage: MenuItem | null, variant?: string) => void;
}

interface SelectedBeverage {
  item: MenuItem;
  quantity: number;
  variant: string;
}

export function BeverageModal({ onClose, onSelect }: BeverageModalProps) {
  const [selectedBeverages, setSelectedBeverages] = useState<SelectedBeverage[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [showAdditionalItems, setShowAdditionalItems] = useState(false);

  const handleVariantChange = (beverageId: string, variant: string) => {
    setSelectedVariants(prev => ({
      ...prev,
      [beverageId]: variant
    }));
  };

  const handleQuantityChange = (beverage: MenuItem, quantity: number) => {
    setSelectedBeverages((current) => {
      const variant = selectedVariants[beverage.id] || 'regular';
      const existing = current.find(b => b.item.id === beverage.id && b.variant === variant);
      
      if (quantity <= 0) {
        return current.filter(b => !(b.item.id === beverage.id && b.variant === variant));
      }
      
      if (existing) {
        return current.map(b =>
          b.item.id === beverage.id && b.variant === variant ? { ...b, quantity } : b
        );
      }
      
      return [...current, { item: beverage, quantity, variant }];
    });
  };

  const getQuantity = (beverageId: string, variant: string) => {
    return selectedBeverages.find(b => b.item.id === beverageId && b.variant === variant)?.quantity || 0;
  };

  const handleContinue = () => {
    selectedBeverages.forEach(({ item, quantity, variant }) => {
      for (let i = 0; i < quantity; i++) {
        onSelect(item, variant);
      }
    });
    if (selectedBeverages.length === 0) {
      onSelect(null);
    }
    setShowAdditionalItems(true);
  };

  const handleAdditionalItemsSelect = (items: Array<{ item: MenuItem; quantity: number }>) => {
    items.forEach(({ item, quantity }) => {
      for (let i = 0; i < quantity; i++) {
        onSelect(item);
      }
    });
    onClose();
  };

  if (showAdditionalItems) {
    return (
      <AdditionalItemsModal
        onClose={onClose}
        onSelect={handleAdditionalItemsSelect}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl">
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Adicionar Bebida</h2>
              <p className="text-sm text-emerald-600 mt-1">Complete seu pedido com uma bebida refrescante!</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Beverages List */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          <div className="space-y-3">
            {beverages.map((beverage) => (
              <div
                key={beverage.id}
                className="bg-gray-50 rounded-lg p-3 border border-gray-100 hover:border-emerald-200 transition-all"
              >
                <div className="flex gap-3">
                  <img
                    src={beverage.image}
                    alt={beverage.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm">{beverage.name}</h3>
                    <p className="text-xs text-gray-500 mb-2 line-clamp-1">{beverage.description}</p>
                    
                    {/* Variants */}
                    {beverage.variants && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {beverage.variants.map(variant => (
                          <label
                            key={variant.id}
                            className="inline-flex items-center"
                          >
                            <input
                              type="radio"
                              name={`variant-${beverage.id}`}
                              value={variant.id}
                              checked={selectedVariants[beverage.id] === variant.id}
                              onChange={() => handleVariantChange(beverage.id, variant.id)}
                              className="form-radio h-3 w-3 text-emerald-600"
                            />
                            <span className="ml-1 text-xs text-gray-700">{variant.name}</span>
                          </label>
                        ))}
                      </div>
                    )}

                    {/* Price and Quantity */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-emerald-600">
                        {beverage.price.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const variant = selectedVariants[beverage.id] || 'regular';
                            const current = getQuantity(beverage.id, variant);
                            handleQuantityChange(beverage, current - 1);
                          }}
                          className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-5 text-center">
                          {getQuantity(beverage.id, selectedVariants[beverage.id] || 'regular')}
                        </span>
                        <button
                          onClick={() => {
                            const variant = selectedVariants[beverage.id] || 'regular';
                            const current = getQuantity(beverage.id, variant);
                            handleQuantityChange(beverage, current + 1);
                          }}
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

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleContinue}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}