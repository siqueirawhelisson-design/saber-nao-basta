/* ===== DADOS do Balneário: tudo o que muda fica aqui ===== */
const DADOS = {
  // Payment Link da Stripe (24,90 €/mês). Na Stripe, "Após o pagamento" → redirecionar para a página de boas-vindas.
  stripe: 'https://buy.stripe.com/bJe00j93L9wCgujgAS38404',
  // Payment Link semestral (124,50 € a cada 6 meses). Vazio = a página mostra só o mensal.
  stripeSemestral: 'https://buy.stripe.com/8x27sL6VD4cia5V4Sa38405'
};

const PLANOS = {
  mensal:    {preco:'24,90 €', periodo:'/ mês',     poupa:'',                                                  link:() => DADOS.stripe},
  semestral: {preco:'124,50 €', periodo:'/ 6 meses', poupa:'Fica a 20,75 € por mês. Em vez de 149,40 €, poupas 24,90 €.', link:() => DADOS.stripeSemestral}
};

/* Todos os botões de pagamento abrem na mesma janela, para o redirecionamento da Stripe funcionar */
const bilheteBtn = document.querySelector('[data-stripe-bilhete]');
document.querySelectorAll('[data-stripe]').forEach(a => { a.href = DADOS.stripe; });
if (bilheteBtn) bilheteBtn.href = DADOS.stripe;

/* Com dois planos: os botões soltos levam à escolha do plano, e o bilhete troca preço e link */
const caixaPlanos = document.querySelector('[data-planos]');
if (DADOS.stripeSemestral && caixaPlanos && bilheteBtn){
  document.querySelectorAll('[data-stripe]').forEach(a => { a.href = '#entrar'; });
  const fixo = document.querySelector('#ctaFixo .btn');
  if (fixo) fixo.textContent = 'Entrar · desde 20,75 € / mês';
  caixaPlanos.hidden = false;
  const poupa = document.querySelector('[data-poupa]');
  const escolhe = k => {
    const p = PLANOS[k];
    document.querySelector('[data-preco]').textContent = p.preco;
    document.querySelector('[data-periodo]').textContent = p.periodo;
    poupa.textContent = p.poupa; poupa.hidden = !p.poupa;
    bilheteBtn.href = p.link();
    caixaPlanos.querySelectorAll('[data-plano]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plano === k)));
  };
  caixaPlanos.addEventListener('click', e => { const b = e.target.closest('[data-plano]'); if (b) escolhe(b.dataset.plano); });
  escolhe('semestral');
}
