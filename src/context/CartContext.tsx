import React, { createContext, useContext, useState } from 'react';
import { CartItem, MenuItem } from '../types';

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, dessert?: { name: string; quantity: number }, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  addComboWithPromo: (item: MenuItem) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (
    item: MenuItem, 
    dessert?: { name: string; quantity: number },
    quantity: number = 1
  ) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((i) => i.id === item.id);
      if (existingItem) {
        // Don't increase quantity for promotional items
        if (existingItem.price === 0) return currentItems;
        
        return currentItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...currentItems, { 
        ...item, 
        quantity,
        description: dessert 
          ? `${item.description}\nSobremesa: ${dessert.name}`
          : item.description
      }];
    });
  };

  const addComboWithPromo = (item: MenuItem) => {
    setItems((currentItems) => {
      // Find existing combos
      const existingCombos = currentItems.filter(i => i.category === 'combos');
      
      // If there are no combos yet, add this as the first one
      if (existingCombos.length === 0) {
        return [...currentItems, { ...item, quantity: 1, isPromoLeader: true }];
      }

      // If we already have a pair of combos, just add this one normally
      if (existingCombos.length >= 2) {
        return [...currentItems, { ...item, quantity: 1 }];
      }

      // Add this combo as free
      return [...currentItems, { 
        ...item, 
        quantity: 1,
        price: 0,
        description: `${item.description} (Grátis na promoção)`,
        isPromoItem: true
      }];
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    setItems(currentItems => {
      const itemToUpdate = currentItems.find(item => item.id === itemId);
      
      // Don't allow updating quantity for promotional items
      if (itemToUpdate?.price === 0) return currentItems;

      if (quantity <= 0) {
        // If removing a promo leader, also remove its free combo
        const itemToRemove = currentItems.find(item => item.id === itemId);
        if (itemToRemove?.isPromoLeader) {
          return currentItems.filter(item => !item.category.includes('combos'));
        }
        return currentItems.filter(item => item.id !== itemId);
      }
      return currentItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      );
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, clearCart, addComboWithPromo }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}