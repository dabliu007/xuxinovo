import React from 'react';
import { createPixTransaction } from '../services/pixApi';

interface DeliveryPartnerUpsellProps {
  onClose: () => void;
  customerName: string;
  customerPhone: string;
  address: string;
}

export function DeliveryPartnerUpsell({ onClose, customerName, customerPhone, address }: DeliveryPartnerUpsellProps) {
  const [loading, setLoading] = React.useState(false);
  const [showPixCode, setShowPixCode] = React.useState(false);
  const [pixCode, setPixCode] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const handlePayDelivery = async () => {
    try {
      setLoading(true);
      setError(null);

      // Track InitiateCheckout event with Facebook Pixel for delivery fee
      if (window.fbq) {
        window.fbq('track', 'InitiateCheckout', {
          currency: 'BRL',
          value: 8.50,
          content_type: 'delivery_fee',
          contents: [{
            id: 'delivery-fee',
            quantity: 1,
            price: 8.50
          }],
          num_items: 1
        });
      }
      
      const { pixCode } = await createPixTransaction({
        items: [{
          id: 'delivery-fee',
          name: 'Taxa de Entrega iFood',
          description: 'Taxa de entrega do parceiro iFood',
          price: 8.50,
          quantity: 1,
          category: 'delivery',
          image: 'https://logopng.com.br/logos/ifood-43.png'
        }],
        total: 8.50,
        customerName,
        customerPhone,
        address
      });

      setPixCode(pixCode);
      setShowPixCode(true);

      // Track purchase event with Facebook Pixel for delivery fee
      if (window.fbq) {
        window.fbq('track', 'Purchase', {
          currency: 'BRL',
          value: 8.50,
          content_type: 'delivery_fee',
          contents: [{
            id: 'delivery-fee',
            quantity: 1,
            price: 8.50
          }],
          num_items: 1
        });
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Erro ao gerar o código PIX');
    } finally {
      setLoading(false);
    }
  };

  if (showPixCode) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pagamento da Taxa de Entrega</h2>
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 mb-4">
            <div className="font-mono text-xs text-gray-600 break-all">
              {pixCode}
            </div>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(pixCode);
            }}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors mb-4"
          >
            Copiar código PIX
          </button>
          <p className="text-sm text-gray-600 text-center">
            Após o pagamento, seu pedido será processado automaticamente
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-6">
          <div className="flex justify-center mb-6">
            <img 
              src="https://logopng.com.br/logos/ifood-43.png" 
              alt="iFood" 
              className="h-12 object-contain"
            />
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700">
              Para garantir a sua experiência completa de receber em menos de 30 minutos, 
              o iFood parceiros destinou um motoboy para a sua entrega.
            </p>
            
            <p className="text-gray-700">
              Como o seu bairro está fora da faixa de CEP do frete grátis do iFood 
              é necessário o pagamento do frete para continuar o seu pedido.
            </p>

            <div className="bg-red-50 border border-red-100 rounded-lg p-4">
              <p className="text-red-600 font-medium text-center">
                Valor da taxa de entrega Motoboy iFood: R$ 8,50
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600 text-sm text-center">{error}</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <button
            onClick={handlePayDelivery}
            disabled={loading}
            className="w-full bg-red-500 text-white py-3 rounded-xl font-medium hover:bg-red-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? 'Processando...' : 'Pagar Taxa de Entrega'}
          </button>
        </div>
      </div>
    </div>
  );
}