import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'combos' | 'burger' | 'sushi' | 'sashimi' | 'temaki' | 'hot' | 'bebidas' | 'pecas' | 'extras';
  isCustomizable?: boolean;
  isHighlighted?: boolean;
  stockLeft?: number;
  variants?: Array<{
    id: string;
    name: string;
  }>;
}

export interface PiecesMenuItem extends MenuItem {
  piecesPerUnit: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedPieces?: SelectedPiece[];
  isPromoLeader?: boolean;
  variant?: string;
  meatDoneness?: string;
  additionalComments?: string;
}

export interface SelectedPiece {
  id: string;
  name: string;
  quantity: number;
}

export interface OrderDetails {
  items: CartItem[];
  total: number;
  address: string;
  paymentMethod: 'credit' | 'debit' | 'pix';
}