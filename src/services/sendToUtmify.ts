import axios from 'axios';

const UTMIFY_API_URL = 'https://api.utmify.com.br/api-credentials/orders';
const UTMIFY_TOKEN = import.meta.env.VITE_UTMIFY_API_TOKEN || '';

export const sendToUtmify = async (payload: any) => {
  if (!UTMIFY_TOKEN) {
    console.warn('[UTMIFY] Token não encontrado, verifica o .env');
    return;
  }

  try {
    const response = await axios.post(UTMIFY_API_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-token': UTMIFY_TOKEN
      }
    });

    console.log('[UTMIFY] Dados enviados com sucesso:', response.data);
    return response.data;
  } catch (err: any) {
    console.error('[UTMIFY] Erro no envio:', {
      status: err?.response?.status,
      data: err?.response?.data,
      message: err.message
    });

    throw new Error('[UTMIFY] Pau no envio, verifica o token ou o payload.');
  }
};