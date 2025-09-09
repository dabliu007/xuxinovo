import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { menuItems, categories, burgerAddons } from '../data/menu';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../types';

interface SelectedAddons {
  [key: string]: boolean;
}

const MEAT_DONENESS_OPTIONS = [
  { id: 'rare', name: 'Mal Passado' },
  { id: 'medium-rare', name: 'Ao Ponto para Mal' },
  { id: 'medium', name: 'Ao Ponto' },
  { id: 'medium-well', name: 'Ao Ponto para Bem' },
  { id: 'well-done', name: 'Bem Passado' },
];

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addComboWithPromo } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddons>({});
  const [meatDoneness, setMeatDoneness] = useState('medium');

  // Find the product from all available sources
  const product = React.useMemo(() => {
    const allProducts: MenuItem[] = [
      ...menuItems,
      ...categories.flatMap(category => category.items)
    ];
    return allProducts.find(item => item.id === id);
  }, [id]);

  const calculateTotal = () => {
    if (!product) return 0;
    let total = product.price * quantity;
    Object.entries(selectedAddons).forEach(([addonId, isSelected]) => {
      if (isSelected) {
        const addon = burgerAddons.find(a => a.id === addonId);
        if (addon) {
          total += addon.price * quantity;
        }
      }
    });
    return total;
  };

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons(prev => ({
      ...prev,
      [addonId]: !prev[addonId]
    }));
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Produto não encontrado</h2>
          <button
            onClick={() => navigate('/')}
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Voltar para o cardápio
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Create a modified description that includes selected addons and meat doneness
    let modifiedDescription = product.description;
    const selectedAddonsList = Object.entries(selectedAddons)
      .filter(([_, isSelected]) => isSelected)
      .map(([addonId]) => burgerAddons.find(a => a.id === addonId)?.name)
      .filter(Boolean);

    if (selectedAddonsList.length > 0) {
      modifiedDescription += '\nAdicionais: ' + selectedAddonsList.join(', ');
    }

    const selectedDonenessOption = MEAT_DONENESS_OPTIONS.find(option => option.id === meatDoneness);
    if (selectedDonenessOption) {
      modifiedDescription += `\nPonto da carne: ${selectedDonenessOption.name}`;
    }

    const modifiedProduct = {
      ...product,
      description: modifiedDescription,
      price: calculateTotal() / quantity, // Price per unit including addons
      meatDoneness
    };

    for (let i = 0; i < quantity; i++) {
      addComboWithPromo(modifiedProduct);
    }
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Full-width Image Section with Back Button */}
      <div className="relative h-[40vh] bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent" />
        
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 z-10 bg-[#ff0000] text-white px-4 py-2 rounded-full font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        {product.stockLeft && product.stockLeft < 10 && (
          <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Últimas {product.stockLeft} unidades!
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white rounded-xl p-6 shadow-lg relative">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex items-center gap-2 mb-6">
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                de {product.originalPrice.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </span>
            )}
            <span className="text-2xl font-bold text-emerald-600">
              {product.price.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
          </div>

          {/* Meat Doneness Selection */}
          {product.category === 'burger' && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ponto da carne:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MEAT_DONENESS_OPTIONS.map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${
                      meatDoneness === option.id
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                    onClick={() => setMeatDoneness(option.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        meatDoneness === option.id
                          ? 'bg-emerald-500 border-emerald-500'
                          : 'border-gray-300'
                      }`}>
                        {meatDoneness === option.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <span className="font-medium text-sm">{option.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addons Section */}
          {product.category === 'burger' && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Adicione mais sabor ao seu hambúrguer:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {burgerAddons.map((addon) => (
                  <div
                    key={addon.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${
                      selectedAddons[addon.id]
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                    onClick={() => handleAddonToggle(addon.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        selectedAddons[addon.id]
                          ? 'bg-emerald-500 border-emerald-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedAddons[addon.id] && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <span className="font-medium text-sm">{addon.name}</span>
                    </div>
                    <span className="text-sm font-medium text-emerald-600">
                      + {addon.price.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 font-medium">Quantidade:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium text-gray-900">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Total Price */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
            <span className="text-gray-700 font-medium">Total:</span>
            <span className="text-2xl font-bold text-emerald-600">
              {calculateTotal().toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Adicionar ao Carrinho</span>
          </button>
        </div>
      </div>
    </div>
  );
}