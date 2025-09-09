import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Minus, Plus, ArrowRight, Trash2, Gift, Clock, MapPin } from 'lucide-react';
import { OrderBumps } from '../components/OrderBumps';
import { useCart } from '../context/CartContext';

export function CartPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, addItem } = useCart();
  const [showOrderBumps, setShowOrderBumps] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleFinishOrder = () => {
    setShowOrderBumps(true);
  };

  const handleOrderBumpsClose = () => {
    setShowOrderBumps(false);
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <button 
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Voltar</span>
              </button>
              <h1 className="text-lg font-semibold text-gray-900">Carrinho</h1>
              <div className="w-16" />
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Seu carrinho está vazio</h2>
          <p className="text-gray-600 text-center mb-8 max-w-sm">
            Que tal experimentar nossos deliciosos sushis frescos? Adicione alguns itens ao seu carrinho.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-red-700 transition-colors"
          >
            Explorar Cardápio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-900">Seu Pedido</h1>
              <p className="text-sm text-red-600">{totalItems} {totalItems === 1 ? 'item' : 'itens'}</p>
            </div>
            <div className="w-16" />
          </div>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-green-800">Entrega em 25-40 min</p>
                <p className="text-sm text-green-600">Taxa de entrega grátis</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-600">Para</p>
              <p className="font-medium text-green-800 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                Sua região
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Itens do seu pedido</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {items.map((item) => {
              const isPromoItem = item.price === 0;
              
              return (
                <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex gap-4">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      {isPromoItem && (
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          <Gift className="w-3 h-3 inline mr-1" />
                          Grátis
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              isPromoItem 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600'
                            }`}
                            disabled={isPromoItem}
                          >
                            {item.quantity === 1 ? <Trash2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                          </button>
                          
                          <span className="font-semibold text-lg w-8 text-center">
                            {item.quantity}
                          </span>
                          
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              isPromoItem 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600'
                            }`}
                            disabled={isPromoItem}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <p className={`font-semibold text-lg ${
                            isPromoItem ? 'text-red-600' : 'text-gray-900'
                          }`}>
                            {isPromoItem ? 'Grátis' : (item.price * item.quantity).toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            })}
                          </p>
                          {!isPromoItem && item.quantity > 1 && (
                            <p className="text-sm text-gray-500">
                              {item.price.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL',
                              })} cada
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Resumo do pedido</h2>
          </div>
          
          <div className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">
                {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Taxa de entrega</span>
              <span className="font-medium text-green-600">Grátis</span>
            </div>
            
            <div className="border-t border-gray-100 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-red-600">
                  {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-8">
          <button
            onClick={handleFinishOrder}
            className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>Finalizar Pedido</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            Adicionar mais itens
          </button>
        </div>
      </div>

      {/* Order Bumps Modal */}
      {showOrderBumps && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">Que tal adicionar algo mais?</h2>
              <p className="text-gray-600 mt-1">Aproveite para completar seu pedido</p>
            </div>
            
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <OrderBumps onAddToCart={addItem} />
            </div>
            
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <button
                onClick={handleOrderBumpsClose}
                className="w-full bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors"
              >
                Continuar para o Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}