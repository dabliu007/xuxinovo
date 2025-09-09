import React from 'react';
import { X, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { OrderBumps } from '../components/OrderBumps';

interface CartProps {
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onCheckout: () => void;
}

export function Cart({ items, onClose, onUpdateQuantity, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="w-full max-w-lg mx-4 bg-neutral-900 rounded-2xl shadow-xl">
          <div className="p-6 border-b border-neutral-800">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-emerald-400" />
                <h2 className="text-2xl font-serif text-white">Seu Carrinho</h2>
              </div>
              <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-16 h-16 text-neutral-700 mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">Seu carrinho está vazio</h3>
            <p className="text-neutral-400">Adicione alguns itens deliciosos para começar seu pedido</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-full max-w-3xl mx-4 bg-neutral-900 rounded-2xl shadow-xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-neutral-800">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-emerald-400" />
              <div>
                <h2 className="text-2xl font-serif text-white">Seu Carrinho</h2>
                <p className="text-sm text-emerald-400">{totalItems} {totalItems === 1 ? 'item' : 'itens'}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="p-6 space-y-4">
            {items.map((item) => (
              <div 
                key={item.id} 
                className="flex gap-4 p-4 bg-neutral-800 rounded-xl border border-neutral-700 hover:border-emerald-900 transition-colors"
              >
                <div className="relative w-16 h-16 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {item.quantity > 1 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white truncate text-sm">{item.name}</h3>
                  <p className="text-xs text-neutral-400 mb-2 line-clamp-1">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-full bg-neutral-700 hover:bg-neutral-600 text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-medium w-6 text-center text-white text-sm">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-full bg-neutral-700 hover:bg-neutral-600 text-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-medium text-emerald-400 text-sm">
                      {(item.price * item.quantity).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-neutral-800 rounded-xl p-4 border border-neutral-700">
              <OrderBumps onAddToCart={(item) => onUpdateQuantity(item.id, 1)} />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-neutral-800">
          <div className="mb-6">
            <div className="flex justify-between items-center text-sm text-neutral-400 mb-2">
              <span>Subtotal</span>
              <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-neutral-400 mb-4">
              <span>Taxa de entrega</span>
              <span className="text-emerald-400 font-medium">Grátis</span>
            </div>
            <div className="flex justify-between items-center text-lg font-medium text-white">
              <span>Total</span>
              <span className="text-emerald-400">
                {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>Finalizar Pedido</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}