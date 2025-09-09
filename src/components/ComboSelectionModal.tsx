import React, { useState } from 'react';
import { X, Gift, Plus, ArrowRight, Minus } from 'lucide-react';
import { MenuItem } from '../types';
import { menuItems, categories, extras } from '../data/menu';

interface ComboSelectionModalProps {
  onClose: () => void;
  onSelect: (combo: MenuItem) => void;
  currentCombo: MenuItem;
}

interface SelectedItem {
  item: MenuItem;
  quantity: number;
}

export function ComboSelectionModal({ onClose, onSelect, currentCombo }: ComboSelectionModalProps) {
  const [step, setStep] = useState<'combo' | 'additional'>('combo');
  const [selectedCombo, setSelectedCombo] = useState<MenuItem | null>(null);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);

  // Get all combos from both main menu and categories
  const allCombos = [
    ...menuItems.filter(item => item.category === 'combos'),
    ...categories
      .filter(category => category.id === 'combos-especiais')
      .flatMap(category => category.items)
  ].filter(combo => combo.id !== currentCombo.id);

  // Get all non-combo items
  const additionalItems = [
    ...categories
      .filter(category => !['combos-especiais'].includes(category.id))
      .flatMap(category => category.items),
    ...extras
  ];

  const handleComboSelect = (combo: MenuItem) => {
    setSelectedCombo(combo);
    setStep('additional');
  };

  const handleQuantityChange = (item: MenuItem, quantity: number) => {
    setSelectedItems(current => {
      const existing = current.find(i => i.item.id === item.id);
      if (quantity <= 0) {
        return current.filter(i => i.item.id !== item.id);
      }
      if (existing) {
        return current.map(i =>
          i.item.id === item.id ? { ...i, quantity } : i
        );
      }
      return [...current, { item, quantity }];
    });
  };

  const handleContinue = () => {
    if (selectedCombo) {
      onSelect(selectedCombo);
      selectedItems.forEach(({ item, quantity }) => {
        for (let i = 0; i < quantity; i++) {
          onSelect(item);
        }
      });
    }
  };

  if (step === 'additional') {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999]">
        <div className="w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-xl">
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Quer adicionar mais itens?</h2>
                <p className="text-sm text-emerald-600 mt-1">Aproveite e complete seu pedido!</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {additionalItems.map((item) => (
                <div
                  key={item.id}
                  className="group p-4 rounded-xl border border-gray-100 hover:border-emerald-200 transition-all hover:bg-emerald-50"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-600 font-medium">
                          {item.price.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              const current = selectedItems.find(i => i.item.id === item.id)?.quantity || 0;
                              handleQuantityChange(item, current - 1);
                            }}
                            className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-medium w-6 text-center">
                            {selectedItems.find(i => i.item.id === item.id)?.quantity || 0}
                          </span>
                          <button
                            onClick={() => {
                              const current = selectedItems.find(i => i.item.id === item.id)?.quantity || 0;
                              handleQuantityChange(item, current + 1);
                            }}
                            className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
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

          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <button
              onClick={handleContinue}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <span>Continuar Pedido</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="w-full max-w-lg mx-4 bg-white rounded-2xl shadow-xl">
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Escolha seu Combo Grátis!</h2>
              <p className="text-sm text-emerald-600 mt-1 flex items-center gap-2">
                <Gift className="w-4 h-4" />
                Promoção: Ganhe um combo grátis na compra de qualquer combo!
              </p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="bg-emerald-50 rounded-lg p-4 mb-6 border border-emerald-100">
            <h3 className="font-medium text-emerald-800 mb-2">Combo Selecionado:</h3>
            <div className="flex gap-4 items-center">
              <img
                src={currentCombo.image}
                alt={currentCombo.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <p className="font-medium text-gray-900">{currentCombo.name}</p>
                <p className="text-emerald-600 font-medium">
                  {currentCombo.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </p>
              </div>
            </div>
          </div>

          <h3 className="font-medium text-gray-900 mb-4">
            Escolha seu combo grátis:
          </h3>

          {allCombos.map((combo) => (
            <div
              key={combo.id}
              onClick={() => handleComboSelect(combo)}
              className="group p-4 rounded-xl border border-gray-100 hover:border-emerald-200 cursor-pointer transition-all hover:bg-emerald-50"
            >
              <div className="flex gap-4">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-24 h-24 object-cover rounded-lg group-hover:scale-105 transition-transform"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {combo.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">{combo.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm line-through text-gray-400">
                      {combo.price.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </span>
                    <span className="text-emerald-600 font-medium">Grátis</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            Selecione o combo que você deseja receber gratuitamente
          </p>
        </div>
      </div>
    </div>
  );
}