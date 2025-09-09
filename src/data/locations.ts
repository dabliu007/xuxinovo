import axios from 'axios';

interface IBGECity {
  id: number;
  nome: string;
}

interface IBGEState {
  id: number;
  sigla: string;
  nome: string;
}

let citiesCache: Record<string, string[]> = {};
let statesCache: IBGEState[] = [];

export async function getStates(): Promise<IBGEState[]> {
  if (statesCache.length > 0) return statesCache;
  
  try {
    const response = await axios.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
    statesCache = response.data;
    return response.data;
  } catch (error) {
    console.error('Error fetching states:', error);
    return [];
  }
}

export async function getCitiesByState(uf: string): Promise<string[]> {
  if (citiesCache[uf]) return citiesCache[uf];
  
  try {
    const response = await axios.get(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`);
    const cities = response.data.map((city: IBGECity) => city.nome);
    citiesCache[uf] = cities;
    return cities;
  } catch (error) {
    console.error(`Error fetching cities for ${uf}:`, error);
    return [];
  }
}