import React, { useState } from 'react';
import { X, Plus, Minus, Sparkles } from 'lucide-react';

interface SpecialDessertModalProps {
  onClose: () => void;
  onConfirm: (quantity: number) => void;
}

export function SpecialDessertModal({ onClose, onConfirm }: SpecialDessertModalProps) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="relative h-64 sm:h-72 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=1200"
            alt="Sobremesa de Nutella"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          {/* Close button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/30 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 font-medium text-sm">Sobremesa Especial</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Rolinho de Nutella</h2>
            <p className="text-white/90">
              Delicioso rolinho primavera recheado com Nutella cremosa e morangos frescos
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            {/* Price */}
            <div>
              <p className="text-sm text-gray-600 mb-1">Preço unitário</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gray-900">R$ 9,90</span>
                <span className="text-sm text-emerald-600">/unidade</span>
              </div>
            </div>

            {/* Quantity selector */}
            <div className="flex flex-col items-start gap-2">
              <p className="text-sm text-gray-600">Quantidade</p>
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-2 border border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(0, quantity - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-medium text-lg w-8 text-center text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <button
            onClick={() => onConfirm(quantity)}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            Finalizar Pedido
          </button>
        </div>
      </div>
    </div>
  );
}