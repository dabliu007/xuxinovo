import React from 'react';
import { Shield, Cookie, X, ChevronRight } from 'lucide-react';

interface CookieConsentPageProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function CookieConsentPage({ onAccept, onDecline }: CookieConsentPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-red-600">
        <div className="container mx-auto px-4">
          <div className="py-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
                alt="Nagoro Sushi"
                className="h-16 w-16 object-contain bg-white rounded-full p-2"
              />
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-2">
                Bem-vindo ao Nagoro Sushi Delivery
              </h1>
              <p className="text-white/90 text-lg">
                Antes de começar, precisamos da sua permissão
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Cookie Policy Card */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Cookie className="w-8 h-8 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">Política de Cookies</h2>
              </div>

              <p className="text-gray-600 mb-6">
                Para melhorar sua experiência em nosso site, utilizamos cookies e tecnologias similares.
                Isso nos ajuda a:
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Segurança</h3>
                    <p className="text-gray-600 text-sm">
                      Proteger suas informações e garantir uma navegação segura
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Cookie className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Preferências</h3>
                    <p className="text-gray-600 text-sm">
                      Lembrar suas escolhas e personalizar sua experiência
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Funcionalidade</h3>
                    <p className="text-gray-600 text-sm">
                      Garantir o funcionamento adequado de recursos essenciais
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-8">
                <p className="text-sm text-red-700">
                  <strong>Importante:</strong> Você pode recusar os cookies não essenciais, 
                  mas isso pode limitar algumas funcionalidades do site.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onDecline}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Recusar Cookies
                </button>
                <button
                  onClick={onAccept}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
                >
                  Aceitar e Continuar
                </button>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <p className="text-xs text-center text-gray-500">
                Ao clicar em "Aceitar e Continuar", você concorda com nossa Política de Privacidade 
                e permite o uso de cookies conforme descrito acima.
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-8">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Site Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Cookie className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Controle Total</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}