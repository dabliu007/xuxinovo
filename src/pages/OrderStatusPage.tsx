import React from 'react';
import { CheckCircle2, Clock, MapPin, Package } from 'lucide-react';

export function OrderStatusPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
              alt="Nagoro Sushi"
              className="h-12 object-contain"
            />
            <div className="text-right">
              <p className="text-sm text-gray-600">Pedido #123456</p>
              <p className="text-xs text-gray-500">Realizado há 5 minutos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Status Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Payment Status */}
          <div className="p-6 border-b border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Pagamento Aprovado</h2>
              <p className="text-sm text-emerald-600">Recebemos a confirmação do seu pagamento</p>
            </div>
          </div>

          {/* Order Status */}
          <div className="p-6 border-b border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Status do Pedido: Aguardando Separação</h2>
              <p className="text-sm text-blue-600">Seu pedido está sendo preparado pela nossa equipe</p>
            </div>
          </div>

          {/* Delivery Time */}
          <div className="p-6 border-b border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Previsão de Entrega</h2>
              <p className="text-sm text-amber-600">Em até 3 horas</p>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Endereço de Entrega</h2>
              <p className="text-sm text-gray-600">Rua Exemplo, 123 - Bairro, Cidade - UF</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Itens do Pedido</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
            <div className="p-4 flex items-center gap-4">
              <img
                src="https://swiftbr.vteximg.com.br/arquivos/ids/202577-768-768/615385-picanha-black_2.jpg?v=638675589945670000"
                alt="Picanha Swift Black"
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h4 className="font-medium text-gray-900">Picanha Swift Black</h4>
                <p className="text-sm text-gray-600">1x R$ 79,90</p>
              </div>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Precisa de ajuda? Entre em contato com nosso suporte
          </p>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Falar com Atendimento
          </a>
        </div>
      </div>
    </div>
  );
}