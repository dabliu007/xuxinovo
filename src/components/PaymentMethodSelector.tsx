import React from 'react';
import { CreditCard, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function PaymentMethodSelector() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-500 to-red-600">
        <div className="container mx-auto px-4">
          <div className="py-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-01.png"
                alt="iFood"
                className="h-8 object-contain"
              />
              <div className="w-px h-8 bg-white/20" />
              <div className="bg-white/10 px-3 py-1 rounded-full">
                <span className="text-white text-sm font-medium">Pagamento Oficial</span>
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-white font-medium">Escolha como deseja pagar</h2>
              <p className="text-white/80 text-sm">Selecione a forma de pagamento</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-lg mx-auto">
          <div className="grid gap-4">
            {/* PIX Option */}
            <button
              onClick={() => navigate('/payment/pix')}
              className="w-full flex items-center gap-4 p-6 bg-white rounded-xl border-2 border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50 transition-all"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <QrCode className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-medium text-gray-900">Pagar com PIX</h3>
                <p className="text-sm text-gray-500">Aprovação instantânea e segura</p>
              </div>
            </button>

            {/* Credit Card Option - Disabled */}
            <div className="relative">
              <div className="w-full flex items-center gap-4 p-6 bg-white rounded-xl border-2 border-gray-200 opacity-50 cursor-not-allowed">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-gray-400" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-gray-900">Cartão de Crédito</h3>
                  <p className="text-sm text-gray-500">Pagamento em até 12x</p>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-xl">
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                  Em Manutenção
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-2">
              <img 
                src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png"
                alt="iFood"
                className="h-4 object-contain opacity-50"
              />
              <span className="text-sm text-gray-400">
                Pagamento processado e verificado pelo iFood
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}