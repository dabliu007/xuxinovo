import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { MenuItem as MenuItemType } from '../types';

interface MenuItemProps {
  item: MenuItemType;
  onAddToCart: (item: MenuItemType) => void;
}

export function MenuItem({ item, onAddToCart }: MenuItemProps) {
  const [timeLeft, setTimeLeft] = useState({ minutes: 42, seconds: 38 });
  const isComboFamilia = item.name.includes('Familia');
  const isComboCasal = item.name.includes('Casal');

  useEffect(() => {
    if (isComboFamilia || isComboCasal) {
      const timer = setInterval(() => {
        setTimeLeft(current => {
          if (current.seconds > 0) {
            return { ...current, seconds: current.seconds - 1 };
          } else if (current.minutes > 0) {
            return { minutes: current.minutes - 1, seconds: 59 };
          }
          return current;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isComboFamilia, isComboCasal]);

  return (
    <div className="flex flex-col">
      <div 
        className={`flex flex-row justify-between items-center flex-1 p-4 bg-white rounded-2xl transition-all cursor-pointer
          ${(item.isHighlighted || isComboFamilia) 
            ? 'border-2 border-[#077c22] transform scale-100 hover:scale-[1.02] pulse-border shadow-lg' 
            : 'border-2 border-[#cecece] hover:bg-gray-50'
          }`}
        onClick={() => onAddToCart(item)}
      >
        <div className="flex flex-col flex-1 pr-4">
          {isComboCasal && (
            <span className="text-xs font-bold bg-red-100 text-red-800 px-2 py-1 rounded-full mb-2 inline-block w-fit">
              MAIS VENDIDO 🔥
            </span>
          )}
          
          <h3 className={`text-base font-medium mb-1 ${
            (item.isHighlighted || isComboFamilia) ? 'text-[#077c22]' : 'text-gray-900'
          }`}>
            {item.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2">{item.description}</p>

          <div className="flex flex-col">
            {item.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                R$ {item.originalPrice.toFixed(2)}
              </span>
            )}
            <span className={`text-lg font-bold ${isComboCasal ? 'bg-[#077c22] text-white px-2 py-1 rounded-lg inline-block w-fit' : 'text-[#077c22]'}`}>
              R$ {item.price.toFixed(2)}
            </span>
          </div>

          {item.stockLeft && item.stockLeft < 10 && (
            <span className="text-xs text-red-600 mt-2 font-medium">
              🔥 Apenas {item.stockLeft} unidades disponíveis
            </span>
          )}

          {isComboCasal && (
            <span className="text-xs text-[#077c22] mt-2 font-medium bg-green-50 p-2 rounded-lg">
              Mais que o dobro de carne do Combo 1 por apenas R$7 a mais!
            </span>
          )}

          {isComboFamilia && (
            <span className="text-xs text-[#077c22] mt-2 font-medium bg-green-50 p-2 rounded-lg">
              O melhor custo-benefício para a família! 4 lanches completos!
            </span>
          )}
        </div>

        <div className="flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className={`w-28 h-28 object-cover rounded-2xl border ${
              (item.isHighlighted || isComboFamilia) ? 'border-[#077c22]' : 'border-gray-200'
            }`}
          />
        </div>
      </div>

      {isComboCasal && (
        <div 
          className="w-full text-sm p-4 mt-4 text-center rounded-xl border-2 border-red-500 bg-red-50"
        >
          <b className="text-red-600 block mb-3">A promoção vai acabar em:</b>
          <div 
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div 
              className="bg-red-600 px-6 py-3 rounded-xl text-white"
            >
              <span className="text-2xl font-bold block">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <p className="text-sm mt-1">Minutos</p>
            </div>
            
            <div 
              className="bg-red-600 px-6 py-3 rounded-xl text-white"
            >
              <span className="text-2xl font-bold block">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <p className="text-sm mt-1">Segundos</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}