import React from 'react';
import { MapPin, Clock, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Swift Column */}
          <div>
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
              alt="Nagoro Sushi"
              className="h-12 object-contain mb-4 bg-white rounded-lg p-2"
            />
            <p className="text-gray-400 text-sm mb-4">
              O melhor sushi da cidade, com ingredientes frescos e tradição japonesa.
            </p>
          </div>

          {/* Delivery Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Delivery</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Entregamos sushi fresco em toda sua região</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Entrega em 25-40 minutos</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Garantia de frescor Nagoro</span>
              </li>
            </ul>
          </div>

          {/* iFood Integration */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png"
                  alt="iFood"
                  className="h-8 object-contain"
                />
                <div className="h-6 w-px bg-white/20" />
                <span className="text-sm bg-white/10 px-3 py-1 rounded-full">
                  Loja Oficial
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80 mb-4">
                <Shield className="w-4 h-4" />
                <span>Entrega 100% garantida pelo iFood</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Clock className="w-4 h-4" />
                <span>Acompanhe seu pedido em tempo real no app</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
                alt="Nagoro Sushi"
                className="h-8 object-contain bg-white rounded p-1"
              />
              <span className="text-gray-500">×</span>
              <img 
                src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png"
                alt="iFood"
                className="h-6 object-contain"
              />
            </div>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Nagoro Sushi. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}