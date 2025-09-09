import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const alerts = [
  {
    message: "🎉 <b>Lucas</b> acabou de comprar o COMBO Familia Grande!",
    type: "order"
  },
  {
    message: "🚀 <b>Ana</b> garantiu o COMBO Familia Grande há 2 minutos!",
    type: "order"
  },
  {
    message: "🍛 <b>Rafaela</b> finalizou a compra do COMBO Familia Grande!",
    type: "order"
  },
  {
    message: "🔥 <b>Fernando</b> comprou o COMBO Familia Grande há poucos instantes!",
    type: "order"
  },
  {
    message: "😋 <b>Isabela</b> adicionou um COMBO Familia Grande ao carrinho!",
    type: "cart"
  },
  {
    message: "⏳ <b>Bruno</b> comprou o Combo Familia! Restam poucas unidades!",
    type: "scarcity"
  },
  {
    message: "📦 <b>João</b> pediu 2 Combos Familia agora mesmo!",
    type: "order"
  },
  {
    message: "🏆 <b>Mirella</b> garantiu o Combo Mais Vendido – COMBO SALMÃO!",
    type: "order"
  },
  {
    message: "🚨 <b>Atenção</b>! Mais de <b>15 pedidos</b> nos últimos 10 minutos!",
    type: "alert"
  },
  {
    message: "🔥 Nas últimas 2 horas, 37 pessoas compraram nossos combos Família!",
    type: "alert"
  },
  {
    message: "⚡ Acabamos de bater 100 pedidos hoje!",
    type: "milestone"
  },
  {
    message: "⏳ Apenas 4 unidades do Combo 3 restantes! Corra antes que acabe!",
    type: "scarcity"
  },
  {
    message: "🚀 +20 pedidos feitos nos últimos 30 minutos!",
    type: "alert"
  },
  {
    message: "🍛 Os combos estão esgotando rápido! Aproveite agora!",
    type: "scarcity"
  },
  {
    message: "🎯 Mais de 250 clientes satisfeitos nos últimos 7 dias!",
    type: "milestone"
  },
  {
    message: "💜 Obrigado! Mais de 500 pedidos já saíram esse mês!",
    type: "milestone"
  },
  {
    message: "🚀 Só hoje, 73 clientes garantiram seu combo!",
    type: "alert"
  },
  {
    message: "⏳ O estoque do Combo 3 está quase esgotando! Últimas unidades!",
    type: "scarcity"
  },
  {
    message: "🎉 Promoção Pague 1 Leve 2 está fazendo sucesso! +40 pedidos só hoje!",
    type: "alert"
  }
];

export function OrderAlerts() {
  useEffect(() => {
    let currentIndex = 0;

    const showNextAlert = () => {
      const alert = alerts[currentIndex];
      
      Swal.mixin({
        toast: true,
        position: 'bottom-start',
        showConfirmButton: false,
        timer: 5000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer);
          toast.addEventListener('mouseleave', Swal.resumeTimer);
        },
        customClass: {
          container: 'swal2-container',
          popup: 'swal2-popup',
          header: 'swal2-header',
          title: 'swal2-title',
          closeButton: 'swal2-close',
          icon: 'swal2-icon',
          image: 'swal2-image',
          content: 'swal2-content',
          input: 'swal2-input',
          actions: 'swal2-actions',
          confirmButton: 'swal2-confirm',
          cancelButton: 'swal2-cancel',
          footer: 'swal2-footer'
        }
      }).fire({
        html: alert.message,
        background: '#fff',
        color: '#545454',
        width: '32em',
        padding: '1em',
        borderRadius: '0.3125rem',
        showClass: {
          popup: 'swal2-show'
        },
        hideClass: {
          popup: 'swal2-hide'
        }
      });

      currentIndex = (currentIndex + 1) % alerts.length;
    };

    // Show first alert after 30 seconds
    const initialTimeout = setTimeout(showNextAlert, 30000);

    // Set up interval for subsequent alerts
    const interval = setInterval(showNextAlert, 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return null;
}