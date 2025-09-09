import React from 'react';
import { Shield, Cookie, X } from 'lucide-react';

interface CookieConsentProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function CookieConsent({ onAccept, onDecline }: CookieConsentProps) {
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cookie className="w-8 h-8 text-white" />
              <h2 className="text-2xl font-bold text-white">Política de Cookies</h2>
            </div>
            <Shield className="w-8 h-8 text-white/80" />
          </div>
          <p className="text-white/90">
            Utilizamos cookies para melhorar sua experiência em nosso site
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-600 mb-4">
              Ao utilizar nosso site, você concorda com o uso de cookies que nos ajudam a:
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-red-600" />
                </div>
                <span className="text-gray-600">
                  Proteger suas informações e garantir a segurança da sua navegação
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Cookie className="w-4 h-4 text-red-600" />
                </div>
                <span className="text-gray-600">
                  Lembrar suas preferências e melhorar sua experiência de compra
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <X className="w-4 h-4 text-red-600" />
                </div>
                <span className="text-gray-600">
                  Você pode recusar os cookies, mas isso pode limitar algumas funcionalidades do site
                </span>
              </li>
            </ul>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6">
              <p className="text-sm text-gray-600">
                Ao clicar em "Aceitar", você concorda com nossa política de cookies e permite
                que utilizemos tecnologias similares para melhorar sua experiência de navegação.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onDecline}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Recusar
            </button>
            <button
              onClick={onAccept}
              className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
            >
              Aceitar
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-center text-gray-500">
            Para mais informações, consulte nossa Política de Privacidade
          </p>
        </div>
      </div>
    </div>
  );
}