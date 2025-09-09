import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, CheckCircle2, Loader2, Shield, Clock, LockKeyhole, QrCode } from 'lucide-react';
import { createPixTransaction, checkPaymentStatus } from '../services/pixApi';
import { useCart } from '../context/CartContext';
import { getStoredUtmParams, trackEvent } from '../utils/utm';
import { sendToUtmify } from '../services/sendToUtmify';
import { generateFakeUserData } from '../utils/generateFakeUserData';

export function PixPaymentPage() {
  const navigate = useNavigate();
  const { items } = useCart();
  const [copied, setCopied] = useState(false);
  const [pixCode, setPixCode] = useState<string>('');
  const [transactionId, setTransactionId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);
  const [customerData, setCustomerData] = useState<{
    name: string;
    phone: string;
    address: string;
  } | null>(null);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const fakeUserDataRef = useRef(generateFakeUserData());

  useEffect(() => {
    const storedCustomerData = localStorage.getItem('customerData');
    if (!storedCustomerData) {
      navigate('/checkout');
      return;
    }
    setCustomerData(JSON.parse(storedCustomerData));
  }, [navigate]);

  useEffect(() => {
    if (customerData) {
      generatePixCode();
    }
  }, [retryCount, customerData]);

  useEffect(() => {
    let pollInterval: NodeJS.Timeout;
    let attempts = 0;

    if (transactionId) {
      pollInterval = setInterval(() => {
        if (attempts >= 20 || paymentComplete) {
          clearInterval(pollInterval);
          return;
        }

        checkPaymentStatusAndUpdate(transactionId);
        attempts++;
      }, 5000);
    }

    return () => {
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [transactionId, paymentComplete]);

  const generatePixCode = async () => {
    if (!customerData) return;

    try {
      setLoading(true);
      setError(null);

      if (window.fbq) {
        window.fbq('track', 'InitiateCheckout', {
          currency: 'BRL',
          value: total,
          content_type: 'product',
          contents: items.map(item => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price
          })),
          num_items: items.reduce((sum, item) => sum + item.quantity, 0)
        });
      }

      const { pixCode: newPixCode, transactionId: newTransactionId } = await createPixTransaction({
        items,
        total,
        customerName: customerData.name,
        customerPhone: customerData.phone,
        address: customerData.address,
        customerEmail: fakeUserDataRef.current.email,
        customerCpf: fakeUserDataRef.current.cpf
      });

      setPixCode(newPixCode);
      setTransactionId(newTransactionId);

      const utm = getStoredUtmParams() || {};
      const { cpf, ip, email } = fakeUserDataRef.current;

      await sendToUtmify({
        orderId: newTransactionId,
        platform: 'bolt',
        paymentMethod: 'pix',
        status: 'waiting_payment',
        createdAt: new Date().toISOString().replace('T', ' ').split('.')[0],
        approvedDate: null,
        refundedAt: null,
        customer: {
          name: customerData.name,
          email,
          phone: customerData.phone.replace(/\D/g, ''),
          document: cpf,
          country: 'BR',
          ip
        },
        products: items.map(item => ({
          id: item.id,
          name: item.name,
          planId: null,
          planName: null,
          quantity: item.quantity,
          priceInCents: Math.round(item.price * 100)
        })),
        trackingParameters: {
          src: null,
          sck: null,
          utm_source: utm.utm_source || null,
          utm_campaign: utm.utm_campaign || null,
          utm_medium: utm.utm_medium || null,
          utm_content: utm.utm_content || null,
          utm_term: utm.utm_term || null
        },
        commission: {
          totalPriceInCents: Math.round(total * 100),
          gatewayFeeInCents: Math.round(total * 0.025 * 100),
          userCommissionInCents: Math.round(total * 100),
          currency: 'BRL'
        },
        isTest: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao gerar o código PIX';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatusAndUpdate = async (transactionId: string) => {
    if (!transactionId || paymentComplete || !customerData) return;

    try {
      setCheckingPayment(true);

      const { status } = await checkPaymentStatus(transactionId);
      const isPaid = ['paid', 'approved', 'completed'].includes(status);

      if (isPaid) {
        await handlePaymentConfirmation();
      } else if (['expired', 'cancelled', 'canceled'].includes(status)) {
        setError('O pagamento expirou ou foi cancelado. Por favor, tente novamente.');
      }
    } catch (error) {
      console.error('Erro ao verificar status do pagamento:', error);
    } finally {
      setCheckingPayment(false);
    }
  };

  const handlePaymentConfirmation = async () => {
    if (!customerData) return;

    const utm = getStoredUtmParams() || {};
    const { cpf, ip, email } = fakeUserDataRef.current;

    trackEvent('Purchase', {
      currency: 'BRL',
      value: total,
      content_type: 'product',
      contents: items.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      num_items: items.reduce((sum, item) => sum + item.quantity, 0)
    });

    try {
      await sendToUtmify({
        orderId: transactionId,
        platform: 'bolt',
        paymentMethod: 'pix',
        status: 'paid',
        createdAt: new Date().toISOString().replace('T', ' ').split('.')[0],
        approvedDate: new Date().toISOString().replace('T', ' ').split('.')[0],
        refundedAt: null,
        customer: {
          name: customerData.name,
          email,
          phone: customerData.phone.replace(/\D/g, ''),
          document: cpf,
          country: 'BR',
          ip
        },
        products: items.map(item => ({
          id: item.id,
          name: item.name,
          planId: null,
          planName: null,
          quantity: item.quantity,
          priceInCents: Math.round(item.price * 100)
        })),
        trackingParameters: {
          src: null,
          sck: null,
          utm_source: utm.utm_source || null,
          utm_campaign: utm.utm_campaign || null,
          utm_medium: utm.utm_medium || null,
          utm_content: utm.utm_content || null,
          utm_term: utm.utm_term || null
        },
        commission: {
          totalPriceInCents: Math.round(total * 100),
          gatewayFeeInCents: Math.round(total * 0.025 * 100),
          userCommissionInCents: Math.round(total * 100),
          currency: 'BRL'
        },
        isTest: false
      });
    } catch (err) {
      console.error('Error sending to UTMify:', err);
    }

    setPaymentComplete(true);
    setTimeout(() => {
      window.location.href = '/order-status.html';
    }, 3000);
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!customerData) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-xl p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png"
              alt="iFood"
              className="h-8 object-contain"
            />
            <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
          </div>
          <p className="text-gray-600">Gerando pagamento seguro via iFood...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-xl p-6">
          <div className="text-center mb-6">
            <Loader2 className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Ops! Algo deu errado</h3>
            <p className="text-sm text-gray-600 mb-4">{error}</p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setRetryCount(prev => prev + 1)}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Tentar Novamente
            </button>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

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
              <h2 className="text-white font-medium">
                Olá, {customerData?.name.split(' ')[0]}!
              </h2>
              <p className="text-white/80 text-sm">
                Escolha como deseja pagar com PIX
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-8 py-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <LockKeyhole className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Criptografado</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Aprovação Imediata</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-lg p-6 border border-gray-200 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo do Pedido</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Total do Pedido:</span>
              <span className="font-medium text-gray-900">
                {total.toLocaleString('pt-BR', {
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

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-lg p-6 border-2 border-red-200 hover:border-red-300 transition-colors cursor-pointer">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3">
                  <QrCode className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="font-medium text-gray-900">QR Code</h4>
                <p className="text-sm text-gray-500">Pague usando a câmera</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border-2 border-red-200 hover:border-red-300 transition-colors cursor-pointer">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3">
                  <Copy className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="font-medium text-gray-900">Copiar e Colar</h4>
                <p className="text-sm text-gray-500">Cole o código no app</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200 mb-6">
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg p-2 mb-4">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(pixCode)}`}
                  alt="QR Code PIX"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Abra o app do seu banco, escaneie o QR Code ou copie o código abaixo
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="font-mono text-sm text-gray-600 break-all bg-white p-4 rounded border border-gray-200 mb-4">
                {pixCode}
              </div>
              <button
                onClick={handleCopyPix}
                className="w-full bg-red-600 text-white py-4 rounded-lg text-base font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Código PIX Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    <span>Copiar Código PIX</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {checkingPayment && (
            <div className="bg-white rounded-lg p-4 border border-gray-200 mb-6">
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Verificando pagamento...</span>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mb-6">
            <h4 className="font-medium text-gray-900 mb-4">Como pagar:</h4>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-medium">
                  1
                </span>
                <span className="text-gray-600">Abra o app do seu banco</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-medium">
                  2
                </span>
                <span className="text-gray-600">Escolha pagar com PIX</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-medium">
                  3
                </span>
                <span className="text-gray-600">Escaneie o QR Code ou cole o código</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-medium">
                  4
                </span>
                <span className="text-gray-600">Confirme o pagamento</span>
              </li>
            </ol>
          </div>

          <div className="text-center">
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