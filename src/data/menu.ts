import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: 'combo-salmao-especial',
    name: 'Combo Salmão Especial',
    description: '20 peças: 8 uramaki salmão, 6 sashimi salmão, 4 niguiri salmão, 2 temaki salmão',
    price: 27.00,
    originalPrice: 40.00,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
    category: 'combos'
  },
  {
    id: 'combo-familia-grande',
    name: 'Combo Família Grande',
    description: '40 peças: Mix de sushi, sashimi, uramaki e temaki para toda família',
    price: 66.83,
    originalPrice: 99.00,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
    category: 'combos'
  },
  {
    id: 'combo-premium',
    name: 'Combo Premium',
    description: '30 peças: Seleção premium com salmão, atum, polvo e camarão',
    price: 40.50,
    originalPrice: 60.00,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
    category: 'combos',
    isHighlighted: true,
    stockLeft: 8
  }
];

export const categories = [
  {
    id: 'tradicionais',
    name: 'Combos Tradicionais',
    items: [
      {
        id: 'combo-california',
        name: 'Combo California',
        description: '12 peças: California roll com salmão, pepino e abacate',
        price: 23.56,
        originalPrice: 34.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      },
      {
        id: 'combo-philadelphia',
        name: 'Combo Philadelphia',
        description: '12 peças: Philadelphia roll com cream cheese e salmão',
        price: 26.93,
        originalPrice: 39.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      },
      {
        id: 'combo-sashimi-variado',
        name: 'Combo Sashimi Variado',
        description: '15 fatias: Salmão, atum e peixe branco frescos',
        price: 28.96,
        originalPrice: 42.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      },
      {
        id: 'combo-niguiri-mix',
        name: 'Combo Niguiri Mix',
        description: '10 peças: Variados niguiris com peixes frescos',
        price: 24.91,
        originalPrice: 36.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      },
      {
        id: 'combo-temaki-duplo',
        name: 'Combo Temaki Duplo',
        description: '2 temakis: Salmão e atum com ingredientes frescos',
        price: 19.51,
        originalPrice: 28.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      },
      {
        id: 'combo-uramaki-especial',
        name: 'Combo Uramaki Especial',
        description: '16 peças: Uramaki com salmão grelhado e molho especial',
        price: 30.31,
        originalPrice: 44.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
        category: 'tradicionais'
      }
    ]
  },
  {
    id: 'premium',
    name: 'Combos Premium',
    items: [
      {
        id: 'combo-salmao-premium',
        name: 'Combo Salmão Premium',
        description: '25 peças: Seleção especial só com salmão fresco',
        price: 53.93,
        originalPrice: 79.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
        category: 'premium'
      },
      {
        id: 'combo-atum-premium',
        name: 'Combo Atum Premium',
        description: '20 peças: Atum fresco em diversas preparações',
        price: 24.23,
        originalPrice: 35.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
        category: 'premium'
      },
      {
        id: 'combo-chef-especial',
        name: 'Combo Chef Especial',
        description: '30 peças: Criação exclusiva do chef com ingredientes nobres',
        price: 40.43,
        originalPrice: 59.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
        category: 'premium'
      }
    ]
  },
  {
    id: 'vegetariano',
    name: 'Combos Vegetarianos',
    items: [
      {
        id: 'combo-veggie-roll',
        name: 'Combo Veggie Roll',
        description: '16 peças: Rolls vegetarianos com pepino, abacate e cenoura',
        price: 22.21,
        originalPrice: 32.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
        category: 'vegetariano'
      },
      {
        id: 'combo-abacate-especial',
        name: 'Combo Abacate Especial',
        description: '12 peças: Uramaki de abacate com gergelim e molho especial',
        price: 20.18,
        originalPrice: 29.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
        category: 'vegetariano'
      },
      {
        id: 'combo-shiitake',
        name: 'Combo Shiitake',
        description: '14 peças: Cogumelo shiitake grelhado em diversas preparações',
        price: 24.23,
        originalPrice: 35.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
        category: 'vegetariano'
      }
    ]
  },
  {
    id: 'hot',
    name: 'Combos Hot',
    items: [
      {
        id: 'combo-hot-philadelphia',
        name: 'Combo Hot Philadelphia',
        description: '12 peças: Philadelphia empanado e frito, servido quente',
        price: 30.98,
        originalPrice: 45.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
        category: 'hot'
      },
      {
        id: 'combo-hot-salmao',
        name: 'Combo Hot Salmão',
        description: '10 peças: Uramaki de salmão empanado com molho especial',
        price: 28.96,
        originalPrice: 42.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop',
        category: 'hot'
      },
      {
        id: 'combo-hot-mix',
        name: 'Combo Hot Mix',
        description: '16 peças: Mix de hot rolls com salmão, atum e camarão',
        price: 35.71,
        originalPrice: 52.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
        category: 'hot'
      }
    ]
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    items: [
      {
        id: 'coca-cola-lata',
        name: 'Coca Cola Lata',
        description: 'Coca Cola gelada 350ml',
        price: 6.30,
        originalPrice: 7.00,
        image: 'https://images.tcdn.com.br/img/img_prod/1115696/coca_cola_original_lata_350ml_27_1_152c3b66fb7a84db006d3238b116cb50.png',
        category: 'bebidas'
      },
      {
        id: 'agua-com-gas',
        name: 'Água com Gás',
        description: 'Água mineral com gás 500ml',
        price: 4.05,
        originalPrice: 4.50,
        image: 'https://carrefourbrfood.vtexassets.com/arquivos/ids/18904682/agua-mineral-com-gas-crystal-500ml-1.jpg?v=637590231096200000',
        category: 'bebidas'
      },
      {
        id: 'agua-sem-gas',
        name: 'Água sem Gás',
        description: 'Água mineral sem gás 500ml',
        price: 3.60,
        originalPrice: 4.00,
        image: 'https://redemix.vteximg.com.br/arquivos/ids/211956-1000-1000/7894900530001.jpg?v=638350616361030000',
        category: 'bebidas'
      }
    ]
  }
];

export const extras = [
  {
    id: 'gyoza-porco',
    name: 'Gyoza de Porco (6 unidades)',
    description: 'Deliciosos pastéis japoneses fritos com recheio de porco',
    price: 12.76,
    originalPrice: 18.90,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  },
  {
    id: 'sunomono',
    name: 'Sunomono',
    description: 'Salada de pepino japonês com molho agridoce',
    price: 8.71,
    originalPrice: 12.90,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  },
  {
    id: 'missoshiru',
    name: 'Missoshiru',
    description: 'Sopa tradicional japonesa de missô com tofu e algas',
    price: 6.01,
    originalPrice: 8.90,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop',
    category: 'extras'
  }
];

export const burgerAddons = [
  {
    id: 'shoyu-especial',
    name: 'Shoyu Especial Nagoro',
    price: 3.31,
    originalPrice: 4.90
  },
  {
    id: 'wasabi-extra',
    name: 'Wasabi Extra',
    price: 2.63,
    originalPrice: 3.90
  },
  {
    id: 'gengibre-conserva',
    name: 'Gengibre em Conserva',
    price: 1.96,
    originalPrice: 2.90
  }
];