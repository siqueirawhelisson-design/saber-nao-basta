/* Link de convite do grupo pago. Só existe nesta página (nunca pôr noutro sítio).
   Se o link for partilhado, trocá-lo no WhatsApp ("Repor link") e atualizar aqui. */
const GRUPO = 'https://chat.whatsapp.com/D4zQOsKPP1x9Uil16YjXrV';
document.querySelectorAll('[data-grupo]').forEach(a => { a.href = GRUPO; a.target = '_blank'; });
