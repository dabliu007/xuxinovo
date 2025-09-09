import React, { useState, useEffect, useRef } from 'react';
import { Copy, CheckCircle2, Loader2, AlertCircle, Shield, Clock, LockKeyhole } from 'lucide-react';
import { createPixTransaction, checkPaymentStatus } from '../services/pixApi';
import { OrderDetails } from '../types';
import { DeliveryPartnerUpsell } from './DeliveryPartnerUpsell';
import { getStoredUtmParams, trackEvent } from '../utils/utm';
import { sendToUtmify } from '../services/sendToUtmify';
import { generateFakeUserData } from '../utils/generateFakeUserData';

interface PaymentSuccessProps {
  customerName: string;
  customerPhone: string;
  address: string;
  orderDetails: OrderDetails;
  onClose: () => void;
}

export function PaymentSuccess({ 
  customerName, 
  customerPhone, 
  address, 
  orderDetails,
  onClose 
}: PaymentSuccessProps) {
  const [copied, setCopied] = useState(false);
  const [pixCode, setPixCode] = useState<string>('');
  const [transactionId, setTransactionId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [showDeliveryUpsell, setShowDeliveryUpsell] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);

  const cartTotal = orderDetails.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const fakeUserDataRef = useRef(generateFakeUserData());

  useEffect(() => {
    generatePixCode();
  }, [retryCount]);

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
    try {
      setLoading(true);
      setError(null);

      if (window.fbq) {
        window.fbq('track', 'InitiateCheckout', {
          currency: 'BRL',
          value: cartTotal,
          content_type: 'product',
          contents: orderDetails.items.map(item => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price
          })),
          num_items: orderDetails.items.reduce((sum, item) => sum + item.quantity, 0)
        });
      }

      const { pixCode: newPixCode, transactionId: newTransactionId } = await createPixTransaction({
        items: orderDetails.items,
        total: cartTotal,
        customerName,
        customerPhone,
        address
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
          name: customerName,
          email,
          phone: customerPhone.replace(/\D/g, ''),
          document: cpf,
          country: 'BR',
          ip
        },
        products: orderDetails.items.map(item => ({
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
          totalPriceInCents: Math.round(cartTotal * 100),
          gatewayFeeInCents: Math.round(cartTotal * 0.025 * 100),
          userCommissionInCents: Math.round(cartTotal * 100),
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
    if (!transactionId || paymentComplete) return;

    try {
      setCheckingPayment(true);

      const { status } = await checkPaymentStatus(transactionId);
      const isPaid = ['paid', 'approved', 'completed'].includes(status);

      console.log('[CHECK] Status retornado:', status);

      if (isPaid) {
        console.log('[CHECK] Pagamento detectado. Executando confirmação...');
        await handlePaymentConfirmation();
      } else if (['expired', 'cancelled', 'canceled'].includes(status)) {
        setError('O pagamento expirou ou foi cancelado. Por favor, tente novamente.');
        console.log('[CHECK] Pagamento cancelado ou expirado:', status);
      } else {
        console.log('[CHECK] Aguardando pagamento. Status atual:', status);
      }

    } catch (error) {
      console.error('[CHECK] Erro ao verificar status do pagamento:', error);
    } finally {
      setCheckingPayment(false);
    }
  };

  const handlePaymentConfirmation = async () => {
    console.log('[CONFIRM] handlePaymentConfirmation executado');

    const utm = getStoredUtmParams() || {};
    const { cpf, ip, email } = fakeUserDataRef.current;

    trackEvent('Purchase', {
      currency: 'BRL',
      value: cartTotal,
      content_type: 'product',
      contents: orderDetails.items.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      num_items: orderDetails.items.reduce((sum, item) => sum + item.quantity, 0)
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
          name: customerName,
          email,
          phone: customerPhone.replace(/\D/g, ''),
          document: cpf,
          country: 'BR',
          ip
        },
        products: orderDetails.items.map(item => ({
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
          totalPriceInCents: Math.round(cartTotal * 100),
          gatewayFeeInCents: Math.round(cartTotal * 0.025 * 100),
          userCommissionInCents: Math.round(cartTotal * 100),
          currency: 'BRL'
        },
        isTest: false
      });
    } catch (err) {
      console.error('[UTMIFY] ERRO AO ENVIAR:', err);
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

  const firstName = customerName.split(' ')[0];

  if (showDeliveryUpsell) {
    return (
      <DeliveryPartnerUpsell 
        onClose={onClose}
        customerName={customerName}
        customerPhone={customerPhone}
        address={address}
      />
    );
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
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
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-xl p-6">
          <div className="text-center mb-6">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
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
              onClick={onClose}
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
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
          <div className="flex items-center justify-center gap-3 mb-3">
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
              Olá, {firstName}!
            </h2>
            <p className="text-white/80 text-sm">
              Seu pedido está quase pronto
            </p>
          </div>
        </div>

        <div className="p-4">
          {/* Security Badges */}
          <div className="flex items-center justify-center gap-4 mb-4 p-2 bg-gray-50 rounded-lg">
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
              <span className="text-xs text-gray-600">Imediato</span>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Total do Pedido:</span>
              <span className="font-medium text-gray-900">
                {cartTotal.toLocaleString('pt-BR', {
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

          {/* PIX Instructions */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-4">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Instruções de Pagamento:</h3>
            <ol className="text-xs text-gray-600 space-y-2 list-decimal pl-4 mb-4">
              <li>Abra o app do seu banco</li>
              <li>Escolha pagar com PIX</li>
              <li>Copie e cole o código abaixo</li>
              <li>Confirme o Pagamento Seguro</li>
            </ol>
            <div className="font-mono text-xs text-gray-600 break-all bg-white p-3 rounded border border-gray-200">
              {pixCode}
            </div>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopyPix}
            className="w-full bg-red-500 text-white py-3 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>PIX Copiado com Sucesso!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copiar PIX para Pagamento</span>
              </>
            )}
          </button>

          {/* Processing Status */}
          {checkingPayment && (
            <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-600">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verificando pagamento...</span>
            </div>
          )}

          {/* Trust Footer */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2">
              <img 
                src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png"
                alt="iFood"
                className="h-4 object-contain opacity-50"
              />
              <span className="text-xs text-gray-400">
                Pagamento processado e verificado pelo iFood
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}