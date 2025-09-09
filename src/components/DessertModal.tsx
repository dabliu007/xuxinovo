import React, { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';

interface Dessert {
  id: string;
  name: string;
  description: string;
  quantity: number;
}

interface DessertModalProps {
  onClose: () => void;
  onConfirm: (selectedDessert: Dessert) => void;
}

const desserts: Omit<Dessert, 'quantity'>[] = [
  {
    id: 'pudim-leite-condensado',
    name: 'Pudim de Leite Condensado',
    description: 'Grátis no 1º pedido'
  },
  {
    id: 'bolo-pote-ninho',
    name: 'Bolo de Pote de Ninho com Nutella',
    description: 'Grátis no 1º pedido'
  },
  {
    id: 'brigadeiro-colher',
    name: 'Brigadeiro de Colher',
    description: 'Grátis no 1º pedido'
  }
];

export function DessertModal({ onClose, onConfirm }: DessertModalProps) {
  const [selectedDessert, setSelectedDessert] = useState<Dessert | null>(null);

  const handleQuantityChange = (dessert: Omit<Dessert, 'quantity'>, quantity: number) => {
    if (quantity === 0) {
      setSelectedDessert(null);
      return;
    }

    if (selectedDessert?.id === dessert.id) {
      setSelectedDessert({ ...selectedDessert, quantity });
    } else {
      setSelectedDessert({ ...dessert, quantity });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="w-full max-w-lg mx-4 bg-white rounded-2xl shadow-xl">
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Escolha sua Sobremesa</h2>
              <p className="text-sm text-emerald-600 mt-1">Escolha até 1 opção</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {desserts.map((dessert) => (
            <div
              key={dessert.id}
              className={`p-4 rounded-xl border transition-all ${
                selectedDessert?.id === dessert.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-100 hover:border-emerald-200 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-gray-900">{dessert.name}</h3>
                  <p className="text-sm text-emerald-600">{dessert.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange(dessert, 0)}
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-gray-900 w-4 text-center">
                    {selectedDessert?.id === dessert.id ? selectedDessert.quantity : 0}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(dessert, 1)}
                    disabled={selectedDessert?.id !== dessert.id && selectedDessert !== null}
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <button
            onClick={() => selectedDessert && onConfirm(selectedDessert)}
            disabled={!selectedDessert}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
          >
            Confirmar Escolha
          </button>
        </div>
      </div>
    </div>
  );
}