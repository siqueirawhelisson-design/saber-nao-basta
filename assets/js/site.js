/* whelissonsantos.com · comportamento partilhado (sem bibliotecas) */
document.documentElement.classList.add('js');

const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();

/* Header: ganha fundo após 24px */
const topo = document.getElementById('topo');
if (topo){
  const onScroll = () => topo.classList.toggle('rolado', scrollY > 24);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
}

/* Reveal (+ secção que abre em círculo) */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold:.12, rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv, .abre').forEach(el => io.observe(el));

/* Manifesto: as palavras acendem à medida que o texto sobe no ecrã */
const manifesto = document.querySelector('.manifesto');
if (manifesto){
  const fortes = (manifesto.dataset.fortes || '').split('|').filter(Boolean);
  const texto = manifesto.textContent.trim();
  manifesto.setAttribute('aria-label', texto);
  manifesto.innerHTML = texto.split(/\s+/).map(p => {
    const limpa = p.replace(/[.,]/g,'');
    return `<span class="pal${fortes.includes(limpa) ? ' forte' : ''}" aria-hidden="true">${p}</span>`;
  }).join(' ');
  const pals = [...manifesto.querySelectorAll('.pal')];
  const acender = () => {
    const r = manifesto.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const n = Math.round(p * pals.length);
    pals.forEach((s, i) => s.classList.toggle('acesa', i < n));
  };
  addEventListener('scroll', acender, {passive:true}); acender();
}

/* Timeline que se desenha com o scroll */
const tl = document.querySelector('.linha-tempo');
if (tl){
  const desenhar = () => {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height));
    tl.style.setProperty('--p', p.toFixed(3));
  };
  addEventListener('scroll', desenhar, {passive:true}); desenhar();
}

/* CTA fixo mobile: aparece depois do hero, some no fecho e no rodapé */
const cta = document.getElementById('ctaFixo');
const hero = document.querySelector('.hero');
if (cta && hero){
  const fim = [document.getElementById('fecho'), document.querySelector('.rodape')];
  let passouHero = false, noFim = false;
  const upd = () => cta.classList.toggle('on', passouHero && !noFim);
  new IntersectionObserver(([e]) => { passouHero = !e.isIntersecting; upd(); }).observe(hero);
  const vis = new Set();
  const ioFim = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); noFim = vis.size > 0; upd(); });
  fim.forEach(el => el && ioFim.observe(el));
}

/* Ciclo do padrão: depois de desenhado, acende um passo de cada vez, em volta */
const ciclo = document.querySelector('.ciclo');
if (ciclo && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const nos = [...ciclo.querySelectorAll('.no')], rot = [...ciclo.querySelectorAll('.rotulo')];
  let i = -1, t = null;
  const passo = () => { i = (i + 1) % nos.length; nos.forEach((n,k) => { n.classList.toggle('ativo', k === i); rot[k].classList.toggle('ativo', k === i); }); };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !t){ setTimeout(() => { passo(); t = setInterval(passo, 1600); }, 2600); }
    else if (!e.isIntersecting && t){ clearInterval(t); t = null; }
  }, {threshold:.3}).observe(ciclo);
}

/* Experiência de scroll: um só ciclo por frame que alimenta as variáveis de cada secção */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const raiz = document.documentElement;
  const barra = document.createElement('div'); barra.className = 'progresso'; barra.setAttribute('aria-hidden','true');
  document.body.appendChild(barra);
  const heroC = document.querySelector('.hero--casa');
  const trilho = document.querySelector('.faixa__trilho');
  const anim = trilho && trilho.getAnimations ? trilho.getAnimations()[0] : null;
  const sobre = document.getElementById('sobre');
  const pil = document.querySelector('.pilares'), pilLis = pil ? [...pil.children] : [];
  const fecho = document.querySelector('.fecho--roxo');
  const lim = v => Math.min(1, Math.max(0, v));
  let ultY = scrollY, vel = 0, pedido = false;
  const frame = () => {
    pedido = false;
    const y = scrollY, h = innerHeight;
    barra.style.setProperty('--lido', lim(y / (raiz.scrollHeight - h)).toFixed(4));
    if (heroC){ const s = lim(y / heroC.offsetHeight); heroC.style.setProperty('--s', s.toFixed(4)); }
    vel += ((y - ultY) - vel) * .2; ultY = y;
    if (trilho){
      trilho.style.setProperty('--sk', Math.max(-12, Math.min(12, -vel * .35)).toFixed(2) + 'deg');
      if (anim) anim.playbackRate = Math.sign(vel || 1) * (1 + Math.min(6, Math.abs(vel) * .12));
    }
    if (sobre){ const r = sobre.getBoundingClientRect(); sobre.style.setProperty('--px', ((h - r.top) / (h + r.height) * 2 - 1).toFixed(3)); }
    if (pil){
      const r = pil.getBoundingClientRect(); const p = lim((h - r.top) / (h * .45));
      pil.style.setProperty('--p', p.toFixed(3));
      pilLis.forEach((li, k) => li.classList.toggle('acesa', p >= (k + .5) / pilLis.length));
    }
    if (fecho){ const r = fecho.getBoundingClientRect(); fecho.style.setProperty('--f', (1 - lim((h - r.top) / (h * .6))).toFixed(3)); }
    if (Math.abs(vel) > .2) pedir();
  };
  const pedir = () => { if (!pedido){ pedido = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', pedir, {passive:true}); addEventListener('resize', pedir); frame();
}

/* Depoimentos: o botão dá play com som e mostra os controlos; só um vídeo toca de cada vez */
const depos = [...document.querySelectorAll('.depo')];
depos.forEach(d => {
  const v = d.querySelector('video'), b = d.querySelector('.depo__play');
  b.addEventListener('click', () => {
    depos.forEach(o => { if (o !== d){ o.querySelector('video').pause(); } });
    d.classList.add('a-tocar'); v.controls = true; v.play();
  });
  v.addEventListener('play', () => depos.forEach(o => { if (o !== d) o.querySelector('video').pause(); }));
});
