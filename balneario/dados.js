/* ===== DADOS do Balneário: tudo o que muda fica aqui ===== */
const DADOS = {
  // Payment Link da Stripe (24,90 €/mês). Na Stripe, "Após o pagamento" → redirecionar para a página de boas-vindas.
  stripe: 'https://buy.stripe.com/bJe00j93L9wCgujgAS38404'
};

/* Todos os botões de pagamento abrem na mesma janela, para o redirecionamento da Stripe funcionar */
document.querySelectorAll('[data-stripe]').forEach(a => { a.href = DADOS.stripe; });
