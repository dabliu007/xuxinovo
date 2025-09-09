import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Ricardo",
    rating: 5,
    text: "O Combo Salmão Especial é simplesmente excepcional. Peixes frescos e preparação perfeita.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Marcelo",
    rating: 5,
    text: "O Combo Premium é impressionante! A variedade é grande e a qualidade dos peixes é incomparável.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Ana Paula",
    rating: 5,
    text: "Combo Família Grande é perfeito para reuniões. Todos os sushis vieram frescos e saborosos.",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Roberto",
    rating: 5,
    text: "O Combo Hot Philadelphia superou minhas expectativas. Crocante e com sabor incrível.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Carla",
    rating: 5,
    text: "O Combo Sashimi Variado é sensacional! A frescura dos peixes garante um sabor único.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Gabriel",
    rating: 5,
    text: "Combo California é perfeito para iniciantes. O sabor é suave e incomparável.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "Julia",
    rating: 5,
    text: "Combo Premium é excelente custo-benefício. Peixes de primeira qualidade.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 8,
    name: "Fernando",
    rating: 5,
    text: "O Combo Niguiri Mix é perfeito para quem ama sushi. Fresco e saboroso.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 9,
    name: "Patricia",
    rating: 5,
    text: "Combo Vegetariano é excepcional. Ingredientes frescos e sabor marcante.",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 10,
    name: "Isabela",
    rating: 5,
    text: "O Combo Salmão Premium é simplesmente o melhor que já provei!",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 11,
    name: "Thiago",
    rating: 5,
    text: "Combo Chef Especial é perfeito para reuniões. Sushis de altíssima qualidade.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 12,
    name: "Amanda",
    rating: 5,
    text: "O Combo Temaki Duplo é excelente. Fresco e com ingredientes bem distribuídos.",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1200&auto=format&fit=crop"
  }
];

export function Reviews() {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Header with Stats */}
      <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 border-b border-red-100">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-4xl font-bold text-red-600">4.9</span>
            <div className="flex">
              {[1,2,3,4,5].map((star) => (
                <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
          <p className="text-red-800">136 avaliações nos últimos 90 dias</p>
          <p className="text-sm text-red-600 mt-1">Total histórico: 2.136 avaliações</p>
        </div>
      </div>

      {/* Reviews List */}
      <div className="divide-y divide-gray-100">
        {reviews.map((review) => (
          <div key={review.id} className="p-6 hover:bg-red-50/30 transition-colors">
            <div className="flex items-center justify-between gap-8">
              <div className="flex-1">
                <div className="mb-3">
                  <h3 className="font-medium text-gray-900">{review.name}</h3>
                  <div className="flex">
                    {Array(review.rating).fill(null).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">{review.text}</p>
              </div>
              <div className="flex-shrink-0">
                <img
                  src={review.image}
                  alt={`Avaliação de ${review.name}`}
                  className="w-32 h-32 object-cover rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}