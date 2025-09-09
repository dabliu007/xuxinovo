import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Loader2, ArrowLeft, Shield, Clock, LockKeyhole, User, Phone, Home, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface AddressData {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cep, setCep] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [complement, setComplement] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [addressFound, setAddressFound] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const isFormValid = () => {
    return (
      name.trim() !== '' &&
      phone.replace(/\D/g, '').length >= 10 &&
      cep.replace(/\D/g, '').length === 8 &&
      street.trim() !== '' &&
      number.trim() !== '' &&
      neighborhood.trim() !== ''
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
    setAddressFound(false);
    
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, '')}/json/`);
      const data: AddressData = await response.json();
      
      if (data.logradouro) {
        setStreet(data.logradouro);
        setNeighborhood(data.bairro);
        setCity(data.localidade);
        setState(data.uf);
        setError('');
        setAddressFound(true);
      } else {
        setError('CEP não encontrado');
        setStreet('');
        setNeighborhood('');
        setCity('');
        setState('');
        setAddressFound(false);
      }
    } catch (err) {
      setError('Erro ao buscar endereço');
      setStreet('');
      setNeighborhood('');
      setCity('');
      setState('');
      setAddressFound(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      const customerData = {
        name,
        phone,
        address: `${street}, ${number}${complement ? ` - ${complement}` : ''} - ${neighborhood}, ${city} - ${state}`
      };
      localStorage.setItem('customerData', JSON.stringify(customerData));
      navigate('/payment/select');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="h-16 flex items-center justify-between">
            <button 
              onClick={() => navigate('/cart')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            
            <div className="flex items-center gap-3">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
                alt="Nagoro Sushi"
                className="h-8 w-8 object-contain bg-white rounded-full p-1"
              />
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Finalizar Pedido</h1>
                <p className="text-sm text-gray-500">Passo 1 de 2</p>
              </div>
            </div>
            
            <div className="w-16" />
          </div>
        </div>
      </div>

      {/* Security Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700 font-medium">Dados Protegidos</span>
            </div>
            <div className="flex items-center gap-2">
              <LockKeyhole className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700 font-medium">Conexão Segura</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700 font-medium">Entrega Rápida</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-white">Seus Dados</h2>
                        <p className="text-red-100 text-sm">Informações para contato</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Nome Completo <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={`w-full px-4 py-3 pl-10 rounded-xl border-2 focus:ring-2 focus:ring-red-200 transition-all ${
                              name.trim() === '' ? 'border-red-200 focus:border-red-400' : 'border-green-200 focus:border-green-400'
                            }`}
                            placeholder="Digite seu nome completo"
                            required
                          />
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="tel"
                            id="phone"
                            value={phone}
                            onChange={handlePhoneChange}
                            className={`w-full px-4 py-3 pl-10 rounded-xl border-2 focus:ring-2 focus:ring-red-200 transition-all ${
                              phone.replace(/\D/g, '').length < 10 ? 'border-red-200 focus:border-red-400' : 'border-green-200 focus:border-green-400'
                            }`}
                            placeholder="(00) 00000-0000"
                            required
                          />
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address Information Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-white">Endereço de Entrega</h2>
                        <p className="text-blue-100 text-sm">Onde você quer receber seu pedido</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    {/* CEP */}
                    <div>
                      <label htmlFor="cep" className="block text-sm font-medium text-gray-700 mb-2">
                        CEP <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="cep"
                          value={cep}
                          onChange={handleCEPChange}
                          maxLength={9}
                          className={`w-full px-4 py-3 pl-10 rounded-xl border-2 focus:ring-2 focus:ring-blue-200 transition-all ${
                            cep.replace(/\D/g, '').length < 8 ? 'border-red-200 focus:border-red-400' : 'border-green-200 focus:border-green-400'
                          }`}
                          placeholder="00000-000"
                          required
                        />
                        <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        {loading && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                          </div>
                        )}
                      </div>
                      {error && <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <span className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">!</span>
                        {error}
                      </p>}
                    </div>

                    {/* Address Found Success Message */}
                    {addressFound && !error && (
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-green-800 font-medium">Endereço encontrado!</p>
                            <p className="text-green-600 text-sm">Tempo estimado de entrega: 25-40 minutos</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Street and Number */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-2">
                          Endereço <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="street"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all bg-gray-50"
                          placeholder="Rua, Avenida, etc"
                          required
                          readOnly
                        />
                      </div>

                      <div>
                        <label htmlFor="number" className="block text-sm font-medium text-gray-700 mb-2">
                          Número <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="number"
                          value={number}
                          onChange={(e) => setNumber(e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-blue-200 transition-all ${
                            number.trim() === '' ? 'border-red-200 focus:border-red-400' : 'border-green-200 focus:border-green-400'
                          }`}
                          placeholder="123"
                          required
                        />
                      </div>
                    </div>

                    {/* Complement */}
                    <div>
                      <label htmlFor="complement" className="block text-sm font-medium text-gray-700 mb-2">
                        Complemento <span className="text-gray-400">(opcional)</span>
                      </label>
                      <input
                        type="text"
                        id="complement"
                        value={complement}
                        onChange={(e) => setComplement(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
                        placeholder="Apartamento, bloco, etc"
                      />
                    </div>

                    {/* Neighborhood */}
                    <div>
                      <label htmlFor="neighborhood" className="block text-sm font-medium text-gray-700 mb-2">
                        Bairro <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="neighborhood"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all bg-gray-50"
                        placeholder="Bairro"
                        required
                        readOnly
                      />
                    </div>

                    {/* City and State */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                          Cidade
                        </label>
                        <input
                          type="text"
                          id="city"
                          value={city}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 transition-all"
                          readOnly
                        />
                      </div>

                      <div>
                        <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                          Estado
                        </label>
                        <input
                          type="text"
                          id="state"
                          value={state}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 transition-all"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
                    <h2 className="text-lg font-semibold text-white">Resumo do Pedido</h2>
                    <p className="text-green-100 text-sm">{items.length} {items.length === 1 ? 'item' : 'itens'}</p>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4 mb-6">
                      {items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 text-sm truncate">{item.name}</h3>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-sm text-gray-500">{item.quantity}x</span>
                              <span className="text-sm font-medium text-gray-900">
                                {(item.price * item.quantity).toLocaleString('pt-BR', {
                                  style: 'currency',
                                  currency: 'BRL'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {items.length > 3 && (
                        <div className="text-center py-2">
                          <span className="text-sm text-gray-500">
                            +{items.length - 3} {items.length - 3 === 1 ? 'item' : 'itens'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-gray-100 pt-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium text-gray-900">
                          {total.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Taxa de Entrega</span>
                        <span className="text-green-600 font-medium">Grátis</span>
                      </div>
                      <div className="border-t border-gray-100 pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-900">Total</span>
                          <span className="text-xl font-bold text-green-600">
                            {total.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Continue Button */}
                <div className="mt-6">
                  <button
                    onClick={handleSubmit}
                    disabled={!isFormValid()}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-xl text-lg font-semibold hover:from-red-600 hover:to-red-700 transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Continuar para Pagamento
                  </button>
                  
                  {!isFormValid() && (
                    <p className="text-sm text-red-600 text-center mt-3">
                      Preencha todos os campos obrigatórios para continuar
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}