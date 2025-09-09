import React, { useState } from 'react';
import { X, MapPin, Loader2, Shield, Clock, LockKeyhole } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OrderDetails } from '../types';

interface CheckoutFormProps {
  onClose: () => void;
  orderDetails: OrderDetails;
}

interface AddressData {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export function CheckoutForm({ onClose, orderDetails }: CheckoutFormProps) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState('');
  const [number, setNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showNumberField, setShowNumberField] = useState(false);

  const isFormValid = () => {
    return (
      name.trim() !== '' &&
      phone.replace(/\D/g, '').length >= 10 &&
      cep.replace(/\D/g, '').length === 8 &&
      address.trim() !== '' &&
      (!showNumberField || (showNumberField && number.trim() !== ''))
    );
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return value;
  };

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.replace(/(\d{5})(\d{3})/, '$1-$2');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
  };

  const handleCEPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCEP(e.target.value);
    setCep(formatted);

    if (e.target.value.replace(/\D/g, '').length === 8) {
      fetchAddress(e.target.value);
    }
  };

  const fetchAddress = async (cep: string) => {
    setLoading(true);
    setError('');
    setShowNumberField(false);
    
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, '')}/json/`);
      const data: AddressData = await response.json();
      
      if (data.logradouro) {
        setAddress(`${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`);
        setShowNumberField(true);
        setError('');
      } else {
        setError('CEP não encontrado');
        setAddress('');
      }
    } catch (err) {
      setError('Erro ao buscar endereço');
      setAddress('');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      // Store customer data in localStorage
      const customerData = {
        name,
        phone,
        address: showNumberField ? `${address} - Nº ${number}` : address
      };
      localStorage.setItem('customerData', JSON.stringify(customerData));
      
      // Navigate to payment method selection
      navigate('/payment/select');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl">
        {/* Header with iFood branding */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-t-xl">
          <div className="flex items-center justify-between mb-4">
            <img 
              src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-01.png"
              alt="iFood"
              className="h-8 object-contain"
            />
            <button onClick={onClose} className="text-white/80 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <h2 className="text-white font-medium">Dados para Entrega</h2>
          <p className="text-white/80 text-sm">Complete seus dados para continuar</p>
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center gap-4 p-3 bg-gray-50">
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-gray-600">Seguro</span>
          </div>
          <div className="w-px h-4 bg-gray-200" />
          <div className="flex items-center gap-1">
            <LockKeyhole className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-gray-600">Criptografado</span>
          </div>
          <div className="w-px h-4 bg-gray-200" />
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-gray-600">Entrega Rápida</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name and Phone in a grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1">
                Nome Completo <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:ring focus:ring-red-200 transition-colors text-sm ${
                  name.trim() === '' ? 'border-red-300' : 'border-gray-200 focus:border-red-500'
                }`}
                placeholder="Digite seu nome"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1">
                Telefone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={handlePhoneChange}
                className={`w-full px-3 py-2 rounded-lg border focus:ring focus:ring-red-200 transition-colors text-sm ${
                  phone.replace(/\D/g, '').length < 10 ? 'border-red-300' : 'border-gray-200 focus:border-red-500'
                }`}
                placeholder="(00) 00000-0000"
                required
              />
            </div>
          </div>

          {/* CEP */}
          <div>
            <label htmlFor="cep" className="block text-xs font-medium text-gray-700 mb-1">
              CEP <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                id="cep"
                value={cep}
                onChange={handleCEPChange}
                maxLength={9}
                className={`w-full px-3 py-2 rounded-lg border focus:ring focus:ring-red-200 transition-colors text-sm ${
                  cep.replace(/\D/g, '').length < 8 ? 'border-red-300' : 'border-gray-200 focus:border-red-500'
                }`}
                placeholder="00000-000"
                required
              />
              {loading && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Loader2 className="w-4 h-4 text-red-600 animate-spin" />
                </div>
              )}
            </div>
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>

          {/* Delivery Time Message */}
          {address.trim() !== '' && !error && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-800 font-medium text-sm">
                  Tempo de entrega estimado em até 45 minutos.
                </span>
              </div>
            </div>
          )}

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-xs font-medium text-gray-700 mb-1">
              Endereço Completo <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                className={`w-full px-3 py-2 rounded-lg border focus:ring focus:ring-red-200 transition-colors text-sm ${
                  address.trim() === '' ? 'border-red-300' : 'border-gray-200 focus:border-red-500'
                }`}
                placeholder="Digite seu endereço completo"
                required
                readOnly={showNumberField}
              />
              <MapPin className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Number */}
          {showNumberField && (
            <div>
              <label htmlFor="number" className="block text-xs font-medium text-gray-700 mb-1">
                Número <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:ring focus:ring-red-200 transition-colors text-sm ${
                  number.trim() === '' ? 'border-red-300' : 'border-gray-200 focus:border-red-500'
                }`}
                placeholder="Número da residência"
                required
              />
            </div>
          )}

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Total do Pedido:</span>
              <span className="font-medium text-gray-900">
                {orderDetails.total.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Taxa de Entrega:</span>
              <span className="text-emerald-600 font-medium">Grátis</span>
            </div>
          </div>
        </form>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleSubmit}
            disabled={!isFormValid()}
            className="w-full bg-red-600 text-white py-3 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
          >
            IR PARA PAGAMENTO
          </button>
          {!isFormValid() && (
            <p className="text-xs text-red-600 text-center mt-2">
              Preencha todos os campos obrigatórios para continuar
            </p>
          )}
        </div>
      </div>
    </div>
  );
}