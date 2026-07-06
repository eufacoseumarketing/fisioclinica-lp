// Fisioclínica Campinas — Câmara Hiperbárica LP
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // WhatsApp CTA
  const whatsappNumber = ''; // TODO: atualizar com número do WhatsApp Business
  const defaultMessage = 'Olá! Gostaria de saber mais sobre o tratamento de Câmara Hiperbárica.';

  const openWhatsApp = (number, message) => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${number}?text=${encoded}`, '_blank');
  };

  // Vincula todos os botões de CTA ao WhatsApp
  document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (whatsappNumber) {
        openWhatsApp(whatsappNumber, defaultMessage);
      }
    });
  });

  // Fecha FAQ aberta ao abrir outra (accordion behavior)
  const details = document.querySelectorAll('.faq-item');
  details.forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        details.forEach(other => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });
});
