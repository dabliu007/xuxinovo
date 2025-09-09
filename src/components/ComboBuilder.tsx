import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { PiecesMenuItem, SelectedPiece } from '../types';
import { individualPieces } from '../data/menu';

interface ComboBuilderProps {
  onClose: () => void;
  onAddToCart: (selectedPieces: SelectedPiece[]) => void;
}

export function ComboBuilder({ onClose, onAddToCart }: ComboBuilderProps) {
  const [selectedPieces, setSelectedPieces] = useState<SelectedPiece[]>([]);

  const handleUpdateQuantity = (piece: PiecesMenuItem, quantity: number) => {
    setSelectedPieces((current) => {
      const existing = current.find((p) => p.id === piece.id);
      if (quantity <= 0) {
        return current.filter((p) => p.id !== piece.id);
      }
      if (existing) {
        return current.map((p) =>
          p.id === piece.id ? { ...p, quantity } : p
        );
      }
      return [...current, { id: piece.id, name: piece.name, quantity }];
    });
  };

  const totalPieces = selectedPieces.reduce(
    (sum, piece) => {
      const menuItem = individualPieces.find((p) => p.id === piece.id);
      return sum + (menuItem?.piecesPerUnit || 0) * piece.quantity;
    },
    0
  );

  const totalPrice = selectedPieces.reduce(
    (sum, piece) => {
      const menuItem = individualPieces.find((p) => p.id === piece.id);
      return sum + (menuItem?.price || 0) * piece.quantity;
    },
    0
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Monte Seu Combo</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {individualPieces.map((piece) => (
            <div key={piece.id} className="flex gap-4 p-4 border rounded-lg">
              <img
                src={piece.image}
                alt={piece.name}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{piece.name}</h3>
                <p className="text-sm text-gray-600">{piece.description}</p>
                <p className="text-sm text-gray-500">{piece.piecesPerUnit} peças</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => {
                      const current = selectedPieces.find((p) => p.id === piece.id)?.quantity || 0;
                      handleUpdateQuantity(piece, current - 1);
                    }}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-semibold">
                    {selectedPieces.find((p) => p.id === piece.id)?.quantity || 0}
                  </span>
                  <button
                    onClick={() => {
                      const current = selectedPieces.find((p) => p.id === piece.id)?.quantity || 0;
                      handleUpdateQuantity(piece, current + 1);
                    }}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {piece.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Total de peças:</span>
            <span className="font-semibold">{totalPieces} peças</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-bold">
              {totalPrice.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
          </div>
          <button
            onClick={() => {
              if (selectedPieces.length > 0) {
                onAddToCart(selectedPieces);
                onClose();
              }
            }}
            disabled={selectedPieces.length === 0}
            className="w-full bg-red-700 text-white py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors disabled:bg-gray-400"
          >
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}