import axios from "axios";
import { OrderDetails } from "../types";

const BASE_URL = "https://api.assetpagamentos.com.br/v1/transactions";
const API_KEY = import.meta.env.VITE_PIX_API_KEY;

interface PixTransactionPayload {
  amount: number;
  paymentMethod: 'pix';
  customer: {
    name: string;
    email: string;
    document: {
      type: 'cpf';
      number: string;
    };
    phone: string;
  };
  items: Array<{
    title: string;
    quantity: number;
    unitPrice: number;
    tangible: boolean;
  }>;
  pix: {
    expiresInDays: number;
  };
  postbackUrl: string;
}

const toBase64 = (str: string): string => {
  return btoa(str);
};

export const createPixTransaction = async (orderData: {
  items: OrderDetails['items'];
  total: number;
  customerName: string;
  customerPhone: string;
  address: string;
  customerEmail: string;
  customerCpf: string;
}) => {
  try {
    const amountInCents = Math.round(orderData.total * 100);

    const payload: PixTransactionPayload = {
      amount: amountInCents,
      paymentMethod: 'pix',
      customer: {
        name: orderData.customerName,
        email: orderData.customerEmail,
        document: {
          type: 'cpf',
          number: orderData.customerCpf
        },
        phone: orderData.customerPhone.replace(/\D/g, '')
      },
      items: orderData.items.map(item => ({
        title: item.name.substring(0, 500),
        quantity: item.quantity,
        unitPrice: Math.round(item.price * 100),
        tangible: true
      })),
      pix: {
        expiresInDays: 1
      },
      postbackUrl: 'https://seusite.com/api/pix/postback'
    };

    const authString = toBase64(`${API_KEY}:x`);
    
    const response = await axios.post(BASE_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${authString}`
      }
    });

    console.log('API Response:', response.data);
    
    if (!response.data?.pix?.qrcode) {
      console.error('Invalid API Response:', response.data);
      throw new Error('Resposta inválida da API PIX');
    }

    return {
      pixCode: response.data.pix.qrcode,
      transactionId: response.data.id
    };
  } catch (err: any) {
    console.error("Erro ao gerar PIX:", {
      error: err,
      response: err?.response?.data,
      status: err?.response?.status,
      stack: err?.stack
    });

    if (err?.response?.status === 401) {
      throw new Error("Erro de autenticação com a API PIX");
    }

    if (err?.response?.data?.message) {
      throw new Error(`Erro da API PIX: ${err.response.data.message}`);
    }

    throw new Error("Falha ao gerar código PIX. Por favor, tente novamente.");
  }
};

export const checkPaymentStatus = async (transactionId: string) => {
  try {
    const authString = toBase64(`${API_KEY}:x`);

    const response = await axios.get(`${BASE_URL}/${transactionId}`, {
      headers: {
        'Authorization': `Basic ${authString}`,
        'Content-Type': 'application/json'
      }
    });

    const rawStatus = response?.data?.status;
    const normalizedStatus = rawStatus?.toLowerCase?.() || 'unknown';

    console.log('Status Response:', response.data);
    console.log('[CHECK] Status normalizado:', normalizedStatus);

    return { status: normalizedStatus };
  } catch (err: any) {
    console.error("Erro ao verificar status:", {
      error: err,
      response: err?.response?.data,
      status: err?.response?.status,
      stack: err?.stack
    });

    if (err?.response?.status === 401) {
      throw new Error("Erro de autenticação ao verificar status");
    }

    if (err?.response?.data?.message) {
      throw new Error(`Erro ao verificar status: ${err.response.data.message}`);
    }

    throw new Error("Falha ao verificar status do pagamento");
  }
};
