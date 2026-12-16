/* ===== SEM USO desde 16/12/2026: a página já não mostra preços nem leva à Stripe
   (os botões vão para o WhatsApp). Ficam aqui os links de pagamento para referência. ===== */
const DADOS = {
  // Payment Link da Stripe (24,90 €/mês). Na Stripe, "Após o pagamento" → redirecionar para a página de boas-vindas.
  stripe: 'https://buy.stripe.com/bJe00j93L9wCgujgAS38404',
  // Payment Link semestral (124,50 € a cada 6 meses). Vazio = a página mostra só o mensal.
  stripeSemestral: 'https://buy.stripe.com/8x27sL6VD4cia5V4Sa38405'
};

/* Todos os botões de pagamento abrem na mesma janela, para o redirecionamento da Stripe funcionar */
document.querySelectorAll('[data-stripe], [data-stripe-mensal]').forEach(a => { a.href = DADOS.stripe; });

const cartaoSemestral = document.querySelector('[data-plano-semestral]');
if (DADOS.stripeSemestral){
  /* Com dois planos: os botões soltos levam aos planos lado a lado */
  document.querySelectorAll('[data-stripe]').forEach(a => { a.href = '#entrar'; });
  document.querySelectorAll('[data-stripe-semestral]').forEach(a => { a.href = DADOS.stripeSemestral; });
  const fixo = document.querySelector('#ctaFixo .btn');
  if (fixo) fixo.textContent = 'Entrar · desde 20,75 € / mês';
} else if (cartaoSemestral){
  cartaoSemestral.remove();
  document.querySelector('.planos')?.classList.add('so-um');
}
