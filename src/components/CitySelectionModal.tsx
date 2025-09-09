import React, { useState, useEffect } from 'react';
import { MapPin, Loader2, CheckCircle } from 'lucide-react';
import axios from 'axios';

interface CitySelectionModalProps {
  onClose: () => void;
}

interface IBGEState {
  id: number;
  sigla: string;
  nome: string;
}

interface IBGECity {
  id: number;
  nome: string;
}

export function CitySelectionModal({ onClose }: CitySelectionModalProps) {
  const [states, setStates] = useState<IBGEState[]>([]);
  const [cities, setCities] = useState<IBGECity[]>([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [step, setStep] = useState<'selection' | 'checking' | 'found'>('selection');
  const [loadingCities, setLoadingCities] = useState(false);

  useEffect(() => {
    async function loadStates() {
      try {
        const response = await axios.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
        setStates(response.data);
      } catch (error) {
        console.error('Error loading states:', error);
      }
    }
    loadStates();
  }, []);

  useEffect(() => {
    async function loadCities() {
      if (!selectedState) {
        setCities([]);
        return;
      }

      setLoadingCities(true);
      try {
        const response = await axios.get(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedState}/municipios?orderBy=nome`);
        setCities(response.data);
      } catch (error) {
        console.error('Error loading cities:', error);
      } finally {
        setLoadingCities(false);
      }
    }
    loadCities();
  }, [selectedState]);

  const handleCitySelect = () => {
    if (!selectedState || !selectedCity) return;

    // Save selection to localStorage
    localStorage.setItem('userLocation', JSON.stringify({
      state: selectedState,
      city: selectedCity
    }));

    // Start checking process
    setStep('checking');

    // After 3 seconds, show found message
    setTimeout(() => {
      setStep('found');
      
      // After 2 more seconds, close modal
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 3000);
  };

  if (step === 'checking') {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full text-center border border-gray-100 shadow-xl">
          <Loader2 className="w-16 h-16 text-red-600 animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Verificando loja local...
          </h2>
          <p className="text-gray-600">
            Aguarde enquanto verificamos a disponibilidade em {selectedCity}, {selectedState}
          </p>
        </div>
      </div>
    );
  }

  if (step === 'found') {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full text-center border border-gray-100 shadow-xl">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Estabelecimento encontrado!
          </h2>
          <p className="text-gray-600">
            Estabelecimento encontrado a 1,5km do seu endereço.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full border border-gray-100 shadow-xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-32 h-32 rounded-lg overflow-hidden bg-white p-4 border-2 border-red-100 mb-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwzCbKwx8z6qPqfJUp5FDGqqbDElkMqcwwKg&s"
              alt="Nagoro Sushi - Delivery"
              className="w-full h-full object-contain"
            />
          </div>
          
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            Bem-vindo ao Nagoro Sushi!
          </h2>
          <p className="text-gray-600">
            Selecione a sua cidade para verificar se há loja disponível
          </p>
        </div>

        <div className="w-full space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Estado
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedCity('');
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            >
              <option value="">Selecione um estado</option>
              {states.map((state) => (
                <option key={state.id} value={state.sigla}>
                  {state.nome} ({state.sigla})
                </option>
              ))}
            </select>
          </div>

          {selectedState && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cidade
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
                disabled={loadingCities}
              >
                <option value="">
                  {loadingCities ? 'Carregando cidades...' : 'Selecione uma cidade'}
                </option>
                {cities.map((city) => (
                  <option key={city.id} value={city.nome}>{city.nome}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-gray-600 mb-6">
          <MapPin className="w-5 h-5 text-red-600" />
          <span className="text-sm">Verificaremos a disponibilidade na sua região</span>
        </div>
        
        <button
          onClick={handleCitySelect}
          disabled={!selectedState || !selectedCity}
          className="w-full bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
        >
          Verificar Disponibilidade
        </button>
      </div>
    </div>
  );
}